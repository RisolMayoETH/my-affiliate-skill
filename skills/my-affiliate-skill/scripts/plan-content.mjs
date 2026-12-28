import { pathToFileURL } from "node:url";
import { read, check } from "./project.mjs";
import { choose } from "./palettes.mjs";

// A source type limits what a reviewer may assert. Never upgrade AI to observation.
const allowed = new Map([
  ["photo", ["visual"]],
  ["listing", ["spec", "visual"]],
  ["footage", ["visual", "demo"]],
  ["ai", ["illustration"]],
]);
const filled = s => typeof s === "string" && !!s.trim();
export function isProof(e) {
  return !!e && [e.source,e.fact,e.shot].every(filled) &&
    e.kind !== "ai" && !!allowed.get(e.kind)?.includes(e.claim);
}
const words = s => s.trim().split(/\s+/).length;
const generic = /stop scroll|wajib punya|auto checkout|pasti cocok|dijamin|racun banget/i;
const nextPart = /(?:part|bagian|episode)\s*(?:\d+|berikut|[abc]\b)|lanjut di|tunggu kelanjut/i;
export function plan(b) {
  check([b.product,b.audience,b.situation,b.decision].every(filled) &&
    Number.isInteger(b.category) && b.category >= 1 && b.category <= 8, "Complete buyer and category 1–8");
  check(["shopee","tiktok"].includes(b.platform), "Unknown platform");
  check(Array.isArray(b.evidence) && Array.isArray(b.angles) && b.angles.length, "Supply angles and evidence");
  const sources = new Map(b.evidence.map(e => [e.id,e]));
  check(sources.size === b.evidence.length && [...sources.keys()].every(filled), "Use unique source IDs");
  const palette = choose({palette:"auto", ...b});
  const buyer = { audience:b.audience, situation:b.situation, decision:b.decision };
  const ideas = [], rejected = [];
  for (const angle of b.angles) {
    const {focus,question,detail,evidence,action,check:target} = angle;
    check([focus,question,detail,evidence,action,target].every(filled),"Incomplete angle");
    const proof = sources.get(evidence);
    if (!isProof(proof)) {
      rejected.push({focus,reason:"Perlu sumber yang mendukung klaim. AI hanya ilustrasi."});
      continue;
    }
    if ([question,detail,proof.fact,action,target].some(s => generic.test(s) || nextPart.test(s))) {
      rejected.push({focus,reason:"Ganti kalimat promosi kosong atau janji episode berikutnya."});
      continue;
    }
    const hooks = [question, "Cek " + detail.toLowerCase() + " sebelum pilih.", "Mau beli " + b.product + "? Lihat " + focus + "nya dulu."]
      .filter(s => words(s) <= 9);
    if (!hooks.length) {
      rejected.push({focus,reason:"Ringkas hook agar mudah diucapkan."});
      continue;
    }
    ideas.push({ ...angle, hooks, priority:focus === b.decision ? 1 : 0, proof });
  }
  ideas.sort((a,b) => b.priority - a.priority);
  const result = {synthetic:b.synthetic === true, product:b.product, buyer, palette,
    ideas:ideas.map(({focus,hooks,evidence,priority})=>({focus,hooks,evidence,priority})), rejected};
  const best = ideas[0];
  if (!best?.priority) return {...result,status:"revise", reason:"Belum ada bukti untuk keputusan utama. Minta sumber atau pilih fokus yang terbukti."};
  const cart = b.platform === "tiktok" ? "keranjang kuning" : "keranjang bawah";
  const cta = "Cek " + best.check + " di " + cart + ".";
  const scenes = [
    {id:"hook",text:best.hooks[0],voiceProfile:"warm_feminine",pauseAfterMs:140},
    {id:"proof",text:best.proof.fact,voiceProfile:"calm"},
    {id:"decision",text:best.action,voiceProfile:"warm"},
    {id:"cta",text:cta,voiceProfile:"warm"}
  ];
  const identity = b.identity ?? "Cek sebelum pilih";
  check(filled(identity) && !nextPart.test(identity), "Use a standalone format name");
  const estimatedSeconds = Math.round(scenes.reduce((sum,s)=>sum+words(s.text),0)/2.5+1.5);
  const timingReview = [];
  if (estimatedSeconds < 14 || estimatedSeconds > 35) timingReview.push("Sesuaikan durasi ke 14–35 detik.");
  if (words(scenes[0].text) > 7) timingReview.push("Uji apakah hook selesai dalam tiga detik.");
  if (words(cta) > 12) timingReview.push("Ringkas CTA agar tidak terpotong.");
  return {...result,status:"draft",identity,focus:best.focus,proof:best.proof,scenes,
    board:[
      {id:"hook",shot:best.detail,change:"Buka dengan produk dan pertanyaan. Detail terlihat sebelum detik ketiga."},
      {id:"proof",shot:best.proof.shot,change:"Tunjukkan jawaban dan sumbernya."},
      {id:"decision",shot:best.action,change:"Peragakan cara memutuskan, tandai ilustrasi."},
      {id:"cta",shot:best.check,change:"Tahan satu ajakan dan produk utuh."}
    ],
    review:["Apakah pertanyaan terjawab dari sumber aslinya?", "Apa yang masih bisa membuat pembeli batal?", "Apakah tujuan klik sesuai dengan isi halaman?"],
    estimatedSeconds,timingReview};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = plan(read(process.argv[2]));
  const onlyScenes = process.argv[3] === "--scenes";
  if (!result.scenes) process.exitCode = 1;
  if (onlyScenes && !result.scenes) console.error(result.reason);
  else console.log(JSON.stringify(onlyScenes ? result.scenes : result, null, 2));
}
