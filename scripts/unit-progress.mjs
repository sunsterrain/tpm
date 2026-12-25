// Reporter for `npm run test-unit`. Node's own reporter prints files in order, so one slow file at the front hides
// every result behind it. This one prints a line as each file finishes, failures in full at the end, then the totals.
import { inspect } from "node:util";
import { progress } from "./progress.mjs";

const files = process.argv.slice(1).filter((arg) => arg.endsWith(".test.mjs")).length;

export default async function* report(events) {
  const running = new Map();
  const failures = [];
  const totals = [];
  const printed = new Map();
  let finished = 0;
  let tests = 0;
  let failed = 0;
  for await (const { type, data } of events) {
    const isFile = data?.nesting === 0 && data.file && data.name && data.file.endsWith(data.name);
    if (isFile && type === "test:dequeue") running.set(data.name, true);
    if (!isFile && type === "test:complete") tests++;
    // A test or file that only failed because of a test inside it is not counted again.
    if (type === "test:complete" && !data.details.passed && data.details.error?.failureType !== "subtestsFailed") {
      failed++;
      progress(`FAILED: ${data.name}`);
    }
    if (isFile && type === "test:complete") {
      running.delete(data.name);
      const waiting = running.size ? `; running: ${[...running.keys()].slice(0, 3).join(", ")}` : "";
      const seconds = (data.details.duration_ms / 1000).toFixed(1);
      progress(`${++finished}${files ? ` of ${files}` : ""} files done, ${tests} tests, ${failed} failed: ${data.name} (${seconds} s)${waiting}`);
    }
    if (type === "test:fail" && data.details.error?.failureType !== "subtestsFailed") failures.push(data);
    if (type === "test:stderr") printed.set(data.file, (printed.get(data.file) ?? "") + data.message);
    if (type === "test:diagnostic" && data.nesting === 0 && !data.file) totals.push(data.message);
  }
  for (const { name, file, line: row, details } of failures) yield `\nFAILED: ${name}\n  ${file}:${row}\n${inspect(details.error?.cause ?? details.error)}\n`;
  // A file that stops before its tests start only says why on its error output.
  for (const file of new Set(failures.map((failure) => failure.file))) if (printed.has(file)) yield `\nPrinted by ${file}:\n${printed.get(file)}\n`;
  yield `\n${totals.join("\n")}\n`;
}
