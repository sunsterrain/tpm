import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { AccountMenuSection } from "../../shared/ui/layout/AccountMenuSection.jsx";
import { MyAccountSection } from "./MyAccountSection.jsx";

export function UserSummary({ user }) {
  if (user) {
    return (
      <AccountMenuSection>
        <MyAccountSection>
          <span className={""}>
            {user.profile?.firstName && user.profile?.lastName ? (
              `${[user.profile?.firstName, user.profile?.lastName].join(" ")}`
            ) : (
              <Trans id="qhwV2C" /* My Account */ />
            )}
          </span>
        </MyAccountSection>
        <Box textSize="xs" tone="whiteFaint" breakAll>
          {user?.externalUserData?.provider ? (
            <Text scale="sm">
              <Trans
                id="twilsj"
                /* Connected via <0>{0}</0> */ values={{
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
        </Box>
      </AccountMenuSection>
    );
  }
  return null;
}
