import { NextRequest, NextResponse } from "next/server";
import { searchKnowledgeBase } from "@/lib/knowledgeSearch";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message : "";

    if (!message.trim()) {
      return NextResponse.json(
        { answer: "Please type a question so I can try to help." },
        { status: 200 }
      );
    }

    const answer = searchKnowledgeBase(message);
    return NextResponse.json({ answer }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { answer: "Something went wrong reading that question. Please try again." },
      { status: 200 }
    );
  }
}
