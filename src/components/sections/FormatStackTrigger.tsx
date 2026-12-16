"use client";

import { useState } from "react";
import { FormatViewerModal } from "./FormatViewerModal";

export default function FormatStackTrigger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700"
      >
        Explore formats in 3D
      </button>
      <FormatViewerModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}