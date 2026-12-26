import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { Text } from "../../shared/ui/Text.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { StorageUsageSummary } from "./StorageUsageSummary.jsx";

export function CloudStorageUsagePanel({
  cloudUser,
  syncLoading,
  syncStats,
  percentFormat,
  onSwitchToAccountSettings,
}) {
  const { _ } = useLingui();
  return (
    <Column gap="2">
      <Row gap="2" justify={cloudUser?.orgID ? undefined : "between"}>
        <Row gap="2">
          <InlineRow scale="xs" weight="medium" gap="1" opacity={syncLoading ? "half" : undefined}>
            <span>{LocalizedFileSizeFormatter(syncStats.totalUsageBytes)}</span>/
            <span>
              {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                ? _({
                    id: "NIuIk1" /* Unlimited */,
                  })
                : LocalizedFileSizeFormatter(syncStats.limitUsageBytes)}
            </span>
            {syncStats.limitUsageBytes !== Number.MAX_SAFE_INTEGER &&
            syncStats.limitUsageBytes > 0 ? (
              <Text tone="soft">
                ({percentFormat.format(syncStats.totalUsageBytes / syncStats.limitUsageBytes)})
              </Text>
            ) : null}
          </InlineRow>
        </Row>
        {syncStats?.isPaid || cloudUser?.orgID ? null : (
          <LinkButton
            data-element-id="settings-cloud-sync-account-settings-button"
            onClick={() => {
              if (onSwitchToAccountSettings) {
                onSwitchToAccountSettings();
                setTimeout(() => {
                  const buyMoreSection = document.getElementById("buy-more-cloud-storage");
                  if (buyMoreSection) {
                    buyMoreSection.open = true;
                    buyMoreSection.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }, 500);
              }
            }}
            variant="linkHover"
            weight="semibold"
            scale="xs"
          >
            {"→ "}
            <Trans id="ENL1AG" /* Get more storage */ />
          </LinkButton>
        )}
      </Row>
      <SplitRow gap="2">
        {cloudUser?.orgID || !syncStats.storageBreakdown ? null : (
          <StorageUsageSummary
            storageBreakdown={syncStats.storageBreakdown}
            limitUsageBytes={syncStats.limitUsageBytes}
            syncLoading={syncLoading}
          />
        )}
      </SplitRow>
    </Column>
  );
}
