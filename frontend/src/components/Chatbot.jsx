import React, { useState, useRef } from "react";

const getBotReply = (msg) => {
  const text = msg.toLowerCase();

  if (text.includes("hi") || text.includes("hello") || text.includes("salam") || text.includes("assalam")) {
    return "Hello! 👋 Me Hunar Bot hun. Apni skills likho jaise: Python, HTML - me tumhe projects suggest kar dunga. Ya apna CV upload karo!";
  }

  if (text.includes("thank") || text.includes("shukria")) {
    return "Welcome! 😊 Koi aur project chahiye to batao!";
  }

  if (text.includes("python")) {
    return `Tumhare CV ke hisab se best 3 projects:

1. Student Result Management System (Python + SQLite)
- Login / Register, Marks add karo, Result show karo

2. Portfolio Website (HTML / CSS / JS)
- Apni skills, projects aur CV show karo

3. Hunar Bridge - Skill Matching Website (Python + Flask)
- Student ki skill se usko project suggest karo

Kis wale ka code chahiye? Us ka naam likh do!`;
  }

  if (text.includes("html") || text.includes("css")) {
    return `HTML ke liye best 3 projects:
1. Portfolio Website
2. Hunar Bridge Landing Page
3. Online CV Builder`;
  }

  if (text.includes("javascript") || text.includes("js") || text.includes("react")) {
    return `JS / React ke best 3 projects:
1. Portfolio Website
2. Quiz App (JS)
3. To-Do App (React)`;
  }

  if (text.includes("suggest") || text.includes("project") || text.includes("cv")) {
    return `Tumhare liye best 3 projects:
1. Portfolio Website (HTML/CSS)
2. Student Management System (Python)
3. Hunar Bridge Website (Flask)

Apni skill likho jaise 'Python' - me detail bata dunga!`;
  }

  return "Samajh gaya! Apni skill likho jaise 'Python' ya likho 'Suggest projects for Python' - me tumhe 3 best projects bata dunga!";
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! 👋 I'm Hunar Bot. Apni skills batao ya CV upload karo, me tumhe projects suggest kar dunga!" }
  ]);
  const [input, setInput] = useState("");
  const fileRef = useRef(null);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { from: "user", text };
    const botMsg = { from: "bot", text: getBotReply(text) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text: `📄 CV uploaded: ${file.name}` },
      { from: "bot", text: `CV received: ${file.name} ✅\n\nTumhari skills ke hisab se best projects:\n1. Portfolio Website (HTML/CSS)\n2. Student Management System (Python)\n3. Hunar Bridge Website (Flask)\n\nKis project ka code chahiye?` },
    ]);
  };

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 999 }}>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{ background: "#8b5cf6", color: "white", border: "none", padding: "14px 18px", borderRadius: "50px", cursor: "pointer", fontSize: "16px" }}
        >
          💬 Hunar Bot
        </button>
      )}

      {open && (
        <div style={{ width: 340, height: 480, background: "white", borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ background: "#8b5cf6", color: "white", padding: 14, display: "flex", justifyContent: "space-between" }}>
            <b>🤖 Hunar Bot • Online</b>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}>✕</button>
          </div>

          <div style={{ flex: 1, padding: 12, overflowY: "auto", background: "#f8f7ff", display: "flex", flexDirection: "column", gap: 8 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === "user" ? "flex-end" : "flex-start", background: m.from === "user" ? "#8b5cf6" : "white", color: m.from === "user" ? "white" : "black", padding: "8px 12px", borderRadius: 12, maxWidth: "85%", whiteSpace: "pre-line", fontSize: 14 }}>
                {m.text}
              </div>
            ))}
          </div>

          <div style={{ padding: 8, display: "flex", gap: 6, borderTop: "1px solid #eee" }}>
            <input type="file" ref={fileRef} onChange={handleFile} style={{ display: "none" }} accept=".pdf,.doc,.docx" />
            <button onClick={() => fileRef.current.click()} style={{ border: "none", background: "#eee", borderRadius: 8, padding: "8px 10px", cursor: "pointer" }}>📎</button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="Suggest projects for Python..."
              style={{ flex: 1, border: "1px solid #ddd", borderRadius: 8, padding: 8 }}
            />
            <button onClick={() => sendMessage(input)} style={{ background: "#8b5cf6", color: "white", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer" }}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}