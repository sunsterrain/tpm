import { createPluginSandbox } from "./createPluginSandbox.js";
import { handleCodeFunctionBody } from "../../plugins/toolbox/handleCodeFunctionBody.js";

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
        const codeFunctionBody = await handleCodeFunctionBody({
          code: untrustedCode,
        });
        if (codeFunctionBody) {
          executionResult.errorDetails = {
            ...codeFunctionBody,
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
