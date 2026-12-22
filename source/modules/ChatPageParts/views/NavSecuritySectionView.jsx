import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { useMfaVerificationStatus } from "../handleEnabled.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { ShieldIcon } from "../../icons/ShieldIcon.jsx";
import { Trans } from "@lingui/react";
export function NavSecuritySectionView({
  hostConfig,
  onOpen,
  isAlwaysDark = false,
}) {
  let { user } = useHostedUser(),
    value = user || hostConfig?.currentUser,
    managed =
      hostConfig?.managed &&
      !hostConfig.allowGuests &&
      !!value &&
      value.externalUserID !== "anonymous",
    handleEnabledResult = useMfaVerificationStatus({
      enabled: managed,
    });
  return managed &&
    (handleEnabledResult?.available || handleEnabledResult?.enabled) ? (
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
          <Trans id="a3LDKx" />
        </span>
      </Button>
    </Stack>
  ) : null;
}
