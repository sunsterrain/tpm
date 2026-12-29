import { FullScreenMessage } from "./ui/FullScreenMessage.tsx";

import { Trans } from "@lingui/react";

import { PingingDot } from "../../shared/ui/layout/PingingDot.tsx";
import { SetappRecoveryActions } from "../account/SetappRecoveryActions.tsx";
import type { HostConfig } from "../../shared/types";

export function WorkspaceLoginError({ hostConfig, type }: { hostConfig: HostConfig; type: any }) {
  return (
    <FullScreenMessage className="gap-2 bg-[#f2edeb]">
      {hostConfig.externalAuthConfig?.type === "setapp" ? (
        <div className="flex items-center justify-center gap-2">
          <img src="/assets/setapp-logo-vector.svg" className="h-48" />
        </div>
      ) : null}
      <div className="text-center font-semibold text-gray-500 tracking-wide">
        <span>
          <Trans
            id="There was a problem when trying to authenticate your session ({externalAuthType})."
            values={{
              externalAuthType: type,
            }}
          />
        </span>
        <br />
        <br />
        <span className="inline-flex justify-center items-center gap-2">
          <Trans id="Please try to reload the app." />
        </span>
        <br />
        <br />
        <Trans id="If this problem persists, please contact support." />
        <br />
        <br />
      </div>
      <details className="space-y-2 mx-auto max-w-lg">
        <summary className="text-gray-500">
          <span className="font-semibold cursor-pointer hover:underline">
            <Trans id="View Full Error" />
          </span>
        </summary>
        <div className="w-full space-y-2 text-black">
          <div className="font-semibold text-sm">{hostConfig.externalAuthError?.message}</div>
          {hostConfig.externalAuthError?.endpoint ? (
            <div className="flex items-center text-xs font-semibold tracking-wide justify-start gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500">
                <PingingDot />
              </div>
              <div>
                {hostConfig.externalAuthError?.endpoint}
                {" ("}
                {hostConfig.externalAuthError?.status})
              </div>
            </div>
          ) : null}
          <pre className="text-xs font-mono overflow-auto max-h-[200px] bg-gray-200 p-2">
            {hostConfig.externalAuthError?.reason}
          </pre>
        </div>
      </details>
      {hostConfig.externalAuthConfig?.type === "setapp" ? (
        <div className="p-4 text-center max-w-lg mx-auto space-y-2">
          <div className="text-xs text-gray-500 my-4">
            <Trans id="This is a temporary error with Setapp authentication. If it takes too long, you can still use TypingMind without the free models from Setapp." />
          </div>
          <SetappRecoveryActions />
        </div>
      ) : null}
    </FullScreenMessage>
  );
}
