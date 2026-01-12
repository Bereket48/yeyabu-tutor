//Version-ONE- - sending ***simple hardcoded text*** to be treated as hypothetical Bedrock output by node server and return TTS audio back here.
//************************************************************ */
//************************************************************ */
// // client/src/App.jsx
// import { useState } from "react";

// export default function App() {
//   const [loading, setLoading] = useState(false);

//   const readText = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:3001/generate-speech", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           text: "11 ዛሬ በዳዊት ከተማ መድኃኒት እርሱም ክርስቶስ ጌታ የሆነ ተወልዶላችኋልና። 14 ክብር ለእግዚአብሔር በአርያም ይሁን ሰላምም በምድር ለሰውም በጎ ፈቃድ፡ አሉ።", // Hypothetical Bedrock output
//         }),
//       });

//       if (!res.ok) throw new Error("TTS request failed");

//       const blob = await res.blob();
//       const audioUrl = URL.createObjectURL(blob);
//       new Audio(audioUrl).play();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to generate speech");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "2rem" }}>
{
  /* <h2>Hardcoded text-to-Speech (Hypothetical 1)</h2>; */
}
//       <button onClick={readText} disabled={loading}>
//         {loading ? "Generating..." : "Read Bedrock Text"}
//       </button>
//     </div>
//   );
// }
//Version-TWO- - sending ***any text prompt*** to be treated as hypothetical Bedrock output by node server and return TTS audio back here.
//************************************************************ */
//************************************************************ */
// import { useState } from "react";

// export default function App() {
//   const [prompt, setPrompt] = useState(""); // start empty
//   const [loading, setLoading] = useState(false);

//   const readText = async () => {
//     if (!prompt.trim()) {
//       alert("Please enter some text to read.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:3001/generate-speech", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ prompt }),
//       });

//       if (!res.ok) throw new Error("TTS request failed");

//       const blob = await res.blob();
//       const audioUrl = URL.createObjectURL(blob);
//       new Audio(audioUrl).play();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to generate speech");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "2rem" }}>
//       <h2>Text prompt-to-Speech (Hypothetical 2)</h2>
//       <textarea
//         rows={6}
//         style={{ width: "100%", marginBottom: "1rem" }}
//         placeholder="Type your text here..."
//         value={prompt}
//         onChange={(e) => setPrompt(e.target.value)}
//       />
//       <button onClick={readText} disabled={loading}>
//         {loading ? "Generating..." : "Read Text"}
//       </button>
//     </div>
//   );
// }
//Version-THREE- - Pipeline for cost effective OCR- - image-->[tesseract on text + Vision Ai on maths]=>structured data-->Bedrock-->TTS. But this won't be a choice because Tesseract is weak on handwritten Amharic.
//************************************************************ */
//************************************************************ */
// import { useState } from "react";
// export default function App() {
//   const [hintsText, setHintsText] = useState("");
//   const [audioSrc, setAudioSrc] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setLoading(true);
//     setHintsText("");
//     setAudioSrc(null);

//     try {
//       const formData = new FormData();
//       formData.append("image", file);

//       const res = await fetch("/api/process-question", {
//         method: "POST",
//         body: formData,
//       });

//       if (!res.ok) {
//         throw new Error("Failed to process image");
//       }

//       const data = await res.json(); // Everything being received from server (hints text + audio in base64)

//       // Set hints text
//       setHintsText(data.text);

//       // Set audio source for playback
//       setAudioSrc(`data:audio/wav;base64,${data.audio}`);

//       // Automatically play audio
//       if (data.audio) {
//         const audio = new Audio(`data:audio/wav;base64,${data.audio}`);
//         audio.play();
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error processing image: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
//       <h1>Amharic OCR + Math Hints + TTS</h1>
//       <input type="file" accept="image/*" onChange={handleUpload} />

//       {loading && <p>Processing image, please wait...</p>}

//       {hintsText && (
//         <div style={{ marginTop: "20px" }}>
//           <h2>Step-by-Step Hints:</h2>
//           <pre
//             style={{
//               background: "#f5f5f5",
//               padding: "10px",
//               borderRadius: "6px",
//             }}
//           >
//             {hintsText}
//           </pre>

