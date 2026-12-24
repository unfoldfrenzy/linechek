const reply = (body, status = 200) => Response.json(body, { status });

export default async (req) => {
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);
  const { GEMINI_API_KEY, ACCESS_CODE, GEMINI_MODEL = "gemini-3.8-flash" } = process.env;
  if (!GEMINI_API_KEY || !ACCESS_CODE) return reply({ error: "Set GEMINI_API_KEY and ACCESS_CODE in Netlify, then redeploy." }, 500);

  const { prompt, json, code } = await req.json().catch(() => ({}));
  if (code !== ACCESS_CODE) return reply({ error: "Wrong access code." }, 401);
  if (typeof prompt !== "string" || prompt.length > 40000) return reply({ error: "Text is missing or too long." }, 400);

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: json ? { responseMimeType: "application/json" } : {},
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return reply({ error: data.error?.message || "AI request failed." }, res.status);
  const text = (data.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
  return text ? reply({ text }) : reply({ error: "The AI returned nothing. Try again." }, 502);
};

export const config = { path: "/api/ai" };
