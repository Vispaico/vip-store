 "use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { ChatPanel } from "@/app/components/ChatPanel";
import { ProductCard } from "@/app/components/ProductCard";
import { AgentWidget } from "@/app/components/AgentWidget";
import type { AgentProduct, AgentResponse } from "@/lib/agent";

export default function HomePage() {
  const sessionId = useMemo(() => crypto.randomUUID(), []);
  const [messages, setMessages] = useState<
    { role: "agent" | "user"; text: string }[]
  >([]);
  const [products, setProducts] = useState<AgentProduct[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendAgentMessage = useCallback(
    async (rawMessage: string, options?: { hideUserMessage?: boolean }) => {
      const message = rawMessage.trim();
      if (!options?.hideUserMessage) {
        setMessages((prev) => [...prev, { role: "user", text: message }]);
      }
      if (!message) return;
      setIsLoading(true);
      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId, message }),
        });
        if (!res.ok) throw new Error("agent request failed");
        const data = (await res.json()) as AgentResponse;
        setMessages((prev) => [...prev, { role: "agent", text: data.reply }]);
        setProducts(data.products ?? []);
      } catch (err) {
        console.error(err);
        setMessages((prev) => [
          ...prev,
          { role: "agent", text: "Something went wrong — please try again." },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [sessionId]
  );

  useEffect(() => {
    sendAgentMessage("hello", { hideUserMessage: true });
  }, [sendAgentMessage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendAgentMessage(inputValue);
    setInputValue("");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-10">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-white/50">
            Phase 2 · Product intelligence
          </p>
          <h1 className="text-4xl font-semibold">Agent-guided streetwear</h1>
          <p className="text-lg text-white/70">
            Tell the agent the vibe you want and get curated graffiti shirts on
            demand.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_1.9fr]">
          <ChatPanel messages={messages} />
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Curated drops</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {products.length > 0 ? (
                products.slice(0, 4).map((p) => (
                  <ProductCard key={p.url} product={p} />
                ))
              ) : (
                <div className="col-span-full rounded-2xl border border-white/20 bg-white/5 p-8 text-sm text-white/60">
                  Start with a vibe—edgy, minimal, bold—and I’ll fetch matching
                  pieces.
                </div>
              )}
            </div>
          </div>
        </section>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/30 p-4"
        >
          <label className="text-sm text-white/60">
            Ask for a vibe or product idea
          </label>
          <div className="flex gap-3">
            <input
              value={inputValue}
              onChange={(ev) => setInputValue(ev.target.value)}
              className="flex-1 rounded-2xl border border-white/20 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/60 focus:outline-none focus:ring-0"
              placeholder="e.g. I want something edgy"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 disabled:opacity-50"
            >
              {isLoading ? "Searching…" : "Send"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

// mount widget
export const WidgetMount = () => <AgentWidget />;