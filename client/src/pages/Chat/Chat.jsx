import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Header from "../../components/Header";
import aiLogo from "../../assets/logo-1.png";
import userAvatar from "../../assets/user.jpg";
import PdfModal from "./PdfModal"; // adjust path if needed


const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

/* ---------- Typing Effect ---------- */
const TypingText = ({ text, onDone }) => {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + text[i]);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        onDone?.();
      }
    }, 25);
    return () => clearInterval(interval);
  }, [text]);

  return <p>{displayed}</p>;
};

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "ሰላም! 🤖 እኔ የP5 እና ከዚያ በላይ የሂሳብ AI ነኝ። ጥያቄህን ጻፍ ወይም ፎቶ ላክ።",
      typing: true,
    },
  ]);

  const [textInput, setTextInput] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [ocrEnabled, setOcrEnabled] = useState(true);
  const [sending, setSending] = useState(false);
  const [showAttachOptions, setShowAttachOptions] = useState(false);
  const [waitingConfirm, setWaitingConfirm] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  

  const handlePdfSnap = (file) => {
  setFile(file);
  setPreview(URL.createObjectURL(file));
};


  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  /* ---------- Auto Scroll ---------- */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------- Image Upload ---------- */
  const handleFileSelect = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setTextInput("");
    setShowAttachOptions(false);
  };

  const clearImage = () => {
    setFile(null);
    setPreview(null);
    fileInputRef.current.value = "";
  };

  /* ---------- Send ---------- */
  const sendMessage = async () => {
    if ((!textInput && !file) || sending) return;

    setSending(true);

    const userMsg = {
      sender: "user",
      text: file ? "" : textInput,
      image: file ? preview : null,
    };

    setMessages((prev) => [...prev, userMsg]);
    setTextInput("");

    try {
      let res;

      if (file) {
        const fd = new FormData();
        fd.append("input_file", file);
        fd.append("page_number", 1);
        fd.append("source_type", "image");
        fd.append("confirm_session", !ocrEnabled);
        fd.append("confirm_question", !ocrEnabled);

        res = await axios.post(`${API_BASE}/api/process-question`, fd);

        clearImage();

        if (ocrEnabled && res?.data?.understood_text) {
          setTextInput(res.data.understood_text);
          setWaitingConfirm(true);
          setSending(false);
          return;
        }
      } else {
        res = await axios.post(`${API_BASE}/api/process-question`, {
          text_input: textInput,
          confirm_session: true,
          confirm_question: true,
          page_number: 1,
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res?.data?.answer || "መልስ አልተገኘም።",
          audio: res?.data?.audio_url || null,
          typing: true,
        },
      ]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "ስህተት ተፈጥሯል።" },
      ]);
    } finally {
      setSending(false);
      setWaitingConfirm(false);
    }
  };

  /* ---------- Enter to Send ---------- */
  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
    <div className="flex flex-col h-screen bg-white">
      <Header />

      {/* ---------- Chat Body ---------- */}
      <div className="flex-1 overflow-y-auto px-20 py-8 space-y-6">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-end gap-3 ${
              msg.sender === "ai"
                ? "justify-start mr-12"
                : "justify-end ml-12"
            }`}
          >
            {msg.sender === "ai" && (
              <img
                src={aiLogo}
                className="w-10 h-10 rounded-full"
                alt="AI"
              />
            )}

            <div
              className={`max-w-[65%] rounded-2xl px-5 py-4 text-[15px] leading-relaxed ${
                msg.sender === "ai"
                  ? "bg-gray-100 text-gray-900"
                  : "bg-blue-600 text-white"
              }`}
            >
              {msg.image && (
                <img
                  src={msg.image}
                  className="w-full max-h-40 object-contain rounded-lg mb-2 bg-white"
                />
              )}

              {msg.typing ? (
                <TypingText
                  text={msg.text}
                  onDone={() =>
                    setMessages((prev) =>
                      prev.map((m, idx) =>
                        idx === i ? { ...m, typing: false } : m
                      )
                    )
                  }
                />
              ) : (
                <p>{msg.text}</p>
              )}

              {msg.audio && (
                <audio controls className="mt-3 w-full">
                  <source src={msg.audio} type="audio/mpeg" />
                </audio>
              )}
            </div>

            {msg.sender === "user" && (
              <img
                src={userAvatar}
                className="w-10 h-10 rounded-full"
                alt="User"
              />
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* ---------- Input ---------- */}
      <div className="border-t px-6 py-4 bg-stone-100">
        {preview && (
          <div className="relative mb-3 flex justify-center">
            <img
              src={preview}
              className="h-28 rounded-xl object-contain bg-white"
            />
            <button
              onClick={clearImage}
              className="absolute top-1 right-1 bg-black text-white w-6 h-6 rounded-full text-xs"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mt-2 absolute -bottom-8">
              <span className="text-sm">OCR</span>
              <button
                onClick={() => setOcrEnabled(!ocrEnabled)}
                className={`w-12 h-6 rounded-full ${
                  ocrEnabled ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition ${
                    ocrEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        {showAttachOptions && (
          <div className="flex gap-3 mb-2">
            <button
              onClick={() => fileInputRef.current.click()}
              className="px-3 py-2 bg-gray-200 rounded-lg text-sm"
            >
              ከመሣሪያ
            </button>
            <button
              onClick={() => setShowPdfModal(true)}
              className="px-3 py-2 bg-gray-200 rounded-lg text-sm"
            >
              ከPDF
            </button>

          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAttachOptions(!showAttachOptions)}
            className={`text-4xl transition-transform ${
              showAttachOptions ? "rotate-45" : ""
            }`}
          >
            +
          </button>

          <input
            disabled={sending}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ጥያቄህን ጻፍ..."
            className="flex-1 px-5 py-3 rounded-full border outline-none text-[15px]"
          />

          <button
            onClick={sendMessage}
            disabled={sending}
            className="bg-blue-400 text-white w-11 h-11 rounded-full flex items-center justify-center"
          >
            <img className="w-7 h-7" src="https://www.svgrepo.com/show/510301/up-arrow.svg" alt="" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileSelect}
        />
      </div>
    </div>
    <PdfModal
  isOpen={showPdfModal}
  onClose={() => setShowPdfModal(false)}
  onSnap={handlePdfSnap}
/>

</>
  );
};

export default Chat;

