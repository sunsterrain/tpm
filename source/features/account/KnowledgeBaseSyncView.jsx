import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { BackButton } from "./ui/BackButton.jsx";
import { Trans } from "@lingui/react";
import { Heading } from "../../shared/ui/Heading.jsx";
import { MistPanel } from "./ui/MistPanel.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { OfTotalUsageText } from "./CloudSyncTabListElements.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.js";
import { Box } from "../../shared/ui/Box.jsx";
import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.jsx";

export function KnowledgeBaseSyncView({ setActiveView, syncStats, numberFormat, onNavigateToKB }) {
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
        <Row className="flex-row" gap="2">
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
