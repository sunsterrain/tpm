export async function handleCodeFunctionBody({ code, functionBody = !1 }) {
  let { parse } = await import("acorn"),
    a = functionBody
      ? `async function toolbox_run_js(files, output, SESSION_STATE, console) {
${code}
}`
      : code;
  try {
    parse(a, {
      ecmaVersion: "latest",
      sourceType: "script",
    });
    return null;
  } catch (error) {
    if (!error.loc) throw error;
    let e = code.split(/\r\n|[\r\n\u2028\u2029]/),
      o = error.loc.line - !!functionBody,
      a = Math.max(1, Math.min(o, e.length)),
      n = o > e.length ? e[a - 1].length + 1 : error.loc.column + 1;
    return {
      name: "SyntaxError",
      message: error.message.replace(/ \(\d+:\d+\)$/, ""),
      line: a,
      column: n,
    };
  }
}
