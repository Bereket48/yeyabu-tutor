import { Document, Page } from "react-pdf";
import { pdfjs } from "react-pdf";
import html2canvas from "html2canvas";
import bookPdf from "../../assets/book.pdf";
import { useRef, useState, useEffect } from "react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PdfModal = ({ isOpen, onClose, onSnap }) => {
  const pdfContainerRef = useRef(null);
  const [pdfPage, setPdfPage] = useState(1);
  const [numPages, setNumPages] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setPdfPage(1);
      setIsLoading(true);
    }
  }, [isOpen]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setIsLoading(false);
  };

  const snapPdfView = async () => {
    const container = pdfContainerRef.current;
    if (!container) return;

    try {
      // Wait a bit to ensure PDF is fully rendered
      await new Promise(resolve => setTimeout(resolve, 300));

      const canvas = await html2canvas(container, {
        scale: window.devicePixelRatio || 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        // Important: Capture the PDF canvas specifically
        onclone: (documentClone, element) => {
          // Ensure all PDF canvases are visible and rendered
          const canvases = element.getElementsByTagName('canvas');
          for (let canvas of canvases) {
            canvas.style.display = 'block';
          }
        }
      });

      canvas.toBlob((blob) => {
        if (!blob) {
          console.error("Failed to create blob from canvas");
          return;
        }
        const file = new File([blob], "pdf-snap.png", { type: "image/png" });
        onSnap(file);
        onClose();
      }, 'image/png', 1.0);
    } catch (error) {
      console.error("Error capturing PDF:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-[90%] h-[90%] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-scaleIn">
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">📘 መጽሐፍ ይመልከቱ</h2>
          <button 
            onClick={onClose} 
            className="text-xl font-bold hover:bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* PDF VIEW */}
        <div
          ref={pdfContainerRef}
          className="flex-1 overflow-auto flex flex-col items-center bg-gray-100 p-4 md:p-6"
        >
          {isLoading && (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">PDF ን እየጫነ ነው...</span>
            </div>
          )}
          
          <Document
            file={bookPdf}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(error) => {
              console.error("PDF load error:", error);
              setIsLoading(false);
            }}
            loading={null}
            className="max-w-full"
          >
            <Page
              key={`page_${pdfPage}`} // Important: Force re-render on page change
              pageNumber={pdfPage}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              scale={1.4}
              className="shadow-lg rounded"
              width={Math.min(800, window.innerWidth - 100)}
              loading={null}
            />
          </Document>
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between px-6 py-4 border-t bg-white">
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => setPdfPage((p) => Math.max(1, p - 1))}
                disabled={pdfPage <= 1 || isLoading}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                ◀
              </button>
              <button
                onClick={() => setPdfPage((p) => Math.min(numPages || p, p + 1))}
                disabled={(numPages && pdfPage >= numPages) || isLoading}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                ▶
              </button>
            </div>
            <span className="text-sm text-gray-600">
              ገጽ {pdfPage} {numPages && `/ ${numPages}`}
            </span>
          </div>

          <button
            onClick={snapPdfView}
            disabled={isLoading}
            className="px-6 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                በመጫን ላይ...
              </>
            ) : (
              <>
                📸 Snap & Send
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PdfModal;