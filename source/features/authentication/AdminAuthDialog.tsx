import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";

import type { HostConfig } from "../../shared/types";

function TrialExplanation({
  hasOrgHadTrial,
  hostConfig,
}: {
  hasOrgHadTrial: boolean;
  hostConfig: HostConfig;
}) {
  if (hasOrgHadTrial && hostConfig.currentUserCanStartTrial)
    return (
      <p className="mt-2 text-sm text-slate-600">
        {"You currently do not have access to "}
        <b>{hostConfig.name}</b>. Choose a plan to continue using your AI workspace.
      </p>
    );
  if (hasOrgHadTrial)
    return (
      <p className="mt-2 text-sm text-slate-600">
        {"You currently do not have access to "}
        <b>{hostConfig.name}</b>. Ask a workspace admin to choose a plan to continue using your AI
        workspace.
      </p>
    );
  if (hostConfig.currentUserCanStartTrial)
    return (
      <p className="mt-2 text-sm text-slate-600">
        {"Please start your "}
        <b>14-day free trial</b>
        {" to continue using"} <b>{hostConfig.name}</b>.
      </p>
    );
  return (
    <p className="mt-2 text-sm text-slate-600">
      {"Ask a workspace admin to start the "}
      <b>14-day free trial</b>
      {" to continue using "}
      <b>{hostConfig.name}</b>.
    </p>
  );
}

interface AdminAuthDialogProps {
  hostConfig: HostConfig;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  orgActive: boolean;
}

export function AdminAuthDialog({ hostConfig, open, setOpen, orgActive }: AdminAuthDialogProps) {
  const { user } = useHostedUser();
  const hasOrgHadTrial = !!hostConfig.orgHadTrial;
  useEffect(() => {
    if (open) {
      markActivatePrompted();
    }
  }, [open]);
  const markActivatePrompted = async () => {
    try {
      await fetch("/api/hosted-users/org-activate-prompted", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <AppDialog
      data-element-id="admin-unauth-dialog"
      size="lg"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      {orgActive ? (
        user ? (
          <div>
            <h2 className="text-center text-xl font-bold">⛔ Server License Expired</h2>
            <p className="my-4 text-sm text-center">
              {"Action Required: "}
              <b>{hostConfig.name}</b>
              {
                " server license has expired. Please contact your server administrator to renew the license. If you are the server administrator, please go to the Admin panel to see more details."
              }
            </p>
            <div className="text-center flex items-center justify-center mt-4 space-x-2">
              <ActionButton
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                variant="field"
                className="space-x-1"
              >
                <span>Close</span>
              </ActionButton>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-center text-xl font-bold">Please login first</h2>
            <p className="my-4 text-sm text-center">
              <b>{hostConfig.name}</b>
              {" requires an account. Please login to continue."}
            </p>
            <OrganizationLogin
              hostConfig={hostConfig}
              onLoggedIn={() => {
                window.location.reload();
              }}
            />
            <div className="text-center flex items-center justify-center mt-4 space-x-2">
              <ActionButton
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                variant="field"
                className="space-x-1"
              >
                <span>I'll login later</span>
              </ActionButton>
            </div>
          </div>
        )
      ) : (
        <div className="antialiased bg-white -m-4 sm:-m-6 p-4 sm:p-6">
          <div className="-mt-4 -mx-4 sm:-mt-6 sm:-mx-6">
            <img
              src="/assets/onboarding/trial-required.webp"
              alt={""}
              className="w-full h-56 object-cover sm:h-[250px]"
            />
          </div>
          <h2 className="mt-6 text-xl font-semibold text-slate-900">
            {hasOrgHadTrial
              ? "You don't have an active subscription"
              : `Activate ${hostConfig.name} to continue`}
          </h2>
          <TrialExplanation hasOrgHadTrial={hasOrgHadTrial} hostConfig={hostConfig} />
          {hostConfig.currentUserCanStartTrial ? (
            <ThemedButton
              data-element-id="admin-unauth-subscribe-link"
              as="a"
              href="/admin/billing/subscribe"
              className="w-full mt-6"
            >
              {hasOrgHadTrial ? "Choose a plan" : "Start 14-day free trial"}
              <SmallArrowRight />
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="admin-unauth-dismiss-button"
              className="w-full mt-6"
              onClick={() => setOpen(false)}
            >
              Got it
            </ThemedButton>
          )}
        </div>
      )}
    </AppDialog>
  );
}
