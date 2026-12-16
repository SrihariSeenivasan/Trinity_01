import * as THREE from "three";

export interface SpoutedPouchMaterials {
  film: THREE.Material; // white matte film for the body, seals, spout and cap
  accent: THREE.Material; // dark details: tear notch and degas valve
}

export interface SpoutedPouchBuild {
  group: THREE.Group;
  cap: THREE.Object3D;
  capBase: THREE.Vector3;
  anchors: { "tear-notches"?: THREE.Vector3; "degas-valves"?: THREE.Vector3 };
  yOffset: number;
  footW: number;
  footD: number;
}

/* ---------- Proportions (same world scale as the other pouches) ---------- */

const W = 1.3; // flat width
const H = 1.82; // flat height
const BULGE = 0.12; // fullness at the centre of the face
const BASE_FULL = 0.16; // extra fullness at the base, so the pouch stands
const SIDE_FIN = 0.045; // side seal fin width
const TOP_FIN = 0.05; // top seal fin width
const BASE_DIP = 0.04; // how far the curved base dips at its centre
const WRINKLE = 0.012; // soft film wrinkles
const SPOUT_X = 0.82; // spout position: 0 = centre, 1 = right corner
const SPOUT_TILT = 0.68; // radians the spout leans out to the right

/* ---------- Surface functions ---------- */

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

// Half width at height t (0 = bottom, 1 = top)
const halfWidth = (t: number) => (W / 2) * (0.97 + 0.03 * Math.sin(Math.PI * t));

// Height of the surface. s runs -1..1 across the width, t runs 0..1 bottom to top.
const yAt = (s: number, t: number) => {
  const base = -H / 2 + H * t;
  const dip = BASE_DIP * (1 - s * s) * Math.pow(clamp01(1 - t * 5), 2);
  return base - dip;
};

// Depth of the front face. Zero on the side seals and the top seal.
const frontDepth = (s: number, t: number) => {
  const side = Math.pow(Math.max(0, 1 - s * s), 0.6);
  const top = smoothstep(1.0, 0.985, t);
  const base = BASE_FULL * Math.pow(clamp01(1 - t), 1.6);
  const wrinkle =
    WRINKLE * (0.6 * Math.sin(s * 9 + t * 4.2) + 0.4 * Math.sin(s * 4.7 - t * 8.3));
  return side * top * (BULGE + base + wrinkle);
};

const surfacePoint = (s: number, t: number, face: 1 | -1) =>
  new THREE.Vector3(s * halfWidth(t), yAt(s, t), face * frontDepth(s, t));

/* ---------- Body ---------- */

function buildSurface(NS = 64, NT = 90) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const addVertex = (p: THREE.Vector3, u: number, v: number) => {
    positions.push(p.x, p.y, p.z);
    uvs.push(u, v);
    return positions.length / 3 - 1;
  };

  const front: THREE.Vector3[][] = [];
  const F: number[][] = [];
  const B: number[][] = [];

  for (let i = 0; i <= NS; i++) {
    const s = -1 + (2 * i) / NS;
    const u = (s + 1) / 2;
    front.push([]);
    F.push([]);
    B.push([]);
    for (let j = 0; j <= NT; j++) {
      const t = j / NT;
      const pf = surfacePoint(s, t, 1);
      const pb = surfacePoint(s, t, -1);
      front[i].push(pf);
      F[i].push(addVertex(pf, u, t));
      B[i].push(addVertex(pb, 1 - u, t)); // mirrored so the print reads from behind
    }
  }

  // Surface quads, front and back
  for (let i = 0; i < NS; i++) {
    for (let j = 0; j < NT; j++) {
      const a = F[i][j], b = F[i + 1][j], c = F[i][j + 1], d = F[i + 1][j + 1];
      indices.push(a, b, d, a, d, c);
      const a2 = B[i][j], b2 = B[i + 1][j], c2 = B[i][j + 1], d2 = B[i + 1][j + 1];
      indices.push(a2, d2, b2, a2, c2, d2);
    }
  }

  // Outline, counter-clockwise: bottom, right, top, left
  const loop: [number, number][] = [];
  for (let i = 0; i < NS; i++) loop.push([i, 0]);
  for (let j = 0; j < NT; j++) loop.push([NS, j]);
  for (let i = NS; i > 0; i--) loop.push([i, NT]);
  for (let j = NT; j > 0; j--) loop.push([0, j]);
  const L = loop.length;

  const at = (k: number) => loop[((k % L) + L) % L];
  const pointAt = (k: number) => {
    const [i, j] = at(k);
    return front[i][j];
  };
  const outward = (k: number) => {
    const a = pointAt(k - 1);
    const b = pointAt(k + 1);
    const tx = b.x - a.x;
    const ty = b.y - a.y;
    const len = Math.hypot(tx, ty) || 1;
    return { x: ty / len, y: -tx / len };
  };

  const finPositions: number[] = [];
  const finIndices: number[] = [];

  for (let k = 0; k < L; k++) {
    const [i0, j0] = at(k);
    const [i1, j1] = at(k + 1);
    const a = front[i0][j0];
    const b = front[i1][j1];

    if (a.z < 1e-6 && b.z < 1e-6) {
      // Sealed edge (side or top): a flat fin in the z = 0 plane
      const width = j0 === NT && j1 === NT ? TOP_FIN : SIDE_FIN;
      const na = outward(k);
      const nb = outward(k + 1);
      const q = finPositions.length / 3;
      finPositions.push(
        a.x, a.y, 0,
        b.x, b.y, 0,
        b.x + nb.x * width, b.y + nb.y * width, 0,
        a.x + na.x * width, a.y + na.y * width, 0
      );
      finIndices.push(q, q + 1, q + 2, q, q + 2, q + 3);
    } else {
      // Open edge (the curved base): join front to back
      const f0 = F[i0][j0], f1 = F[i1][j1], b0 = B[i0][j0], b1 = B[i1][j1];
      indices.push(f0, f1, b1, f0, b1, b0);
    }
  }

  const body = new THREE.BufferGeometry();
  body.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  body.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  body.setIndex(indices);
  body.computeVertexNormals();

  const fin = new THREE.BufferGeometry();
  fin.setAttribute("position", new THREE.Float32BufferAttribute(finPositions, 3));
  fin.setIndex(finIndices);
  fin.computeVertexNormals();

  return { body, fin };
}

