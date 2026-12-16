"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildSpoutedPouch } from "./spouted-pouch";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type FormatId =
  | "3-side-seal"
  | "centre-seal"
  | "stand-up-zipper"
  | "spouted-stand-up"
  | "quad-seal"
  | "automated-roll-stock";

export type AddOnId = "tear-notches" | "euro-holes" | "d-cut-handles" | "degas-valves";

export interface CalloutScreenPoint {
  id: AddOnId;
  x: number; // 0–100, percent of container width
  y: number; // 0–100, percent of container height
  visible: boolean;
}

interface PouchTurntableCanvasProps {
  activeFormat: FormatId;
  hoveredFormat?: FormatId | null;
  reducedMotion?: boolean;
  onCalloutPointsUpdate?: (points: CalloutScreenPoint[]) => void;
  className?: string;
}

const ADDON_IDS: AddOnId[] = ["tear-notches", "euro-holes", "d-cut-handles", "degas-valves"];

const FEATURES: Record<FormatId, AddOnId[]> = {
  "3-side-seal": ["tear-notches", "euro-holes"],
  "centre-seal": ["tear-notches", "euro-holes"],
  "stand-up-zipper": ["tear-notches", "d-cut-handles"],
  "spouted-stand-up": ["tear-notches", "degas-valves"],
  "quad-seal": ["tear-notches", "euro-holes"],
  "automated-roll-stock": [],
};

/* ---------- Math helpers ---------- */

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const clamp01 = (n: number) => clamp(n, 0, 1);

// Rounded rectangle centred on the origin, drawn into a Shape or Path
const rrPath = (p: THREE.Path, w: number, h: number, r: number) => {
  const x = -w / 2;
  const y = -h / 2;
  p.moveTo(x + r, y);
  p.lineTo(x + w - r, y);
  p.quadraticCurveTo(x + w, y, x + w, y + r);
  p.lineTo(x + w, y + h - r);
  p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h);
  p.quadraticCurveTo(x, y + h, x, y + h - r);
  p.lineTo(x, y + r);
  p.quadraticCurveTo(x, y, x + r, y);
};

// Smooth minimum of distances. Gives rounded medial ridges instead of creases.
function softMin(values: number[], k: number): number {
  let sum = 0;
  for (const v of values) sum += Math.exp(-v / k);
  return Math.max(0, -k * Math.log(sum));
}

/* ---------- Pouch specifications (world units) ---------- */

type Profile = "pillow" | "box";

interface PouchSpec {
  W: number; // flat width
  H: number; // flat height
  sealTop: boolean;
  sealBottom: boolean;
  sealLeft: boolean;
  sealRight: boolean;
  T: number; // bulge at the centre of the face
  E: number; // width of the seal falloff zone
  G: number; // extra depth at the bottom gusset fold (0 = none)
  profile: Profile;
  fin: number; // width of the flat seal fin
  zip?: number; // zipper height as a fraction of H
  bow?: number; // how far the open bottom edge dips at its centre (curved base)
  crinkle?: number; // amplitude of soft film wrinkles (0 = none)
}

const SPECS: Partial<Record<FormatId, PouchSpec>> = {
  "3-side-seal": {
    W: 1.38, H: 1.88,
    sealTop: true, sealBottom: true, sealLeft: true, sealRight: true,
    T: 0.04, E: 0.1, G: 0, profile: "pillow", fin: 0.05,
  },
  "centre-seal": {
    W: 1.32, H: 1.86,
    sealTop: true, sealBottom: true, sealLeft: true, sealRight: true,
    T: 0.2, E: 0.24, G: 0, profile: "pillow", fin: 0.05,
  },
  "stand-up-zipper": {
    W: 1.42, H: 1.92,
    sealTop: true, sealBottom: false, sealLeft: true, sealRight: true,
    T: 0.1, E: 0.2, G: 0.18, profile: "pillow", fin: 0.045, zip: 0.8,
  },
  "spouted-stand-up": {
    W: 1.3, H: 1.82,
    sealTop: true, sealBottom: false, sealLeft: true, sealRight: true,
    T: 0.13, E: 0.22, G: 0.2, profile: "pillow", fin: 0.05,
    bow: 0.035, crinkle: 0.012,
  },
  "quad-seal": {
    W: 1.2, H: 1.86,
    sealTop: true, sealBottom: true, sealLeft: true, sealRight: true,
    T: 0.28, E: 0.26, G: 0, profile: "box", fin: 0.05,
  },
};

