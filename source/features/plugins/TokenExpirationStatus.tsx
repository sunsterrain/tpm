import { tooltip } from "../../shared/ui/tooltip.ts";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function ExpiredText(props: TextProps) {
  return <Text ms="2" layout="inlineFlex" extraClassName="items-center" gap="1" {...props} />;
}

interface TokenExpirationStatusProps {
  expirationInfo: { isExpired: boolean; remainingTime: string } | null;
}

export function TokenExpirationStatus({ expirationInfo }: TokenExpirationStatusProps) {
  const { _ } = useLingui();
  if (!expirationInfo) return null;
  const { remainingTime } = expirationInfo;
  return (
    <ExpiredText
      {...tooltip(
        _({
          id: "2YNPhJ" /* This MCP server does not support OAuth token refresh. You will need to manually re-authent... */,
        }),
      )}
    >
      {expirationInfo.isExpired ? (
        <>
          <WarningTriangleIcon size="3" tone="yellow-500" />
          <span className="text-yellow-600 dark:text-yellow-400">
            <Trans id="M1RnFv" /* Expired */ />
          </span>
        </>
      ) : (
        <Text tone="gray">
          <Trans
            id="N4l-VD"
            /* (expires in {remainingTime}) */ values={{
              remainingTime,
            }}
          />
        </Text>
      )}
    </ExpiredText>
  );
}
