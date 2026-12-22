"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const hideDot = () => {
    document.documentElement.dataset.overPdf = "true";
};
const showDot = () => {
    delete document.documentElement.dataset.overPdf;
};

const corners = [
    { d: "M2 6V2h4", x: 1, y: 1 },
    { d: "M10 2h4v4", x: -1, y: 1 },
    { d: "M14 10v4h-4", x: -1, y: -1 },
    { d: "M6 14H2v-4", x: 1, y: -1 },
];

type Props = {
    title: string;
    subtitle?: string;
    file: string;
    onClose: () => void;
};

export default function PdfModal({ title, subtitle, file, onClose }: Props) {
    const [full, setFull] = useState(false);
    const [resizing, setResizing] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const toggleFull = useCallback(() => {
        setResizing(true);
        setFull((v) => !v);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setResizing(false), 550);
    }, []);

    useEffect(() => () => clearTimeout(timer.current), []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key.toLowerCase() === "f") toggleFull();
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [onClose, toggleFull]);

    useEffect(() => showDot, []);

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={onClose}
            className={`fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-md transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${full ? "p-0" : "p-3 sm:p-6"
                }`}
        >
            <div
                data-native-cursor
                onClick={(e) => e.stopPropagation()}
                className={`flex w-full animate-fade-up cursor-auto flex-col overflow-hidden border border-neutral-200 bg-white shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-neutral-800 dark:bg-neutral-950 ${full ? "h-dvh max-w-[100vw] rounded-none" : "h-[85vh] max-w-4xl rounded-2xl"
                    }`}
            >
                <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3 dark:border-neutral-800">
                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{title}</p>
                        {subtitle && (
                            <p className="truncate text-xs text-neutral-500">{subtitle}</p>
                        )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        <a
                            href={file}
                            download
                            className="cursor-pointer rounded-full border border-neutral-300 px-3 py-1 text-xs font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
                        >
                            Download
                        </a>
                        <button
                            onClick={toggleFull}
                            aria-label={full ? "Exit full screen" : "Full screen"}
                            title={full ? "Exit full screen (F)" : "Full screen (F)"}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-300 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
                        >
                            <svg
                                viewBox="0 0 16 16"
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden
                            >
                                {corners.map((c) => (
                                    <path
                                        key={c.d}
                                        d={c.d}
                                        style={{
                                            transformBox: "fill-box",
                                            transformOrigin: "center",
                                            transform: full
                                                ? `translate(${c.x}px, ${c.y}px) rotate(180deg)`
                                                : "none",
                                            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                                        }}
                                    />
                                ))}
                            </svg>
                        </button>
                        <button
                            onClick={onClose}
                            aria-label="Close"
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-300 text-sm transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
                        >
                            ✕
                        </button>
                    </div>
                </div>
                <iframe
                    src={`${file}#toolbar=0&navpanes=0`}
                    title={title}
                    onMouseEnter={hideDot}
                    onMouseLeave={showDot}
                    className={`h-full w-full ${resizing
                        ? "opacity-0 transition-none"
                        : "opacity-100 transition-opacity duration-300"
                        }`}
                />
            </div>
        </div>,
        document.body
    );
}