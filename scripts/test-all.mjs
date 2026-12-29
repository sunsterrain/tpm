// `npm run test-all`: runs every test at the same time, says what has finished, and ends with "All tests passed."
// or with the output of the tests that failed, ready to paste.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { line } from "./progress.mjs";

const tests = [
  "test-unit",
  "check-styles",
  "test",
  "test-start",
  "test-send",
  "test-models",
  "test-messages",
  "test-account",
  "test-editors",
  "test-editors -- --sweep",
];

const LINES_AT_EACH_END = 60;
const LONGEST_LINE = 1000;

// Leaves out the progress lines, except those that report a problem and the last one, which shows how far the test got.
function problemsIn(output) {
  const lines = output
    .split("\n")
    .filter((text) => text.trim() && !/still working|^\s+\d+ of \d+ done$/.test(text));
  const isProgress = (text) =>
    /^\[\d+:\d\d\]/.test(text) && !/FAILED|DIFFERENT|NOT COMPARED/.test(text);
  const lastProgress = lines.findLastIndex(isProgress);
  const kept = lines
    .filter((text, index) => index === lastProgress || !isProgress(text))
    .map((text) => text.slice(0, LONGEST_LINE));
  const leftOut = kept.length - 2 * LINES_AT_EACH_END;
  if (leftOut > 0) kept.splice(LINES_AT_EACH_END, leftOut, `... ${leftOut} lines left out ...`);
  return kept.join("\n") || "(no output)";
}

const running = new Set(tests);

function run(test) {
  return new Promise((done) => {
    let output = "";
    const child = spawn("npm", ["run", "--silent", ...test.split(" ")]);
    child.stdout.on("data", (data) => (output += data));
    child.stderr.on("data", (data) => (output += data));
    child.on("error", (error) => (output += error.message));
    child.on("close", (code) => {
      running.delete(test);
      console.log(
        line(
          `${code === 0 ? "passed" : "FAILED"}: ${test}${running.size ? `   (still running: ${[...running].join(", ")})` : ""}`,
        ),
      );
      done({ test, passed: code === 0, output });
    });
  });
}

if (!existsSync("source/out/index.html")) {
  console.error("There is no build to test. Run npm run build first.");
  process.exit(1);
}

console.log(line(`running ${tests.length} tests at the same time: ${tests.join(", ")}`));
const failures = (await Promise.all(tests.map(run))).filter(({ passed }) => !passed);

if (failures.length) {
  console.log(`\n===== COPY FROM HERE: ${failures.length} of ${tests.length} failed =====`);
  for (const { test, output } of failures)
    console.log(`\n--- npm run ${test} ---\n${problemsIn(output)}`);
  console.log("\n===== TO HERE =====");
  process.exitCode = 1;
} else console.log("\nAll tests passed.");
