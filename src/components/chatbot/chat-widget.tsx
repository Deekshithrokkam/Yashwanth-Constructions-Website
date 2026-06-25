"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Eraser,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { MessageBubble } from "@/components/chatbot/message-bubble";
import { TypingIndicator } from "@/components/chatbot/typing-indicator";
import { siteConfig } from "@/lib/site-config";
import type { ChatMessage } from "@/types";

const STORAGE_KEY = "yc-chat-history";

const suggestedQuestions = [
  "What services do you offer?",
  "How much does construction cost per sq.ft?",
  "What's your construction process?",
  "How do I book a free consultation?",
];

const quickActions = [
  { label: "Services", prompt: "What services do you offer?" },
  { label: "Pricing", prompt: "How is the cost of a project estimated?" },
  { label: "Timeline", prompt: "How long does a typical project take?" },
  { label: "Location", prompt: "Where is your office located?" },
];

function createMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return { id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, role, content, createdAt: Date.now() };
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load history once on mount.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch {
      // ignore corrupted storage
    }
  }, []);

  // Persist history whenever it changes.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // storage may be full or unavailable — fail silently, chat still works
    }
  }, [messages]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) {
      setHasOpenedOnce(true);
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMessage = createMessage("user", trimmed);
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(0, -1).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || "Something went wrong. Please try again.");
        if (res.status !== 429) {
          setMessages((prev) => [...prev, createMessage("assistant", data.error || "Something went wrong. Please try again.")]);
        }
        return;
      }

      setMessages((prev) => [...prev, createMessage("assistant", data.reply)]);
    } catch {
      setError("Couldn't reach the assistant. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function clearChat() {
    setMessages([]);
    setError(null);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <>
      <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-50 flex flex-col items-end gap-3 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-6">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-[min(640px,75vh)] w-[min(380px,92vw)] flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-background shadow-2xl"
              role="dialog"
              aria-label="AI Construction Assistant chat"
            >
              <div className="flex items-center justify-between gap-2 bg-navy-950 px-4 py-3.5 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold leading-tight">AI Construction Assistant</p>
                    <p className="text-[11px] text-steel-300">Gemini-powered &middot; {siteConfig.shortName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={clearChat}
                    aria-label="Clear conversation"
                    title="Clear conversation"
                    className="rounded-full p-2 text-steel-300 hover:bg-white/10 hover:text-white"
                  >
                    <Eraser className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close chat"
                    className="rounded-full p-2 text-steel-300 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div ref={scrollRef} className="chat-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4">
                {messages.length === 0 && (
                  <div className="space-y-4">
                    <div className="flex gap-2.5">
                      <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                        <Building2 className="h-3.5 w-3.5" />
                      </div>
                      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-foreground/[0.06] px-4 py-2.5 text-sm leading-relaxed">
                        Hi! I&apos;m the {siteConfig.shortName} AI assistant. Ask me about our services, the
                        construction process, cost estimates, or how to book a free consultation.
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pl-9">
                      {suggestedQuestions.map((q) => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs text-foreground/75 transition-colors hover:border-gold-400/50 hover:text-gold-500"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((m) => (
                  <MessageBubble key={m.id} message={m} />
                ))}

                {loading && (
                  <div className="flex gap-2.5">
                    <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                      <Building2 className="h-3.5 w-3.5" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm bg-foreground/[0.06] px-3">
                      <TypingIndicator />
                    </div>
                  </div>
                )}

                {error && (
                  <p className="rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>
                )}
              </div>

              <div className="border-t border-foreground/10 p-3">
                <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
                  {quickActions.map((qa) => (
                    <button
                      key={qa.label}
                      onClick={() => sendMessage(qa.prompt)}
                      disabled={loading}
                      className="flex-shrink-0 rounded-full bg-foreground/[0.05] px-3 py-1.5 text-xs font-medium text-foreground/70 transition-colors hover:bg-gold-400/15 hover:text-gold-600 disabled:opacity-50"
                    >
                      {qa.label}
                    </button>
                  ))}
                </div>
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about your project…"
                    maxLength={1500}
                    disabled={loading}
                    className="h-11 flex-1 rounded-full border border-foreground/15 bg-foreground/[0.03] px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 sm:text-sm"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={loading || !input.trim()}
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
                <p className="mt-2 text-center text-[10px] text-muted-foreground">
                  AI responses may be inaccurate. Call{" "}
                  <a href={`tel:${siteConfig.phoneRaw}`} className="underline">
                    {siteConfig.phone}
                  </a>{" "}
                  for a binding quote.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen((o) => !o)}
          whileTap={{ scale: 0.94 }}
          aria-label={open ? "Close AI assistant" : "Open AI assistant"}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold-400 text-navy-950 shadow-[0_10px_30px_-8px_rgba(212,162,76,0.7)] transition-transform hover:scale-105"
        >
          {!hasOpenedOnce && !open && (
            <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold-400/50" />
          )}
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          {!hasOpenedOnce && !open && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-steel-500 text-[10px] font-bold text-white">
              AI
            </span>
          )}
        </motion.button>
      </div>

      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
          `Hi ${siteConfig.shortName}, I'd like to know more about your construction services.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-105 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:left-6"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
