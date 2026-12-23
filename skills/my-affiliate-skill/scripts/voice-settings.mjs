import fs from "node:fs";
const profiles = JSON.parse(
  fs.readFileSync(new URL("../config/voice-profiles.json", import.meta.url)),
);
export function resolveScenes(rows) {
  if (
    !Array.isArray(rows) ||
    rows.length < 3 ||
    rows.length > 5 ||
    new Set(rows.map((r) => r.id)).size !== rows.length
  )
    throw Error("Need 3–5 scenes with unique IDs");
  return rows.map((s) => {
    const name = s.voiceProfile ?? "energetic";
    if (
      typeof s.id !== "string" ||
      !/^[-a-z0-9_]+$/i.test(s.id) ||
      !s.text?.trim() ||
      !Object.hasOwn(profiles, name)
    )
      throw Error("Invalid id, text or voice profile for " + s.id);
    const p = profiles[name],
      settings = { use_speaker_boost: true, similarity_boost: 0.78 };
    for (const key of ["speed", "style", "stability", "similarity_boost"]) {
      const value = s[key] ?? p[key] ?? settings[key];
      const [low, high] = key === "speed" ? [0.7, 1.2] : [0, 1];
      if (!Number.isFinite(value) || value < low || value > high)
        throw Error("Invalid " + key);
      settings[key] = value;
    }
    const pauseAfterMs = s.pauseAfterMs ?? 280;
    if (
      !Number.isInteger(pauseAfterMs) ||
      pauseAfterMs < 0 ||
      pauseAfterMs > 3000
    )
      throw Error("Invalid pause");
    return {
      ...s,
      settings,
      rate: s.rate ?? p.rate,
      pitch: s.pitch ?? p.pitch,
      pauseAfterMs,
    };
  });
}
