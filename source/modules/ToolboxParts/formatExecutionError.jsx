import { handleCodeLine, truncateTextsToBudget } from "../Toolbox.jsx";
import { handleCodeFunctionBody } from "./handleCodeFunctionBody.jsx";
export async function formatExecutionError({
  error,
  code,
  language = "javascript",
}) {
  const cause = error?.error || error;
  const { name, message, stage, source, line, column } = {
    name: cause?.name || "Error",
    message: cause?.message || String(cause),
    stage: cause?.stage,
    source: cause?.source,
    line: cause?.line,
    column: cause?.column,
  };
  const matches =
    source === "submitted code" &&
    Number.isInteger(line) &&
    line > 0 &&
    Number.isInteger(column) &&
    column > 0;
  const items = [name === "Error" ? message : `${name}: ${message}`];
  if (cause?.code) {
    items.unshift(`Code: ${cause.code}`);
  }
  if (stage) {
    items.push(`Stage: ${stage}`);
  }
  if (source && line && column) {
    items.push(`Source: ${source}, line ${line}, column ${column}`);
    if (matches && typeof code == "string") {
      items.push(
        handleCodeLine({
          code,
          line,
          column,
        }),
      );
    }
  }
  if (
    language === "javascript" &&
    name === "SyntaxError" &&
    stage === "code compilation" &&
    !matches &&
    typeof code == "string"
  ) {
    try {
      const handleCodeFunctionBodyResult = await handleCodeFunctionBody({
        code,
        functionBody: true,
      });
      if (handleCodeFunctionBodyResult) {
        items.push(
          `Additional parser diagnostic: ${handleCodeFunctionBodyResult.message}`,
          `Submitted code, line ${handleCodeFunctionBodyResult.line}, column ${handleCodeFunctionBodyResult.column}`,
          handleCodeLine({
            code,
            ...handleCodeFunctionBodyResult,
          }),
        );
      }
    } catch (error) {
      console.error("Unable to locate Toolbox syntax error:", error);
    }
  }
  const [outputText, errorText] = truncateTextsToBudget([
    cause?.output ? String(cause.output) : "",
    items.join("\n"),
  ]);
  const sections = [];
  if (outputText) {
    sections.push(`<TOOLBOX_OUTPUT>
${outputText}
</TOOLBOX_OUTPUT>`);
  }
  sections.push(`<TOOLBOX_ERROR>
${errorText}
</TOOLBOX_ERROR>`);
  return sections.join("\n\n");
}
