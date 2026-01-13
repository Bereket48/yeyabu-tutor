import { Document, Page, pdfjs } from "react-pdf";
import { Link } from "react-router-dom";
import book from "../../assets/book.pdf";

// Fix worker loading for Vite
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

const Read = () => {
  return (
    <div className="relative min-h-screen bg-neutral-900 text-white">

      {/* Navigation */}
      <div className="fixed top-4 right-4 z-10 flex gap-2 text-xs">
        <Link to="/" className="px-3 py-1 rounded-full bg-black/60">Home</Link>
        <Link to="/chat" className="px-3 py-1 rounded-full bg-black/60">Chat</Link>
        <Link to="/about" className="px-3 py-1 rounded-full bg-black/60">About</Link>
      </div>

      {/* PDF */}
      <div className="flex justify-center pt-16">
        <Document file={book}>
          <Page pageNumber={1} width={window.innerWidth * 0.9} />
        </Document>
      </div>

    </div>
  );
};

export default Read;
