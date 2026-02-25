import { useState } from "react";
import Header from "../components/Header/Header";
import HistoryPanel from "../components/HistoryPanel/HistoryPanel";
import { askLuca } from "../api/openrouter.js";
import "./Chat.css";

export default function ChatPage() {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi, I’m Luca. How can I help you?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await askLuca(input);
      const reply =
        res?.choices?.[0]?.message?.content || "Something went wrong.";

      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "API Error." }
      ]);
    }

    setLoading(false);
  }

  return (
    <div className="chat-page">
      <Header />
      <HistoryPanel open={historyOpen} onClose={() => setHistoryOpen(false)} />

      {/* RIGHT SIDE ICONS */}
      <div className="right-buttons">
        <button onClick={() => setHistoryOpen(true)}>🕘</button>
        <button>🌙</button>
        <button>⚙️</button>
      </div>

      {/* CHAT AREA */}
      <div className="chat-container">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`}>
            {msg.content}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble assistant">Typing…</div>
        )}
      </div>

      {/* INPUT BAR */}
      <div className="chat-input">
        <button>🎤</button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Luca…"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}
