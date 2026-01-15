import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export default function PdfViewer({ onCapture }) {
  const [pdf, setPdf] = useState(null);
  const [scale, setScale] = useState(1.4);
  const [numPages, setNumPages] = useState(0);

  const canvasRefs = useRef({});
  const overlayRefs = useRef({});
  const startRef = useRef(null);

  // Load PDF once
  useEffect(() => {
    async function load() {
      const loadedPdf = await pdfjsLib.getDocument("/grade5-math.pdf").promise;
      setPdf(loadedPdf);
      setNumPages(loadedPdf.numPages);
    }
    load();
  }, []);

  // Render pages whenever scale changes
  useEffect(() => {
    if (!pdf) return;

    async function renderPages() {
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });

        const canvas = canvasRefs.current[i];
        if (!canvas) continue;

        const ctx = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: ctx, viewport }).promise;

        // Set overlay size
        const overlay = overlayRefs.current[i];
        if (overlay) {
          overlay.width = viewport.width;
          overlay.height = viewport.height;
        }
      }
    }

    renderPages();
  }, [pdf, scale]);

  function onMouseDown(e, page) {
    const rect = e.target.getBoundingClientRect();
    startRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      canvas: e.target,
      overlay: overlayRefs.current[page],
      page,
    };
  }

  function onMouseMove(e) {
    const start = startRef.current;
    if (!start) return;

    const rect = start.canvas.getBoundingClientRect();
    const overlay = start.overlay;
    if (!overlay) return;

    const ctx = overlay.getContext("2d");
    ctx.clearRect(0, 0, overlay.width, overlay.height);

    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    const x = Math.min(start.x, currentX);
    const y = Math.min(start.y, currentY);
    const w = Math.abs(currentX - start.x);
    const h = Math.abs(currentY - start.y);

    // Draw selection rectangle
    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.setLineDash([6]);
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = "rgba(255,0,0,0.2)";
    ctx.fillRect(x, y, w, h);
  }

  function onMouseUp(e) {
    const start = startRef.current;
    if (!start) return;

    const rect = start.canvas.getBoundingClientRect();
    const endX = e.clientX - rect.left;
    const endY = e.clientY - rect.top;

    const w = endX - start.x;
    const h = endY - start.y;

    if (Math.abs(w) < 5 || Math.abs(h) < 5) {
      // Clear overlay
      const ctx = start.overlay?.getContext("2d");
      ctx?.clearRect(0, 0, start.overlay.width, start.overlay.height);
      startRef.current = null;
      return;
    }

    const cropCanvas = document.createElement("canvas");
    cropCanvas.width = Math.abs(w);
    cropCanvas.height = Math.abs(h);

    const ctx = cropCanvas.getContext("2d");
    ctx.drawImage(
      start.canvas,
      start.x,
      start.y,
      w,
      h,
      0,
      0,
      Math.abs(w),
      Math.abs(h)
    );

    cropCanvas.toBlob((blob) => {
      onCapture(blob, start.page);
    });

    // Clear overlay
    const overlayCtx = start.overlay?.getContext("2d");
    overlayCtx?.clearRect(0, 0, start.overlay.width, start.overlay.height);

    startRef.current = null;
  }

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Zoom Controls */}
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <button onClick={() => setScale((s) => s - 0.2)}>➖</button>
        <span style={{ margin: "0 10px" }}>{Math.round(scale * 100)}%</span>
        <button onClick={() => setScale((s) => s + 0.2)}>➕</button>
      </div>

      {/* Scrollable PDF */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          border: "1px solid #e5e7eb",
          padding: 10,
        }}
      >
        {Array.from({ length: numPages }, (_, i) => (
          <div key={i} style={{ marginBottom: 20, position: "relative" }}>
            <div
              style={{
                textAlign: "center",
                fontSize: 12,
                color: "#6b7280",
                marginBottom: 4,
              }}
            >
              Page {i + 1}
            </div>

            {/* PDF Canvas */}
            <canvas
              ref={(el) => (canvasRefs.current[i + 1] = el)}
              style={{
                display: "block",
                margin: "0 auto",
                cursor: "crosshair",
              }}
              onMouseDown={(e) => onMouseDown(e, i + 1)}
              onMouseUp={onMouseUp}
              onMouseMove={onMouseMove}
            />

            {/* Overlay for live selection */}
            <canvas
              ref={(el) => (overlayRefs.current[i + 1] = el)}
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: "translateX(-50%)",
                pointerEvents: "none",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
