import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import * as React from "react";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
            <Text as="h2" layout="center" scale="xl" weight="bold">
              ⛔ Server License Expired
            </Text>
            <Text as="p" my="4" scale="sm" layout="center">
              {"Action Required: "}
              <b>{hostConfig.name}</b>
              {
                " server license has expired. Please contact your server administrator to renew the license. If you are the server administrator, please go to the Admin panel to see more details."
              }
            </Text>
            <Stack
              mt="4"
              textAlign="center"
              layout="row"
              align="center"
              justify="center"
              spaceX="2"
            >
              <Button
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                variant="field"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="space1"
                focusRing
                scale="sm"
                padding="md"
              >
                <span>Close</span>
              </Button>
            </Stack>
          </div>
        ) : (
          <div>
            <Text as="h2" layout="center" scale="xl" weight="bold">
              Please login first
            </Text>
            <Text as="p" my="4" scale="sm" layout="center">
              <b>{hostConfig.name}</b>
              {" requires an account. Please login to continue."}
            </Text>
            <OrganizationLogin
              hostConfig={hostConfig}
              onLoggedIn={() => {
                window.location.reload();
              }}
            />
            <Stack
              mt="4"
              textAlign="center"
              layout="row"
              align="center"
              justify="center"
              spaceX="2"
            >
              <Button
                data-element-id="admin-unauth-close-button"
                onClick={() => setOpen(false)}
                variant="field"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="space1"
                focusRing
                scale="sm"
                padding="md"
              >
                <span>I'll login later</span>
              </Button>
            </Stack>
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
          <Text
            as="h2"
            mt="6"
            scale="xl"
            weight="semibold"
            className="text-slate-900"
          >
            {isMissing
              ? "You don't have an active subscription"
              : `Activate ${hostConfig.name} to continue`}
          </Text>
          {isMissing && hostConfig.currentUserCanStartTrial ? (
            <Text as="p" mt="2" scale="sm" className="text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Choose a plan to continue using your AI
              workspace.
            </Text>
          ) : isMissing ? (
            <Text as="p" mt="2" scale="sm" className="text-slate-600">
              {"You currently do not have access to "}
              <b>{hostConfig.name}</b>. Ask a workspace admin to choose a plan
              to continue using your AI workspace.
            </Text>
          ) : hostConfig.currentUserCanStartTrial ? (
            <Text as="p" mt="2" scale="sm" className="text-slate-600">
              {"Please start your "}
              <b>14-day free trial</b>
              {" to continue using"} <b>{hostConfig.name}</b>.
            </Text>
          ) : (
            <Text as="p" mt="2" scale="sm" className="text-slate-600">
              {"Ask a workspace admin to start the "}
              <b>14-day free trial</b>
              {" to continue using "}
              <b>{hostConfig.name}</b>.
            </Text>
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
