// import { openai } from "@/config/openAiModel";
// import { AIDoctorAgents } from "@/shared/list";
// import { NextRequest, NextResponse } from "next/server";
// import {GoogleGenAI} from '@google/genai'
// export async function POST(req:NextRequest){
//     const {notes} = await req.json();
//     try {   
//         const completion = await openai.chat.completions.create({
//             model: "deepseek/deepseek-r1-0528:free",
//             messages: [
//             {
//                 "role": "system",
//                 "content": JSON.stringify(AIDoctorAgents)
//             },
//             {
//                 "role": "user",
//                 "content": "User Notes/Symptoms: " + notes + ",Depends On user Notes/Symptoms, Please Suggest List of Doctors. Return Object in JSON only "
//             }
//             ],
            
//         });
//         const rawResp = completion.choices[0].message.content || '';
//         console.log(rawResp);

//         const jsonMatch = rawResp.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
//         if (!jsonMatch) {
//         console.log("RAW RESPONSE:", rawResp);
//         throw new Error("No valid JSON found in response");
//         }

//         const parsed = JSON.parse(jsonMatch[0]);
//         console.log("gem",parsed);
//         return NextResponse.json(parsed);
//     } catch (error) {
//         console.log(error);
//         return NextResponse.json(
//             { error: "Failed to parse or fetch doctor suggestions." },
//             { status: 500 }
//         );
//     }
// }

import { NextRequest, NextResponse } from "next/server";
import { AIDoctorAgents } from "@/shared/list";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  const { notes } = await req.json();

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          text: `System: You are an intelligent medical assistant. Below is a list of doctor objects, each with fields like id, specialist, description, image, agentPrompt, voiceId, and subscriptionRequired.`
        },
        {
          text: `Here is the list:\n${JSON.stringify(AIDoctorAgents)}`
        },
        {
          text: `User: Based on the following user notes/symptoms: "${notes}", return ONLY the most relevant doctor objects from the list above. DO NOT modify the doctor objects. Return ONLY a JSON object like:
    {
      "suggestedDoctors": [ /* One or more exact matches from the list above */ ]
    }`
        }
      ],
    });

       //@ts-ignore
    const rawText = result.candidates[0]?.content?.parts?.[0]?.text ?? "";
    const jsonMatch = rawText.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (!jsonMatch) {
      throw new Error("No valid JSON found in Gemini response.");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    console.log("gem",parsed);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Gemini error:", error);
    return NextResponse.json(
      { error: "Failed to parse or fetch doctor suggestions." },
      { status: 500 }
    );
  }
}
