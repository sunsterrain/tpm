import { Trans } from "@lingui/react";
import { Text } from "../../components/ui/Text.jsx";
import { CapitalizedText } from "../../components/common/CapitalizedText.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { AccountMenuSection } from "../../components/layout/AccountMenuSection.jsx";
import { MyAccountSection } from "./UserSummaryElements.jsx";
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
