"use client";

import { BottomSheet } from "@/components/ui/BottomSheet";
import { cn } from "@/lib/cn";
import { QUICK_REPLIES, WALKER_REPLIES, type Walker } from "@/lib/data";
import { Send } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";

export type ChatMessage = { id: number; from: "walker" | "me"; text: string; time: string };

export function MessageSheet({
  open,
  onClose,
  walker,
  messages,
  onSend,
  typing,
}: {
  open: boolean;
  onClose: () => void;
  walker: Walker;
  messages: ChatMessage[];
  onSend: (text: string) => void;
  typing: boolean;
}) {
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const first = walker.name.split(" ")[0];

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, typing, open]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft("");
  }

  return (
    <BottomSheet open={open} onClose={onClose} title={`Message ${first}`} description="Replies usually arrive within a minute.">
      <div ref={listRef} className="no-scrollbar -mx-1 max-h-[38dvh] space-y-2 overflow-y-auto px-1 py-1" aria-live="polite">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[80%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug",
                m.from === "me" ? "rounded-br-[6px] bg-collar text-collar-ink" : "rounded-bl-[6px] bg-[var(--line)] text-ink",
              )}
            >
              {m.text}
              <span className={cn("mt-1 block text-[12px]", m.from === "me" ? "opacity-75" : "text-mute")}>{m.time}</span>
            </div>
          </motion.div>
        ))}
        {typing && (
          <div className="flex">
            <div className="flex items-center gap-1 rounded-[20px] rounded-bl-[6px] bg-[var(--line)] px-4 py-3.5" aria-label={`${first} is typing`}>
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-1.5 rounded-full bg-mute"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 sm:-mx-6 sm:px-6">
        {QUICK_REPLIES.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSend(q)}
            className="h-10 shrink-0 rounded-full border border-[var(--line)] bg-[var(--glass)] px-4 text-[14px] font-medium text-ink-2 hover:text-ink"
          >
            {q}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-3 flex items-center gap-2">
        <label htmlFor="chat-input" className="sr-only">
          Message {first}
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Write to ${first}`}
          autoComplete="off"
          className="h-12 flex-1 rounded-full border border-[var(--line)] bg-[var(--glass)] px-4 text-[16px] outline-none focus:border-collar"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim()}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-collar text-collar-ink transition-opacity disabled:opacity-40"
        >
          <Send className="size-5" aria-hidden />
        </button>
      </form>
    </BottomSheet>
  );
}

export function replyFor(text: string, dog: string) {
  return WALKER_REPLIES[text] ?? `Got it. ${dog} and I will keep that in mind.`;
}
