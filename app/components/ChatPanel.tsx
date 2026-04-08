import { motion } from "framer-motion";

type ChatPanelProps = {
  messages: { role: "agent" | "user"; text: string }[];
};

export const ChatPanel = ({ messages }: ChatPanelProps) => (
  <div className="flex flex-col gap-3 rounded-3xl bg-white/80 p-5 shadow-2xl shadow-slate-900/40 ring-1 ring-slate-900/5 backdrop-blur-md">
    {messages.map((message, index) => (
      <motion.div
        key={`${message.role}-${index}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className={`rounded-2xl px-4 py-3 text-sm sm:text-base ${
          message.role === "agent"
            ? "bg-slate-900 text-white"
            : "bg-slate-100 text-slate-900"
        }`}
      >
        {message.text}
      </motion.div>
    ))}
  </div>
);
