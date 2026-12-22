export async function handleCodeFunctionBody({ code, functionBody = false }) {
  const { parse } = await import("acorn");
  const text = functionBody
    ? `async function toolbox_run_js(files, output, SESSION_STATE, console) {
${code}
}`
    : code;
  try {
    parse(text, {
      ecmaVersion: "latest",
      sourceType: "script",
    });
    return null;
  } catch (error) {
    if (!error.loc) throw error;
    const parts = code.split(/\r\n|[\r\n\u2028\u2029]/);
    const number = error.loc.line - !!functionBody;
    const line = Math.max(1, Math.min(number, parts.length));
    const amount =
      number > parts.length ? parts[line - 1].length + 1 : error.loc.column + 1;
    return {
      name: "SyntaxError",
      message: error.message.replace(/ \(\d+:\d+\)$/, ""),
      line,
      column: amount,
    };
  }
}