/* ---------- Spout fitment ---------- */

// A lathe-turned screw spout: flange, neck, collar and a domed cap with threads.
function buildSpout(film: THREE.Material): THREE.Group {
  const v = (r: number, y: number) => new THREE.Vector2(r, y);
  const profile = [
    v(0.0, -0.03),
    v(0.17, -0.03), // flange underside
    v(0.18, -0.005), // flange rim
    v(0.165, 0.02),
    v(0.125, 0.04),
    v(0.112, 0.07), // neck
    v(0.106, 0.2),
    v(0.116, 0.225), // collar
    v(0.118, 0.27),
    v(0.11, 0.3),
    v(0.104, 0.34), // cap
    v(0.11, 0.37),
    v(0.1, 0.385),
    v(0.075, 0.4),
    v(0.04, 0.41),
    v(0.0, 0.412), // domed top
  ];

  const spout = new THREE.Group();
  spout.add(new THREE.Mesh(new THREE.LatheGeometry(profile, 64), film));

  // Thread rings on the cap
  for (const y of [0.29, 0.31, 0.33, 0.35]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.006, 10, 56), film);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    spout.add(ring);
  }

  return spout;
}

/* ---------- Build ---------- */

export function buildSpoutedPouch(m: SpoutedPouchMaterials): SpoutedPouchBuild {
  const group = new THREE.Group();

  const { body, fin } = buildSurface();
  group.add(new THREE.Mesh(body, m.film), new THREE.Mesh(fin, m.film));

  // Spout on the chamfered top-right corner, leaning out and up
  const spout = buildSpout(m.accent);
  const capBase = new THREE.Vector3(halfWidth(1) * SPOUT_X, H / 2 - 0.06, 0);
  spout.position.copy(capBase);
  spout.rotation.z = -SPOUT_TILT;
  group.add(spout);

  // Degas valve on the front, lower middle
  const vp = surfacePoint(-0.3, 0.4, 1);
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.024, 32), m.accent);
  valve.rotation.x = Math.PI / 2;
  valve.position.set(vp.x, vp.y, vp.z + 0.012);
  group.add(valve);

  // Tear notch on the right seal, upper third
  const notchShape = new THREE.Shape();
  notchShape.moveTo(0.012, 0.03);
  notchShape.lineTo(-0.02, 0);
  notchShape.lineTo(0.012, -0.03);
  notchShape.closePath();
  const nx = halfWidth(0.7) + SIDE_FIN * 0.5;
  const ny = yAt(1, 0.7);
  const notch = new THREE.Mesh(new THREE.ShapeGeometry(notchShape), m.accent);
  notch.position.set(nx, ny, 0.004);
  group.add(notch);

  return {
    group,
    cap: spout,
    capBase,
    anchors: {
      "tear-notches": new THREE.Vector3(nx, ny, 0.03),
      "degas-valves": new THREE.Vector3(vp.x, vp.y, vp.z + 0.03),
    },
    yOffset: -0.2,
    footW: W * 1.15,
    footD: 2 * (BULGE + BASE_FULL) + 0.3,
  };
}