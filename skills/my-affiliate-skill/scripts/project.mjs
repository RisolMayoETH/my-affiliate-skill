import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
export const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
export function check(value, message) {
  if (!value) throw Error(message);
}
export function local(root, rel) {
  check(
    typeof rel === "string" &&
      /^[a-z0-9][a-z0-9._ /-]*$/i.test(rel) &&
      rel.split("/").every((x) => x && !x.startsWith(".") && x.trim() === x),
    "Invalid project path " + rel,
  );
  const file = path.resolve(root, rel);
  const delta = path.relative(fs.realpathSync(root), fs.realpathSync(file));
  check(
    !delta.startsWith("..") &&
      !path.isAbsolute(delta) &&
      fs.statSync(file).isFile() &&
      fs.statSync(file).size,
    "Missing or external file " + rel,
  );
  return file;
}
export function probe(file) {
  return JSON.parse(
    execFileSync(
      "ffprobe",
      ["-v", "error", "-show_streams", "-show_format", "-of", "json", file],
      { encoding: "utf8" },
    ),
  );
}
export function audit(root) {
  const m = read(path.join(root, "production.json"));
  check(
    m.files.includes("production.json") &&
      m.files.includes("src/index.ts") &&
      m.files.includes("src/Transcript.ts") &&
      m.files.includes("package-lock.json"),
    "Incomplete manifest",
  );
  for (const rel of m.files) {
    check(
      /^(src\/.+\.(tsx?|mjs|json)|scripts\/[a-z0-9-]+\.mjs|public\/.+\.(mp3|wav|png|webp|jpe?g|svg|mp4|webm|woff2?)|package(-lock)?\.json|tsconfig\.json|production\.json)$/i.test(
        rel,
      ),
      "File outside RenderKit scope " + rel,
    );
    const file = local(root, rel);
    if (rel.startsWith("src/"))
      check(
        !/product_slug|\[PRODUK\]|YOUR_PRODUCT/.test(
          fs.readFileSync(file, "utf8"),
        ),
        "Unresolved placeholder in " + rel,
      );
  }
  check(
    m.assets.every((a) => m.files.includes("public/" + a)),
    "Unlisted media",
  );
  return m;
}
