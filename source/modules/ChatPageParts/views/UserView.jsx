import { Trans } from "@lingui/react";
import { SmallText } from "../../components/text/Text.jsx";
export function UserView({ user }) {
  return user ? (
    <div className="text-sm text-start pt-1 pb-1">
      <div className="block font-semibold mb-0.5 text-white/80">
        <span className={""}>
          {user.profile?.firstName && user.profile?.lastName ? (
            `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
          ) : (
            <Trans id="qhwV2C" />
          )}
        </span>
      </div>
      <div className="break-all text-xs text-white/50">
        {user?.externalUserData?.provider ? (
          <SmallText>
            <Trans
              id="twilsj"
              values={{
                0: user.externalUserData?.provider,
              }}
              components={{
                0: <span className="capitalize" />,
              }}
            />
          </SmallText>
        ) : (
          user.email || user.externalUserID
        )}
      </div>
    </div>
  ) : null;
}