// Depth of the front face at (x, y). Zero on sealed edges, rising to T in the middle.
function depthAt(spec: PouchSpec, x: number, y: number): number {
  const hw = spec.W / 2;
  const hh = spec.H / 2;

  const dists: number[] = [];
  if (spec.sealLeft) dists.push(x + hw);
  if (spec.sealRight) dists.push(hw - x);
  if (spec.sealTop) dists.push(hh - y);
  if (spec.sealBottom) dists.push(y + hh);
  if (dists.length === 0) return 0;

  const e = softMin(dists, 0.02);
  const u = clamp01(e / spec.E);
  const f =
    spec.profile === "box"
      ? 1 - Math.pow(1 - u, 3)
      : Math.sqrt(1 - (1 - u) * (1 - u));

  const t = (y + hh) / spec.H; // 0 at bottom, 1 at top
  const gusset = spec.G * Math.pow(clamp01(1 - t), 1.4);
  const base = f * (spec.T + gusset);

  if (!spec.crinkle) return base;

  // Soft wrinkles. Multiplied by f so sealed edges stay exactly flat.
  const wrinkle =
    spec.crinkle * (0.6 * Math.sin(x * 11 + y * 3.1) + 0.4 * Math.sin(x * 5.3 - y * 7.9));
  return base + f * wrinkle;
}

// Vertical position of a grid point. Open bottoms can dip in the middle for a curved base.
function gridY(spec: PouchSpec, x: number, t: number): number {
  const hh = spec.H / 2;
  const base = -hh + spec.H * t;
  const bow = spec.bow ?? 0;
  if (!bow) return base;
  const s = x / (spec.W / 2); // -1..1 across the width
  return base - bow * (1 - s * s) * clamp01(1 - t * 4);
}

/* ---------- Pouch body ---------- */

/**
 * Builds a closed pouch body from a front and back surface, joined along the
 * outline. Sealed edges become flat red fins. Open edges (the gusset base)
 * are joined with print-coloured strips.
 */
