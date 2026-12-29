import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { AccountMenuSection } from "../../shared/ui/layout/AccountMenuSection.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function MyAccountSection(props: StackProps) {
  return <Stack layout="block" weight="semibold" mb="0.5" tone="whiteSoft" {...props} />;
}

export function UserSummary({ user }: { user: any }) {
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
