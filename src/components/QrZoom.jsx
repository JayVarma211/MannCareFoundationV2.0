import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Thumbnail QR that opens a larger, scannable copy in a modal.
// Click / tap the thumbnail, the enlarged image, or press Escape to close.
export default function QrZoom({
  src,
  alt = "GPay QR code",
  caption,
  className = "",
  imgClassName = "",
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`Enlarge ${alt}`}
        title="Tap to enlarge"
        className={`inline-flex cursor-zoom-in items-center justify-center overflow-hidden rounded-lg bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-brand focus-visible:ring-offset-2 ${className}`}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-contain ${imgClassName}`} />
      </button>

      {open && createPortal(
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/85 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[380px] rounded-2xl bg-white p-2.5 shadow-2xl sm:max-w-[420px]"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={src} alt={alt} className="mx-auto max-h-[calc(100svh-7rem)] w-auto max-w-full rounded-xl" />
            {caption && (
              <p className="pb-1 pt-2 text-center text-[13px] font-semibold text-ink">{caption}</p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close enlarged QR code"
            className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl text-white hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <i className="fas fa-xmark"></i>
          </button>
        </div>,
        document.body
      )}
    </>
  );
}
