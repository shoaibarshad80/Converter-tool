"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FolderOpen, Files, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Dropzone — shared drop/paste/click intake used by the hero and workspace.
 * The whole area is one real <button> (keyboard + paste + drag aware); the
 * "Choose files" pill inside is a styled span, so no nested-button markup.
 * Active state: brighter purple border + light purple tint + gentle icon
 * float (reduced-motion aware).
 */
export function Dropzone({
  accept,
  multiple = true,
  onFiles,
  title = "Drop files here",
  subtitle = "or browse files from your device",
  hint,
  formats,
  maxFiles,
  compact = false,
  className,
}: {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  title?: string;
  subtitle?: React.ReactNode;
  hint?: React.ReactNode;
  /** honest format badges, e.g. ["DOCX"] — shown under the subtitle */
  formats?: string[];
  /** honest per-tool file limit, e.g. 10 — renders "Up to 10 files" */
  maxFiles?: number;
  compact?: boolean;
  className?: string;
}) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const reduce = useReducedMotion();

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      const list = Array.from(e.dataTransfer.files || []);
      if (list.length) onFiles(list);
    },
    [onFiles]
  );

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const list = Array.from(e.clipboardData?.files || []);
      if (list.length) onFiles(list);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [onFiles]);

  return (
    <motion.div
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      onDragEnter={(e) => {
        e.preventDefault();
        dragDepth.current++;
        setDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        dragDepth.current--;
        if (dragDepth.current <= 0) setDragging(false);
      }}
      className={cn("relative", className)}
    >
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label={`${title} — ${subtitle}`}
        className={cn(
          "group block w-full cursor-pointer rounded-card border-2 border-dashed text-center outline-none transition-all duration-200",
          "border-primary/35 bg-surface-1/50",
          "hover:border-primary/60 hover:bg-primary/[0.03] hover:shadow-md",
          "focus-visible:ring-2 focus-visible:ring-ring",
          compact ? "p-2.5 sm:p-5" : "px-6 py-10 sm:px-10 sm:py-12",
          dragging &&
            "border-primary bg-primary/[0.06] shadow-glow hover:border-primary hover:bg-primary/[0.06]"
        )}
      >
        {compact ? (
          /* compact: horizontal row on ≥sm — icon | text | hint */
          <motion.div
            animate={
              dragging && !reduce
                ? { y: [0, -6, 0], scale: 1.05 }
                : { y: 0, scale: 1 }
            }
            transition={
              dragging && !reduce
                ? { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-4"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-gradient-brand shadow-glow transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
              <UploadCloud className="size-5 text-white" />
            </span>
            <span className="text-center sm:min-w-0 sm:text-left">
              <p className="text-[15px] font-semibold leading-tight">
                {dragging ? "Drop them right here" : title}
              </p>
              <p className="mt-1 text-caption text-fg-muted">{subtitle}</p>
            </span>
            {hint && <div className="sm:ml-auto sm:shrink-0">{hint}</div>}
          </motion.div>
        ) : (
          <>
            <motion.div
              animate={
                dragging && !reduce
                  ? { y: [0, -6, 0], scale: 1.05 }
                  : { y: 0, scale: 1 }
              }
              transition={
                dragging && !reduce
                  ? { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
                  : { duration: 0.2 }
              }
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-card bg-gradient-brand shadow-glow transition-transform duration-200 group-hover:scale-105"
            >
              <UploadCloud className="size-7 text-white" />
            </motion.div>
            <p className="text-base font-bold tracking-heading sm:text-[17px]">
              {dragging ? "Drop them right here" : title}
            </p>
            <p className="mt-1.5 text-sm text-fg-muted">{subtitle}</p>
            <span
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-control bg-gradient-brand px-5 text-sm font-semibold text-white shadow-glow transition-all duration-200 group-hover:brightness-[1.06] group-active:scale-[0.98] sm:h-11"
              aria-hidden="true"
            >
              <FolderOpen className="size-4" />
              Choose files
            </span>
            {(formats || (maxFiles && maxFiles > 1)) && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
                {formats?.map((f) => (
                  <span
                    key={f}
                    className="rounded-chip border border-primary/25 bg-primary/[0.06] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide text-primary"
                  >
                    {f}
                  </span>
                ))}
                {maxFiles && maxFiles > 1 && (
                  <span className="inline-flex items-center gap-1 rounded-chip border border-border bg-surface-2 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide text-fg-muted">
                    <Files className="size-3" aria-hidden="true" />
                    up to {maxFiles} files
                  </span>
                )}
              </div>
            )}
            {hint && <div className="mt-3 text-micro text-fg-faint">{hint}</div>}
          </>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple={multiple}
        className="hidden"
        accept={accept}
        onChange={(e) => {
          const list = Array.from(e.target.files || []);
          if (list.length) onFiles(list);
          e.target.value = "";
        }}
      />
    </motion.div>
  );
}
