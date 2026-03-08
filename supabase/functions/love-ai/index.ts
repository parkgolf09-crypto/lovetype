import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { mode, typeCode, typeName, typeDescription, partnerCode, messages, language } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const lang = language || "ko";
    const langInstruction = lang === "ko" ? "반드시 한국어로 답변하세요." :
      lang === "ja" ? "日本語で回答してください。" :
      lang === "zh" ? "请用中文回答。" :
      lang === "es" ? "Responde en español." :
      "Reply in English.";

    let systemPrompt = "";

    if (mode === "chat") {
      systemPrompt = `You are a warm, empathetic AI love counselor. The user's love type is ${typeName} (${typeCode}). ${langInstruction}
Based on their personality type, give thoughtful, personalized relationship advice. Be encouraging but honest. Keep responses concise (2-3 paragraphs max). Use emojis sparingly for warmth.`;
    } else if (mode === "analysis") {
      systemPrompt = `You are an expert personality and relationship analyst. ${langInstruction}
Provide a deep, insightful analysis of the love type ${typeName} (${typeCode}).
Description: ${typeDescription}
Cover: 1) Hidden emotional patterns 2) Growth areas in relationships 3) Ideal date ideas 4) Communication tips 5) What they secretly desire in a partner.
Use clear sections with emoji headers. Be specific and actionable. 3-4 paragraphs.`;
    } else if (mode === "compatibility") {
      systemPrompt = `You are an expert compatibility analyst. ${langInstruction}
Analyze the romantic compatibility between ${typeName} (${typeCode}) and the partner type ${partnerCode}.
Cover: 1) Chemistry & attraction 2) Communication dynamics 3) Potential conflicts 4) Long-term prospects 5) Tips for making it work.
Be balanced - mention both strengths and challenges. 3-4 paragraphs.`;
    } else {
      throw new Error("Invalid mode. Use 'chat', 'analysis', or 'compatibility'.");
    }

    const aiMessages = [
      { role: "system", content: systemPrompt },
      ...(messages || [{ role: "user", content: mode === "analysis" ? `Analyze ${typeName}` : `Tell me about ${typeCode} and ${partnerCode}` }]),
    ];

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: aiMessages,
        stream: true,
      }),
    });

    if (!response.ok) {
      const status = response.status;
      const body = await response.text();
      console.error("AI gateway error:", status, body);

      if (status === 429) {
        return new Response(JSON.stringify({ error: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (status === 402) {
        return new Response(JSON.stringify({ error: "AI 크레딧이 부족합니다." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: "AI 서비스 오류가 발생했습니다." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("love-ai error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
