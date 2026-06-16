import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    // Simple validation
    if (!email) {
      return NextResponse.json(
        { error: "Email address is required." },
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
    const subscription = await db.saveNewsletter(email);

    if (!subscription) {
      return NextResponse.json(
        { error: "This email address is already subscribed to our newsletter." },
        { status: 400 }
      );
    }

    console.log("New Newsletter Subscribed:", subscription);

    return NextResponse.json(
      { message: "You have successfully subscribed!", data: subscription },
      { status: 200 }
    );
  } catch (error) {
    console.error("API newsletter error:", error);
    return NextResponse.json(
      { error: "An unexpected server error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
