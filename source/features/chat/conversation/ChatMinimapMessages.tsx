import type { ComponentProps } from "react";
import { IconButton } from "../../../shared/ui/IconButton.tsx";

import { tooltip } from "../../../shared/ui/tooltip.ts";

import { ItalicEmptyNote } from "../ui/ItalicEmptyNote.tsx";
import { Trans } from "@lingui/react";
import { LazyRenderContainer } from "../../../shared/ui/LazyRenderContainer.tsx";
import { i18n } from "@lingui/core";
import { UserFilledIcon } from "../../../shared/icons/UserFilledIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { DEFAULT_FAVICON_URL } from "../../../shared/constants/ApplicationConstants.ts";

import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.ts";

interface ChatMinimapMessagesProps {
  minimapItems: Record<string, any>[];
  onMessageSelected: (uuid: string) => void;
  onClose: () => void;
  userProfilePicURL: string;
  getModelInfo: (defaultModel: string) => any;
}

export function ChatMinimapMessages({
  minimapItems,
  onMessageSelected,
  onClose,
  userProfilePicURL,
  getModelInfo,
}: ChatMinimapMessagesProps) {
  return (
    <div
      className="py-1 -mb-1 overflow-auto custom-scrollbar"
      data-element-id="chat-minimap-content"
      style={{
        maxHeight: "400px",
      }}
    >
      {minimapItems.length === 0 ? (
        <ItalicEmptyNote>
          <Trans id="No messages to display." />{" "}
        </ItalicEmptyNote>
      ) : (
        minimapItems.map((item) => (
          <LazyRenderContainer disabled={minimapItems.length < 100} minHeight={56} key={item.uuid}>
            <ChatMinimapMessage
              data-element-id="chat-minimap-message-button"
              data-element-key={item.uuid}
              onClick={() => {
                onMessageSelected(item.uuid);
                if (window.matchMedia("(max-width: 640px)").matches) {
                  onClose();
                }
              }}
              type="button"
            >
              <div className="flex items-center justify-center rounded-full overflow-hidden shrink-0 h-6 w-6 text-slate-500 bg-slate-200">
                {item.role === "user" ? (
                  userProfilePicURL ? (
                    <img
                      className="w-6 h-6 user-avatar object-cover error-fallback-slate"
                      src={userProfilePicURL}
                      alt={i18n._("User profile")}
                    />
                  ) : (
                    <>
                      <UserFilledIcon className="w-4 h-4 inline-block" />
                    </>
                  )
                ) : (
                  <ModelAndProviderIcons
                    size="size6"
                    model={item.model}
                    defaultURL={getModelInfo(item.model)?.iconUrl || DEFAULT_FAVICON_URL}
                  />
                )}
              </div>
              <p className="min-w-0 truncate grow">{item.highlightedContent}</p>
              {item.updatedAt || item.createdAt ? (
                <span
                  className="flex items-center shrink-0 text-xs self-stretch justify-center"
                  {...tooltip(
                    formatLocalizedDate(
                      new Date(item.updatedAt || item.createdAt),
                      "dd MMM yyyy, HH:mm:ss",
                    ),
                  )}
                >
                  {formatLocalizedDate(new Date(item.updatedAt || item.createdAt), "HH:mm")}
                </span>
              ) : null}
            </ChatMinimapMessage>
          </LazyRenderContainer>
        ))
      )}
    </div>
  );
}

function ChatMinimapMessage(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="toolbar"
      className="hover:text-slate-900 dark:hover:text-white text-slate-700 dark:text-slate-100 rounded-[10px] gap-x-2 w-full text-start flex items-center text-sm cursor-pointer truncate"
      {...props}
    />
  );
}