function buildSheet(spec: PouchSpec, NS = 60, NT = 80) {
  const hw = spec.W / 2;

  // Front surface grid
  const front: THREE.Vector3[][] = [];
  for (let i = 0; i <= NS; i++) {
    const x = -hw + (spec.W * i) / NS;
    const row: THREE.Vector3[] = [];
    for (let j = 0; j <= NT; j++) {
      const y = gridY(spec, x, j / NT);
      row.push(new THREE.Vector3(x, y, depthAt(spec, x, y)));
    }
    front.push(row);
  }

  const bodyPos: number[] = [];
  const bodyUv: number[] = [];
  const bodyIdx: number[] = [];
  const pushBody = (p: THREE.Vector3, u: number, v: number) => {
    bodyPos.push(p.x, p.y, p.z);
    bodyUv.push(u, v);
    return bodyPos.length / 3 - 1;
  };

  // Vertex indices for the front and back grids
  const FI: number[][] = [];
  const BI: number[][] = [];
  for (let i = 0; i <= NS; i++) {
    FI.push([]);
    BI.push([]);
    for (let j = 0; j <= NT; j++) {
      const p = front[i][j];
      const u = p.x / spec.W + 0.5;
      const v = p.y / spec.H + 0.5;
      FI[i][j] = pushBody(p, u, v);
      // Back is mirrored in U so the print reads correctly from behind
      BI[i][j] = pushBody(new THREE.Vector3(p.x, p.y, -p.z), 1 - u, v);
    }
  }

  // Faces
  for (let i = 0; i < NS; i++) {
    for (let j = 0; j < NT; j++) {
      const a = FI[i][j];
      const b = FI[i + 1][j];
      const c = FI[i][j + 1];
      const d = FI[i + 1][j + 1];
      bodyIdx.push(a, b, d, a, d, c);

      const a2 = BI[i][j];
      const b2 = BI[i + 1][j];
      const c2 = BI[i][j + 1];
      const d2 = BI[i + 1][j + 1];
      bodyIdx.push(a2, d2, b2, a2, c2, d2);
    }
  }

  // Outline loop, counter-clockwise: bottom, right, top, left
  const loop: [number, number][] = [];
  for (let i = 0; i < NS; i++) loop.push([i, 0]);
  for (let j = 0; j < NT; j++) loop.push([NS, j]);
  for (let i = NS; i > 0; i--) loop.push([i, NT]);
  for (let j = NT; j > 0; j--) loop.push([0, j]);
  const L = loop.length;

  const at = (k: number): [number, number] => loop[((k % L) + L) % L];
  const frontAt = (k: number) => {
    const [i, j] = at(k);
    return front[i][j];
  };
  const outward = (k: number) => {
    const a = frontAt(k - 1);
    const b = frontAt(k + 1);
    const tx = b.x - a.x;
    const ty = b.y - a.y;
    const len = Math.hypot(tx, ty) || 1;
    return { x: ty / len, y: -tx / len };
  };

  const sealPos: number[] = [];
  const sealIdx: number[] = [];

  for (let k = 0; k < L; k++) {
    const [i0, j0] = at(k);
    const [i1, j1] = at(k + 1);
    const a = front[i0][j0];
    const b = front[i1][j1];

    if (a.z < 1e-5 && b.z < 1e-5) {
      // Sealed edge: flat fin in the z = 0 plane
      const na = outward(k);
      const nb = outward(k + 1);
      const F = spec.fin;
      const q = sealPos.length / 3;
      sealPos.push(
        a.x, a.y, 0,
        b.x, b.y, 0,
        b.x + nb.x * F, b.y + nb.y * F, 0,
        a.x + na.x * F, a.y + na.y * F, 0
      );
      sealIdx.push(q, q + 1, q + 2, q, q + 2, q + 3);
    } else {
      // Open edge (gusset base): join front to back with a body strip
      const f0 = FI[i0][j0];
      const f1 = FI[i1][j1];
      const b0 = BI[i0][j0];
      const b1 = BI[i1][j1];
      bodyIdx.push(f0, f1, b1, f0, b1, b0);
    }
  }

  const body = new THREE.BufferGeometry();
  body.setAttribute("position", new THREE.Float32BufferAttribute(bodyPos, 3));
  body.setAttribute("uv", new THREE.Float32BufferAttribute(bodyUv, 2));
  body.setIndex(bodyIdx);
  body.computeVertexNormals();

  const seal = new THREE.BufferGeometry();
  seal.setAttribute("position", new THREE.Float32BufferAttribute(sealPos, 3));
  seal.setIndex(sealIdx);
  seal.computeVertexNormals();

  return { body, seal };
}

