import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { type ComponentProps, Fragment, type ReactNode } from "react";

import { nameToHexColor } from "../../../shared/utils/colors.ts";
import { Trans } from "@lingui/react";

import { DateTimeFormatting } from "../../../i18n/DateTimeFormatting.ts";
import type { Chat } from "../../../shared/types";

interface ChatItemPreviewProps {
  chat: Chat;
  onSelectTag: (tag: string) => void;
  resolvedSidebarTheme: string;
  highlightedPreview: ReactNode;
}

export function ChatItemPreview({
  chat,
  onSelectTag,
  resolvedSidebarTheme,
  highlightedPreview,
}: ChatItemPreviewProps) {
  return (
    <div className="flex justify-between items-center gap-x-1.5">
      {chat.tags?.length ? (
        <div className="flex-1 w-full min-w-0 h-5">
          <div
            className="flex items-center text-xs text-gray-400 font-normal space-x-1 overflow-x-auto"
            data-element-id="chat-item-tags-list"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {chat.tags.map((tag: any, index: number) => (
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
          </div>
        </div>
      ) : null}
      <NoMessagesRow alwaysDark={resolvedSidebarTheme === "always-dark"}>
        {chat.tags?.length ? null : (
          <div className="truncate [unicode-bidi:plaintext]">
            {highlightedPreview || chat?.preview?.substring?.(0, 100) || (
              <i>
                <Trans id="No messages" />
              </i>
            )}
          </div>
        )}
        {chat?.lastMessageCreatedAt && (
          <span className="flex items-center justify-end gap-x-0.5">
            <span className="text-xs leading-4">•</span>
            <span>
              {DateTimeFormatting(new Date(chat.lastMessageCreatedAt), {
                format: "short",
              })}
            </span>
          </span>
        )}
      </NoMessagesRow>
    </div>
  );
}

function ChatItemTagButton(props: ButtonProps) {
  return (
    <Button
      className="rounded text-xs cursor-default whitespace-nowrap text-white px-1 py-[2px] hover:opacity-70"
      {...props}
    />
  );
}

type NoMessagesRowProps = Omit<ComponentProps<"div">, "alwaysDark"> & {
  alwaysDark: boolean;
};

function NoMessagesRow({ alwaysDark, ...props }: NoMessagesRowProps) {
  return (
    <div
      className={`flex justify-between items-center min-w-0 text-xs font-normal gap-x-0.5 ${alwaysDark ? "text-white/70" : "text-slate-900/70 dark:text-white/70"}`}
      {...props}
    />
  );
}