//           {audioSrc && (
//             <div style={{ marginTop: "10px" }}>
//               <button
//                 onClick={() => {
//                   const audio = new Audio(audioSrc);
//                   audio.play();
//                 }}
//               >
//                 Play Audio
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
//Version-FOUR- - The above implementation but with streaming audio playback. Audio starts playing immediately while the backend is still generating it. I’ll give you an end-to-end Node + React example. We’ll use Server-Sent Events (SSE) to stream audio chunks from Node to React. Likewise this won't be a choice because Tesseract is weak on handwritten Amharic.
//************************************************************ */
//************************************************************ */
// import { useState, useRef } from "react";

// export default function App() {
//   const [hintsText, setHintsText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const audioRef = useRef(null);
//   const audioChunksRef = useRef([]);

//   const handleUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setLoading(true);
//     setHintsText("");
//     audioChunksRef.current = [];

//     const formData = new FormData();
//     formData.append("image", file);

//     const eventSource = new EventSourcePolyfill("/api/process-question-stream", {
//       method: "POST",
//       body: formData,
//     });

//     // Receive chunks
//     eventSource.onmessage = (event) => {
//       const chunkBase64 = event.data;
//       const chunkBytes = Uint8Array.from(atob(chunkBase64), (c) => c.charCodeAt(0));
//       audioChunksRef.current.push(chunkBytes);
//     };

//     // Stream finished
//     eventSource.addEventListener("done", () => {
//       const fullAudio = new Uint8Array(audioChunksRef.current.flat());
//       const blob = new Blob([fullAudio.buffer], { type: "audio/wav" });
//       const url = URL.createObjectURL(blob);

//       if (audioRef.current) {
//         audioRef.current.src = url;
//         audioRef.current.play();
//       }

//       setLoading(false);
//       eventSource.close();
//     });
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Amharic OCR + Step Hints + Streaming TTS</h1>
//       <input type="file" accept="image/*" onChange={handleUpload} />
//       {loading && <p>Processing image and streaming audio…</p>}
//       <pre>{hintsText}</pre>
//       <audio ref={audioRef} controls />
//     </div>
//   );
// }
//*************************************** */
//*************************************** */
//Or for more real-time playback, decode and play each chunk as it arrives. This gives a true “live TTS” effect — the user hears hints as soon as they start being generated.
// import { useState, useRef } from "react";

// export default function App() {
//   const [hintsText, setHintsText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const audioQueueRef = useRef([]); // Queue of audio chunks
//   const audioContextRef = useRef(null);
//   const sourceRef = useRef(null);

//   const handleUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setLoading(true);
//     setHintsText("");
//     audioQueueRef.current = [];

//     const formData = new FormData();
//     formData.append("image", file);

//     // Use fetch with EventSourcePolyfill for POST SSE
//     const eventSource = new EventSourcePolyfill("/api/process-question-stream", {
//       method: "POST",
//       body: formData,
//     });

//     // Initialize AudioContext
//     if (!audioContextRef.current) {
//       audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
//     }
//     const audioCtx = audioContextRef.current;

//     // Function to decode and play each chunk
//     const playChunk = async (chunkBase64) => {
//       const bytes = Uint8Array.from(atob(chunkBase64), (c) => c.charCodeAt(0));
//       const audioBuffer = await audioCtx.decodeAudioData(bytes.buffer);

//       const source = audioCtx.createBufferSource();
//       source.buffer = audioBuffer;
//       source.connect(audioCtx.destination);
//       source.start();
//     };

//     // Receive chunks
//     eventSource.onmessage = (event) => {
//       const chunkBase64 = event.data;
//       playChunk(chunkBase64); // Play immediately
//     };

