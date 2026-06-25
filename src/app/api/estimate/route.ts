import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  calculateEstimate,
  PROJECT_TYPES,
  QUALITY_OPTIONS,
  type ConstructionQuality,
  type ProjectType,
} from "@/lib/estimator";

interface EstimatePayload {
  fullName: string;
  phone: string;
  city: string;
  projectType: ProjectType;
  plotArea: number;
  floors: number;
  quality: ConstructionQuality;
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const identifier = forwarded ? forwarded.split(",")[0].trim() : "anonymous";
  const { allowed } = checkRateLimit(`estimate:${identifier}`);

  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute, or call us directly." },
      { status: 429 }
    );
  }

  const body = (await req.json().catch(() => null)) as EstimatePayload | null;
  if (!body) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { fullName, phone, city, projectType, plotArea, floors, quality } = body;

  if (!fullName?.trim() || fullName.trim().length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!phone?.trim() || phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (!city?.trim()) {
    return NextResponse.json({ error: "Please enter your city." }, { status: 400 });
  }
  if (!PROJECT_TYPES.includes(projectType)) {
    return NextResponse.json({ error: "Please select a valid project type." }, { status: 400 });
  }
  if (!QUALITY_OPTIONS.includes(quality)) {
    return NextResponse.json({ error: "Please select a valid construction quality." }, { status: 400 });
  }
  if (!plotArea || Number(plotArea) <= 0 || !floors || Number(floors) <= 0) {
    return NextResponse.json(
      { error: "Please enter a valid plot area and number of floors." },
      { status: 400 }
    );
  }

  const { rate, total } = calculateEstimate(Number(plotArea), Number(floors), quality);

  // NOTE: This logs the lead on the server. To persist these submissions
  // (e.g. into a spreadsheet, CRM, or database) and/or notify your sales
  // team by email, wire this up to a provider such as Google Sheets,
  // Airtable, HubSpot, or a database — using server-side credentials
  // stored in environment variables, never in client code.
  console.log("New cost estimator submission:", {
    fullName,
    phone,
    city,
    projectType,
    plotArea: Number(plotArea),
    floors: Number(floors),
    quality,
    ratePerSqft: rate,
    estimatedCost: total,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ success: true, rate, total });
}
