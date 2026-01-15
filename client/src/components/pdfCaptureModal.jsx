import React, { useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import html2canvas from "html2canvas";

/* =====================================================
   ✅ STABLE WORKER (CDN – NO VITE ISSUES)
===================================================== */
pdfjs.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

/* =====================================================
   PDF FILE (PUBLIC FOLDER)
===================================================== */
const PDF_FILE = "/grade5-math.pdf";

const PdfCaptureModal = ({ open, onClose, onCapture }) => {
  const pageRef = useRef(null);

  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.3);
  const [rect, setRect] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [start, setStart] = useState(null);
  const [ocrEnabled, setOcrEnabled] = useState(true);
  const [error, setError] = useState(null);

  if (!open) return null;

  /* ---------------- PDF LOAD ---------------- */
  const onLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setError(null);
  };

  const onLoadError = (err) => {
    console.error("PDF ERROR:", err);
    setError("PDF መጫን አልተሳካም");
  };

  /* ---------------- ZOOM ---------------- */
  const onWheel = (e) => {
    e.preventDefault();
    setScale((s) =>
      Math.min(2.5, Math.max(0.8, s + (e.deltaY < 0 ? 0.1 : -0.1)))
    );
  };

  /* ---------------- DRAG SELECT ---------------- */
  const onMouseDown = (e) => {
    const box = pageRef.current.getBoundingClientRect();
    setDragging(true);
    setStart({
      x: e.clientX - box.left,
      y: e.clientY - box.top,
    });
    setRect(null);
  };

  const onMouseMove = (e) => {
    if (!dragging || !start) return;
    const box = pageRef.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    setRect({
      x: Math.min(start.x, x),
      y: Math.min(start.y, y),
      w: Math.abs(x - start.x),
      h: Math.abs(y - start.y),
    });
  };

  const onMouseUp = () => setDragging(false);

  /* ---------------- CAPTURE ---------------- */
  const capture = async () => {
    if (!rect) return;

    const canvas = await html2canvas(pageRef.current, { scale: 2 });
    const crop = document.createElement("canvas");

    crop.width = rect.w * 2;
    crop.height = rect.h * 2;

    crop
      .getContext("2d")
      .drawImage(
        canvas,
        rect.x * 2,
        rect.y * 2,
        rect.w * 2,
        rect.h * 2,
        0,
        0,
        rect.w * 2,
        rect.h * 2
      );

    crop.toBlob((blob) => {
      onCapture(blob, ocrEnabled);
      onClose();
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
      <div className="bg-white w-[95%] h-[95%] rounded-xl flex flex-col">
        {/* HEADER */}
        <div className="flex justify-between px-4 py-2 border-b">
          <strong>📘 PDF Snippet Capture</strong>
          <button onClick={onClose}>✕</button>
        </div>

        {/* BODY */}
        <div
          onWheel={onWheel}
          className="flex-1 overflow-auto bg-gray-100 flex justify-center p-4"
        >
          {error ? (
            <div className="text-red-600 font-semibold mt-20">{error}</div>
          ) : (
            <div
              ref={pageRef}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              className="relative cursor-crosshair"
            >
              <Document
                file={PDF_FILE}
                onLoadSuccess={onLoadSuccess}
                onLoadError={onLoadError}
                loading="📄 PDF በመጫን ላይ..."
              >
                <Page pageNumber={pageNumber} scale={scale} />
              </Document>

              {rect && (
                <div
                  className="absolute border-2 border-blue-600 bg-blue-300/30"
                  style={{
                    left: rect.x,
                    top: rect.y,
                    width: rect.w,
                    height: rect.h,
                  }}
                />
              )}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="border-t p-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={() => setPageNumber((p) => Math.max(1, p - 1))}>
              ◀
            </button>
            <span>
              {pageNumber}/{numPages || "-"}
            </span>
            <button
              onClick={() =>
                setPageNumber((p) => Math.min(numPages || p, p + 1))
              }
            >
              ▶
            </button>

            <span>OCR</span>
            <button
              onClick={() => setOcrEnabled(!ocrEnabled)}
              className={`w-12 h-6 rounded-full ${
                ocrEnabled ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`h-5 w-5 bg-white rounded-full transform ${
                  ocrEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          <button
            onClick={capture}
            disabled={!rect}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            📸 Capture
          </button>
        </div>
      </div>
    </div>
  );
};

export default PdfCaptureModal;
