import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Bot, LoaderCircle, MessageCircle, X } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [conversationId, setConversationId] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi. I’m the portfolio assistant. Ask me about the developer’s stack, approach, or how to get in touch." },
  ]);
  const reduceMotion = useReducedMotion();

  async function sendMessage(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const history = [...messages, { role: "user", content: text }];
    setMessages(history);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(conversationId ? { "x-conversation-id": conversationId } : {}),
        },
        body: JSON.stringify({ message: text, history: history.slice(0, -1).slice(-8) }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The assistant is unavailable right now.");
      if (data.conversationId) setConversationId(data.conversationId);
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", content: error.message }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat-widget">
      <AnimatePresence>
        {open && (
          <motion.section
            className="chat-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            aria-label="Portfolio AI assistant"
          >
            <header className="chat-header">
              <span className="chat-avatar"><Bot size={17} /></span>
              <span><strong>Portfolio AI</strong><small>Ask me anything</small></span>
              <button className="icon-button" aria-label="Close chat" onClick={() => setOpen(false)}><X size={18} /></button>
            </header>
            <div className="chat-messages" aria-live="polite">
              {messages.map((message, index) => (
                <p className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>{message.content}</p>
              ))}
              {busy && <p className="chat-message assistant typing"><LoaderCircle size={14} className="spin" /> Thinking…</p>}
            </div>
            <form className="chat-form" onSubmit={sendMessage}>
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask a question…" aria-label="Your message" maxLength={1000} />
              <button aria-label="Send message" disabled={busy || !input.trim()}><ArrowUp size={17} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <button className={`chat-launcher ${open ? "active" : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close assistant" : "Open portfolio assistant"}>
        {open ? <X size={19} /> : <><MessageCircle size={18} /><span>Ask AI</span></>}
      </button>
    </div>
  );
}
