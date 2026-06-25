import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  projectType?: string;
  message: string;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const identifier = forwarded ? forwarded.split(",")[0].trim() : "anonymous";
  const { allowed } = checkRateLimit(`contact:${identifier}`);

  if (!allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again in a minute, or call us directly." },
      { status: 429 }
    );
  }

  const body = (await req.json().catch(() => null)) as ContactPayload | null;

  if (!body) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, phone, projectType, message } = body;

  if (!name?.trim() || name.trim().length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!email?.trim() || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!message?.trim() || message.trim().length < 10) {
    return NextResponse.json(
      { error: "Please add a few more details about your project." },
      { status: 400 }
    );
  }

  // NOTE: This logs the enquiry on the server. To actually deliver these
  // enquiries to your inbox, wire this up to an email provider such as
  // Resend (https://resend.com) or Nodemailer + SMTP, using a server-side
  // API key stored in an environment variable — never in client code.
  console.log("New contact enquiry:", {
    name,
    email,
    phone,
    projectType,
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}