//     // Done signal
//     eventSource.addEventListener("done", () => {
//       setLoading(false);
//       eventSource.close();
//     });
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Amharic OCR + Step Hints + Progressive TTS</h1>
//       <input type="file" accept="image/*" onChange={handleUpload} />
//       {loading && <p>Processing image and streaming audio…</p>}
//       <pre>{hintsText}</pre>
//     </div>
//   );
// }
//***************************************************************************************************** */
//***************************************************************************************************** */
//Version-FIVE- - Text input added and OCR by Vision Ai only -
// Inputs: image upload, PDF drag-select (with page navigation), text input
// OCR: Anthropic Cloude Vision LLM for images/PDF crops
// User confirmation toggle: session-based + per-question
// JSON normalization for RAG
// Hints generation: via your RAG backend
// TTS: Addis AI
import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

// ------------------------
// Vite-compatible PDF worker
// ------------------------
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.mjs",
  import.meta.url
).toString();

export default function App() {
  /* ================================
     STATE
  ================================ */
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1); // initial scale = fit to width
  const [baseWidth, setBaseWidth] = useState(0);

  const [textInput, setTextInput] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [sessionConfirm, setSessionConfirm] = useState(true);
  const [questionConfirm, setQuestionConfirm] = useState(false);

  const [ocrPreview, setOcrPreview] = useState(null);
  const [hints, setHints] = useState("");
  const [loading, setLoading] = useState(false);

  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const containerRef = useRef(null);
  const pageInputRef = useRef(null);

  /* ================================
     LOAD PRELOADED PDF
  ================================ */
  useEffect(() => {
    setPdfFile("/Grade5_Mathematics.pdf"); // PDF in public folder
  }, []);

  useEffect(() => {
    if (!pdfFile) return;

    const loadPdf = async () => {
      const pdf = await pdfjsLib.getDocument(pdfFile).promise;
      setPdfDoc(pdf);
      setPageNumber(1);
    };
    loadPdf();
  }, [pdfFile]);

  /* ================================
     CALCULATE BASE WIDTH (fit window)
  ================================ */
  useEffect(() => {
    const updateWidth = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      setBaseWidth(width);
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  /* ================================
     RENDER PDF PAGE (multi-res, fit width)
  ================================ */
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current || !baseWidth) return;

    const renderPage = async () => {
      const page = await pdfDoc.getPage(pageNumber);
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      if (canvas._renderTask) canvas._renderTask.cancel();

      // Scale to baseWidth
      const viewport = page.getViewport({ scale: 1 });
      const scaleToFit = (baseWidth / viewport.width) * scale;

      const scaledViewport = page.getViewport({ scale: scaleToFit });
      canvas.width = scaledViewport.width;
      canvas.height = scaledViewport.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      canvas._renderTask = page.render({
        canvasContext: ctx,
        viewport: scaledViewport,
      });

      try {
        await canvas._renderTask.promise;
        canvas._renderTask = null;
      } catch (err) {
        if (err?.name !== "RenderingCancelledException") console.error(err);
      }
    };

    renderPage();
  }, [pdfDoc, pageNumber, scale, baseWidth]);

  /* ================================
     DRAG SELECT → CROP
  ================================ */
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    let box = null;
    let startX = 0;
    let startY = 0;

    const pointerDown = (e) => {
      startX = e.offsetX;
      startY = e.offsetY;

      box = document.createElement("div");
      Object.assign(box.style, {
        position: "absolute",
        border: "2px dashed #4a90e2",
        background: "rgba(74,144,226,0.2)",
        pointerEvents: "none",
        left: `${startX}px`,
        top: `${startY}px`,
      });

      overlay.appendChild(box);
    };

    const pointerMove = (e) => {
      if (!box) return;
      const x = Math.min(startX, e.offsetX);
      const y = Math.min(startY, e.offsetY);
      const w = Math.abs(e.offsetX - startX);
      const h = Math.abs(e.offsetY - startY);
      Object.assign(box.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: `${w}px`,
        height: `${h}px`,
      });
    };

    const pointerUp = () => {
      if (!box) return;

      const rect = box.getBoundingClientRect();
      const canvas = canvasRef.current;
      const scaleX = canvas.width / canvas.getBoundingClientRect().width;
      const scaleY = canvas.height / canvas.getBoundingClientRect().height;

      const cropCanvas = document.createElement("canvas");
      cropCanvas.width = rect.width * scaleX;
      cropCanvas.height = rect.height * scaleY;

      const ctx = cropCanvas.getContext("2d");
      ctx.drawImage(
        canvas,
        (rect.left - canvas.getBoundingClientRect().left) * scaleX,
        (rect.top - canvas.getBoundingClientRect().top) * scaleY,
        cropCanvas.width,
        cropCanvas.height,
        0,
        0,
        cropCanvas.width,
        cropCanvas.height
      );

      cropCanvas.toBlob((blob) => {
        submitQuestion({
          file: blob,
          sourceType: "pdf",
          pageNumber,
        });
      });

      box.remove();
      box = null;
    };

    overlay.addEventListener("pointerdown", pointerDown);
    overlay.addEventListener("pointermove", pointerMove);
    overlay.addEventListener("pointerup", pointerUp);

    return () => {
      overlay.removeEventListener("pointerdown", pointerDown);
      overlay.removeEventListener("pointermove", pointerMove);
      overlay.removeEventListener("pointerup", pointerUp);
    };
  }, [pdfDoc, pageNumber, scale, baseWidth]);

  /* ================================
     SUBMIT QUESTION
  ================================ */
  const submitQuestion = async ({
    file = null,
    sourceType = null,
    pageNumber = null,
    confirmedText = null,
    skipConfirm = false, //Needed to avoid infinite loop on OCR confirmation
  } = {}) => {
    setLoading(true);
    const fd = new FormData();

    if (confirmedText) {
      // from OCR confirmation
      fd.append("text_input", confirmedText); // always treat confirmed text as text input
    } else if (textInput) {
      fd.append("text_input", textInput); // direct text input
    } else if (file) {
      // from PDF drag-select
      fd.append("input_file", file);
      fd.append("source_type", sourceType);
      if (pageNumber) fd.append("page_number", pageNumber);
    } else if (imageFile) {
      // from image upload
      fd.append("input_file", imageFile);
      fd.append("source_type", "image");
    }

    // fd.append("confirm_session", sessionConfirm);// Moved below to conditionally include based on skipConfirm
    // fd.append("confirm_question", questionConfirm);
    if (!skipConfirm) {
      fd.append("confirm_session", sessionConfirm);
      fd.append("confirm_question", questionConfirm);
    }

    const res = await fetch("http://localhost:3001/api/process-question", {
      method: "POST",
      body: fd,
    });
    const data = await res.json();
    setLoading(false);
    if (data.status === "ocr_confirmation_required") {
      // Updated contract to align with backend's response
      setOcrPreview({
        question_text: data.ocr_text,
        metadata: data.metadata,
      });
      return;
    }

    setHints(data.text);

    if (data.audio) {
      new Audio(`data:audio/wav;base64,${data.audio}`).play();
    }
  };

  const confirmOCR = () => {
    submitQuestion({
      confirmedText: ocrPreview.question_text,
      skipConfirm: true,
    });
    setOcrPreview(null);
  };

  /* ================================
     UI
  ================================ */
  return (
    <div
      ref={containerRef}
      style={{ padding: 24, maxWidth: "100%", margin: "auto" }}
    >
      <h2>📘 Math Question Assistant</h2>

      {/* Confirmation toggles */}
      <label>
        <input
          type="checkbox"
          checked={sessionConfirm}
          onChange={(e) => setSessionConfirm(e.target.checked)}
        />{" "}
        Session confirmation
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={questionConfirm}
          onChange={(e) => setQuestionConfirm(e.target.checked)}
        />{" "}
        Question confirmation
      </label>

      <hr />

      {/* Text input */}
      <textarea
        rows={4}
        placeholder="Type question"
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
        style={{ width: "100%" }}
      />

      <p style={{ textAlign: "center" }}>— OR —</p>

      {/* Image upload */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files[0])}
      />

      <hr />

      {/* PDF */}
      {pdfDoc && (
        <>
          <div
            style={{
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <button
              disabled={pageNumber <= 1}
              onClick={() => setPageNumber((p) => p - 1)}
            >
              ◀
            </button>
            <span>Page </span>
            <input
              type="number"
              ref={pageInputRef}
              value={pageNumber}
              min={1}
              max={pdfDoc.numPages}
              onChange={(e) => {
                let val = parseInt(e.target.value);
                if (val < 1) val = 1;
                if (val > pdfDoc.numPages) val = pdfDoc.numPages;
                setPageNumber(val);
              }}
              style={{ width: 50 }}
            />
            <span> / {pdfDoc.numPages}</span>
            <button
              disabled={pageNumber >= pdfDoc.numPages}
              onClick={() => setPageNumber((p) => p + 1)}
            >
              ▶
            </button>
            <button onClick={() => setScale((s) => Math.max(0.1, s - 0.2))}>
              Zoom -
            </button>
            <button onClick={() => setScale((s) => Math.min(5, s + 0.2))}>
              Zoom +
            </button>
          </div>

          <div
            style={{
              position: "relative",
              display: "inline-block",
              width: "100%",
            }}
          >
            <canvas
              ref={canvasRef}
              style={{
                border: "1px solid black",
                display: "block",
                width: "100%",
              }}
            />
            <div
              ref={overlayRef}
              style={{
                position: "absolute",
                inset: 0,
                cursor: "crosshair",
                zIndex: 1,
              }}
            />
          </div>
        </>
      )}

      <hr />

      <button onClick={() => submitQuestion()} disabled={loading}>
        {loading ? "Processing..." : "Submit"}
      </button>

      {/* OCR confirmation */}
      {ocrPreview && (
        <div style={{ marginTop: 24 }}>
          <h3>Confirm OCR</h3>
          <textarea
            rows={5}
            value={ocrPreview.question_text}
            onChange={(e) =>
              setOcrPreview({ ...ocrPreview, question_text: e.target.value })
            }
            style={{ width: "100%" }}
          />
          <button onClick={confirmOCR}>Confirm</button>
        </div>
      )}

      {/* Hints output */}
      {hints && (
        <div style={{ marginTop: 24 }}>
          <h3>Hints</h3>
          <pre>{hints}</pre>
        </div>
      )}
    </div>
  );
}
//***********************************************ABOVE CODE with improved UI- - but not tested well*************************** */
//***********************************************ABOVE CODE with improved UI- - but not tested well*************************** */
// import { useEffect, useRef, useState } from "react";
// import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

