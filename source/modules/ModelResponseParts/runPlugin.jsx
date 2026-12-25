import { getSandboxParamsExpression } from "../ModelResponse.jsx";
import { runPluginSession } from "./runPluginSession.jsx";
import { runUntrustedCode } from "./runUntrustedCode.jsx";
export async function runPlugin({
  id,
  name,
  code,
  params,
  userSettings,
  authorizedResources,
  networkAccess = true,
  session,
  timeout,
}) {
  const runID = id || name;
  const untrustedCode = `
    ${code}

    (async function() {
      var response = await ${name}(${getSandboxParamsExpression(params)}, ${JSON.stringify(userSettings)}, ${JSON.stringify(authorizedResources)})
      window.parent.postMessage(JSON.stringify({ response, id: ${JSON.stringify(runID)} }, null, 2), "*")
    })()
  `;
  return session
    ? await runPluginSession({
        id: runID,
        name,
        untrustedCode,
        networkAccess,
        session,
        timeout,
      })
    : await runUntrustedCode({
        id: runID,
        name,
        untrustedCode,
        networkAccess,
        timeout,
      });
}
