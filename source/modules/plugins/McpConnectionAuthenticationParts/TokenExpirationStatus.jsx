import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../components/ui/Text.jsx";
export function TokenExpirationStatus({ expirationInfo }) {
  const { _ } = useLingui();
  if (!expirationInfo) return null;
  const { remainingTime } = expirationInfo;
  return (
    <Text
      data-tooltip-id="global"
      data-tooltip-content={_({
        id: "2YNPhJ" /* This MCP server does not support OAuth token refresh. You will need to manually re-authent... */,
      })}
      className="ms-2"
      layout="inlineFlex"
      extraClassName="items-center"
      gap="1"
    >
      {expirationInfo.isExpired ? (
        <>
          <WarningTriangleIcon className="w-3 h-3 text-yellow-500" />
          <span className="text-yellow-600 dark:text-yellow-400">
            <Trans id="M1RnFv" /* Expired */ />
          </span>
        </>
      ) : (
        <span className="text-gray-600 dark:text-gray-400">
          <Trans
            id="N4l-VD"
            /* (expires in {remainingTime}) */ values={{
              remainingTime,
            }}
          />
        </span>
      )}
    </Text>
  );
}
