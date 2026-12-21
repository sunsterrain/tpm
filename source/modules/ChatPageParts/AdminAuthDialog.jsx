import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import * as React from "react";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { CenteredHeading } from "../components/text/Headings.jsx";
import { AdminUnauthCloseButton } from "../components/buttons/AdminUnauthCloseButton.jsx";
export function AdminAuthDialog({ hostConfig, open, setOpen, orgActive }) {
  let { user } = useHostedUser(),
    isMissing = !!hostConfig.orgHadTrial;
  React.useEffect(() => {
    open && callback();
  }, [open]);
  let callback = async () => {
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
      wide={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      {orgActive ? (
        user ? (
          <div>
            <CenteredHeading>⛔ Server License Expired</CenteredHeading>
            <p className="my-4 text-sm text-center">
              {"Action Required: "}
              <b>{hostConfig.name}</b>
              {
                " server license has expired. Please contact your server administrator to renew the license. If you are the server administrator, please go to the Admin panel to see more details."
              }
            </p>
            <div className="mt-4 text-center flex items-center justify-center space-x-2">
              <AdminUnauthCloseButton onClick={() => setOpen(false)}>
                <span>Close</span>
              </AdminUnauthCloseButton>
            </div>
          </div>
        ) : (
          <div>
            <CenteredHeading>Please login first</CenteredHeading>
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
            <div className="mt-4 text-center flex items-center justify-center space-x-2">
              <AdminUnauthCloseButton onClick={() => setOpen(false)}>
                <span>I'll login later</span>
              </AdminUnauthCloseButton>
            </div>
          </div>
        )
      ) : (
        <div className="antialiased bg-white -m-4 sm:-m-6 p-4 sm:p-6">
          <div className="-mx-4 -mt-4 sm:-mx-6 sm:-mt-6">
            <img
              src="/assets/onboarding/trial-required.webp"
              alt={""}
              className="h-56 w-full object-cover sm:h-[250px]"
            />
          </div>
          <h2 className="mt-6 text-xl font-semibold text-slate-900">
            {isMissing
              ? "You don't have an active subscription"
              : `Activate ${hostConfig.name} to continue`}
          </h2>
          {isMissing && hostConfig.currentUserCanStartTrial ? (
            <p className="mt-2 text-sm text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Choose a plan to continue using your AI
              workspace.
            </p>
          ) : isMissing ? (
            <p className="mt-2 text-sm text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Ask a workspace admin to choose a plan
              to continue using your AI workspace.
            </p>
          ) : hostConfig.currentUserCanStartTrial ? (
            <p className="mt-2 text-sm text-slate-600">
              {"Please start your "}
              <b>14-day free trial</b>
              {" to continue using"} <b>{hostConfig.name}</b>.
            </p>
          ) : (
            <p className="mt-2 text-sm text-slate-600">
              {"Ask a workspace admin to start the "}
              <b>14-day free trial</b>
              {" to continue using "}
              <b>{hostConfig.name}</b>.
            </p>
          )}
          {hostConfig.currentUserCanStartTrial ? (
            <ThemedButton
              data-element-id="admin-unauth-subscribe-link"
              as="a"
              href="/admin/billing/subscribe"
              className="mt-6 w-full"
            >
              {isMissing ? "Choose a plan" : "Start 14-day free trial"}
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="admin-unauth-dismiss-button"
              className="mt-6 w-full"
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
