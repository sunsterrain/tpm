import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import * as React from "react";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
export function AdminAuthDialog({ hostConfig, open, setOpen, orgActive }) {
  let { user } = useHostedUser(),
    i = !!hostConfig.orgHadTrial;
  React.useEffect(() => {
    open && r();
  }, [open]);
  let r = async () => {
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
            <h2 className="text-center text-xl font-bold">
              ⛔ Server License Expired
            </h2>
            <p className="my-4 text-sm text-center">
              {"Action Required: "}
              <b>{hostConfig.name}</b>
              {
                " server license has expired. Please contact your server administrator to renew the license. If you are the server administrator, please go to the Admin panel to see more details."
              }
            </p>
            <div className="mt-4 text-center flex items-center justify-center space-x-2">
              <button
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:text-gray-400"
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-center text-xl font-bold">
              Please login first
            </h2>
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
              <button
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:text-gray-400"
              >
                <span>I'll login later</span>
              </button>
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
            {i
              ? "You don't have an active subscription"
              : `Activate ${hostConfig.name} to continue`}
          </h2>
          {i && hostConfig.currentUserCanStartTrial ? (
            <p className="mt-2 text-sm text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Choose a plan to continue using your AI
              workspace.
            </p>
          ) : i ? (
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
              {i ? "Choose a plan" : "Start 14-day free trial"}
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
