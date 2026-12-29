import { FullScreenMessage } from "./ui/FullScreenMessage.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import {
  WorkspaceErrorPanel,
  WorkspaceErrorAdvice,
  WorkspaceErrorDetails,
  AuthErrorDetails,
  TemporaryErrorSection,
} from "./ChatWorkspaceElements.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { PingingDot } from "../../shared/ui/layout/PingingDot.tsx";
import { SetappRecoveryActions } from "../account/SetappRecoveryActions.tsx";
import type { HostConfig } from "../../shared/types";

export function WorkspaceLoginError({ hostConfig, type }: { hostConfig: HostConfig; type: any }) {
  return (
    <FullScreenMessage gap="2" className="bg-[#f2edeb]">
      {hostConfig.externalAuthConfig?.type === "setapp" ? (
        <CenteredRow gap="2">
          <Box as="img" src="/assets/setapp-logo-vector.svg" h="48" />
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
      <Box as="details" space="2" mx="auto" maxWidth="lg">
        <Text as="summary" tone="captionGray">
          <Text weight="semibold" cursor="pointer" underlineOnHover>
            <Trans id="dxFcof" /* View Full Error */ />
          </Text>
        </Text>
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
      </Box>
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