// // ------------------------
// // Vite-compatible PDF worker
// // ------------------------
// pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/legacy/build/pdf.worker.mjs",
//   import.meta.url
// ).toString();

// export default function App() {
//   /* ================================
//      STATE
//   ================================ */
//   const [pdfFile, setPdfFile] = useState(null);
//   const [pdfDoc, setPdfDoc] = useState(null);
//   const [pageNumber, setPageNumber] = useState(1);
//   const [scale, setScale] = useState(1);
//   const [baseWidth, setBaseWidth] = useState(0);

//   const [textInput, setTextInput] = useState("");
//   const [imageFile, setImageFile] = useState(null);

//   const [sessionConfirm, setSessionConfirm] = useState(true);
//   const [questionConfirm, setQuestionConfirm] = useState(false);

//   const [ocrPreview, setOcrPreview] = useState(null);
//   const [hints, setHints] = useState("");
//   const [loading, setLoading] = useState(false);

//   const canvasRef = useRef(null);
//   const overlayRef = useRef(null);
//   const containerRef = useRef(null);
//   const pageInputRef = useRef(null);

//   /* ================================
//      LOAD PRELOADED PDF
//   ================================ */
//   useEffect(() => {
//     setPdfFile("/Grade5_Mathematics.pdf");
//   }, []);

