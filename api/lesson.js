// Vercel serverless function: POST /api/lesson  { q, lang:"bn|hi|en", more?:"text of step the student did not understand" }
// -> { title, steps:[{say, mood, keep, ops:[...]}] }   Uses the same env key as chat: NIRU_AI_GROQ_KEY
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = process.env.NIRU_MODEL_BIG || "llama-3.3-70b-versatile";
const LANG = { bn: "Bangla (Bengali script)", hi: "Hindi (Devanagari script)", en: "English" };

const SYSTEM = (lang, more) => `You are an animated whiteboard teacher. Reply with ONE JSON object only, no markdown.
Language for every "say" and every on-board text: ${LANG[lang] || LANG.en}. Math symbols and numbers may stay as usual.
Schema: {"title":"short title","steps":[{"say":"1-2 short spoken sentences","mood":"happy|explaining|thinking|confused|surprised","keep":false,"ops":[ ... ]}]}
Board is 400x400 (x right, y down). Keep content inside 20..380. Op types:
{"k":"text","x":200,"y":120,"s":"2x + 3 = 7","c":"gold","z":26}   (z = size 14-40, text is centered at x; max 28 chars)
{"k":"line","p":[[x,y],[x,y],...],"c":"cyan","w":3,"close":false,"fill":false}
{"k":"circle","x":200,"y":200,"r":40,"c":"rose","fill":false}
{"k":"arrow","p":[[x1,y1],[x2,y2]],"c":"violet"}
Colors: white gold cyan rose violet green.
Rules: ${more
  ? `The student did NOT understand this step: "${String(more).slice(0, 500)}". Re-teach just that idea in 2-4 VERY small steps, simpler words, one tiny action per step, with a simple picture or example. keep=false on the first step; later steps may use keep=true to add to the same board.`
  : `Teach the student's question completely: 5-9 steps. Show EVERY small step of the method, including each tiny calculation, one per step. Start with the idea, then the method, then a worked example, then a short recap. Use keep=true when a step adds to the previous board, keep=false to start a clean board. 3-10 ops per step. Draw diagrams (shapes, number lines, arrows, labelled parts) wherever they help.`}
Never place text over other text; use different y positions (at least 34 apart).`;

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed." }); }
  const key = process.env.NIRU_AI_GROQ_KEY;
  if (!key) return res.status(500).json({ error: "Missing NIRU_AI_GROQ_KEY in Vercel Environment Variables." });
  let b = req.body; if (typeof b === "string") { try { b = JSON.parse(b); } catch (_) { b = null; } }
  const q = String((b && b.q) || "").trim().slice(0, 600);
  if (!q) return res.status(400).json({ error: "No question." });
  const lang = LANG[b.lang] ? b.lang : "en";
  try {
    const r = await fetch(GROQ_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: MODEL, temperature: 0.4, max_tokens: 4000,
        response_format: { type: "json_object" },
        messages: [{ role: "system", content: SYSTEM(lang, b.more) }, { role: "user", content: q }],
      }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ error: "AI provider error: " + ((d.error && d.error.message) || r.status) });
    let txt = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || "";
    txt = txt.replace(/^```(?:json)?|```$/g, "").trim();
    const out = JSON.parse(txt);
    if (!out || !Array.isArray(out.steps) || !out.steps.length) return res.status(502).json({ error: "Empty lesson." });
    return res.status(200).json(out);
  } catch (e) {
    return res.status(500).json({ error: "Lesson failed: " + (e && e.message ? e.message : "unknown") });
  }
};
