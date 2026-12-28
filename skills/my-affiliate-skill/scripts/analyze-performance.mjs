import { read, check } from "./project.mjs";
import { pathToFileURL } from "node:url";
export const axes = [
  "hook",
  "story",
  "usp",
  "emotion",
  "voice",
  "sequence",
  "demo",
  "cta",
];
const measures = ["impressions", "views", "held3", "clicks", "orders"];
const rates = ({ clicks, impressions, orders, views, held3 }) => ({
  ctr: impressions ? clicks / impressions : null,
  retention3: views ? held3 / views : null,
  ordersPerClick: clicks ? orders / clicks : null,
  ordersPer1000: impressions ? (1000 * orders) / impressions : null,
});
export function analyze({ mode, variable, rows }) {
  check(
    ["ab", "explore"].includes(mode) && Array.isArray(rows) && rows.length >= 2,
    "Need at least two records",
  );
  check(
    new Set(rows.map((r) => r.id)).size === rows.length,
    "Duplicate post ID",
  );
  const controls = ["product", "platform", "window", "traffic", "offer"];
  const fields = [...axes, "style", "music", "firstShot", "duration"];
  if (rows.some(r => Object.hasOwn(r,"palette"))) fields.push("palette");
  if (mode === "ab")
    check(
      rows.length === 2 && fields.includes(variable),
      "Specify one A/B variable for two posts",
    );
  for (const [i, r] of rows.entries()) {
    check(
      [...fields, ...controls, "id"].every(
        (k) => typeof r[k] === "string" && r[k].trim(),
      ),
      "Missing creative tag",
    );
    check(
      controls.every((k) => r[k] === rows[0][k]),
      "Separate products, platforms, formats of traffic, offers and windows",
    );
    check(
      measures.every((k) => Number.isSafeInteger(r[k]) && r[k] >= 0) &&
        r.held3 <= r.views &&
        r.clicks <= r.impressions &&
        (!r.orders || r.clicks),
      "Invalid counts",
    );
    for (const prev of rows.slice(0, i)) {
      const diff = fields.filter((k) => r[k] !== prev[k]);
      if (mode === "ab")
        check(
          diff.length === 1 && diff[0] === variable,
          "Confounded comparison",
        );
      else
        check(
          axes.filter((k) => diff.includes(k)).length >= 5,
          "Change at least 5 of 8 creative axes",
        );
    }
  }
  const summary = rows.map((r) => ({ id: r.id, hook: r.hook, ...rates(r) }));
  const diagnostics = rows.map((row,i) => {
    const r = summary[i];
    const peers = rows.filter(other => other !== row);
    const baseline = rates(Object.fromEntries(measures.map(k => [k,peers.reduce((n,p)=>n+p[k],0)])));
    const tests = [
      ["retention3","firstShot","Buka dengan detail yang menjawab pertanyaan pembeli."],
      ["ctr","cta","Sebutkan informasi yang bisa diperiksa setelah klik."],
      ["ordersPerClick","demo","Cocokkan bukti, varian, dan harga dengan halaman produk sebelum menguji demo."]
    ];
    if (tests.some(([key]) => r[key] === null || baseline[key] === null))
      return {id:r.id, variable:null, action:"Data belum lengkap untuk membandingkan seluruh tahap."};
    const weak = tests.find(([key]) => r[key] < baseline[key]);
    if (!weak) return {id:r.id, variable:null, action:"Pertahankan sebagai pembanding dan ulangi pengamatan."};
    const [metric,variable,action] = weak;
    return {id:r.id,metric,value:r[metric],otherPosts:baseline[metric],variable,action};
  });
  const usable = rows.every((r) => r.impressions && r.views && r.clicks);
  const order = [...summary].sort((a, b) => b.ordersPer1000 - a.ordersPer1000);
  const top =
    usable && order[0].ordersPer1000 > order[1].ordersPer1000
      ? order[0].id
      : null;
  return {
    mode,
    summary,
    diagnostics,
    totals: rates(
      Object.fromEntries(
        measures.map((k) => [k, rows.reduce((n, r) => n + r[k], 0)]),
      ),
    ),
    nextTest: !usable
      ? "Lengkapi data paparan, penayangan, dan klik sebelum membandingkan."
      : !top
        ? "Belum ada selisih pesanan per seribu impresi. Ulangi dengan jendela waktu yang sama."
        : mode === "ab"
          ? "Ulangi uji " + variable + " dengan " + top + " sebagai pembanding."
          : "Uji satu perubahan hook pada konsep " +
            top +
            " dengan aset dan penawaran yang sama.",
    interpretation:
      "Data deskriptif. Selisih observasi belum membuktikan sebab atau signifikansi.",
  };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(analyze(read(process.argv[2])), null, 2));
