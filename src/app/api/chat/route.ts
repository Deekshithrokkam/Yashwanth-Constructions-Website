import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/system-prompt";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

const MAX_HISTORY = 10;
const MAX_MESSAGE_LENGTH = 1500;
const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

function getClientIdentifier(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "anonymous";
}

export async function POST(req: NextRequest) {
  try {
    const identifier = getClientIdentifier(req);
    const { allowed, resetAt } = checkRateLimit(identifier);

    if (!allowed) {
      const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
      return NextResponse.json(
        {
          error:
            "You've sent a lot of messages in a short time. Please wait a moment before trying again, or call us directly at +91 79974 81651.",
        },
        { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not set in the environment.");
      return NextResponse.json(
        {
          error:
            "The AI assistant isn't configured yet. Please call +91 79974 81651 or use the contact form below.",
        },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    const message: unknown = body?.message;
    const history: unknown = body?.history;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "A message is required." }, { status: 400 });
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Please keep messages under ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 }
      );
    }

    const safeHistory: IncomingMessage[] = Array.isArray(history)
      ? history
          .filter(
            (m): m is IncomingMessage =>
              m &&
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string"
          )
          .slice(-MAX_HISTORY)
      : [];

    const contents = [
      ...safeHistory.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.slice(0, MAX_MESSAGE_LENGTH) }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);

    let response: Response;
    try {
      response = await fetch(`${GEMINI_API_BASE}/${model}:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          system_instruction: { parts: [{ text: buildSystemPrompt() }] },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 700,
          },
          safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
          ],
        }),
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      console.error("Gemini API error:", response.status, errorBody);

      if (response.status === 400 && errorBody.includes("API key")) {
        return NextResponse.json(
          { error: "The AI assistant's API key looks invalid. Please contact the site administrator." },
          { status: 500 }
        );
      }
      return NextResponse.json(
        {
          error:
            "The AI assistant is temporarily unavailable. Please try again shortly, or call +91 79974 81651.",
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    const finishReason = data?.candidates?.[0]?.finishReason;

    if (!reply) {
      if (finishReason === "SAFETY") {
        return NextResponse.json(
          { error: "I can't help with that particular question. Could you rephrase it?" },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { error: "I didn't quite catch that. Could you try rephrasing your question?" },
        { status: 200 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { error: "That took too long to answer. Please try again." },
        { status: 504 }
      );
    }
    console.error("Unexpected chat API error:", error);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again in a moment." },
      { status: 500 }
    );
  }
}
