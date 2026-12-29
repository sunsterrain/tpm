import { ChatMinimapMessages } from "./ChatMinimapMessages.tsx";

import { useDebouncedState } from "../../../shared/hooks/useDebouncedState.ts";

import { ChatTitleRegeneration } from "../history/ChatTitleRegeneration.tsx";
import { getMessageText } from "./messageText.ts";

import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { i18n } from "@lingui/core";

import { useEffect, useMemo, useRef, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";

import { ChatMinimapSearchInput, MinimapOverlay, MinimapPanel } from "./ChatMinimapElements.tsx";
import type { Message } from "../../../shared/types";
import type { RefObject } from "react";

function highlightQuery(excerpt: string, query: string) {
  if (!query) return excerpt || "";
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return excerpt
    .split(RegExp(`(${escapedQuery})`, "gi"))
    .map((segment, index) =>
      segment.toLowerCase() === query.toLowerCase() ? (
        <mark key={index}>{segment}</mark>
      ) : (
        <span key={index}>{segment}</span>
      ),
    );
}

interface ChatMinimapProps {
  chatTitle: string | boolean;
  messages: Message[];
  onMessageSelected: (uuid: string) => void;
  userProfilePicURL: string;
  onClose: () => void;
  buttonRef: RefObject<any>;
  onRegenerateTitleClicked: () => void;
}

export function ChatMinimap({
  chatTitle,
  messages,
  onMessageSelected,
  userProfilePicURL,
  onClose,
  buttonRef,
  onRegenerateTitleClicked,
}: ChatMinimapProps) {
  const { getModelInfo } = useInstalledModels();
  const divRef = useRef<any>(null);
  const onCloseRef = useRef(onClose);
  const [searchValue, setSearchValue] = useState("");
  const debouncedState = useDebouncedState(searchValue, 300, "");
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const minimapItems = useMemo(() => {
    const getMinimapText = (message: Message) =>
      (message.type === "tm_multi_responses"
        ? getMessageText(
            message.responses!.find(
              (response) =>
                response.id === (message.primaryResponseID || message.responses![0]?.id),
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
            getMinimapText(message)?.toLowerCase().includes(debouncedState.toLowerCase())),
      )
      .map((message) => {
        let excerpt;
        const messageText = getMinimapText(message);
        if (debouncedState) {
          const excerptStart = Math.max(
            0,
            messageText.toLowerCase().indexOf(debouncedState.toLowerCase()) - 20,
          );
          const excerptEnd = Math.max(excerptStart + 50, excerptStart + debouncedState.length + 20);
          excerpt =
            (excerptStart > 0 ? "... " : "") +
            messageText.slice(excerptStart, excerptEnd) +
            (excerptEnd < messageText.length ? " ..." : "");
        } else excerpt = messageText.length > 50 ? messageText.slice(0, 50) + "..." : messageText;
        return {
          ...message,
          content: excerpt,
          highlightedContent: highlightQuery(excerpt, debouncedState),
        };
      });
  }, [messages, debouncedState]);
  useEffect(() => {
    const handleMousedown = (event: MouseEvent) => {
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
    const handleKeydown = (event: KeyboardEvent) => {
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
        <ChatMinimapMessages
          minimapItems={minimapItems}
          onMessageSelected={onMessageSelected}
          onClose={onClose}
          userProfilePicURL={userProfilePicURL}
          getModelInfo={getModelInfo}
        />
      </MinimapPanel>
    </MinimapOverlay>
  );
}
