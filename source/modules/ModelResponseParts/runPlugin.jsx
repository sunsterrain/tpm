import { getSandboxParamsExpression } from "../ModelResponse.jsx";
import { runPluginSession } from "./runPluginSession.jsx";
import { runUntrustedCode } from "./runUntrustedCode.jsx";
export async function runPlugin({
  id: id,
  name,
  code,
  params,
  userSettings,
  authorizedResources,
  networkAccess = true,
  session,
  timeout,
}) {
  let value = id || name,
    text = `
    ${code}

    (async function() {
      var response = await ${name}(${getSandboxParamsExpression(params)}, ${JSON.stringify(userSettings)}, ${JSON.stringify(authorizedResources)})
      window.parent.postMessage(JSON.stringify({ response, id: ${JSON.stringify(value)} }, null, 2), "*")
    })()
  `;
  return session
    ? await runPluginSession({
        id: value,
        name,
        untrustedCode: text,
        networkAccess,
        session,
        timeout,
      })
    : await runUntrustedCode({
        id: value,
        name,
        untrustedCode: text,
        networkAccess,
        timeout,
      });
}
