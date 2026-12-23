// End frames are exclusive. Timestamps already include the VO delay.
/** @returns {{id:string,slot:number,from:number,duration:number,text:string}[]} */
export function buildTimeline({ scenes, totalFrames, fps = 30, delay = 8 }) {
  if (
    fps !== 30 ||
    !Number.isInteger(delay) ||
    delay < 0 ||
    !Number.isInteger(totalFrames) ||
    totalFrames < 420 ||
    totalFrames > 1050
  )
    throw Error("Expected 14–35 s at 30 fps");
  const slots = { 3: [1, 2, 4], 4: [1, 2, 3, 4], 5: [1, 2, 5, 3, 4] }[
    scenes.length
  ];
  if (!slots || new Set(scenes.map((s) => s.id)).size !== slots.length)
    throw Error("Expected 3–5 unique beats");
  return scenes.map((s, i) => {
    const { startFrame: start, endFrame: end } = s;
    const from = i ? start : 0;
    const until = scenes[i + 1]?.startFrame ?? totalFrames;
    if (
      !s.id ||
      !s.text?.trim() ||
      !Number.isInteger(start) ||
      !Number.isInteger(end) ||
      start < delay ||
      end <= start ||
      end > until ||
      until - from < 30
    )
      throw Error("Invalid or overlapping beat " + s.id);
    if (slots[i] === 4 && (until - from < 90 || until - end < 15))
      throw Error("CTA needs at least 3 seconds and 0.5 seconds after speech");
    let last = start;
    for (const w of s.words ?? []) {
      if (
        !Number.isInteger(w.startFrame) ||
        !Number.isInteger(w.endFrame) ||
        w.startFrame < last ||
        w.endFrame < w.startFrame ||
        w.endFrame > end
      )
        throw Error("Word outside beat " + s.id);
      last = w.startFrame;
    }
    return {
      id: s.id,
      slot: slots[i],
      from,
      duration: until - from,
      text: s.text,
    };
  });
}
