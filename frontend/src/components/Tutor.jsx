import { useState, forwardRef, useImperativeHandle } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";

const Tutor = forwardRef((props, ref) => {
  const [textInput, setTextInput] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [pageNumber, setPageNumber] = useState(null);

  const [name, setName] = useState("");
  const [gender, setGender] = useState("");

  const [hintText, setHintText] = useState("");
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmNeeded, setConfirmNeeded] = useState(false);

  // Receive PDF capture from PdfViewer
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

    let response;

    // Text input only
    if (textInput && !file) {
      response = await fetch(`${API_BASE}/api/process-question`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text_input: textInput,
          confirm_session: skipConfirm,
          confirm_question: skipConfirm,
          page_number: pageNumber ?? 1,
          name,
          gender,
        }),
      });
    } else {
      // File input
      const fd = new FormData();
      fd.append("input_file", file);
      fd.append("confirm_session", skipConfirm);
      fd.append("confirm_question", skipConfirm);
      fd.append("page_number", pageNumber ?? 1);
      fd.append("source_type", "image");
      fd.append("name", name);
      fd.append("gender", gender);

      response = await fetch(`${API_BASE}/api/process-question`, {
        method: "POST",
        body: fd,
      });
    }

    const data = await response.json();

    if (data.status === "ocr_confirmation_required") {
      setTextInput(data.ocr_text);
      setConfirmNeeded(true);
      setLoading(false);
      return;
    }

    setHintText(data.text);
    if (data.audio) setAudio(`data:audio/wav;base64,${data.audio}`);
    setConfirmNeeded(false);
    setLoading(false);
  }

  return (
    <div className="tutor-box">
      <h2>
        <center>ለጥያቄዎ ፍንጭ ይጠይቁ</center>
      </h2>

      <input
        type="text"
        placeholder="ስም ያስገቡ"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          marginBottom: "8px",
          width: "100%",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #cbd5f5",
        }}
      />
      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
        style={{
          marginBottom: "8px",
          width: "100%",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #cbd5f5",
          color: gender === "" ? "#9ca3af" : "#000", // placeholder color
        }}
      >
        <option value="" disabled hidden>
          ጾታ ይምረጡ
        </option>
        <option value="male">ወንድ</option>
        <option value="female">ሴት</option>
      </select>

      <textarea
        placeholder="ጥያቄዎን ያስገቡ"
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
          {pageNumber && <p>📄 ገጽ: {pageNumber}</p>}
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


