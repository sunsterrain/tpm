import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../components/ui/Text.jsx";
import { CapitalizedText } from "../../components/common/CapitalizedText.jsx";
export function UserView({ user }) {
  return user ? (
    <Stack textSize="sm" textAlign="start" pt="1" pb="1">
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
          <Text scale="sm">
            <Trans
              id="twilsj"
              values={{
                0: user.externalUserData?.provider,
              }}
              components={{
                0: <CapitalizedText />,
              }}
            />
          </Text>
        ) : (
          user.email || user.externalUserID
        )}
      </div>
    </Stack>
  ) : null;
}