// Flat ribbon along a polyline, with a constant lateral width vector
function ribbonGeometry(pts: THREE.Vector3[], lat: THREE.Vector3): THREE.BufferGeometry {
  const half = lat.clone().multiplyScalar(0.5);
  const pos: number[] = [];
  const idx: number[] = [];
  for (const p of pts) {
    const a = p.clone().sub(half);
    const b = p.clone().add(half);
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = 2 * i;
    const b = 2 * i + 1;
    const c = 2 * i + 2;
    const d = 2 * i + 3;
    idx.push(a, c, d, a, d, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function zipperMeshes(spec: PouchSpec, mat: THREE.Material): THREE.Mesh[] {
  const hw = spec.W / 2;
  const hh = spec.H / 2;
  const zy = -hh + (spec.zip ?? 0.8) * spec.H;

  const front: THREE.Vector3[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = -0.86 * hw + (1.72 * hw * i) / 60;
    front.push(new THREE.Vector3(x, zy, depthAt(spec, x, zy) + 0.01));
  }
  const back = front.map((p) => new THREE.Vector3(p.x, p.y, -p.z));
  const lat = new THREE.Vector3(0, 0.03, 0);

  return [
    new THREE.Mesh(ribbonGeometry(front, lat), mat),
    new THREE.Mesh(ribbonGeometry(back, lat), mat),
  ];
}

/* ---------- Spout fitment (spouted stand-up) ---------- */

/**
 * A lathe-turned screw spout: stepped flange sealed into the top edge, a
 * narrow neck, a ribbed collar, and a domed cap. Built as one red part so it
 * reads like the moulded fitment in the reference photo.
 */
function buildSpoutFitment(spec: PouchSpec, m: Mats) {
  const hh = spec.H / 2;

  const p = (x: number, y: number) => new THREE.Vector2(x, y);
  const profile: THREE.Vector2[] = [
    p(0, 0),
    p(0.13, 0),
    p(0.138, 0.012),   // flange rim
    p(0.13, 0.026),
    p(0.104, 0.04),    // flange underside
    p(0.094, 0.06),
    p(0.092, 0.2),     // neck
    p(0.102, 0.205),
    p(0.112, 0.22),    // collar
    p(0.112, 0.28),
    p(0.102, 0.292),
    p(0.09, 0.31),     // shoulder of the cap
    p(0.06, 0.34),
    p(0.03, 0.358),
    p(0, 0.365),       // domed top
  ];

  const cap = new THREE.Group();
  cap.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 56), m.seal));

  // Screw ribs on the collar
  for (const y of [0.225, 0.242, 0.259, 0.276]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.007, 10, 56), m.seal);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = y;
    cap.add(rib);
  }

  // Sits on the top seal, centred
  const capBase = new THREE.Vector3(0, hh + 0.015, 0);
  cap.position.copy(capBase);

  return { cap, capBase };
}

/* ---------- Roll stock ---------- */

function buildRoll(group: THREE.Group, m: Mats) {
  const profile = [
    new THREE.Vector2(0, -0.45),
    new THREE.Vector2(0.5, -0.45),
    new THREE.Vector2(0.56, -0.42),
    new THREE.Vector2(0.56, 0.42),
    new THREE.Vector2(0.5, 0.45),
    new THREE.Vector2(0, 0.45),
  ];
  const reel = new THREE.Mesh(new THREE.LatheGeometry(profile, 96), m.reel);
  reel.rotation.x = Math.PI / 2; // axis runs along Z, so the face points at the camera
  reel.position.set(0, 0.45, 0);

  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.94, 48), m.dark);
  core.rotation.x = Math.PI / 2;
  core.position.copy(reel.position);

  // Film web leaving the bottom of the reel and resting on the floor
  const pts = [
    new THREE.Vector3(0.0, -0.05, 0.0),
    new THREE.Vector3(0.02, -0.35, 0.02),
    new THREE.Vector3(0.06, -0.7, 0.08),
    new THREE.Vector3(0.14, -0.98, 0.2),
    new THREE.Vector3(0.26, -1.12, 0.34),
    new THREE.Vector3(0.42, -1.14, 0.42),
  ];
  const sampled = new THREE.CatmullRomCurve3(pts).getSpacedPoints(60);
  const lat = new THREE.Vector3(0, 0, 0.9);
  const web = new THREE.Mesh(ribbonGeometry(sampled, lat), m.reel);

  group.add(reel, core, web);

  // Red seal edges along both sides of the web
  for (const sgn of [-1, 1]) {
    const edge = sampled.map((pt) => pt.clone().add(lat.clone().multiplyScalar(0.5 * sgn)));
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge), 80, 0.01, 8, false);
    group.add(new THREE.Mesh(tube, m.seal));
  }
}

/* ---------- Add-on features, placed on the surface ---------- */

