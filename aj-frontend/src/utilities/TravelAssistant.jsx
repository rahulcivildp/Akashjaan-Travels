import { useState } from "react";
import { MessageCircle, Plane, Send } from "lucide-react";

const answer = (text) => {
  const value = text.toLowerCase();
  if (value.includes("baggage") || value.includes("luggage"))
    return "Baggage allowance varies by airline and fare. Check the selected flight's fare details before booking.";
  if (value.includes("cancel") || value.includes("refund"))
    return "Cancellation and refund rules depend on your fare. Flexible fares offer the most freedom.";
  if (value.includes("visa"))
    return "Visa requirements depend on your passport and destination. Please check the destination's official immigration website.";
  return "I can help with destinations, baggage rules, visas, and flight planning. Where would you like to go?";
};

export default function TravelAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "assistant",
      text: "Hi! I'm Akash, your travel companion. How can I help with your next trip?",
    },
  ]);
  const send = (event, preset) => {
    event?.preventDefault();
    const text = (preset || input).trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      { from: "user", text },
      { from: "assistant", text: answer(text) },
    ]);
    setInput("");
  };
  return (
    <div className="fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <section className="mb-3 flex h-[min(540px,calc(100svh-7rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/25">
          <header className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-sky-400 text-slate-950">
                <Plane size={18} fill="currentColor" />
              </span>
              <div>
                <h2 className="text-sm font-bold">Akash Travel Assistant</h2>
                <p className="text-xs text-sky-200">
                  Usually replies instantly
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-2xl text-slate-300"
              aria-label="Close travel assistant"
            >
              ×
            </button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${item.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-5 ${item.from === "user" ? "rounded-br-md bg-sky-500 text-slate-950" : "rounded-bl-md bg-white text-slate-700 shadow-sm ring-1 ring-slate-200"}`}
                >
                  {item.text}
                </p>
              </div>
            ))}
            <div className="pt-2">
              <p className="mb-2 text-xs font-semibold text-slate-400">
                Try asking
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Where can I fly this weekend?",
                  "Baggage allowance",
                  "Do I need a visa?",
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => send(null, prompt)}
                    className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <form
            onSubmit={send}
            className="flex gap-2 border-t border-slate-100 p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-w-0 flex-1 rounded-xl bg-slate-100 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-300"
              placeholder="Ask about your trip..."
            />
            <button
              className="grid size-10 place-items-center rounded-xl bg-sky-500 text-slate-950"
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 rounded-full bg-slate-900 p-2.5 sm:p-1 text-sm font-bold text-white shadow-xl"
      >
        <span className="grid size-10 place-items-center rounded-full bg-sky-400 text-slate-950">
          <MessageCircle size={19} />
        </span>
        <span className="hidden sm:inline" style={{ textAlign: "left", paddingRight: "0.5rem" }}>
          Need travel help?
        </span>
      </button>
    </div>
  );
}
