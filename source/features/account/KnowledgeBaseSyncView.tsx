import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { BackButton } from "./ui/BackButton.tsx";
import { Trans } from "@lingui/react";
import { Heading } from "../../shared/ui/Heading.tsx";
import { MistPanel } from "./ui/MistPanel.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { OfTotalUsageText } from "./CloudSyncTabListElements.tsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";
import type { SyncStats } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface KnowledgeBaseSyncViewProps {
  setActiveView: Dispatch<SetStateAction<string>>;
  syncStats: SyncStats | null;
  numberFormat: Intl.NumberFormat;
  onNavigateToKB: () => void;
}

export function KnowledgeBaseSyncView({
  setActiveView,
  syncStats,
  numberFormat,
  onNavigateToKB,
}: KnowledgeBaseSyncViewProps) {
  return (
    <Stack space="4">
      <Column gapY="4">
        <BackButton
          data-element-id="cloud-sync-kb-back-button"
          onClick={() => {
            setActiveView("MAIN");
          }}
        >
          <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
        </BackButton>
        <Heading level={3} scale="xl" weight="bold">
          <Trans id="yWH3P0" /* Knowledge Base */ />
        </Heading>
      </Column>
      <MistPanel>
        <Row direction="row" gap="2">
          <Paragraph leading="none" scale="base" weight="medium">
            <Trans id="7FaY4u" /* Usage */ />
          </Paragraph>
          <OfTotalUsageText>
            <span>{LocalizedFileSizeFormatter(syncStats?.totalKBUsageBytes || 0)}</span>{" "}
            {syncStats?.totalUsageBytes ? (
              <Trans
                id="4ZWIlk"
                /* ({0}% of total usage) */ values={{
                  0: numberFormat.format(
                    ((syncStats?.totalKBUsageBytes || 0) / syncStats.totalUsageBytes) * 100,
                  ),
                }}
              />
            ) : null}
          </OfTotalUsageText>
        </Row>
        <Stack space="3">
          <Box textSize="sm" tone="captionSlate" className="dark:text-slate-300o">
            <Trans
              id="9PQi_F" /* This section shows storage used by your Knowledge Base (KB) documents. To add, or delete K... */
            />
          </Box>
          <div>
            <DestructiveConfirmButton
              data-element-id="cloud-sync-open-kb-button"
              onClick={() => {
                onNavigateToKB();
              }}
              gap="2"
              variant="blue"
            >
              <Trans id="1zanHO" /* Open Knowledge Base */ />
            </DestructiveConfirmButton>
          </div>
        </Stack>
      </MistPanel>
    </Stack>
  );
}
