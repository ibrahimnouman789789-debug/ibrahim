import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const inquiries = await db.getInquiries();
    return NextResponse.json({ data: inquiries }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    return NextResponse.json(
      { error: "Failed to fetch inquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { description, budgetRange, timeline, name, email, additionalRequirements, fileName } = body;

    // Simple validation
    if (!description || !budgetRange || !timeline || !name || !email) {
      return NextResponse.json(
        { error: "Missing required fields. Please fill out all required wizard steps." },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address format." },
        { status: 400 }
      );
    }

    // Save record to database
    const submission = await db.saveInquiry({
      name,
      email,
      description,
      budgetRange,
      timeline,
      fileName: fileName || "",
      additionalRequirements: additionalRequirements || "",
    });

    console.log("New Project Inquiry Saved:", submission);

    return NextResponse.json(
      { message: "Your project inquiry was successfully received!", data: submission },
      { status: 200 }
    );
  } catch (error) {
    console.error("API inquiry error:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
