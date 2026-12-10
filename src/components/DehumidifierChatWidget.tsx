"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT } from "@/lib/site";

interface Msg {
  role: "user" | "assistant";
  content: string;
  options?: string[];
}

export default function DehumidifierChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("anon");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi! Ask me how to estimate your monthly dehumidifier electricity bill, measure real compressor cycling with a watt meter, or compare models for a basement, laundry room, or beach house.",
      options: [
        "How much does a 50-pint dehumidifier cost per month?",
        "How do I measure compressor cycling with a watt meter?",
        "Best setup for a damp basement vs. beach house?",
      ],
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("drc_visitor_id");
      if (stored) {
        setVisitorId(stored);
      } else {
        const id = "v_" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("drc_visitor_id", id);
        setVisitorId(id);
      }
      const savedSess = localStorage.getItem("drc_session_id");
      if (savedSess) setSessionId(savedSess);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://dehumidifierruncost.com",
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem("drc_session_id", data.session_id);
        } catch {
          // ignore
        }
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Try our Monthly Run Cost Calculator on the home page to plug in your wattage, cycling hours, and utility rate.",
          options: Array.isArray(data?.suggested_options) ? data.suggested_options : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection interrupted. Please try again or use our Monthly Run Cost Calculator.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[480px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0c4a6e] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Dehumidifier Cost Advisor</p>
              <p className="text-[11px] text-sky-200">Online · Mini AI Model</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-sm text-sky-100 hover:bg-white/10"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0c4a6e] text-white"
                      : "border border-slate-200 bg-white text-slate-800 shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.options && i === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-left text-xs font-medium text-teal-900 transition hover:bg-teal-100"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-slate-500">Calculating answer...</div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about watts, kWh, or models..."
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0c4a6e]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0d9488] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#0c4a6e] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#082f49]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>Ask Cost Advisor</span>
        </button>
      )}
    </div>
  );
}
