"use client";

import { useState } from "react";
import type { Certificate } from "@/data/content";
import PdfModal from "./PdfModal";

export default function CertificateList({ items }: { items: Certificate[] }) {
  const [active, setActive] = useState<Certificate | null>(null);

  return (
    <>
      <ul className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {items.map((c) => (
          <li
            key={c.title}
            className="flex items-center justify-between gap-4 py-4 first:pt-0"
          >
            <div className="min-w-0">
              <p className="font-medium">{c.title}</p>
              <p className="text-sm text-neutral-500">
                {c.issuer} · {c.year}
              </p>
            </div>
            <button
              onClick={() => setActive(c)}
              className="shrink-0 rounded-full border border-neutral-300 px-4 py-1.5 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
            >
              Preview
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <PdfModal
          title={active.title}
          subtitle={`${active.issuer} · ${active.year}`}
          file={active.file}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}