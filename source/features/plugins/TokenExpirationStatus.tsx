import { tooltip } from "../../shared/ui/tooltip.ts";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { useLingui, Trans } from "@lingui/react";

interface TokenExpirationStatusProps {
  expirationInfo: { isExpired: boolean; remainingTime: string } | null;
}

export function TokenExpirationStatus({ expirationInfo }: TokenExpirationStatusProps) {
  const { _: translate } = useLingui();
  if (!expirationInfo) return null;
  const { remainingTime } = expirationInfo;
  return (
    <span
      className="ms-2 inline-flex items-center gap-1"
      {...tooltip(
        translate(
          "This MCP server does not support OAuth token refresh. You will need to manually re-authenticate once the access expires.",
        ),
      )}
    >
      {expirationInfo.isExpired ? (
        <>
          <WarningTriangleIcon className="w-3 h-3 text-yellow-500" />
          <span className="text-yellow-600 dark:text-yellow-400">
            <Trans id="Expired" />
          </span>
        </>
      ) : (
        <span className="text-gray-600 dark:text-gray-400">
          <Trans
            id="(expires in {remainingTime})"
            values={{
              remainingTime,
            }}
          />
        </span>
      )}
    </span>
  );
}
