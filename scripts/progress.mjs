// Progress lines for the checks that take minutes. Every line starts with the time since the start.
// When nothing has been printed for 15 seconds, a line says what was finished last and for how long it has been
// quiet, so a slow step can be told from a stuck one. The lines are information only: no check reads them.
const QUIET = 15_000;
const started = Date.now();
let lastText = "";
let lastTime = started;
let reminder;

const clock = (milliseconds) => {
  const seconds = Math.round(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

export const line = (text) => `[${clock(Date.now() - started)}] ${text}`;

export function progress(text) {
  console.log(line(text));
  lastText = text;
  lastTime = Date.now();
  reminder ??= setInterval(() => {
    if (Date.now() - lastTime >= QUIET - 500) console.log(line(`  still working, ${clock(Date.now() - lastTime)} since: ${lastText}`));
  }, QUIET).unref();
}

// Returns a function that reports one finished step: "original: 3 of 22 done, editing".
export function stepCounter(label, total) {
  let count = 0;
  return (name) => progress(`${label}: ${++count} of ${total} done, ${name}`);
}

// How many times a check's own source calls `name(...)`, so a step total never has to be kept by hand.
export const countCalls = (check, name) => check.toString().split(new RegExp(`(?<![\\w.])${name}\\(`)).length - 1;
