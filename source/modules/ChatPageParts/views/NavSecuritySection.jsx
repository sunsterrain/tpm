import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useMfaVerificationStatus } from "../handleEnabled.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { ShieldIcon } from "../../icons/ShieldIcon.jsx";
import { Trans } from "@lingui/react";
export function NavSecuritySection({
  hostConfig,
  onOpen,
  isAlwaysDark = false,
}) {
  const { user } = useHostedUser();
  const user2 = user || hostConfig?.currentUser;
  const managed =
    hostConfig?.managed &&
    !hostConfig.allowGuests &&
    !!user2 &&
    user2.externalUserID !== "anonymous";
  const handleEnabledResult = useMfaVerificationStatus({
    enabled: managed,
  });
  if (
    managed &&
    (handleEnabledResult?.available || handleEnabledResult?.enabled)
  ) {
    return (
      <Stack data-element-id="nav-security-section" px="2" pb="2">
        <Button
          type="button"
          data-element-id="nav-security-button"
          onClick={onOpen}
          rounded="lg"
          weight="medium"
          layout="row"
          gap="2"
          fullWidth
          transition="colors"
          scale="sm"
          padding="cozy"
          cursor="default"
          className={joinClassNames(
            isAlwaysDark
              ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
              : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15",
          )}
        >
          <ShieldIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            <Trans id="a3LDKx" /* Security */ />
          </span>
        </Button>
      </Stack>
    );
  }
  return null;
}
