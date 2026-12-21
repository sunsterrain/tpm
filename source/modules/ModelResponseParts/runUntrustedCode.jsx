import { createPluginSandbox } from "./createPluginSandbox.jsx";
import "../ModelResponse.jsx";
import { handleCodeFunctionBody } from "../Toolbox.jsx";
export async function runUntrustedCode({
  id: id,
  name,
  untrustedCode,
  networkAccess,
  timeout,
}) {
  let pluginSandbox = createPluginSandbox({
    name: `${name} — call ${String(id).slice(0, 8)}`,
    networkAccess,
  });
  try {
    let value = await pluginSandbox.execute({
      id: id,
      untrustedCode,
      timeout,
    });
    if (value.errorDetails?.name === "SyntaxError")
      try {
        let handleCodeFunctionBodyResult = await handleCodeFunctionBody({
          code: untrustedCode,
        });
        handleCodeFunctionBodyResult &&
          (value.errorDetails = {
            ...handleCodeFunctionBodyResult,
            source: "plugin wrapper",
          });
      } catch (error2) {
        console.error("Unable to locate plugin syntax error:", error2);
      }
    return value;
  } finally {
    pluginSandbox.destroy();
  }
}
