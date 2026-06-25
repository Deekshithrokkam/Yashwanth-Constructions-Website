"use client";

import ReactMarkdown from "react-markdown";
import { Building2, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex w-full gap-2.5", isUser ? "flex-row-reverse" : "flex-row")}>
      <div
        className={cn(
          "mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-steel-500 text-white" : "bg-gold-400 text-navy-950"
        )}
      >
        {isUser ? <User className="h-3.5 w-3.5" /> : <Building2 className="h-3.5 w-3.5" />}
      </div>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-steel-500 text-white"
            : "rounded-tl-sm bg-foreground/[0.06] text-foreground"
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose-chat">
            <ReactMarkdown
              components={{
                a: (props) => (
                  <a {...props} target="_blank" rel="noopener noreferrer" className="text-gold-500 underline" />
                ),
                ul: (props) => <ul {...props} className="my-1.5 ml-4 list-disc space-y-1" />,
                ol: (props) => <ol {...props} className="my-1.5 ml-4 list-decimal space-y-1" />,
                p: (props) => <p {...props} className="mb-2 last:mb-0" />,
                strong: (props) => <strong {...props} className="font-semibold text-gold-300" />,
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}
