import React, { useState } from "react";

export default function StudentProfileModal({ onComplete }) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");

  function handleSubmit() {
    if (!name || !gender) return;

    localStorage.setItem("studentProfile", JSON.stringify({ name, gender }));

    onComplete({ name, gender });
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4">
        <h2 className="text-xl font-bold text-center">ተማሪ መረጃ</h2>

        <input
          type="text"
          placeholder="ስም"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg"
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg"
        >
          <option value="">ጾታ ምረጥ</option>
          <option value="male">ወንድ</option>
          <option value="female">ሴት</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-700 text-white py-3 rounded-xl font-bold"
        >
          ጀምር
        </button>
      </div>
    </div>
  );
}
