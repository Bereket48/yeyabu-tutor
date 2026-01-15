// import { useEffect, useRef, useState } from "react";
// import pdfjsLib from "../../components/pdfworker.js";
// import bookPdf from "../../assets/book.pdf";
// import { Link } from 'react-router-dom';

// export default function Read() {
//   const [pdfDoc, setPdfDoc] = useState(null);
//   const [pageNumber, setPageNumber] = useState(1);
//   const [scale, ] = useState(1);
//   const [baseWidth, setBaseWidth] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [jumpPage, setJumpPage] = useState("");

//   const canvasRef = useRef(null);
//   const containerRef = useRef(null);

//   // Load PDF
//   useEffect(() => {
//     const loadPdf = async () => {
//       try {
//         setLoading(true);
//         const pdf = await pdfjsLib.getDocument(bookPdf).promise;
//         setPdfDoc(pdf);
//         setPageNumber(1);
//       } catch (err) {
//         console.error("Error loading PDF:", err);
//         setError("Failed to load PDF");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadPdf();
//   }, []);

//   // Update container width
//   useEffect(() => {
//     const updateWidth = () => {
//       if (!containerRef.current) return;
//       setBaseWidth(containerRef.current.clientWidth);
//     };
//     updateWidth();
//     window.addEventListener("resize", updateWidth);
//     return () => window.removeEventListener("resize", updateWidth);
//   }, []);

//   // Render PDF page
//   useEffect(() => {
//     if (!pdfDoc || !canvasRef.current || !baseWidth) return;

//     const renderPage = async () => {
//       const page = await pdfDoc.getPage(pageNumber);
//       const canvas = canvasRef.current;
//       const ctx = canvas.getContext("2d");

//       const viewport = page.getViewport({ scale: 1 });
//       const scaleToFit = (baseWidth / viewport.width) * scale;
//       const scaledViewport = page.getViewport({ scale: scaleToFit });

//       canvas.width = scaledViewport.width;
//       canvas.height = scaledViewport.height;

//       await page.render({ canvasContext: ctx, viewport: scaledViewport }).promise;
//     };

//     renderPage();
//   }, [pdfDoc, pageNumber, scale, baseWidth]);

//   const handleJump = () => {
//     const pageNum = parseInt(jumpPage);
//     if (pageNum >= 1 && pageNum <= pdfDoc.numPages) {
//       setPageNumber(pageNum);
//     }
//     setJumpPage(""); // clear input
//   };

//   if (loading) return <div className="flex justify-center items-center h-screen">Loading PDF...</div>;
//   if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-4" ref={containerRef}>
//       {/* Navigation */}
//       <nav className="flex justify-center gap-4 mb-6">
//         <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"><Link to="/">ዋና ገፅ</Link></button>
//         <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"><Link to="/chat">ጠይቅ</Link></button>
//         <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"><Link to="/about">ስለእኛ</Link></button>
//       </nav>

//       <h2 className="text-2xl font-bold mb-4 text-center">📘 PDF Reader</h2>

//       {/* Controls */}
//       <div className="flex flex-wrap justify-center items-center gap-3 mb-4">
//         <button
//           disabled={pageNumber <= 1}
//           onClick={() => setPageNumber(p => p - 1)}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
//         >
//           ◀ Prev
//         </button>
//         <span className="mx-2">
//           Page {pageNumber} / {pdfDoc?.numPages || 0}
//         </span>
//         <button
//           disabled={pdfDoc && pageNumber >= pdfDoc.numPages}
//           onClick={() => setPageNumber(p => p + 1)}
//           className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
//         >
//           Next ▶
//         </button>
//         {/* <button
//           onClick={() => setScale(s => Math.max(0.5, s - 0.2))}
//           className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
//         >
//           Zoom -
//         </button>
//         <button
//           onClick={() => setScale(s => Math.min(3, s + 0.2))}
//           className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
//         >
//           Zoom +
//         </button> */}
//       </div>

//       {/* Jump to page */}
//       <div className="flex justify-center items-center gap-2 mb-6">
//         <input
//           type="number"
//           min={1}
//           max={pdfDoc?.numPages}
//           value={jumpPage}
//           onChange={(e) => setJumpPage(e.target.value)}
//           placeholder="Go to page"
//           className="px-3 py-1 border rounded"
//         />
//         <button
//           onClick={handleJump}
//           className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
//         >
//           Go
//         </button>
//       </div>

//       {/* PDF Canvas */}
//       <div className="overflow-x-auto">
//         <canvas ref={canvasRef} className="border border-gray-300 w-full rounded shadow-sm" />
//       </div>
//     </div>
//   );
// }


import PdfViewer from "../../components/PdfViewer";
import Header from '../../components/Header'
export default function Read() {

  return (
    <div className="app-layout">
      <Header />
      <main className="app-main">
        <section className="reader">
          <PdfViewer />
        </section>
      </main>
    </div>
  );
}