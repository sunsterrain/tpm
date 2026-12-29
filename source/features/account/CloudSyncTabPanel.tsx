import { Stack } from "../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { HostConfig, LicensePayload } from "../../shared/types";

interface CloudSyncTabPanelProps {
  serverHostConfig: HostConfig;
  user: Record<string, any> | null | undefined;
  managed: boolean | undefined;
  allowChangeEmail: boolean;
  licensePayload: LicensePayload;
  loadCloudSyncTokenFromCookie: () => void;
  scheduleSync: () => void;
}

export function CloudSyncTabPanel({
  serverHostConfig,
  user,
  managed,
  allowChangeEmail,
  licensePayload,
  loadCloudSyncTokenFromCookie,
  scheduleSync,
}: CloudSyncTabPanelProps) {
  return (
    <div>
      {(serverHostConfig.managed &&
        !serverHostConfig.requireLicenseKey &&
        serverHostConfig.externalAuthConfig?.type !== "setapp" &&
        !user) ||
      managed ? (
        <Stack textAlign="center" tone="error" py="4">
          <Trans id="49_2RF" /* Please login to see this page. */ />
        </Stack>
      ) : (
        <Stack layout="column" gap="4">
          <Heading level={3} scale="xl" weight="bold">
            <Trans id="UbVRmW" /* Cloud Sync & Backup */ />
          </Heading>
          <Box mx="auto" maxWidth="sm">
            <CloudLoginForm
              allowChangeEmail={allowChangeEmail}
              defaultEmail={licensePayload?.payload?.email}
              onLoggedIn={() => {
                loadCloudSyncTokenFromCookie();
                scheduleSync();
              }}
            />
            <Text as="div" scale="xs" tone="body">
              <Trans
                id="sNAHE5"
                /* By signing up, you agree to our <0>Privacy Policy</0> and <1>Terms of Service</1>. */ components={{
                  0: (
                    <Text
                      as="a"
                      data-element-id="cloud-sync-privacy-link"
                      href={serverHostConfig?.links?.privacy || "/privacy"}
                      target="_blank"
                      rel="noreferrer"
                      tone="accentLight"
                    />
                  ),
                  1: (
                    <Text
                      as="a"
                      data-element-id="cloud-sync-terms-link"
                      href={serverHostConfig?.links?.terms || "/terms"}
                      target="_blank"
                      rel="noreferrer"
                      tone="accentLight"
                    />
                  ),
                }}
              />
            </Text>
          </Box>
        </Stack>
      )}
    </div>
  );
}
