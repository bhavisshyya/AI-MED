import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { db } from "@/config/db";
import { SessionChatTable } from "@/config/schema";
import { eq } from "drizzle-orm";

function formatMessages(messages: { role: string; text: string }[]): string {
  return messages
    .map(msg => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.text}`)
    .join("\n");
}

const REPORT_GEN_PROMPT = (
  formattedMessage: string,
  sessionDetail: any,
  sessionId: string
) => `
You are an AI Medical Voice Agent that just completed a conversation with a patient.

Conversation Transcript: 
${formattedMessage}

Session Metadata:
- sessionId: ${sessionId}
- agent: ${sessionDetail?.selectedDoctor?.specialist || "Unknown Specialist"}
- timestamp: ${new Date().toISOString()}

Generate the following JSON summary:
{
  "sessionId": "${sessionId}",
  "agent": "${sessionDetail?.selectedDoctor?.specialist || "Unknown Specialist"}",
  "timestamp": "${new Date().toISOString()}",
  "chiefComplaint": "string",
  "summary": "string",
  "symptoms": ["symptom1", "symptom2"],
  "duration": "string",
  "severity": "string",
  "medicationsMentioned": ["med1", "med2"],
  "recommendations": ["rec1", "rec2"]
}

Only fill out fields that can be reasonably inferred. Do not add any explanation or extra text.
`;

export async function POST(req: NextRequest) {
  const { message, sessionDetail, sessionId } = await req.json();

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const formattedMessage = formatMessages(message);
    const prompt = REPORT_GEN_PROMPT(formattedMessage, sessionDetail, sessionId);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const raw = response.text
    const jsonMatch = raw?.match(/(\{[\s\S]*\})/);
    if (!jsonMatch) {
      throw new Error("No valid JSON found in Gemini response.");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    await db
      .update(SessionChatTable)
      .set({
       report:parsed,
       conversation:message
      })
      .where(eq(SessionChatTable.sessionId, sessionId));

    return NextResponse.json(parsed );

  } catch (error) {
    console.error("Error in report generation:", error);
    return NextResponse.json(
      { error: "Failed to generate report", details: error },
      { status: 500 }
    );
  }
}
