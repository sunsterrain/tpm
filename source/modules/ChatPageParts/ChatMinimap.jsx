import { UserFilledIcon } from "../icons/UserFilledIcon.jsx";
import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { DebouncedValueHook } from "../ui/DebouncedValueHook.jsx";
import "../ChatPage.jsx";
import { DEFAULT_FAVICON_URL } from "../state/ApplicationConstants.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { ChatTitleRegeneration } from "../chat/ChatTitleRegeneration.jsx";
import {
  getMessageText,
  joinClassNames,
  formatLocalizedDate,
} from "../ChatUtilities.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SearchInput } from "../components/forms/SearchInput.jsx";
import { ChatMinimapContent } from "../components/layout/ChatMinimapContent.jsx";
import { ChatMinimapMessageButton } from "../components/buttons/ChatMinimapMessageButton.jsx";
export function ChatMinimap({
  chatTitle,
  messages,
  onMessageSelected,
  userProfilePicURL,
  onClose,
  buttonRef,
  onRegenerateTitleClicked,
}) {
  let { getModelInfo } = InstalledModelsHook(),
    divRef = React.useRef(null),
    ref = React.useRef(onClose),
    [value, setValue] = React.useState(""),
    text = DebouncedValueHook(value, 300, "");
  React.useEffect(() => {
    ref.current = onClose;
  }, [onClose]);
  let items = React.useMemo(() => {
    let callback = (value2) =>
      ("tm_multi_responses" === value2.type
        ? getMessageText(
            value2.responses.find(
              (response) =>
                response.id ===
                (value2.primaryResponseID || value2.responses[0]?.id),
            )?.messages?.[0]?.content,
          )
        : getMessageText(value2.content)) || "";
    return messages
      .filter(
        (message) =>
          !!message.role &&
          "tool" !== message.role &&
          !message.tool_calls &&
          "character-welcome-message" !== message.type &&
          "training-message" !== message.type &&
          (!text ||
            callback(message)?.toLowerCase().includes(text.toLowerCase())),
      )
      .map((item) => {
        let amount,
          text2 = callback(item);
        if (text) {
          let value2 = Math.max(
              0,
              text2.toLowerCase().indexOf(text.toLowerCase()) - 20,
            ),
            value3 = Math.max(value2 + 50, value2 + text.length + 20);
          amount =
            (value2 > 0 ? "... " : "") +
            text2.slice(value2, value3) +
            (value3 < text2.length ? " ..." : "");
        } else amount = text2.length > 50 ? text2.slice(0, 50) + "..." : text2;
        return {
          ...item,
          content: amount,
          highlightedContent: ((text3, text4) => {
            if (!text4) return text3 || "";
            let replaced = text4.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            return text3
              .split(RegExp(`(${replaced})`, "gi"))
              .map((item2, index) =>
                item2.toLowerCase() === text4.toLowerCase() ? (
                  <mark key={index}>{item2}</mark>
                ) : (
                  <span key={index}>{item2}</span>
                ),
              );
          })(amount, text),
        };
      });
  }, [messages, text]);
  React.useEffect(() => {
    let handleMousedown = (event) => {
      (buttonRef.current && buttonRef.current.contains(event.target)) ||
        (divRef.current &&
          !divRef.current.contains(event.target) &&
          ref.current());
    };
    document.addEventListener("mousedown", handleMousedown);
    return () => {
      document.removeEventListener("mousedown", handleMousedown);
    };
  }, [buttonRef]);
  React.useEffect(() => {
    let handleKeydown = (event) => {
      "Escape" === event.key && ref.current();
    };
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-[54px] sm:inset-x-0 sm:top-14 z-40 flex items-start justify-center sm:items-start pointer-events-none">
      <div
        ref={divRef}
        className="text-slate-900 dark:text-white p-2 rounded-xl bg-white shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] z-50 sm:absolute sm:end-2 sm:top-full pointer-events-auto w-[calc(100vw-2rem)] sm:w-80 focus:outline-none max-h-[calc(100vh-100px)] overflow-hidden flex flex-col"
      >
        <div className="p-2">
          <ChatTitleRegeneration
            chatTitle={chatTitle}
            onRegenerateTitleClicked={onRegenerateTitleClicked}
          />
        </div>
        <div className="px-2 py-1">
          <SearchInput
            type="search"
            placeholder={i18n._({
              id: "BWF1kC",
            })}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDownCapture={(event) => {
              if ("Escape" === event.key) {
                if (value) {
                  setValue("");
                  event.stopPropagation();
                } else onClose();
              }
            }}
            autoFocus={true}
          />
        </div>
        <ChatMinimapContent
          style={{
            maxHeight: "400px",
          }}
        >
          {0 === items.length ? (
            <div className="text-center text-slate-500 dark:text-slate-400 px-4 pb-4 pt-1 italic text-sm">
              <Trans id="NaaEPI" />{" "}
            </div>
          ) : (
            items.map((item) => (
              <LazyRenderContainer
                disabled={items.length < 100}
                minHeight={56}
                key={item.uuid}
              >
                <ChatMinimapMessageButton
                  data-element-key={item.uuid}
                  onClick={() => {
                    onMessageSelected(item.uuid);
                    window.matchMedia("(max-width: 640px)").matches &&
                      onClose();
                  }}
                  type="button"
                >
                  <div className="flex items-center justify-center rounded-full overflow-hidden shrink-0 w-6 h-6 bg-slate-200 text-slate-500">
                    {"user" === item.role ? (
                      userProfilePicURL ? (
                        <img
                          className="w-6 h-6 user-avatar object-cover error-fallback-slate"
                          src={userProfilePicURL}
                          alt={i18n._({
                            id: "fVja9T",
                          })}
                        />
                      ) : (
                        <ReactJsxRuntime.Fragment>
                          <UserFilledIcon
                            className={joinClassNames("w-4 h-4 inline-block")}
                          />
                        </ReactJsxRuntime.Fragment>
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
                  </div>
                  <p className="min-w-0 truncate grow">
                    {item.highlightedContent}
                  </p>
                  {item.updatedAt || item.createdAt ? (
                    <span
                      className="shrink-0 text-xs self-stretch flex items-center justify-center"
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
                    </span>
                  ) : null}
                </ChatMinimapMessageButton>
              </LazyRenderContainer>
            ))
          )}
        </ChatMinimapContent>
      </div>
    </div>
  );
}
