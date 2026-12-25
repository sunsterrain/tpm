import { FullScreenMessage } from "./ui/FullScreenMessage.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import {
  WorkspaceErrorPanel,
  WorkspaceErrorAdvice,
  WorkspaceErrorDetails,
  AuthErrorDetails,
  TemporaryErrorSection,
} from "./ChatWorkspaceElements.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { PingingDot } from "../../shared/ui/layout/PingingDot.jsx";
import { SetappRecoveryActions } from "../account/SetappRecoveryActions.jsx";

export function WorkspaceLoginError({ hostConfig, type }) {
  return (
    <FullScreenMessage gap="2" className="bg-[#f2edeb]">
      {hostConfig.externalAuthConfig?.type === "setapp" ? (
        <CenteredRow gap="2">
          <img src="/assets/setapp-logo-vector.svg" className="h-48" />
        </CenteredRow>
      ) : null}
      <WorkspaceErrorPanel>
        <span>
          <Trans
            id="mX4AEN"
            /* There was a problem when trying to authenticate your session ({externalAuthType}). */ values={{
              externalAuthType: type,
            }}
          />
        </span>
        <br />
        <br />
        <WorkspaceErrorAdvice>
          <Trans id="cQKduU" /* Please try to reload the app. */ />
        </WorkspaceErrorAdvice>
        <br />
        <br />
        <Trans id="xZ40r1" /* If this problem persists, please contact support. */ />
        <br />
        <br />
      </WorkspaceErrorPanel>
      <details className="max-w-lg mx-auto space-y-2">
        <summary className="text-gray-500">
          <Text weight="semibold" cursor="pointer" underlineOnHover>
            <Trans id="dxFcof" /* View Full Error */ />
          </Text>
        </summary>
        <Stack fullWidth space="2" tone="blackPlain">
          <Stack weight="semibold" textSize="sm">
            {hostConfig.externalAuthError?.message}
          </Stack>
          {hostConfig.externalAuthError?.endpoint ? (
            <WorkspaceErrorDetails>
              <Box box="2" rounded="full" fill="dot">
                <PingingDot />
              </Box>
              <div>
                {hostConfig.externalAuthError?.endpoint}
                {" ("}
                {hostConfig.externalAuthError?.status})
              </div>
            </WorkspaceErrorDetails>
          ) : null}
          <AuthErrorDetails>{hostConfig.externalAuthError?.reason}</AuthErrorDetails>
        </Stack>
      </details>
      {hostConfig.externalAuthConfig?.type === "setapp" ? (
        <TemporaryErrorSection>
          <Stack textSize="xs" tone="captionGray" my="4">
            <Trans
              id="M1bUR8" /* This is a temporary error with Setapp authentication. If it takes too long, you can still... */
            />
          </Stack>
          <SetappRecoveryActions />
        </TemporaryErrorSection>
      ) : null}
    </FullScreenMessage>
  );
}
