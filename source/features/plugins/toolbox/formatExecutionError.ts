import { getCodeExcerpt, truncateTextsToBudget } from "../Toolbox.ts";
import { checkJavaScriptSyntax } from "./checkJavaScriptSyntax.ts";

export async function formatExecutionError({
  error,
  code,
  language = "javascript",
}: {
  error: any;
  code: string;
  language?: string;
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
  const hasSourceLocation =
    source === "submitted code" &&
    Number.isInteger(line) &&
    line > 0 &&
    Number.isInteger(column) &&
    column > 0;
  const messageLines = [name === "Error" ? message : `${name}: ${message}`];
  if (cause?.code) {
    messageLines.unshift(`Code: ${cause.code}`);
  }
  if (stage) {
    messageLines.push(`Stage: ${stage}`);
  }
  if (source && line && column) {
    messageLines.push(`Source: ${source}, line ${line}, column ${column}`);
    if (hasSourceLocation && typeof code == "string") {
      messageLines.push(
        getCodeExcerpt({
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
    !hasSourceLocation &&
    typeof code == "string"
  ) {
    try {
      const syntaxCheck = await checkJavaScriptSyntax({
        code,
        functionBody: true,
      });
      if (syntaxCheck) {
        messageLines.push(
          `Additional parser diagnostic: ${syntaxCheck.message}`,
          `Submitted code, line ${syntaxCheck.line}, column ${syntaxCheck.column}`,
          getCodeExcerpt({
            code,
            ...syntaxCheck,
          }),
        );
      }
    } catch (error) {
      console.error("Unable to locate Toolbox syntax error:", error);
    }
  }
  const [outputText, errorText] = truncateTextsToBudget([
    cause?.output ? String(cause.output) : "",
    messageLines.join("\n"),
  ]);
  const sections: any[] = [];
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
