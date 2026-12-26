import { tooltip } from "../../shared/ui/tooltip.js";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { ExpiredText } from "./ExpiredText.jsx";

export function TokenExpirationStatus({ expirationInfo }) {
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
          <WarningTriangleIcon className="w-3 h-3 text-yellow-500" />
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
