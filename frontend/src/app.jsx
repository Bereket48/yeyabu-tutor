import React, { useRef } from "react";
import Tutor from "./components/Tutor";
import PdfViewer from "./components/PdfViewer";

export default function App() {
  const tutorRef = useRef();

  // Called when user selects part of the PDF
  function handlePdfCapture(blob, pageNumber) {
    if (tutorRef.current) {
      tutorRef.current.receivePdfCapture(blob, pageNumber);
    }
  }

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>AI የ5ኛ ክፍል የሂሳብ አጋዥ</h1>
      </header>

      <main className="app-main">
        <section className="pdf-panel">
          <PdfViewer onCapture={handlePdfCapture} />
        </section>

        <section className="tutor-panel">
          <Tutor ref={tutorRef} />
        </section>
      </main>
    </div>
  );
}
