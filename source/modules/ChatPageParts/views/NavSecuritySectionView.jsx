import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import { handleEnabled } from "../handleEnabled.jsx";
import { NavSecuritySection } from "../../components/layout/NavSecuritySection.jsx";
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
      "anonymous" !== value.externalUserID,
    handleEnabledResult = handleEnabled({
      enabled: managed,
    });
  return managed &&
    (handleEnabledResult?.available || handleEnabledResult?.enabled) ? (
    <NavSecuritySection>
      <button
        type="button"
        data-element-id="nav-security-button"
        onClick={onOpen}
        className={joinClassNames(
          isAlwaysDark
            ? "text-white/80 hover:bg-white/10 hover:text-white active:bg-white/15"
            : "text-slate-900/80 hover:bg-slate-900/10 hover:text-slate-900 active:bg-slate-900/15 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white dark:active:bg-white/15",
          "cursor-default flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        )}
      >
        <ShieldIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <Trans id="a3LDKx" />
        </span>
      </button>
    </NavSecuritySection>
  ) : null;
}
