import { Trans } from "@lingui/react";

import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";

import { AccountMenuSection } from "../../shared/ui/layout/AccountMenuSection.tsx";

export function UserSummary({ user }: { user: any }) {
  if (user) {
    return (
      <AccountMenuSection>
        <div className="block font-semibold mb-0.5 text-white/80">
          <span className={""}>
            {user.profile?.firstName && user.profile?.lastName ? (
              `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
            ) : (
              <Trans id="My Account" />
            )}
          </span>
        </div>
        <div className="text-xs text-white/50 break-all">
          {user?.externalUserData?.provider ? (
            <span className="text-sm">
              <Trans
                id="Connected via <0>{0}</0>"
                values={{
                  0: user.externalUserData?.provider,
                }}
                components={{
                  0: <CapitalizedText />,
                }}
              />
            </span>
          ) : (
            user.email || user.externalUserID
          )}
        </div>
      </AccountMenuSection>
    );
  }
  return null;
}