//   useEffect(() => {
//     if (!pdfFile) return;
//     const loadPdf = async () => {
//       const pdf = await pdfjsLib.getDocument(pdfFile).promise;
//       setPdfDoc(pdf);
//       setPageNumber(1);
//     };
//     loadPdf();
//   }, [pdfFile]);

//   /* ================================
//      CALCULATE BASE WIDTH (fit window)
//   ================================ */
//   useEffect(() => {
//     const updateWidth = () => {
//       if (!containerRef.current) return;
//       setBaseWidth(containerRef.current.clientWidth);
//     };
//     updateWidth();
//     window.addEventListener("resize", updateWidth);
//     return () => window.removeEventListener("resize", updateWidth);
//   }, []);

//   /* ================================
//      RENDER PDF PAGE
//   ================================ */
//   useEffect(() => {
//     if (!pdfDoc || !canvasRef.current || !baseWidth) return;

//     const renderPage = async () => {
//       const page = await pdfDoc.getPage(pageNumber);
//       const canvas = canvasRef.current;
//       const ctx = canvas.getContext("2d");

//       if (canvas._renderTask) canvas._renderTask.cancel();

//       const viewport = page.getViewport({ scale: 1 });
//       const scaleToFit = (baseWidth / viewport.width) * scale;
//       const scaledViewport = page.getViewport({ scale: scaleToFit });

