import { Box } from "../../shared/ui/Box.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useEffect } from "react";
import { OrganizationLogin } from "../organization/OrganizationLogin.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.jsx";
import { AdminAuthHeading, AdminAuthPanel } from "./AdminAuthDialogElements.jsx";

function TrialExplanation({ hasOrgHadTrial, hostConfig }) {
  if (hasOrgHadTrial && hostConfig.currentUserCanStartTrial)
    return (
      <Paragraph mt="2" scale="sm" tone="captionSlate">
        {"You currently do not have access to "}
        <b>{hostConfig.name}</b>. Choose a plan to continue using your AI workspace.
      </Paragraph>
    );
  if (hasOrgHadTrial)
    return (
      <Paragraph mt="2" scale="sm" tone="captionSlate">
        {"You currently do not have access to "}
        <b>{hostConfig.name}</b>. Ask a workspace admin to choose a plan to continue using your AI
        workspace.
      </Paragraph>
    );
  if (hostConfig.currentUserCanStartTrial)
    return (
      <Paragraph mt="2" scale="sm" tone="captionSlate">
        {"Please start your "}
        <b>14-day free trial</b>
        {" to continue using"} <b>{hostConfig.name}</b>.
      </Paragraph>
    );
  return (
    <Paragraph mt="2" scale="sm" tone="captionSlate">
      {"Ask a workspace admin to start the "}
      <b>14-day free trial</b>
      {" to continue using "}
      <b>{hostConfig.name}</b>.
    </Paragraph>
  );
}

export function AdminAuthDialog({ hostConfig, open, setOpen, orgActive }) {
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
            <DialogHeading weight="bold">⛔ Server License Expired</DialogHeading>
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
        <AdminAuthPanel>
          <Box mt="-4" mx="-4" mtSm="-6" mxSm="-6">
            <Box
              as="img"
              src="/assets/onboarding/trial-required.webp"
              alt={""}
              fullWidth
              h="56"
              fit="cover"
              hSm="250px"
            />
          </Box>
          <AdminAuthHeading>
            {hasOrgHadTrial
              ? "You don't have an active subscription"
              : `Activate ${hostConfig.name} to continue`}
          </AdminAuthHeading>
          <TrialExplanation hasOrgHadTrial={hasOrgHadTrial} hostConfig={hostConfig} />
          {hostConfig.currentUserCanStartTrial ? (
            <ThemedButton
              data-element-id="admin-unauth-subscribe-link"
              as="a"
              href="/admin/billing/subscribe"
              fullWidth
              mt="6"
            >
              {hasOrgHadTrial ? "Choose a plan" : "Start 14-day free trial"}
              <SmallArrowRight />
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="admin-unauth-dismiss-button"
              fullWidth
              mt="6"
              onClick={() => setOpen(false)}
            >
              Got it
            </ThemedButton>
          )}
        </AdminAuthPanel>
      )}
    </AppDialog>
  );
}
