export async function handleCodeFunctionBody({ code, functionBody = false }) {
  let { parse } = await import("acorn"),
    text = functionBody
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
    let parts = code.split(/\r\n|[\r\n\u2028\u2029]/),
      number = error.loc.line - !!functionBody,
      value = Math.max(1, Math.min(number, parts.length)),
      amount =
        number > parts.length
          ? parts[value - 1].length + 1
          : error.loc.column + 1;
    return {
      name: "SyntaxError",
      message: error.message.replace(/ \(\d+:\d+\)$/, ""),
      line: value,
      column: amount,
    };
  }
}