//       canvas.width = scaledViewport.width;
//       canvas.height = scaledViewport.height;
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       canvas._renderTask = page.render({
//         canvasContext: ctx,
//         viewport: scaledViewport,
//       });

//       try {
//         await canvas._renderTask.promise;
//         canvas._renderTask = null;
//       } catch (err) {
//         if (err?.name !== "RenderingCancelledException") console.error(err);
//       }
//     };

//     renderPage();
//   }, [pdfDoc, pageNumber, scale, baseWidth]);

//   /* ================================
//      DRAG SELECT → CROP
//   ================================ */
//   useEffect(() => {
//     const overlay = overlayRef.current;
//     if (!overlay) return;

//     let box = null;
//     let startX = 0;
//     let startY = 0;

//     const pointerDown = (e) => {
//       startX = e.offsetX;
//       startY = e.offsetY;

//       box = document.createElement("div");
//       Object.assign(box.style, {
//         position: "absolute",
//         border: "2px dashed #4a90e2",
//         background: "rgba(74,144,226,0.2)",
//         pointerEvents: "none",
//         left: `${startX}px`,
//         top: `${startY}px`,
//         borderRadius: "6px",
//       });

//       overlay.appendChild(box);
//     };

//     const pointerMove = (e) => {
//       if (!box) return;
//       const x = Math.min(startX, e.offsetX);
//       const y = Math.min(startY, e.offsetY);
//       const w = Math.abs(e.offsetX - startX);
//       const h = Math.abs(e.offsetY - startY);
//       Object.assign(box.style, {
//         left: `${x}px`,
//         top: `${y}px`,
//         width: `${w}px`,
//         height: `${h}px`,
//       });
//     };

//     const pointerUp = () => {
//       if (!box) return;

//       const rect = box.getBoundingClientRect();
//       const canvas = canvasRef.current;
//       const scaleX = canvas.width / canvas.getBoundingClientRect().width;
//       const scaleY = canvas.height / canvas.getBoundingClientRect().height;

//       const cropCanvas = document.createElement("canvas");
//       cropCanvas.width = rect.width * scaleX;
//       cropCanvas.height = rect.height * scaleY;

//       const ctx = cropCanvas.getContext("2d");
//       ctx.drawImage(
//         canvas,
//         (rect.left - canvas.getBoundingClientRect().left) * scaleX,
//         (rect.top - canvas.getBoundingClientRect().top) * scaleY,
//         cropCanvas.width,
//         cropCanvas.height,
//         0,
//         0,
//         cropCanvas.width,
//         cropCanvas.height
//       );

//       cropCanvas.toBlob((blob) => {
//         submitQuestion({ file: blob, sourceType: "pdf", pageNumber });
//       });

//       box.remove();
//       box = null;
//     };

//     overlay.addEventListener("pointerdown", pointerDown);
//     overlay.addEventListener("pointermove", pointerMove);
//     overlay.addEventListener("pointerup", pointerUp);

//     return () => {
//       overlay.removeEventListener("pointerdown", pointerDown);
//       overlay.removeEventListener("pointermove", pointerMove);
//       overlay.removeEventListener("pointerup", pointerUp);
//     };
//   }, [pdfDoc, pageNumber, scale, baseWidth]);

//   /* ================================
//      SUBMIT QUESTION
//   ================================ */
//   const submitQuestion = async ({
//     file = null,
//     sourceType = null,
//     pageNumber = null,
//     confirmedText = null,
//     skipConfirm = false,
//   } = {}) => {
//     setLoading(true);
//     const fd = new FormData();

//     if (confirmedText) fd.append("text_input", confirmedText);
//     else if (textInput) fd.append("text_input", textInput);
//     else if (file) {
//       fd.append("input_file", file);
//       fd.append("source_type", sourceType);
//       if (pageNumber) fd.append("page_number", pageNumber);
//     } else if (imageFile) {
//       fd.append("input_file", imageFile);
//       fd.append("source_type", "image");
//     }

//     if (!skipConfirm) {
//       fd.append("confirm_session", sessionConfirm);
//       fd.append("confirm_question", questionConfirm);
//     }

//     const res = await fetch("http://localhost:3001/api/process-question", {
//       method: "POST",
//       body: fd,
//     });
//     const data = await res.json();
//     setLoading(false);

//     if (data.status === "ocr_confirmation_required") {
//       setOcrPreview({ question_text: data.ocr_text, metadata: data.metadata });
//       return;
//     }

//     setHints(data.text);

//     if (data.audio) new Audio(`data:audio/wav;base64,${data.audio}`).play();
//   };

//   const confirmOCR = () => {
//     submitQuestion({
//       confirmedText: ocrPreview.question_text,
//       skipConfirm: true,
//     });
//     setOcrPreview(null);
//   };

//   /* ================================
//      UI
//   ================================ */
//   return (
//     <div
//       ref={containerRef}
//       style={{
//         padding: 24,
//         maxWidth: 800,
//         margin: "auto",
//         fontFamily: "'Nunito', sans-serif",
//         backgroundColor: "#f9fafb",
//         color: "#1f2937",
//         borderRadius: 12,
//       }}
//     >
//       <h2 style={{ color: "#1e3a8a", marginBottom: 16 }}>
//         📘 Math Question Assistant
//       </h2>

//       {/* Confirmation toggles */}
//       <div style={{ display: "flex", gap: 24, marginBottom: 16 }}>
//         <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
//           <input
//             type="checkbox"
//             checked={sessionConfirm}
//             onChange={(e) => setSessionConfirm(e.target.checked)}
//             style={{ width: 20, height: 20, accentColor: "#4a90e2" }}
//           />
//           Session confirmation
//         </label>
//         <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
//           <input
//             type="checkbox"
//             checked={questionConfirm}
//             onChange={(e) => setQuestionConfirm(e.target.checked)}
//             style={{ width: 20, height: 20, accentColor: "#4a90e2" }}
//           />
//           Question confirmation
//         </label>
//       </div>

//       {/* Text input */}
//       <textarea
//         rows={4}
//         placeholder="Type question"
//         value={textInput}
//         onChange={(e) => setTextInput(e.target.value)}
//         style={{
//           width: "100%",
//           borderRadius: 8,
//           border: "1px solid #ccc",
//           padding: 8,
//           fontSize: 16,
//           marginBottom: 12,
//           resize: "vertical",
//         }}
//       />

//       <p style={{ textAlign: "center", margin: "12px 0", color: "#6b7280" }}>
//         — OR —
//       </p>

//       {/* Image upload */}
//       <input
//         type="file"
//         accept="image/*"
//         onChange={(e) => setImageFile(e.target.files[0])}
//         style={{
//           borderRadius: 8,
//           padding: 8,
//           border: "1px dashed #4a90e2",
//           cursor: "pointer",
//           display: "block",
//           width: "100%",
//           marginBottom: 16,
//         }}
//       />

//       {/* PDF */}
//       {pdfDoc && (
//         <>
//           <div
//             style={{
//               marginBottom: 8,
//               display: "flex",
//               alignItems: "center",
//               gap: 8,
//               flexWrap: "wrap",
//             }}
//           >
//             <button
//               disabled={pageNumber <= 1}
//               onClick={() => setPageNumber((p) => p - 1)}
//               style={{ borderRadius: 12, padding: "6px 12px" }}
//             >
//               ◀
//             </button>
//             <span>Page </span>
//             <input
//               type="number"
//               ref={pageInputRef}
//               value={pageNumber}
//               min={1}
//               max={pdfDoc.numPages}
//               onChange={(e) => {
//                 let val = parseInt(e.target.value);
//                 if (val < 1) val = 1;
//                 if (val > pdfDoc.numPages) val = pdfDoc.numPages;
//                 setPageNumber(val);
//               }}
//               style={{
//                 width: 50,
//                 borderRadius: 8,
//                 border: "1px solid #ccc",
//                 textAlign: "center",
//               }}
//             />
//             <span> / {pdfDoc.numPages}</span>
//             <button
//               disabled={pageNumber >= pdfDoc.numPages}
//               onClick={() => setPageNumber((p) => p + 1)}
//               style={{ borderRadius: 12, padding: "6px 12px" }}
//             >
//               ▶
//             </button>
//             <button onClick={() => setScale((s) => Math.max(0.1, s - 0.2))}>
//               🔍 -
//             </button>
//             <button onClick={() => setScale((s) => Math.min(5, s + 0.2))}>
//               🔍 +
//             </button>
//           </div>

//           <div
//             style={{
//               position: "relative",
//               display: "inline-block",
//               width: "100%",
//               borderRadius: 12,
//               overflow: "hidden",
//               boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//             }}
//           >
//             <canvas
//               ref={canvasRef}
//               style={{
//                 border: "1px solid #ccc",
//                 display: "block",
//                 width: "100%",
//                 transition: "transform 0.2s",
//                 borderRadius: 12,
//               }}
//             />
//             <div
//               ref={overlayRef}
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 cursor: "crosshair",
//                 zIndex: 1,
//               }}
//             />
//           </div>
//         </>
//       )}

//       {/* Submit button */}
//       <button
//         onClick={() => submitQuestion()}
//         disabled={loading}
//         style={{
//           borderRadius: 12,
//           padding: "10px 24px",
//           backgroundColor: "#4a90e2",
//           color: "#fff",
//           fontSize: 16,
//           marginTop: 16,
//           cursor: loading ? "not-allowed" : "pointer",
//           transition: "transform 0.2s",
//         }}
//       >
//         {loading ? "Processing..." : "Submit"}
//       </button>

//       {/* OCR confirmation */}
//       {ocrPreview && (
//         <div
//           style={{
//             marginTop: 24,
//             padding: 16,
//             borderRadius: 12,
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//             backgroundColor: "#fff",
//           }}
//         >
//           <h3 style={{ color: "#1e3a8a" }}>Confirm OCR</h3>
//           <textarea
//             rows={5}
//             value={ocrPreview.question_text}
//             onChange={(e) =>
//               setOcrPreview({ ...ocrPreview, question_text: e.target.value })
//             }
//             style={{
//               width: "100%",
//               borderRadius: 8,
//               border: "1px solid #ccc",
//               padding: 8,
//               marginBottom: 8,
//             }}
//           />
//           <button
//             onClick={confirmOCR}
//             style={{
//               borderRadius: 12,
//               padding: "8px 16px",
//               backgroundColor: "#4a90e2",
//               color: "#fff",
//               cursor: "pointer",
//             }}
//           >
//             Confirm
//           </button>
//         </div>
//       )}

//       {/* Hints output */}
//       {hints && (
//         <div
//           style={{
//             marginTop: 24,
//             padding: 16,
//             borderRadius: 12,
//             backgroundColor: "#e0f2fe",
//             color: "#1e3a8a",
//             fontSize: 16,
//             whiteSpace: "pre-wrap",
//           }}
//         >
//           <h3>Hints</h3>
//           <pre>{hints}</pre>
//         </div>
//       )}
//     </div>
//   );
// }
