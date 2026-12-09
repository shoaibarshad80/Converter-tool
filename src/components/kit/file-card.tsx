"use client";

import { CheckCircle2, FileText, Image as ImageIcon, Trash2 } from "lucide-react";
import { formatBytes } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * FileCard — one queued file: kind-aware document icon, name, honest size,
 * "Ready" status (files stay local until Run) and a trash remove action.
 */
export function FileCard({
  name,
  size,
  kind = "pdf",
  onRemove,
  className,
}: {
  name: string;
  size: number;
  /** drives the document icon tint — matches the tool's input family */
  kind?: "pdf" | "docx" | "image";
  onRemove: () => void;
  className?: string;
}) {
  const Icon = kind === "image" ? ImageIcon : FileText;
  /* convert family (docx/image) = blue, pdf = indigo — both from tokens */
  const tint =
    kind === "pdf"
      ? { background: "var(--cat-core-tint)", color: "var(--cat-core)" }
      : { background: "var(--cat-convert-tint)", color: "var(--cat-convert)" };

  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-control border border-border bg-background p-3 transition-all duration-150 hover:border-primary/40 hover:shadow-xs",
        className
      )}
    >
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-[10px]"
        style={tint}
        aria-hidden="true"
      >
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold">{name}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-micro text-fg-muted">
          {formatBytes(size)}
          <span aria-hidden="true">·</span>
          <CheckCircle2 className="size-3 shrink-0 text-success" aria-hidden="true" />
          Ready
        </span>
      </span>
      <button
        onClick={onRemove}
        className="flex size-8 shrink-0 items-center justify-center rounded-[10px] text-fg-muted outline-none transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Remove ${name}`}
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
