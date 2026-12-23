import { audit, check } from "./project.mjs";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
const m = audit(".");
check(/^[a-z0-9_-]+$/i.test(m.slug), "Invalid slug");
execFileSync(process.execPath, ["scripts/validate-production.mjs"], {
  stdio: "inherit",
});
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "affiliate-kit-"));
const name = m.slug + "-RenderKit",
  folder = path.join(temp, name);
const dest = path.resolve("out", name + ".zip");
try {
  fs.mkdirSync("out", { recursive: true });
  for (const f of m.files) {
    const file = path.join(folder, f);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.copyFileSync(f, file);
  }
  fs.writeFileSync(
    path.join(folder, "README_RENDER.txt"),
    (m.demo ? "DEMO AUDIO UJI. JANGAN PUBLIKASIKAN.\n" : "") +
      "Node 20+, FFmpeg & FFprobe. Jalankan dari folder ini.\nnpm ci\nnpm run check\nnpm run render\nnpm run qc\nHasil di out/video.mp4. Periksa tampilan dan isi sebelum unggah.\n",
  );
  const archive = path.join(temp, "kit.zip");
  if (process.platform === "win32")
    execFileSync(
      "powershell",
      [
        "-NoProfile",
        "-Command",
        "Compress-Archive -LiteralPath $env:KIT_SOURCE -DestinationPath $env:KIT_ZIP",
      ],
      { env: { ...process.env, KIT_SOURCE: folder, KIT_ZIP: archive } },
    );
  else execFileSync("zip", ["-rq", archive, name], { cwd: temp });
  fs.copyFileSync(archive, dest);
  console.log("RenderKit:", dest);
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