function addFeatures(
  format: FormatId,
  spec: PouchSpec,
  m: Mats,
  group: THREE.Group
): Partial<Record<AddOnId, THREE.Vector3>> {
  const hw = spec.W / 2;
  const hh = spec.H / 2;
  const F = spec.fin;
  const anchors: Partial<Record<AddOnId, THREE.Vector3>> = {};
  const feats = FEATURES[format];

  const place = (obj: THREE.Object3D, x: number, y: number, z: number) => {
    obj.position.set(x, y, z);
    group.add(obj);
  };

  if (feats.includes("tear-notches")) {
    const y = hh * 0.38;
    const tri = new THREE.Shape();
    tri.moveTo(0.012, 0.03);
    tri.lineTo(-0.02, 0);
    tri.lineTo(0.012, -0.03);
    tri.closePath();
    place(new THREE.Mesh(new THREE.ShapeGeometry(tri), m.ink), hw + F * 0.5, y, 0.004);
    anchors["tear-notches"] = new THREE.Vector3(hw + F * 0.5, y, 0.03);
  }

  if (feats.includes("euro-holes")) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 12, 32), m.ink);
    place(ring, 0, hh + F * 0.5, 0.006);
    anchors["euro-holes"] = new THREE.Vector3(0, hh + F * 0.5, 0.03);
  }

  if (feats.includes("d-cut-handles")) {
    const outer = new THREE.Shape();
    rrPath(outer, 0.2, 0.034, 0.016);
    const hole = new THREE.Path();
    rrPath(hole, 0.16, 0.016, 0.008);
    outer.holes.push(hole);
    place(new THREE.Mesh(new THREE.ShapeGeometry(outer, 24), m.ink), 0, hh + F * 0.5, 0.006);
    anchors["d-cut-handles"] = new THREE.Vector3(0, hh + F * 0.5, 0.03);
  }

  if (feats.includes("degas-valves")) {
    const x = hw * 0.32;
    const y = -hh * 0.22;
    const z = depthAt(spec, x, y);
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.024, 32), m.dark);
    valve.rotation.x = Math.PI / 2;
    place(valve, x, y, z + 0.012);
    anchors["degas-valves"] = new THREE.Vector3(x, y, z + 0.03);
  }

  return anchors;
}

/* ---------- Build a format ---------- */

interface Build {
  group: THREE.Group;
  cap?: THREE.Object3D;
  capBase?: THREE.Vector3;
  anchors: Partial<Record<AddOnId, THREE.Vector3>>;
  yOffset: number;
  footW: number;
  footD: number;
}

function buildFormat(format: FormatId, m: Mats): Build {
  const group = new THREE.Group();

  if (format === "automated-roll-stock") {
    buildRoll(group, m);
    return { group, anchors: {}, yOffset: 0, footW: 1.1, footD: 0.9 };
  }
  
  const spec = SPECS[format];
  if (!spec) return { group, anchors: {}, yOffset: 0, footW: 1, footD: 1 };

  if (format === "spouted-stand-up") {
    const built = buildSpoutedPouch({ film: m.body, accent: m.ink });
    return {
      group: built.group,
      cap: built.cap,
      capBase: built.capBase,
      anchors: built.anchors,
      yOffset: built.yOffset,
      footW: built.footW,
      footD: built.footD,
    };
  }

  const isSpout = false;
  const { body, seal } = buildSheet(spec);
  group.add(
    new THREE.Mesh(body, isSpout ? m.spout : m.body),
    new THREE.Mesh(seal, m.seal)
  );

  if (spec.zip !== undefined) {
    group.add(...zipperMeshes(spec, m.ink));
  }

  let cap: THREE.Object3D | undefined;
  let capBase: THREE.Vector3 | undefined;
  if (isSpout) {
    const fit = buildSpoutFitment(spec, m);
    group.add(fit.cap);
    cap = fit.cap;
    capBase = fit.capBase;
  }

  const anchors = addFeatures(format, spec, m, group);

  return {
    group,
    cap,
    capBase,
    anchors,
    yOffset: -0.2,
    footW: spec.W * 1.15,
    footD: 2 * (spec.T + spec.G) + 0.3,
  };
}

