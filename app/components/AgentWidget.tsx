"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChatPanel } from "@/app/components/ChatPanel";
import { ProductGrid } from "@/app/components/ProductGrid";
import type { AgentProduct } from "@/lib/agent";

export const AgentWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "agent" | "user"; text: string }[]>(
    []
  );
  const [products, setProducts] = useState<AgentProduct[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const send = useCallback(
    async (text: string) => {
      if (!text) return;
      setMessages((m) => [...m, { role: "user", text }]);
      setLoading(true);
      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: "widget", message: text }),
        });
        const data = await res.json();
        setMessages((m) => [...m, { role: "agent", text: data.reply }]);
        setProducts(data.products ?? []);
      } catch {
        setMessages((m) => [...m, { role: "agent", text: "Oops — try again." }]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <div>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setOpen((s) => !s)}
          className="rounded-full bg-amber-400 px-4 py-3 shadow-lg"
        >
          Chat
        </button>
      </div>

      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-[360px] rounded-2xl bg-slate-900/95 p-4 shadow-2xl">
          <div className="mb-2 flex items-center justify-between">
            <strong>Shop Assistant</strong>
            <button onClick={() => setOpen(false)} className="text-sm text-white/60">
              Close
            </button>
          </div>
          <ChatPanel messages={messages} />
          {products.length > 0 && <ProductGrid products={products} />}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
              setInput("");
            }}
            className="mt-3 flex gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded-2xl border border-white/10 bg-slate-800/60 px-3 py-2 text-sm text-white"
              placeholder="Say something like 'edgy'..."
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-slate-900"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
};