import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useEffect } from "react";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function AdminAuthDialog({ hostConfig, open, setOpen, orgActive }) {
  const { user } = useHostedUser();
  const isMissing = !!hostConfig.orgHadTrial;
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
      wide={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      {orgActive ? (
        user ? (
          <div>
            <DialogHeading weight="bold">
              ⛔ Server License Expired
            </DialogHeading>
            <Paragraph my="4" scale="sm" layout="center">
              {"Action Required: "}
              <b>{hostConfig.name}</b>
              {
                " server license has expired. Please contact your server administrator to renew the license. If you are the server administrator, please go to the Admin panel to see more details."
              }
            </Paragraph>
            <CenteredActions mt="4" spaceX="2">
              <ActionButton
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                variant="field"
                gap="space1"
              >
                <span>Close</span>
              </ActionButton>
            </CenteredActions>
          </div>
        ) : (
          <div>
            <DialogHeading weight="bold">Please login first</DialogHeading>
            <Paragraph my="4" scale="sm" layout="center">
              <b>{hostConfig.name}</b>
              {" requires an account. Please login to continue."}
            </Paragraph>
            <OrganizationLogin
              hostConfig={hostConfig}
              onLoggedIn={() => {
                window.location.reload();
              }}
            />
            <CenteredActions mt="4" spaceX="2">
              <ActionButton
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                variant="field"
                gap="space1"
              >
                <span>I'll login later</span>
              </ActionButton>
            </CenteredActions>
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
          <Heading
            mt="6"
            scale="xl"
            weight="semibold"
            className="text-slate-900"
          >
            {isMissing
              ? "You don't have an active subscription"
              : `Activate ${hostConfig.name} to continue`}
          </Heading>
          {isMissing && hostConfig.currentUserCanStartTrial ? (
            <Paragraph mt="2" scale="sm" className="text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Choose a plan to continue using your AI
              workspace.
            </Paragraph>
          ) : isMissing ? (
            <Paragraph mt="2" scale="sm" className="text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Ask a workspace admin to choose a plan
              to continue using your AI workspace.
            </Paragraph>
          ) : hostConfig.currentUserCanStartTrial ? (
            <Paragraph mt="2" scale="sm" className="text-slate-600">
              {"Please start your "}
              <b>14-day free trial</b>
              {" to continue using"} <b>{hostConfig.name}</b>.
            </Paragraph>
          ) : (
            <Paragraph mt="2" scale="sm" className="text-slate-600">
              {"Ask a workspace admin to start the "}
              <b>14-day free trial</b>
              {" to continue using "}
              <b>{hostConfig.name}</b>.
            </Paragraph>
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
