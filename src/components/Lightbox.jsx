import { useEffect, useRef } from 'react';

export default function Lightbox({ screenshots, activeIndex, onChangeIndex, onClose }) {
  const dialogRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < screenshots.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };

    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);

    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (!isOpen || screenshots.length <= 1) return;

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % screenshots.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, screenshots.length, onChangeIndex]);

  const current = isOpen ? screenshots[activeIndex] : null;
  const currentNum = isOpen ? String(activeIndex + 1).padStart(2, '0') : '00';
  const totalNum = String(screenshots.length).padStart(2, '0');

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label="Ekran görüntüsü önizleme"
      className="m-auto w-[min(94vw,1200px)] max-h-[92vh] bg-[#0B0C0B] border border-[#262924] p-0 text-[#E8E6DF] rounded-none"
    >
      {current && (
        <>
          <div className="flex items-center justify-between gap-4 border-b border-[#262924] bg-[#161815] px-4 py-3">
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-mono text-xs text-[#A49B74] shrink-0">
                {currentNum} / {totalNum}
              </span>
              <span className="font-mono text-xs text-[#858880] truncate uppercase tracking-wider">
                {current.caption}
              </span>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="border border-[#262924] bg-[#0B0C0B] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#E8E6DF] hover:border-[#A49B74] hover:text-[#A49B74] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74] rounded-none cursor-pointer shrink-0"
            >
              KAPAT [ESC]
            </button>
          </div>

          <div className="flex items-center justify-center bg-[#0B0C0B] p-2 sm:p-4 overflow-hidden">
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[74vh] w-auto max-w-full object-contain rounded-none"
            />
          </div>

          {screenshots.length > 1 && (
            <div className="flex items-center justify-between border-t border-[#262924] bg-[#161815] px-4 py-2.5">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length)
                }
                className="border border-[#262924] bg-[#0B0C0B] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#E8E6DF] hover:border-[#A49B74] hover:text-[#A49B74] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74] rounded-none cursor-pointer"
              >
                &larr; ÖNCEKİ
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % screenshots.length)}
                className="border border-[#262924] bg-[#0B0C0B] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#E8E6DF] hover:border-[#A49B74] hover:text-[#A49B74] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#A49B74] rounded-none cursor-pointer"
              >
                SONRAKİ &rarr;
              </button>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
