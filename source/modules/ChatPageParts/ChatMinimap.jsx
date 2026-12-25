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
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Field } from "../components/ui/Field.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
  const text = useDebouncedState(searchValue, 300, "");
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
          (!text ||
            getMessageText2(message)
              ?.toLowerCase()
              .includes(text.toLowerCase())),
      )
      .map((message) => {
        let amount;
        const messageText = getMessageText2(message);
        if (text) {
          const excerptStart = Math.max(
            0,
            messageText.toLowerCase().indexOf(text.toLowerCase()) - 20,
          );
          const excerptEnd = Math.max(
            excerptStart + 50,
            excerptStart + text.length + 20,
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
          highlightedContent: ((excerpt, query) => {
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
          })(amount, text),
        };
      });
  }, [messages, text]);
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
    <Stack
      layout="row"
      align="start"
      justify="center"
      position="fixed"
      layer="40"
      clickThrough
      insetTo="sides"
      className="top-[54px] sm:inset-x-0 sm:top-14 sm:items-start"
    >
      <Stack
        ref={divRef}
        ringLine="glass"
        layout="column"
        tone="strong"
        fill="popup"
        padding="2"
        rounded="xl"
        overflow="hidden"
        layer="50"
        shadow="lg"
        className="[--anchor-gap:1px] sm:absolute sm:end-2 sm:top-full pointer-events-auto w-[calc(100vw-2rem)] sm:w-80 focus:outline-none max-h-[calc(100vh-100px)]"
      >
        <Stack padding="2">
          <ChatTitleRegeneration
            chatTitle={chatTitle}
            onRegenerateTitleClicked={onRegenerateTitleClicked}
          />
        </Stack>
        <Stack px="2" py="1">
          <Field
            data-element-id="search-input"
            variant="outlined"
            scale="wide"
            rounded="lg"
            layout="none"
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
        <Stack
          data-element-id="chat-minimap-content"
          py="1"
          className="-mb-1"
          overflow="auto"
          scrollbar
          style={{
            maxHeight: "400px",
          }}
        >
          {items.length === 0 ? (
            <Stack
              textAlign="center"
              tone="soft"
              px="4"
              pb="4"
              pt="1"
              extraClassName="italic"
              textSize="sm"
            >
              <Trans id="NaaEPI" /* No messages to display. */ />{" "}
            </Stack>
          ) : (
            items.map((item) => (
              <LazyRenderContainer
                disabled={items.length < 100}
                minHeight={56}
                key={item.uuid}
              >
                <IconButton
                  data-element-id="chat-minimap-message-button"
                  data-element-key={item.uuid}
                  variant="toolbar"
                  hoverTone="strong"
                  tone="slateBody"
                  className="dark:text-slate-100"
                  rounded="tenPx"
                  extraClassName="gap-x-2"
                  fullWidth
                  align="start"
                  layout="row"
                  scale="sm"
                  cursor="pointer"
                  truncate
                  onClick={() => {
                    onMessageSelected(item.uuid);
                    if (window.matchMedia("(max-width: 640px)").matches) {
                      onClose();
                    }
                  }}
                  type="button"
                >
                  <CenteredRow
                    rounded="full"
                    overflow="hidden"
                    noShrink
                    box="6"
                    tone="slateMuted"
                    fill="slatePlain"
                  >
                    {item.role === "user" ? (
                      userProfilePicURL ? (
                        <img
                          className="w-6 h-6 user-avatar object-cover error-fallback-slate"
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
                  </CenteredRow>
                  <Paragraph minZero truncate growToFill>
                    {item.highlightedContent}
                  </Paragraph>
                  {item.updatedAt || item.createdAt ? (
                    <InlineRow
                      noShrink
                      scale="xs"
                      className="self-stretch"
                      extraClassName="justify-center"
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
                    </InlineRow>
                  ) : null}
                </IconButton>
              </LazyRenderContainer>
            ))
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
