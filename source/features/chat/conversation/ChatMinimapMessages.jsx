import {
  ChatMinimapContent,
  ChatMinimapMessage,
  UserProfileRow,
  ChatMinimapUserProfileImage,
  MinimapDate,
} from "./ChatMinimapElements.jsx";
import { ItalicEmptyNote } from "../ui/ItalicEmptyNote.jsx";
import { Trans } from "@lingui/react";
import { LazyRenderContainer } from "../../../shared/ui/LazyRenderContainer.jsx";
import { i18n } from "@lingui/core";
import { UserFilledIcon } from "../../../shared/icons/UserFilledIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { DEFAULT_FAVICON_URL } from "../../../shared/constants/ApplicationConstants.js";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.js";

export function ChatMinimapMessages({
  minimapItems,
  onMessageSelected,
  onClose,
  userProfilePicURL,
  getModelInfo,
}) {
  return (
    <ChatMinimapContent
      data-element-id="chat-minimap-content"
      style={{
        maxHeight: "400px",
      }}
    >
      {minimapItems.length === 0 ? (
        <ItalicEmptyNote>
          <Trans id="NaaEPI" /* No messages to display. */ />{" "}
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
              <UserProfileRow>
                {item.role === "user" ? (
                  userProfilePicURL ? (
                    <ChatMinimapUserProfileImage
                      src={userProfilePicURL}
                      alt={i18n._({
                        id: "fVja9T" /* User profile */,
                      })}
                    />
                  ) : (
                    <>
                      <UserFilledIcon className={joinClassNames("w-4 h-4 inline-block")} />
                    </>
                  )
                ) : (
                  <ModelAndProviderIcons
                    size="size6"
                    model={item.model}
                    defaultURL={getModelInfo(item.model)?.iconUrl || DEFAULT_FAVICON_URL}
                  />
                )}
              </UserProfileRow>
              <Paragraph minZero truncate growToFill>
                {item.highlightedContent}
              </Paragraph>
              {item.updatedAt || item.createdAt ? (
                <MinimapDate
                  data-tooltip-id="global"
                  data-tooltip-content={formatLocalizedDate(
                    new Date(item.updatedAt || item.createdAt),
                    "dd MMM yyyy, HH:mm:ss",
                  )}
                >
                  {formatLocalizedDate(new Date(item.updatedAt || item.createdAt), "HH:mm")}
                </MinimapDate>
              ) : null}
            </ChatMinimapMessage>
          </LazyRenderContainer>
        ))
      )}
    </ChatMinimapContent>
  );
}
