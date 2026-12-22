import { handleCodeLine, truncateTextsToBudget } from "../Toolbox.jsx";
import { handleCodeFunctionBody } from "./handleCodeFunctionBody.jsx";
export async function ErrorCodeView({ error, code, language = "javascript" }) {
  let error2 = error?.error || error,
    { name, message, stage, source, line, column } = {
      name: error2?.name || "Error",
      message: error2?.message || String(error2),
      stage: error2?.stage,
      source: error2?.source,
      line: error2?.line,
      column: error2?.column,
    },
    matches =
      source === "submitted code" &&
      Number.isInteger(line) &&
      line > 0 &&
      Number.isInteger(column) &&
      column > 0,
    items = [name === "Error" ? message : `${name}: ${message}`];
  error2?.code && items.unshift(`Code: ${error2.code}`);
  stage && items.push(`Stage: ${stage}`);
  if (source && line && column) {
    items.push(`Source: ${source}, line ${line}, column ${column}`);
    matches &&
      typeof code == "string" &&
      items.push(
        handleCodeLine({
          code,
          line,
          column,
        }),
      );
  }
  if (
    language === "javascript" &&
    name === "SyntaxError" &&
    stage === "code compilation" &&
    !matches &&
    typeof code == "string"
  )
    try {
      let handleCodeFunctionBodyResult = await handleCodeFunctionBody({
        code,
        functionBody: true,
      });
      handleCodeFunctionBodyResult &&
        items.push(
          `Additional parser diagnostic: ${handleCodeFunctionBodyResult.message}`,
          `Submitted code, line ${handleCodeFunctionBodyResult.line}, column ${handleCodeFunctionBodyResult.column}`,
          handleCodeLine({
            code,
            ...handleCodeFunctionBodyResult,
          }),
        );
    } catch (error3) {
      console.error("Unable to locate Toolbox syntax error:", error3);
    }
  let [value, value2] = truncateTextsToBudget([
      error2?.output ? String(error2.output) : "",
      items.join("\n"),
    ]),
    items2 = [];
  value &&
    items2.push(`<TOOLBOX_OUTPUT>
${value}
</TOOLBOX_OUTPUT>`);
  items2.push(`<TOOLBOX_ERROR>
${value2}
</TOOLBOX_ERROR>`);
  return items2.join("\n\n");
}
