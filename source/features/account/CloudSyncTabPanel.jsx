import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { CloudLoginForm } from "../authentication/CloudLoginForm.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function CloudSyncTabPanel({
  serverHostConfig,
  user,
  managed,
  allowChangeEmail,
  licensePayload,
  loadCloudSyncTokenFromCookie,
  scheduleSync,
}) {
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
