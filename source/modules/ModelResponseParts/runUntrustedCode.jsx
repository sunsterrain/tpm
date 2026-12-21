import { createPluginSandbox } from "./createPluginSandbox.jsx";
import { ToolboxSection8Binding } from "../ModelResponse.jsx";
export async function runUntrustedCode({
  id: o,
  name,
  untrustedCode,
  networkAccess,
  timeout
}) {
  let d = createPluginSandbox({
    name: `${name} — call ${String(o).slice(0, 8)}`,
    networkAccess
  });
  try {
    let s = await d.execute({
      id: o,
      untrustedCode,
      timeout
    });
    if (s.errorDetails?.name === "SyntaxError") try {
      let o = await (0, ToolboxSection8Binding.y)({
        code: untrustedCode
      });
      o && (s.errorDetails = {
        ...o,
        source: "plugin wrapper"
      });
    } catch (error2) {
      console.error("Unable to locate plugin syntax error:", error2);
    }
    return s;
  } finally {
    d.destroy();
  }
}
