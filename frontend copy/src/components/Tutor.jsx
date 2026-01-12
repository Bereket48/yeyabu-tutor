import { useState, forwardRef, useImperativeHandle } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";

/**
 * Normalize math so AI understands Grade 5 expressions
 */
function normalizeMathInput(input) {
  if (!input) return "";

  let text = input;

  // Convert mixed numbers: 2 1/3 → 2 + 1/3
  text = text.replace(/(\d+)\s+(\d+\/\d+)/g, "$1 + $2");

  // Convert powers: a^b → (a)^(b)
  text = text.replace(/(\d+\/\d+|\d+)\^(\d+)/g, "($1)^($2)");

  return text;
}

const Tutor = forwardRef((props, ref) => {
  const [textInput, setTextInput] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [pageNumber, setPageNumber] = useState(null);

  const [hintText, setHintText] = useState("");
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmNeeded, setConfirmNeeded] = useState(false);

  // Allow PdfViewer to send captured image
  useImperativeHandle(ref, () => ({
    receivePdfCapture(blob, page) {
      setFile(new File([blob], "pdf-capture.png", { type: "image/png" }));
      setPreview(URL.createObjectURL(blob));
      setPageNumber(page);
    },
  }));

  function handleFileUpload(e) {
    const f = e.target.files[0];
    if (!f) return;

    if (f.size > 5 * 1024 * 1024) {
      alert("ፋይሉ 5MB መብለጥ አይችልም");
      return;
    }

    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function submitQuestion(skipConfirm = false) {
    if (!textInput && !file) return;

    setLoading(true);
    setHintText("");
    setAudio(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000); // ⏱ 20s timeout

    try {
      let response;

      // ---------- TEXT ----------
      if (textInput && !file) {
        const normalizedText = normalizeMathInput(textInput);

        response = await fetch(`${API_BASE}/api/process-question`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            text_input: normalizedText,
            confirm_session: skipConfirm,
            confirm_question: skipConfirm,
            page_number: pageNumber ?? 1,
          }),
        });
      }

      // ---------- IMAGE / PDF ----------
      else {
        const fd = new FormData();
        fd.append("input_file", file);
        fd.append("confirm_session", skipConfirm);
        fd.append("confirm_question", skipConfirm);
        fd.append("page_number", pageNumber ?? 1);
        fd.append("source_type", "pdf");

        response = await fetch(`${API_BASE}/api/process-question`, {
          method: "POST",
          body: fd,
          signal: controller.signal,
        });
      }

      if (!response.ok) {
        throw new Error("Server did not respond correctly");
      }

      const data = await response.json();

      // ---------- OCR CONFIRM ----------
      if (data.status === "ocr_confirmation_required") {
        setTextInput(data.ocr_text || "");
        setConfirmNeeded(true);
        return;
      }

      // ---------- SUCCESS ----------
      setHintText(data.text || "❗ መልስ አልተገኘም");
      if (data.audio) {
        setAudio(`data:audio/wav;base64,${data.audio}`);
      }

      setConfirmNeeded(false);
    } catch (err) {
      console.error("Tutor error:", err);

      setHintText("⚠️ ጥያቄውን መመርመር አልተቻለም። እባክዎ ጥያቄውን በሌላ መንገድ ይፃፉ።");
    } finally {
      clearTimeout(timeoutId);
      setLoading(false); // 🔑 NEVER get stuck again
    }
  }

  return (
    <div className="tutor-box">
      <h2>
        <center>ለጥያቄዎ ፍንጭ ይጠይቁ</center>
      </h2>

      <textarea
        placeholder="ምሳሌ: 2 1/3^3 + 1/6^4"
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
      />

      {confirmNeeded && (
        <p style={{ color: "#dc2626", fontWeight: "bold" }}>
          የ OCR ጽሑፉን ያረጋግጡ ከዚያ እንደገና ይላኩ
        </p>
      )}

      <div className="divider">ወይም</div>

      <label className="upload-btn">
        📷 ምስል ጫን
        <input
          type="file"
          hidden
          accept="image/*"
          onChange={handleFileUpload}
        />
      </label>

      {preview && (
        <div className="image-preview">
          <img src={preview} alt="preview" />
        </div>
      )}

      <button disabled={loading} onClick={() => submitQuestion(confirmNeeded)}>
        {loading ? "እየተመረመረ..." : "🤖 AI አጋዥን ጠይቅ"}
      </button>

      {hintText && <p>👉 {hintText}</p>}

      {audio && (
        <button className="audio-btn" onClick={() => new Audio(audio).play()}>
          🔊 ንባብ አዳምጥ
        </button>
      )}
    </div>
  );
});

export default Tutor;
