import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, X } from "lucide-react";

type PdfPreviewDialogProps = {
  open: boolean;
  onClose: () => void;
  src: string;
  title: string;
  subtitle?: string;
  downloadName?: string;
  fitPage?: boolean;
};

export default function PdfPreviewDialog({ open, onClose, src, title, subtitle, downloadName, fitPage }: PdfPreviewDialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const fileName = downloadName ?? src.split("/").pop() ?? "dokumen.pdf";

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-dialog-title"
      data-testid="dialog-pdf"
    >
      <button type="button" aria-label="Tutup pratinjau" onClick={onClose} className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm" />
      <div className="relative flex h-[92vh] w-full max-w-6xl flex-col border border-foreground/10 glass-strong shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-4 md:px-6">
          <div className="min-w-0">
            <h2 id="pdf-dialog-title" className="font-serif text-lg font-semibold tracking-tight text-foreground">{title}</h2>
            {subtitle && <p className="mt-1 text-xs leading-5 text-muted-foreground">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
            aria-label="Tutup pratinjau"
            data-testid="button-close-pdf"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 bg-card/40 p-2 md:p-3">
          <iframe
            src={`${src}#view=${fitPage ? "Fit" : "FitH"}&navpanes=0`}
            title={`Pratinjau ${title}`}
            className="h-full w-full border border-border bg-background"
            data-testid="embed-pdf"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 md:px-6">
          <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-foreground">
            <ExternalLink size={14} aria-hidden="true" /> Buka di tab baru
          </a>
          <a href={src} download={fileName} className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground" data-testid="link-download-pdf">
            <Download size={14} aria-hidden="true" /> Unduh PDF
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
