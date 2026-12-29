// Reads what a page looks like: every rendered element in DOM order, with its box and a hash of
// every computed style property. Shared by the parity check and the signed-in screens check.
// raw=false: tag|box|hash. raw=true adds text and more detail for finding a difference.
// raw="light": classes and box only.
export function read(page, raw) {
  return page.evaluate((raw) => {
    const light = raw === "light";
    raw = raw === true;
    const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
    const out = [];
    // --typing-animation-width is a variable the original sets on every page for an animation that
    // no code uses. We left it out, and it can't change how anything looks.
    const skip = /^(transition|animation|--typing-animation-width$)/;
    // The browser reports a custom property exactly as it was typed, while the build rewrites quotes
    // and spaces: 'Inter', 'Inter Fallback' becomes "Inter","Inter Fallback" and 0 / 1 becomes 0/1. Both mean the same, so
    // custom properties are compared with one way of writing them. The properties that use them are
    // still compared strictly.
    const written = (name, value) => name.startsWith("--") ? value.replace(/'([^'"\\]*)'/g, '"$1"').replace(/\s*([,/])\s*/g, "$1").trim() : value;
    // The auto-growing input measures text in one hidden textarea that it appends to <body> on
    // first use (react-textarea-autosize: visibility hidden, z-index -1000). When that happens
    // relative to other body-level nodes is timing, so it is read last on both sides. Its box
    // and styles are still compared strictly.
    const measuring = (el) => el.tagName === "TEXTAREA" && el.parentElement === document.body && getComputedStyle(el).visibility === "hidden" && getComputedStyle(el).zIndex === "-1000";
    const all = [...document.body.querySelectorAll("*")];
    for (const el of [...all.filter((el) => !measuring(el)), ...all.filter(measuring)]) {
      if (el.tagName === "STYLE" || el.tagName === "SCRIPT") continue;
      const r = el.getBoundingClientRect();
      let parts = [];
      for (const pseudo of [null, "::before", "::after"]) {
        const cs = getComputedStyle(el, pseudo);
        if (pseudo && (cs.content === "none" || cs.content === "normal")) continue;
        for (let i = 0; i < cs.length; i++) { const k = cs[i]; if (!skip.test(k)) parts.push((pseudo || "") + k + ":" + written(k, cs.getPropertyValue(k)).replace(/localhost:\d+/g, "H")); }
      }
      // Custom properties are listed in declaration order, which is not a visual difference: sort.
      parts = parts.sort();
      out.push(el.tagName.toLowerCase() + "|" + [r.x, r.y, r.width, r.height].map((n) => Math.round(n * 10) / 10).join(",") + "|" + (raw ? hash(parts.join(";")) + "|" + [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join("").trim().slice(0, 60) + "|" + (el.innerText || "").trim().slice(0, 60) + "|" + parts.join(";") : hash(parts.join(";")) + (light ? "|" + String(el.getAttribute("class") || "").replace(/\bjsx-[0-9a-f]+\b/g, "").trim().split(/\s+/).sort().join(" ").slice(0, 200) + "|" + String(el.parentElement?.getAttribute("class") || "").trim().split(/\s+/).sort().join(" ").slice(0, 160) : "")));
    }
    return out;
  }, raw);
}
