import { Trans } from "@lingui/react";

import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";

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
        <div className="text-center text-red-500 py-4">
          <Trans id="Please login to see this page." />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold">
            <Trans id={"Cloud Sync & Backup"} />
          </h3>
          <div className="mx-auto max-w-sm">
            <CloudLoginForm
              allowChangeEmail={allowChangeEmail}
              defaultEmail={licensePayload?.payload?.email}
              onLoggedIn={() => {
                loadCloudSyncTokenFromCookie();
                scheduleSync();
              }}
            />
            <div className="text-xs text-slate-600 dark:text-slate-400">
              <Trans
                id="By signing up, you agree to our <0>Privacy Policy</0> and <1>Terms of Service</1>."
                components={{
                  0: (
                    <a
                      data-element-id="cloud-sync-privacy-link"
                      href={serverHostConfig?.links?.privacy || "/privacy"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500"
                    />
                  ),
                  1: (
                    <a
                      data-element-id="cloud-sync-terms-link"
                      href={serverHostConfig?.links?.terms || "/terms"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500"
                    />
                  ),
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
