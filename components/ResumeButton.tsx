"use client";

import { useState } from "react";
import PdfModal from "./PdfModal";

export default function ResumeButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
      >
        View resume
      </button>
      {open && (
        <PdfModal
          title="Resume"
          file="/resume.pdf"
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}