/* ---------- Textures ---------- */

function createPrintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const g = canvas.getContext("2d");
  if (g) {
    const grad = g.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, "#FBFAF7");
    grad.addColorStop(1, "#EFEBE3");
    g.fillStyle = grad;
    g.fillRect(0, 0, 1024, 1024);

    // Top band
    g.fillStyle = "#1F2023";
    g.fillRect(0, 0, 1024, 90);
    g.fillStyle = "#FFFFFF";
    g.font = "600 28px monospace";
    g.textAlign = "left";
    g.fillText("NET WT 500 G", 60, 58);

    // Brand name
    g.textAlign = "center";
    g.fillStyle = "#1F2023";
    g.font = "700 84px sans-serif";
    g.fillText("BRAND NAME", 512, 470);
    g.fillStyle = "#5B5F66";
    g.font = "500 28px monospace";
    g.fillText("MULTI-LAYER BARRIER LAMINATE", 512, 530);

    // Accent bar
    g.fillStyle = "#E11D2E";
    g.fillRect(392, 580, 240, 10);

    // Barcode, bottom right
    g.fillStyle = "#1F2023";
    let bx = 690;
    let seed = 7;
    while (bx < 850) {
      seed = (seed * 9301 + 49297) % 233280;
      const w = 2 + (seed % 3);
      g.fillRect(bx, 720, w, 110);
      bx += w + 2 + (seed % 2);
    }

    // Bottom band
    g.fillStyle = "#1F2023";
    g.fillRect(0, 934, 1024, 90);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Clean matte white film, as in the reference photo
function createSpoutTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const g = canvas.getContext("2d");
  if (g) {
    const grad = g.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.5, "#F7F7F5");
    grad.addColorStop(1, "#EEEEEB");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Deterministic micro-crinkle for a laminated film feel
function createCrinkleTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (g) {
    const img = g.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const hash = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        const n =
          0.5 +
          0.18 * Math.sin(x * 0.21 + Math.sin(y * 0.13) * 2.2) * Math.cos(y * 0.19 + x * 0.07) +
          0.08 * (hash - 0.5);
        const v = clamp(n * 255, 0, 255);
        const k = (y * size + x) * 4;
        img.data[k] = v;
        img.data[k + 1] = v;
        img.data[k + 2] = v;
        img.data[k + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const g = canvas.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, "rgba(31, 32, 35, 0.3)");
    grad.addColorStop(0.5, "rgba(31, 32, 35, 0.09)");
    grad.addColorStop(1, "rgba(31, 32, 35, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

/* ---------- Materials and cleanup ---------- */

interface Mats {
  body: THREE.MeshPhysicalMaterial;
  spout: THREE.MeshPhysicalMaterial;
  seal: THREE.MeshStandardMaterial;
  ink: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  reel: THREE.MeshStandardMaterial;
}

interface SceneCtx {
  build: Build | null;
  format: FormatId | null;
  rebuild: (format: FormatId) => void;
}

function disposeGroup(group: THREE.Object3D) {
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
  });
}

/* ---------- Component ---------- */

