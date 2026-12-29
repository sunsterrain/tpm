import { createPluginSandbox } from "./createPluginSandbox.ts";
import { checkJavaScriptSyntax } from "../../plugins/toolbox/checkJavaScriptSyntax.ts";

export async function runUntrustedCode({
  id,
  name,
  untrustedCode,
  networkAccess,
  timeout,
}: {
  id: string;
  name: string;
  untrustedCode: string;
  networkAccess: boolean;
  timeout: number;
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
        const syntaxCheck = await checkJavaScriptSyntax({
          code: untrustedCode,
        });
        if (syntaxCheck) {
          executionResult.errorDetails = {
            ...syntaxCheck,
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
