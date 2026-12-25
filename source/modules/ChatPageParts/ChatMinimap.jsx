import { UserFilledIcon } from "../icons/UserFilledIcon.jsx";
import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { useDebouncedState } from "../ui/DebouncedValueHook.jsx";
import "../ChatPage.jsx";
import { DEFAULT_FAVICON_URL } from "../state/ApplicationConstants.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { ChatTitleRegeneration } from "../chat/ChatTitleRegeneration.jsx";
import { getMessageText, formatLocalizedDate } from "../ChatUtilities.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";

import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { ItalicEmptyNote } from "../components/layout/ItalicEmptyNote.jsx";
import {
  ChatMinimapContent,
  ChatMinimapMessage,
  ChatMinimapSearchInput,
  ChatMinimapUserProfileImage,
  MinimapDate,
  MinimapOverlay,
  MinimapPanel,
  UserProfileRow,
} from "./ChatMinimapElements.jsx";
function highlightQuery(excerpt, query) {
  if (!query) return excerpt || "";
  const replaced = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return excerpt
    .split(RegExp(`(${replaced})`, "gi"))
    .map((segment, index) =>
      segment.toLowerCase() === query.toLowerCase() ? (
        <mark key={index}>{segment}</mark>
      ) : (
        <span key={index}>{segment}</span>
      ),
    );
}

export function ChatMinimap({
  chatTitle,
  messages,
  onMessageSelected,
  userProfilePicURL,
  onClose,
  buttonRef,
  onRegenerateTitleClicked,
}) {
  const { getModelInfo } = useInstalledModels();
  const divRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [searchValue, setSearchValue] = useState("");
  const debouncedState = useDebouncedState(searchValue, 300, "");
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const items = useMemo(() => {
    const getMessageText2 = (message) =>
      (message.type === "tm_multi_responses"
        ? getMessageText(
            message.responses.find(
              (response) =>
                response.id ===
                (message.primaryResponseID || message.responses[0]?.id),
            )?.messages?.[0]?.content,
          )
        : getMessageText(message.content)) || "";
    return messages
      .filter(
        (message) =>
          !!message.role &&
          message.role !== "tool" &&
          !message.tool_calls &&
          message.type !== "character-welcome-message" &&
          message.type !== "training-message" &&
          (!debouncedState ||
            getMessageText2(message)
              ?.toLowerCase()
              .includes(debouncedState.toLowerCase())),
      )
      .map((message) => {
        let amount;
        const messageText = getMessageText2(message);
        if (debouncedState) {
          const excerptStart = Math.max(
            0,
            messageText.toLowerCase().indexOf(debouncedState.toLowerCase()) -
              20,
          );
          const excerptEnd = Math.max(
            excerptStart + 50,
            excerptStart + debouncedState.length + 20,
          );
          amount =
            (excerptStart > 0 ? "... " : "") +
            messageText.slice(excerptStart, excerptEnd) +
            (excerptEnd < messageText.length ? " ..." : "");
        } else
          amount =
            messageText.length > 50
              ? messageText.slice(0, 50) + "..."
              : messageText;
        return {
          ...message,
          content: amount,
          highlightedContent: highlightQuery(amount, debouncedState),
        };
      });
  }, [messages, debouncedState]);
  useEffect(() => {
    const handleMousedown = (event) => {
      if (
        !(buttonRef.current && buttonRef.current.contains(event.target)) &&
        divRef.current &&
        !divRef.current.contains(event.target)
      ) {
        onCloseRef.current();
      }
    };
    document.addEventListener("mousedown", handleMousedown);
    return () => {
      document.removeEventListener("mousedown", handleMousedown);
    };
  }, [buttonRef]);
  useEffect(() => {
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);
  return (
    <MinimapOverlay>
      <MinimapPanel ref={divRef}>
        <Stack padding="2">
          <ChatTitleRegeneration
            chatTitle={chatTitle}
            onRegenerateTitleClicked={onRegenerateTitleClicked}
          />
        </Stack>
        <Stack px="2" py="1">
          <ChatMinimapSearchInput
            data-element-id="search-input"
            type="search"
            placeholder={i18n._({
              id: "BWF1kC" /* Search messages... */,
            })}
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            onKeyDownCapture={(event) => {
              if (event.key === "Escape") {
                if (searchValue) {
                  setSearchValue("");
                  event.stopPropagation();
                } else onClose();
              }
            }}
            autoFocus={true}
          />
        </Stack>
        <ChatMinimapContent
          data-element-id="chat-minimap-content"
          style={{
            maxHeight: "400px",
          }}
        >
          {items.length === 0 ? (
            <ItalicEmptyNote>
              <Trans id="NaaEPI" /* No messages to display. */ />{" "}
            </ItalicEmptyNote>
          ) : (
            items.map((item) => (
              <LazyRenderContainer
                disabled={items.length < 100}
                minHeight={56}
                key={item.uuid}
              >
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
                          <UserFilledIcon
                            className={joinClassNames("w-4 h-4 inline-block")}
                          />
                        </>
                      )
                    ) : (
                      <ModelAndProviderIcons
                        size="size6"
                        model={item.model}
                        defaultURL={
                          getModelInfo(item.model)?.iconUrl ||
                          DEFAULT_FAVICON_URL
                        }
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
                      {formatLocalizedDate(
                        new Date(item.updatedAt || item.createdAt),
                        "HH:mm",
                      )}
                    </MinimapDate>
                  ) : null}
                </ChatMinimapMessage>
              </LazyRenderContainer>
            ))
          )}
        </ChatMinimapContent>
      </MinimapPanel>
    </MinimapOverlay>
  );
}
