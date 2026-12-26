import { Box } from "../../../shared/ui/Box.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import {
  ChatItemTitleArea,
  ChatItemTagsList,
  ChatItemTagButton,
  NoMessagesRow,
} from "./ChatItemSelectPanelElements.jsx";
import { Fragment } from "react";
import { nameToHexColor } from "../../../shared/utils/colors.ts";
import { Trans } from "@lingui/react";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { DateTimeFormatting } from "../../../i18n/DateTimeFormatting.ts";

export function ChatItemPreview({ chat, onSelectTag, resolvedSidebarTheme, highlightedPreview }) {
  return (
    <SplitRow gapX="1.5">
      {chat.tags?.length ? (
        <ChatItemTitleArea>
          <ChatItemTagsList
            data-element-id="chat-item-tags-list"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {chat.tags.map((tag, index) => (
              <Fragment key={tag.id}>
                <ChatItemTagButton
                  data-element-id="chat-item-tag-button"
                  data-element-key={tag.id}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelectTag(tag);
                  }}
                  style={{
                    backgroundColor: nameToHexColor(tag.name),
                  }}
                >
                  {tag.name}
                </ChatItemTagButton>
              </Fragment>
            ))}
          </ChatItemTagsList>
        </ChatItemTitleArea>
      ) : null}
      <NoMessagesRow alwaysDark={resolvedSidebarTheme === "always-dark"}>
        {chat.tags?.length ? null : (
          <Box truncate className="[unicode-bidi:plaintext]">
            {highlightedPreview || chat?.preview?.substring?.(0, 100) || (
              <i>
                <Trans id="LU6cPE" /* No messages */ />
              </i>
            )}
          </Box>
        )}
        {chat?.lastMessageCreatedAt && (
          <InlineRow justify="end" gapX="0.5">
            <Text scale="xs" leading="4">
              •
            </Text>
            <span>
              {DateTimeFormatting(new Date(chat.lastMessageCreatedAt), {
                format: "short",
              })}
            </span>
          </InlineRow>
        )}
      </NoMessagesRow>
    </SplitRow>
  );
}
