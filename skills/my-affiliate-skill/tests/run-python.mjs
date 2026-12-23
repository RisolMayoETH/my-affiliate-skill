import { execFileSync } from "node:child_process";
execFileSync(
  process.platform === "win32" ? "python" : "python3",
  ["-m", "unittest", "discover", "-s", "tests"],
  { stdio: "inherit" },
);
