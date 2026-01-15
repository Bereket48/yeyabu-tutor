import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Header from "../../components/Header";
import aiLogo from "../../assets/logo-1.png";
import PdfViewer from "../../components/PdfViewer";
import StudentProfileModal from "../../components/studentProfileModal";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const Chat = () => {
  /* ================= STUDENT PROFILE ================= */
  const storedProfile = localStorage.getItem("studentProfile");
  const parsedProfile = storedProfile ? JSON.parse(storedProfile) : null;

  const [showProfileModal, setShowProfileModal] = useState(!parsedProfile);

  const studentName = parsedProfile?.name || "";
  const gender = parsedProfile?.gender || "unknown"; // safe fallback

  // ✅ Correct Amharic greeting by gender
  const greetingText = parsedProfile
    ? gender === "male"
      ? `ሰላም ${studentName}! 🤖 አንተ የP5 የሂሳብ ጥያቄ ልትጠይቅ ትችላለህ። እባክህ ጥያቄህን ጻፍ ወይም ፎቶ / PDF ላክ።`
      : `ሰላም ${studentName}! 🤖 አንቺ የP5 የሂሳብ ጥያቄ ልትጠይቂ ትችያለሽ። እባክሽ ጥያቄሽን ጻፊ ወይም ፎቶ / PDF ላኪ።`
    : "ሰላም! 🤖";

  /* ================= CHAT STATE ================= */
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: greetingText,
      audio: null,
    },
  ]);

  const [textInput, setTextInput] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [ocrEnabled, setOcrEnabled] = useState(true);
  const [sending, setSending] = useState(false);
  const [showAttachOptions, setShowAttachOptions] = useState(false);

  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [pdfSnippet, setPdfSnippet] = useState(null);

  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  /* ================= AUTO SCROLL ================= */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ================= IMAGE HANDLING ================= */
  const handleFileSelect = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setTextInput("");
    setShowAttachOptions(false);
  };

  const cancelImage = () => {
    setFile(null);
    setPreview(null);
    setPdfSnippet(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  /* ================= PDF HANDLER ================= */
  const handlePdfCapture = (blob) => {
    setPdfSnippet(blob);
    setPreview(URL.createObjectURL(blob));
    setPdfModalOpen(false);
    setShowAttachOptions(false);
  };

  /* ================= SEND MESSAGE ================= */
  const sendMessage = async () => {
    if ((!textInput && !file && !pdfSnippet) || sending) return;

    setSending(true);

    const userMsg = {
      sender: "user",
      text: textInput,
      image: preview,
    };

    setMessages((prev) => [...prev, userMsg]);
    setTextInput("");

    try {
      let response;

      /* -------- TEXT -------- */
      if (textInput && !file && !pdfSnippet) {
        response = await axios.post(
          `${API_BASE}/api/process-question`,
          {
            text_input: textInput,
            student_name: studentName,
            student_gender: gender,
            confirm_session: !ocrEnabled,
            confirm_question: !ocrEnabled,
            page_number: 1,
          },
          { headers: { "Content-Type": "application/json" } }
        );
      }

      /* -------- IMAGE / PDF SNIPPET -------- */
      if (file || pdfSnippet) {
        const fd = new FormData();
        fd.append("input_file", file || pdfSnippet);
        fd.append("page_number", 1);
        fd.append("source_type", "image");
        fd.append("student_name", studentName);
        fd.append("student_gender", gender);
        fd.append("confirm_session", !ocrEnabled);
        fd.append("confirm_question", !ocrEnabled);

        response = await axios.post(`${API_BASE}/api/process-question`, fd);
      }

      const aiReply = {
        sender: "ai",
        text:
          response?.data?.answer ||
          `${studentName}, መልስ ማግኘት አልተቻለም። እንደገና ሞክር።`,
        audio: response?.data?.audio_url || null,
      };

      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      console.error("Chat Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: `${studentName}, ስህተት ተፈጥሯል። እባክህ እንደገና ሞክር።`,
        },
      ]);
    } finally {
      setSending(false);
      cancelImage();
    }
  };

  /* ================= BLOCK CHAT UNTIL PROFILE ================= */
  if (showProfileModal) {
    return (
      <StudentProfileModal
        onComplete={() => {
          setShowProfileModal(false);
          window.location.reload();
        }}
      />
    );
  }

  /* ================= UI ================= */
  return (
    <div className="flex flex-col h-screen bg-white">
      <Header />

      {/* CHAT BODY */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.sender === "ai" ? "justify-start" : "justify-end"
            }`}
          >
            {msg.sender === "ai" && (
              <img
                src={aiLogo}
                className="w-10 h-10 rounded-full mr-3"
                alt="AI"
              />
            )}

            <div className="max-w-[70%] bg-gray-100 rounded-2xl px-4 py-3 relative">
              {msg.image && (
                <img
                  src={msg.image}
                  alt="preview"
                  className="rounded-lg mb-2"
                />
              )}

              <p className="text-sm leading-relaxed">{msg.text}</p>

              {msg.audio && (
                <audio controls className="mt-2 w-full">
                  <source src={msg.audio} type="audio/mpeg" />
                </audio>
              )}

              <span className="text-[10px] text-gray-400 absolute bottom-1 right-3">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* INPUT AREA */}
      <div className="border-t px-4 py-3 bg-gray-50">
        {preview && (
          <div className="relative mb-3">
            <img
              src={preview}
              alt="preview"
              className="h-40 rounded-xl object-contain bg-white mx-auto"
            />
            <button
              onClick={cancelImage}
              className="absolute top-2 right-2 bg-black text-white rounded-full w-6 h-6 text-xs"
            >
              ✕
            </button>

            {/* OCR TOGGLE */}
            <div className="flex items-center justify-center gap-3 mt-3">
              <span className="text-sm">OCR ማረጋገጫ</span>
              <button
                onClick={() => setOcrEnabled(!ocrEnabled)}
                className={`w-12 h-6 rounded-full transition ${
                  ocrEnabled ? "bg-blue-500" : "bg-gray-300"
                }`}
              >
                <div
                  className={`h-5 w-5 bg-white rounded-full transition transform ${
                    ocrEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {/* ATTACH OPTIONS */}
        {showAttachOptions && (
          <div className="mb-2 flex gap-3">
            <button
              onClick={() => fileInputRef.current.click()}
              className="px-3 py-2 bg-gray-200 rounded-lg text-sm"
            >
              ከመሣሪያ
            </button>
            <button
              onClick={() => setPdfModalOpen(true)}
              className="px-3 py-2 bg-gray-200 rounded-lg text-sm"
            >
              ከPDF
            </button>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAttachOptions(!showAttachOptions)}
            className="text-xl"
          >
            📎
          </button>

          {!preview && (
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={`${studentName}, ጥያቄህን ጻፍ...`}
              className="flex-1 px-4 py-2 rounded-full border outline-none"
            />
          )}

          <button
            onClick={sendMessage}
            disabled={sending}
            className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center"
          >
            ↑
          </button>
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          hidden
          onChange={handleFileSelect}
        />
      </div>

      {/* PDF MODAL */}
      {pdfModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-[80%] h-[80%] p-4 relative flex flex-col">
            <button
              onClick={() => setPdfModalOpen(false)}
              className="absolute top-2 right-2 text-white bg-black rounded-full w-8 h-8"
            >
              ✕
            </button>

            <h2 className="text-center font-bold mb-2">PDF ከዚህ ይምረጡ</h2>

            <div className="flex-1 border rounded overflow-hidden">
              <PdfViewer onCapture={handlePdfCapture} />
            </div>

            <div className="mt-2 text-center text-gray-600 text-sm">
              የሚፈልጉትን ጥያቄ ክፍል በመምረጥ ✂️ ወደ AI ላክ
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
