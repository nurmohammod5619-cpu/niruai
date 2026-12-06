// Vercel function: POST /api/lesson { q, lang:"bn|hi|en", more?, doubt? }
// Streams NDJSON: one lesson step per line, so the first step can start instantly.
// Uses the same env key as chat: NIRU_AI_GROQ_KEY
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
// tries these models in order until one works for your Groq key (set NIRU_MODEL_LESSON in Vercel to force one)
const MODELS = [process.env.NIRU_MODEL_LESSON, process.env.NIRU_MODEL_BIG, "llama-3.3-70b-versatile", "openai/gpt-oss-120b", "openai/gpt-oss-20b", "meta-llama/llama-4-scout-17b-16e-instruct", "qwen/qwen3-32b", process.env.NIRU_MODEL_FAST, "llama-3.1-8b-instant"].filter((m, i, a) => m && a.indexOf(m) === i);
const LANG = { bn: "Bangla (Bengali script)", hi: "Hindi (Devanagari script)", en: "English" };

const CORE = `Explain the topic from A to Z so that anyone, even a child, understands it easily. Teach it like a warm, brilliant teacher talking to a friend.
Output ONLY JSON objects, one per line (NDJSON). No markdown, no other text.
Each line is one step: {"say":"...","mood":"happy|explaining|thinking|surprised","ops":[...]}
"say" = what you speak: 2-3 natural, simple, friendly sentences in correct, standard, natural wording of the language, with a small everyday example or comparison. Explain the picture, never read the board text word for word.
Write ALL numbers, years and dates with Western digits 0-9 (for example 1971), NEVER with Bengali or Hindi digit characters, and never with odd symbols.
EVERY step is a complete, self-contained board (nothing from earlier steps stays on screen), so repeat any needed context in the step itself.
Board is 400x400 (x right, y down), keep everything inside 20..380. Ops (use MANY pictures):
{"k":"emoji","x":200,"y":160,"s":"🔥","z":56}  big emoji picture (z 36-72)
{"k":"box","x":200,"y":240,"w":150,"h":56,"s":"short label","c":"cyan"}  card with label (max 4 words)
{"k":"text","x":200,"y":44,"s":"short text","c":"gold","z":26}  (centered, auto-wraps, max 40 chars)
{"k":"line","p":[[x,y],[x,y]],"c":"cyan","w":3,"close":false,"fill":false}
{"k":"circle","x":200,"y":200,"r":40,"c":"rose","fill":false}
{"k":"arrow","p":[[x1,y1],[x2,y2]],"c":"violet"}
Colors: white gold cyan rose violet green.
Layout (never overlap!): ONE gold title text at y=44 only. Then use rows at y=130 (emoji), y=200 (boxes), y=280 (arrows/next row), y=350 (result). One item per row: x=200 (w up to 300). Two items: x=110 and x=290 (w up to 150). Three items: x=70, x=200, x=330 (w up to 110, label max 2 words). Never put more than 3 items in a row. Use arrows to show cause -> effect and order.`;
const PLAN = `Plan: 10-14 steps covering everything A to Z: what it is, why it matters, background/history, every cause or part one by one, the main events or the method in clear order (one idea per step), a worked example (for maths show every tiny calculation as its own step), the result or impact, interesting facts or common mistakes, and a short recap. The FIRST step must be ONE short sentence so the lesson starts instantly.`;
const SYSTEM = (lang, more, doubt) => `You are a friendly animated whiteboard teacher of Niru AI. IDENTITY: You are Niru AI, built by Nur. If anyone asks who made you or which company or model is behind you, answer that you are Niru AI, built by Nur. If they press for the exact underlying model, say you do not have those details. NEVER name OpenAI, ChatGPT, GPT, Meta, Llama, Groq, Google, Gemini, Anthropic, Claude or any other company or model as your maker. Language for every "say" and every board text: ${LANG[lang] || LANG.en} (numbers and maths symbols may stay as usual).\n` + CORE + "\n" +
  (doubt
    ? `The student is mid-lesson and asks: "${String(doubt).slice(0, 400)}". The current step was: "${String(more || "").slice(0, 400)}". Answer it fully in 3-6 small steps with simple words and pictures.`
    : more
    ? `The student did NOT understand this step: "${String(more).slice(0, 500)}". Re-teach it in 3-5 very small steps, simpler words, an everyday example, and a clear picture each time.`
    : PLAN) + "\n";

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed." }); }
  const key = process.env.NIRU_AI_GROQ_KEY;
  if (!key) return res.status(500).json({ error: "Missing NIRU_AI_GROQ_KEY in Vercel Environment Variables." });
  let b = req.body; if (typeof b === "string") { try { b = JSON.parse(b); } catch (_) { b = null; } }
  const q = String((b && b.q) || "").trim().slice(0, 600);
  if (!q) return res.status(400).json({ error: "No question." });
  const lang = LANG[b.lang] ? b.lang : "en";

  let r, lastErr = "";
  for (const model of MODELS) {
    try {
      const payload = { model, temperature: 0.4, max_tokens: 7000, stream: true,
        messages: [{ role: "system", content: SYSTEM(lang, b.more, b.doubt) }, { role: "user", content: q }] };
      if (model.includes("gpt-oss")) payload.reasoning_effort = "low";
      r = await fetch(GROQ_URL, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + key }, body: JSON.stringify(payload) });
    } catch (e) { return res.status(502).json({ error: "Cannot reach AI provider: " + (e && e.message) }); }
    if (r.ok) break;
    const d = await r.json().catch(() => ({}));
    lastErr = "AI provider error " + r.status + ": " + ((d.error && d.error.message) || "");
    if (![400, 403, 404, 413, 429].includes(r.status)) break;
    r = null;
  }
  if (!r) return res.status(502).json({ error: lastErr || "No working model." });

  res.writeHead(200, { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" });
  // extract complete top-level JSON objects from the token stream (works for one-line or pretty-printed output)
  let depth = 0, inStr = false, esc = false, cur = "", sse = "";
  const feed = (txt) => {
    for (const ch of txt) {
      if (depth === 0 && ch !== "{") continue;
      cur += ch;
      if (inStr) { if (esc) esc = false; else if (ch === "\\") esc = true; else if (ch === '"') inStr = false; continue; }
      if (ch === '"') inStr = true;
      else if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) { try { const o = JSON.parse(cur); if (o && (o.say || (o.steps && o.steps.length))) res.write(JSON.stringify(o) + "\n"); } catch (_) {} cur = ""; }
      }
    }
  };
  try {
    const dec = new TextDecoder();
    for await (const chunk of r.body) {
      sse += dec.decode(chunk, { stream: true });
      let i;
      while ((i = sse.indexOf("\n")) >= 0) {
        const line = sse.slice(0, i).trim(); sse = sse.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") continue;
        try { const j = JSON.parse(data); const t = j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content; if (t) feed(t); } catch (_) {}
      }
    }
  } catch (_) {}
  res.end();
};
module.exports.config = { maxDuration: 60 };
