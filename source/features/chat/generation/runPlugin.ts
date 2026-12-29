import type { UserSettings } from "../../../shared/types";
import { getSandboxParamsExpression } from "./ModelResponse.ts";
import { runPluginSession } from "./runPluginSession.ts";
import { runUntrustedCode } from "./runUntrustedCode.ts";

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
}: {
  id: string;
  name: string;
  code: string;
  libraries?: any[];
  params: string;
  userSettings: Partial<UserSettings>;
  authorizedResources: any;
  networkAccess?: boolean;
  session?: { runtime: any; id: string };
  timeout: number;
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
