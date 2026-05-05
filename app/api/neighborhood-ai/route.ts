import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type AIResponse = {
  ai_score: number;
  ai_summary: string;
  ai_pros: string[];
  ai_cons: string[];
};

function cleanGeminiJson(text: string) {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
}

function normalizeAIResponse(data: Partial<AIResponse>): AIResponse {
  return {
    ai_score:
      typeof data.ai_score === "number"
        ? Math.min(100, Math.max(0, Math.round(data.ai_score)))
        : 50,
    ai_summary:
      typeof data.ai_summary === "string" && data.ai_summary.trim()
        ? data.ai_summary
        : "AI analysis is not available for this neighborhood yet.",
    ai_pros: Array.isArray(data.ai_pros) ? data.ai_pros.slice(0, 3) : [],
    ai_cons: Array.isArray(data.ai_cons) ? data.ai_cons.slice(0, 3) : [],
  };
}

export async function POST(req: Request) {
  try {
    const geminiApiKey = process.env.GEMINI_API_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!geminiApiKey || !supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        { error: "Missing environment variables" },
        { status: 500 }
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    const neighborhood = await req.json();

    if (!neighborhood?.id || !neighborhood?.name) {
      return NextResponse.json(
        { error: "Invalid neighborhood data" },
        { status: 400 }
      );
    }

    const prompt = `
You are a Lisbon real estate analyst.

Analyze this neighborhood:
${JSON.stringify(neighborhood, null, 2)}

Return ONLY valid JSON:
{
  "ai_score": number,
  "ai_summary": "short insight under 35 words",
  "ai_pros": ["pro 1", "pro 2", "pro 3"],
  "ai_cons": ["con 1", "con 2", "con 3"]
}

Scoring rules:
- Most scores must be between 55 and 85.
- 90+ is rare.
- Never give 100 unless exceptional.
- Penalize very high price, weak yield, weak growth, poor transport.
- Reward balanced price/value, safety, transport, amenities, growth.
- Use only provided data.
- Return JSON only.
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 500,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!response.ok) {
      const details = await response.text();
      return NextResponse.json(
        { error: "Gemini API failed", details },
        { status: response.status }
      );
    }

    const result = await response.json();
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    let parsed: Partial<AIResponse>;

    try {
      parsed = JSON.parse(cleanGeminiJson(text));
    } catch {
      return NextResponse.json(
        { error: "Failed to parse Gemini response", raw: text },
        { status: 500 }
      );
    }

    const normalized = normalizeAIResponse(parsed);

    const { error: updateError } = await supabaseAdmin
      .from("neighborhoods")
      .update({
        ai_score: normalized.ai_score,
        ai_summary: normalized.ai_summary,
        ai_pros: normalized.ai_pros,
        ai_cons: normalized.ai_cons,
      })
      .eq("id", neighborhood.id);

    if (updateError) {
      return NextResponse.json(
        {
          error: "Supabase update failed",
          details: updateError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      ...normalized,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "AI analysis failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}