import { createPluginSandbox } from "./createPluginSandbox.jsx";
import "../ModelResponse.jsx";
import { handleCodeFunctionBody } from "../Toolbox.jsx";
export async function runUntrustedCode({
  id,
  name,
  untrustedCode,
  networkAccess,
  timeout,
}) {
  const pluginSandbox = createPluginSandbox({
    name: `${name} — call ${String(id).slice(0, 8)}`,
    networkAccess,
  });
  try {
    const executionResult = await pluginSandbox.execute({
      id,
      untrustedCode,
      timeout,
    });
    if (executionResult.errorDetails?.name === "SyntaxError") {
      try {
        const handleCodeFunctionBodyResult = await handleCodeFunctionBody({
          code: untrustedCode,
        });
        if (handleCodeFunctionBodyResult) {
          executionResult.errorDetails = {
            ...handleCodeFunctionBodyResult,
            source: "plugin wrapper",
          };
        }
      } catch (error) {
        console.error("Unable to locate plugin syntax error:", error);
      }
    }
    return executionResult;
  } finally {
    pluginSandbox.destroy();
  }
}
