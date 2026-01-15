import { forwardRef, useImperativeHandle, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";

/* Normalize Grade 5 math */
function normalizeMathInput(input) {
  if (!input) return "";

  let text = input;
  text = text.replace(/(\d+)\s+(\d+\/\d+)/g, "$1 + $2");
  text = text.replace(/(\d+\/\d+|\d+)\^(\d+)/g, "($1)^($2)");
  return text;
}

const Tutor = forwardRef(({ onReply }, ref) => {
  const [loading, setLoading] = useState(false);
  const [, setConfirmText] = useState(null);

  /* ---------------- INTERNAL REQUEST HANDLER ---------------- */
  async function processRequest({
    textInput,
    file,
    pageNumber = 1,
    ocrEnabled,
    skipConfirm = false,
  }) {
    setLoading(true);

    try {
      let response;

      /* -------- TEXT ONLY -------- */
      if (textInput && !file) {
        response = await fetch(`${API_BASE}/api/process-question`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text_input: normalizeMathInput(textInput),
            confirm_session: skipConfirm,
            confirm_question: skipConfirm,
            page_number: pageNumber,
          }),
        });
      }

      /* -------- IMAGE / PDF -------- */
      else if (file) {
        const fd = new FormData();
        fd.append("input_file", file);
        fd.append("page_number", pageNumber);
        fd.append("source_type", "pdf");
        fd.append("confirm_session", skipConfirm);
        fd.append("confirm_question", skipConfirm);

        response = await fetch(`${API_BASE}/api/process-question`, {
          method: "POST",
          body: fd,
        });
      }

      if (!response?.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      /* -------- OCR CONFIRMATION -------- */
      if (
        data.status === "ocr_confirmation_required" &&
        ocrEnabled &&
        !skipConfirm
      ) {
        setConfirmText(data.ocr_text || "");
        onReply?.(
          "📝 OCR ጽሑፍ ተገኘ። እየተረጋገጠ እንደገና እልካለሁ..."
        );

        // auto-confirm OCR (no user friction)
        return processRequest({
          textInput: data.ocr_text,
          pageNumber,
          ocrEnabled,
          skipConfirm: true,
        });
      }

      /* -------- SUCCESS -------- */
      setConfirmText(null);

      onReply?.(data.text || "❗ መልስ አልተገኘም");

    } catch (err) {
      console.error("Tutor error:", err);
      onReply?.(
        "⚠️ ጥያቄውን መመርመር አልተቻለም። እንደገና ይሞክሩ።"
      );
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- EXPOSE TO CHAT ---------------- */
  useImperativeHandle(ref, () => ({
    sendMessage(text) {
      if (!text || loading) return;

      processRequest({
        textInput: text,
        ocrEnabled: false,
      });
    },

    receivePdfCapture(fileOrBlob, pageNumber, ocrEnabled) {
      if (loading) return;

      const file =
        fileOrBlob instanceof File
          ? fileOrBlob
          : new File([fileOrBlob], "capture.png", {
              type: "image/png",
            });

      processRequest({
        file,
        pageNumber,
        ocrEnabled,
      });
    },
  }));

  return null; // 🔑 NO UI
});

export default Tutor;
