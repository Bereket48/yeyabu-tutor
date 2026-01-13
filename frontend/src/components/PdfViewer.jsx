import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// Set your actual first page number in the book here
const PDF_FIRST_VISIBLE_PAGE = 9;

export default function PdfViewer({ onCapture }) {
  const [pdf, setPdf] = useState(null);
  const [scale, setScale] = useState(1.5);
  const [numPages, setNumPages] = useState(0);

  const canvasRefs = useRef({});
  const containerRef = useRef(null);

  // Selection state
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [currentPos, setCurrentPos] = useState({ x: 0, y: 0 });
  const selectedPageRef = useRef(null);

  // Load PDF
  useEffect(() => {
    async function loadPdf() {
      const loadedPdf = await pdfjsLib.getDocument("/grade5-math.pdf").promise;
      setPdf(loadedPdf);
      setNumPages(loadedPdf.numPages);
    }
    loadPdf();
  }, []);

  // Render pages
  useEffect(() => {
    if (!pdf) return;

    async function renderPages() {
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });

        const canvas = canvasRefs.current[i];
        if (!canvas) continue;

        const ctx = canvas.getContext("2d");

        // High DPI support
        const dpr = window.devicePixelRatio || 1;
        canvas.width = viewport.width * dpr;
        canvas.height = viewport.height * dpr;
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        await page.render({ canvasContext: ctx, viewport }).promise;
      }
    }

    renderPages();
  }, [pdf, scale]);

  // Mouse events
  const handleMouseDown = (e, pageIndex) => {
    const rect = e.target.getBoundingClientRect();
    setStartPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setCurrentPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    selectedPageRef.current = pageIndex;
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !selectedPageRef.current) return;
    const canvas = canvasRefs.current[selectedPageRef.current];
    const rect = canvas.getBoundingClientRect();
    setCurrentPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseUp = () => {
    if (!isDragging || !selectedPageRef.current) return;

    const startX = Math.min(startPos.x, currentPos.x);
    const startY = Math.min(startPos.y, currentPos.y);
    const width = Math.abs(currentPos.x - startPos.x);
    const height = Math.abs(currentPos.y - startPos.y);

    if (width < 5 || height < 5) {
      setIsDragging(false);
      return;
    }

    const canvas = canvasRefs.current[selectedPageRef.current];
    const cropCanvas = document.createElement("canvas");
    cropCanvas.width = width;
    cropCanvas.height = height;
    const ctx = cropCanvas.getContext("2d");
    ctx.drawImage(canvas, startX, startY, width, height, 0, 0, width, height);

    // Map actual PDF page to logical page (first visible = 1)
    const logicalPageNumber =
      selectedPageRef.current - (PDF_FIRST_VISIBLE_PAGE - 1);

    cropCanvas.toBlob((blob) => {
      if (onCapture) onCapture(blob, logicalPageNumber);
    });

    setIsDragging(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Zoom controls */}
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <button onClick={() => setScale((s) => Math.max(s - 0.2, 0.2))}>
          ➖
        </button>
        <span style={{ margin: "0 10px" }}>{Math.round(scale * 100)}%</span>
        <button onClick={() => setScale((s) => s + 0.2)}>➕</button>
      </div>

      {/* PDF container */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden", // ✅ FORCE remove bottom scrollbar
          border: "1px solid #ccc",
          padding: 10,
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {Array.from({ length: numPages }, (_, i) => {
          const pageIndex = i + 1; // actual PDF page number
          return (
            <div key={i} style={{ marginBottom: 20, position: "relative" }}>
              <canvas
                ref={(el) => (canvasRefs.current[pageIndex] = el)}
                style={{
                  display: "block",
                  margin: "0 auto",
                  cursor: "crosshair",
                  maxWidth: "100%", // ✅ responsive canvas
                  height: "auto",
                }}
                onMouseDown={(e) => handleMouseDown(e, pageIndex)}
              />

              {/* Selection box */}
              {isDragging && selectedPageRef.current === pageIndex && (
                <div
                  style={{
                    position: "absolute",
                    border: "2px dashed red",
                    left: Math.min(startPos.x, currentPos.x),
                    top: Math.min(startPos.y, currentPos.y),
                    width: Math.abs(currentPos.x - startPos.x),
                    height: Math.abs(currentPos.y - startPos.y),
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
