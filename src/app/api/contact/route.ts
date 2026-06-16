import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, projectType, budget, timeline, message } = body;

    // Simple validation
    if (!name || !email || !projectType || !budget || !timeline || !message) {
      return NextResponse.json(
        { error: "Missing required fields. Please fill out all required inputs." },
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
    const submission = await db.saveContact({
      name,
      email,
      company: company || "",
      projectType,
      budget,
      timeline,
      message,
    });

    console.log("New Contact Submission Saved:", submission);

    return NextResponse.json(
      { message: "Your message was successfully received!", data: submission },
      { status: 200 }
    );
  } catch (error) {
    console.error("API contact error:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
