// Vercel serverless function: POST /api/speak  { text: "..." }  ->  audio/mpeg
// Secrets live ONLY in Vercel Environment Variables:
//   FISH_API_KEY   (required)  your Fish Audio API key
//   FISH_VOICE_ID  (optional)  your cloned voice ID; if empty, Fish's default voice is used
//   FISH_VOICE_ID_BN / _HI / _EN (optional) a different voice per language (used by the Classroom)
//   FISH_VOICE_ID_F (optional) female voice (Nira teacher); FISH_VOICE_ID_F_BN / _HI / _EN per language
//   FISH_MODEL     (optional)  default "s2.1-pro-free" (free model per Fish docs)

const FISH_URL = "https://api.fish.audio/v1/tts";
const MODEL = process.env.FISH_MODEL || "s2.1-pro-free";
const MALE_ID = "1c52ade4263e40bda2fe75292413b59a";   // Niro AI (male)
const FEMALE_ID = "4a8b45adecfd4e98819f1024baa430ef"; // Nira AI (female)
const MAX_CHARS = 1500; // keeps free usage small

function clean(t) {
  return String(t || "")
    .replace(/```[\s\S]*?```/g, " code block. ")
    .replace(/[*#`_>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_CHARS);
}

module.exports = async (req, res) => {
  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const key = process.env.FISH_API_KEY;
  if (!key) {
    return res.status(500).json({ error: "Server is missing FISH_API_KEY. Add it in Vercel > Settings > Environment Variables, then redeploy." });
  }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (_) { body = null; } }
  const text = clean(body && body.text);
  if (!text) return res.status(400).json({ error: "No text to read." });

  const payload = { text, format: "mp3", latency: "balanced", temperature: 0.5, top_p: 0.7 };
  const lg = String((body && body.lang) || "").toUpperCase();
  const fem = body && body.gender === "f";
  const vid = fem
    ? ((lg && process.env["FISH_VOICE_ID_F_" + lg]) || process.env.FISH_VOICE_ID_F || FEMALE_ID)
    : ((lg && process.env["FISH_VOICE_ID_" + lg]) || process.env.FISH_VOICE_ID || MALE_ID);
  if (vid) payload.reference_id = vid;

  try {
    const r = await fetch(FISH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key, model: MODEL },
      body: JSON.stringify(payload),
    });

    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      const msg = (data && (data.message || data.reason)) || "Fish Audio error " + r.status;
      console.error("Fish error", r.status, msg);
      const hint = r.status === 402 ? " (This model needs API credit. Set FISH_MODEL to a free model.)" : "";
      return res.status(502).json({ error: "Voice provider error: " + msg + hint });
    }

    res.writeHead(200, { "Content-Type": "audio/mpeg", "Cache-Control": "no-store", "X-Accel-Buffering": "no" });
    for await (const chunk of r.body) res.write(chunk);
    return res.end();
  } catch (err) {
    console.error("speak failed", err);
    return res.status(500).json({ error: "Could not reach the voice provider: " + (err && err.message ? err.message : "unknown error") });
  }
};