export function PouchTurntableCanvas({
  activeFormat,
  hoveredFormat = null,
  reducedMotion = false,
  onCalloutPointsUpdate,
  className = "",
}: PouchTurntableCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneCtx | null>(null);
  const onCalloutRef = useRef(onCalloutPointsUpdate);

  const stateRef = useRef({
    hoveredFormat,
    reducedMotion,
    baseRotY: 0.42,
    baseRotX: 0.08,
    targetRotY: 0.42,
    targetRotX: 0.08,
    rotY: 0.42,
    rotX: 0.08,
    dragging: false,
    lastX: 0,
    lastY: 0,
    lastInteraction: 0,
    transition: 1,
  });

  useEffect(() => {
    onCalloutRef.current = onCalloutPointsUpdate;
  }, [onCalloutPointsUpdate]);

  useEffect(() => {
    stateRef.current.hoveredFormat = hoveredFormat;
  }, [hoveredFormat]);

  useEffect(() => {
    stateRef.current.reducedMotion = reducedMotion;
  }, [reducedMotion]);

  // Scene setup. Runs once. Cleanup releases all GPU resources.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 5.6);
    camera.lookAt(0, -0.02, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Studio lighting: warm key, soft fill, cool rim, and a sky/ground hemisphere
    const key = new THREE.DirectionalLight(0xfff8ef, 1.3);
    key.position.set(3.5, 5, 4);
    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    fill.position.set(-4, 1, 4);
    const rim = new THREE.DirectionalLight(0xe8eeff, 0.6);
    rim.position.set(-3, 3, -4);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x9a9488, 0.35);
    scene.add(key, fill, rim, hemi);

    // Stage: faded dieline grid
    const grid = new THREE.GridHelper(5, 20, 0xd6d2c9, 0xe8e5de);
    const gridMat = grid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.5;
    grid.position.y = -1.18;
    scene.add(grid);

    // Contact shadow under the pouch (no shadow maps, so no hard polygons)
    const shadowTex = createShadowTexture();
    const shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.176;
    scene.add(shadowMesh);

    const printTex = createPrintTexture();
    const spoutTex = createSpoutTexture();
    const crinkleTex = createCrinkleTexture();
    const mats: Mats = {
      body: new THREE.MeshPhysicalMaterial({
        map: printTex,
        bumpMap: crinkleTex,
        bumpScale: 0.12,
        roughness: 0.42,
        metalness: 0,
        clearcoat: 0.3,
        clearcoatRoughness: 0.3,
        sheen: 0.25,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color(0xffffff),
        side: THREE.DoubleSide,
      }),
      spout: new THREE.MeshPhysicalMaterial({
        map: spoutTex,
        bumpMap: crinkleTex,
        bumpScale: 0.06,
        roughness: 0.5,
        metalness: 0,
        clearcoat: 0.25,
        clearcoatRoughness: 0.35,
        sheen: 0.3,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color(0xffffff),
        side: THREE.DoubleSide,
      }),
      seal: new THREE.MeshStandardMaterial({
        color: 0xe11d2e,
        roughness: 0.32,
        side: THREE.DoubleSide,
      }),
      ink: new THREE.MeshStandardMaterial({
        color: 0x1f2023,
        roughness: 0.45,
        side: THREE.DoubleSide,
      }),
      dark: new THREE.MeshStandardMaterial({
        color: 0x2b2d31,
        roughness: 0.4,
        metalness: 0.1,
        side: THREE.DoubleSide,
      }),
      reel: new THREE.MeshStandardMaterial({
        color: 0xece9e2,
        roughness: 0.6,
        side: THREE.DoubleSide,
      }),
    };

    const root = new THREE.Group();
    scene.add(root);

    const ctx: SceneCtx = {
      build: null,
      format: null,
      rebuild: (format) => {
        if (ctx.format === format) return;
        if (ctx.build) {
          root.remove(ctx.build.group);
          disposeGroup(ctx.build.group);
        }
        const b = buildFormat(format, mats);
        ctx.build = b;
        root.add(b.group);
        ctx.format = format;
        shadowMesh.scale.set(b.footW, b.footD, 1);
        stateRef.current.transition = stateRef.current.reducedMotion ? 1 : 0;
      },
    };
    sceneRef.current = ctx;
    ctx.rebuild(activeFormat);

    stateRef.current.lastInteraction = performance.now();

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const tmpWorld = new THREE.Vector3();
    const tmpNormal = new THREE.Vector3();
    const tmpCam = new THREE.Vector3();
    const tmpProj = new THREE.Vector3();
    let lastKey = "";
    let rafId = 0;
    let last = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = stateRef.current;

      // Format transition: the pouch inflates from flat
      if (s.transition < 1) {
        s.transition = Math.min(1, s.transition + dt / 0.9);
      }
      const e = 1 - Math.pow(1 - s.transition, 3);
      root.scale.set(0.9 + 0.1 * e, 0.85 + 0.15 * e, 0.12 + 0.88 * e);

      const b = ctx.build;
      if (b?.cap && b.capBase) {
        b.cap.position.set(b.capBase.x, b.capBase.y + (1 - e) * 0.4, b.capBase.z);
      }

      // Gentle float, disabled for reduced motion
      const yOff = b ? b.yOffset : 0;
      root.position.y = yOff + (s.reducedMotion ? 0 : Math.sin(now * 0.0012) * 0.015);

      // Idle auto-rotation after 4 seconds without interaction
      const idle = now - s.lastInteraction > 4000;
      if (!s.dragging && !s.reducedMotion && !s.hoveredFormat && idle) {
        s.targetRotY += dt * 0.3;
      }

      // Frame-rate-independent easing toward targets
      const k = 1 - Math.exp(-dt * 7);
      const tiltY = s.hoveredFormat && !s.reducedMotion ? 0.14 : 0;
      const tiltX = s.hoveredFormat && !s.reducedMotion ? -0.06 : 0;
      s.rotY += (s.targetRotY + tiltY - s.rotY) * k;
      s.rotX += (s.targetRotX + tiltX - s.rotX) * k;
      root.rotation.y = s.rotY;
      root.rotation.x = s.rotX;

      renderer.render(scene, camera);

      // Callouts: project each anchor, and hide any that face away from the camera
      const onCallout = onCalloutRef.current;
      if (onCallout && ctx.format) {
        root.updateMatrixWorld(true);
        const anchors = ctx.build?.anchors ?? {};
        const points: CalloutScreenPoint[] = ADDON_IDS.map((id) => {
          const local = anchors[id];
          if (!local) return { id, x: 0, y: 0, visible: false };

          tmpWorld.copy(local).applyMatrix4(root.matrixWorld);
          tmpNormal.set(0, 0, 1).transformDirection(root.matrixWorld);
          tmpCam.copy(camera.position).sub(tmpWorld);
          const facing = tmpNormal.dot(tmpCam) > 0;

          tmpProj.copy(tmpWorld).project(camera);
          return {
            id,
            x: (tmpProj.x * 0.5 + 0.5) * 100,
            y: (-tmpProj.y * 0.5 + 0.5) * 100,
            visible: facing && tmpProj.z < 1,
          };
        });

        const key = points
          .map((p) => `${p.id}${p.visible ? 1 : 0}${p.x.toFixed(1)}${p.y.toFixed(1)}`)
          .join("|");
        if (key !== lastKey) {
          lastKey = key;
          onCallout(points);
        }
      }
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      sceneRef.current = null;
      if (ctx.build) disposeGroup(ctx.build.group);
      disposeGroup(grid);
      disposeGroup(shadowMesh);
      printTex.dispose();
      spoutTex.dispose();
      crinkleTex.dispose();
      shadowTex.dispose();
      mats.body.dispose();
      mats.spout.dispose();
      mats.seal.dispose();
      mats.ink.dispose();
      mats.dark.dispose();
      mats.reel.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Format switches rebuild the pouch in place
  useEffect(() => {
    sceneRef.current?.rebuild(activeFormat);
  }, [activeFormat]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const s = stateRef.current;
    s.dragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.lastInteraction = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    const dy = e.clientY - s.lastY;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.targetRotY += dx * 0.008;
    s.targetRotX = clamp(s.targetRotX + dy * 0.006, -0.35, 0.4);
    s.lastInteraction = performance.now();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.lastInteraction = performance.now();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onDoubleClick = () => {
    const s = stateRef.current;
    s.targetRotY = s.baseRotY;
    s.targetRotX = s.baseRotX;
    s.lastInteraction = performance.now();
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDoubleClick={onDoubleClick}
      className={`relative w-full cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
      role="img"
      aria-label="Interactive 3D pouch. Drag to rotate, double-click to reset."
    />
  );
}