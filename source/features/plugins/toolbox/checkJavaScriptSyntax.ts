export async function checkJavaScriptSyntax({
  code,
  functionBody = false,
}: {
  code: string;
  functionBody?: boolean;
}) {
  const { parse } = await import("acorn");
  const sourceCode = functionBody
    ? `async function toolbox_run_js(files, output, SESSION_STATE, console) {
${code}
}`
    : code;
  try {
    parse(sourceCode, {
      ecmaVersion: "latest",
      sourceType: "script",
    });
    return null;
  } catch (error: any) {
    if (!error.loc) throw error;
    const parts = code.split(/\r\n|[\r\n\u2028\u2029]/);
    const bodyLine = error.loc.line - Number(!!functionBody);
    const line = Math.max(1, Math.min(bodyLine, parts.length));
    const column = bodyLine > parts.length ? parts[line - 1].length + 1 : error.loc.column + 1;
    return {
      name: "SyntaxError",
      message: error.message.replace(/ \(\d+:\d+\)$/, ""),
      line,
      column,
    };
  }
}
