import { handleCodeLine, truncateTextsToBudget } from "../Toolbox.jsx";
import { handleCodeFunctionBody } from "./handleCodeFunctionBody.jsx";
export async function ErrorCodeView({ error, code, language = "javascript" }) {
  let o = error?.error || error,
    { name, message, stage, source, line, column } = {
      name: o?.name || "Error",
      message: o?.message || String(o),
      stage: o?.stage,
      source: o?.source,
      line: o?.line,
      column: o?.column,
    },
    d =
      "submitted code" === source &&
      Number.isInteger(line) &&
      line > 0 &&
      Number.isInteger(column) &&
      column > 0,
    l = ["Error" === name ? message : `${name}: ${message}`];
  o?.code && l.unshift(`Code: ${o.code}`);
  stage && l.push(`Stage: ${stage}`);
  if (source && line && column) {
    l.push(`Source: ${source}, line ${line}, column ${column}`);
    d &&
      "string" == typeof code &&
      l.push(
        handleCodeLine({
          code,
          line,
          column,
        }),
      );
  }
  if (
    "javascript" === language &&
    "SyntaxError" === name &&
    "code compilation" === stage &&
    !d &&
    "string" == typeof code
  )
    try {
      let e = await handleCodeFunctionBody({
        code,
        functionBody: !0,
      });
      e &&
        l.push(
          `Additional parser diagnostic: ${e.message}`,
          `Submitted code, line ${e.line}, column ${e.column}`,
          handleCodeLine({
            code,
            ...e,
          }),
        );
    } catch (e) {
      console.error("Unable to locate Toolbox syntax error:", e);
    }
  let [m, g] = truncateTextsToBudget([
      o?.output ? String(o.output) : "",
      l.join("\n"),
    ]),
    h = [];
  m &&
    h.push(`<TOOLBOX_OUTPUT>
${m}
</TOOLBOX_OUTPUT>`);
  h.push(`<TOOLBOX_ERROR>
${g}
</TOOLBOX_ERROR>`);
  return h.join("\n\n");
}
