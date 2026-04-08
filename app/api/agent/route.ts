import { NextRequest, NextResponse } from "next/server";
import { processAgentMessage } from "@/app/lib/agent";

type RequestBody = {
  message: string;
  sessionId: string;
};

export async function POST(request: NextRequest) {
  const body: RequestBody = await request.json();

  if (!body.message || !body.sessionId) {
    return NextResponse.json(
      { error: "message and sessionId are required" },
      { status: 400 }
    );
  }

  const response = await processAgentMessage(body.sessionId, body.message);

  return NextResponse.json({
    reply: response.reply,
    products: response.products,
  });
}
