import { getSandboxParamsExpression } from "./ModelResponse.js";
import { runPluginSession } from "./runPluginSession.js";
import { runUntrustedCode } from "./runUntrustedCode.js";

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
