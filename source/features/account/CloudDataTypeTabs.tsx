import { TinyGroupCaption } from "./ui/TinyGroupCaption.tsx";
import { Trans, useLingui } from "@lingui/react";
import { DividedColumn } from "../../shared/ui/common/DividedColumn.tsx";
import { resourceTypes, DATA_TYPE_LABEL_MESSAGES } from "../backup/dataTypes.ts";
import { SmallStackedDocumentsIcon } from "../../shared/icons/SmallStackedDocumentsIcon.tsx";
import { ChatBubbleDotsIcon } from "../../shared/icons/ChatBubbleDotsIcon.tsx";
import { BookmarkBookFilledIcon } from "../../shared/icons/BookmarkBookFilledIcon.tsx";
import { RobotChatIcon } from "../../shared/icons/RobotChatIcon.tsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";
import { StackedDocumentsIcon } from "../../shared/icons/StackedDocumentsIcon.tsx";
import { ExpandingRowButton } from "./ui/ExpandingRowButton.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { DarkIconBadge } from "./ui/DarkIconBadge.tsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { StorageLimitTag } from "./CloudSyncSettingsElements.tsx";
import { SmallChevronRight } from "./ui/SmallChevronRight.tsx";
import type { CloudUser, SyncStats } from "../../shared/types";

interface CloudDataTypeTabsProps {
  showKBTab: boolean;
  syncStats: SyncStats;
  syncError: boolean;
  loading: boolean;
  handleChangeType: (dataType: string) => void;
  cloudUser: CloudUser;
  percentFormat: Intl.NumberFormat;
  wholePercentFormat: Intl.NumberFormat;
}

export function CloudDataTypeTabs({
  showKBTab,
  syncStats,
  syncError,
  loading,
  handleChangeType,
  cloudUser,
  percentFormat,
  wholePercentFormat,
}: CloudDataTypeTabsProps) {
  const { i18n } = useLingui();
  return (
    <div>
      <TinyGroupCaption>
        <Trans id="a8bOgs" /* CLOUD DATA */ />
      </TinyGroupCaption>
      <DividedColumn>
        {[
          {
            id: "files",
            value: resourceTypes.BLOB,
            icon: SmallStackedDocumentsIcon,
          },
          {
            id: "chats",
            value: resourceTypes.CHAT,
            icon: ChatBubbleDotsIcon,
          },
          {
            id: "prompts",
            value: resourceTypes.PROMPT,
            icon: BookmarkBookFilledIcon,
          },
          {
            id: "characters",
            value: resourceTypes.CHARACTER,
            icon: RobotChatIcon,
          },
          {
            id: "plugins",
            value: resourceTypes.PLUGIN,
            icon: ModularGridIcon,
          },
          ...(showKBTab
            ? [
                {
                  id: "knowledgeBase",
                  value: resourceTypes.KB,
                  icon: StackedDocumentsIcon,
                },
              ]
            : []),
        ].map((item) => {
          const Icon = item.icon;
          const limitUsageBytes = syncStats?.storageBreakdown?.[item.value.toLowerCase()] || 0;
          const storageBreakdown = syncStats?.storageBreakdown && !syncError && limitUsageBytes > 0;
          return (
            <ExpandingRowButton
              data-element-id="settings-cloud-sync-data-type-button"
              data-element-key={item.value}
              disabled={loading}
              onClick={() => handleChangeType(item.value)}
              key={item.value}
            >
              <InlineRow gap="2">
                <DarkIconBadge>
                  <Icon className="w-3.5 h-3.5" />
                </DarkIconBadge>
                <span>{i18n._(DATA_TYPE_LABEL_MESSAGES[item.value])}</span>
              </InlineRow>
              <InlineRow gap="2" tone="bodyLight" opacity={loading ? "half" : undefined}>
                {storageBreakdown ? (
                  <>
                    <span>{LocalizedFileSizeFormatter(limitUsageBytes)}</span>
                    {cloudUser?.orgID ? null : (
                      <StorageLimitTag>
                        {syncStats.limitUsageBytes > 0
                          ? percentFormat.format(limitUsageBytes / syncStats.limitUsageBytes)
                          : wholePercentFormat.format(0)}
                      </StorageLimitTag>
                    )}
                  </>
                ) : null}
                <SmallChevronRight />
              </InlineRow>
            </ExpandingRowButton>
          );
        })}
      </DividedColumn>
    </div>
  );
}
