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
    d = React.useRef(onClose),
    [c, u] = React.useState(""),
    m = DebouncedValueHook(c, 300, "");
  React.useEffect(() => {
    d.current = onClose;
  }, [onClose]);
  let x = React.useMemo(() => {
    let e = (e) =>
      ("tm_multi_responses" === e.type
        ? getMessageText(
            e.responses.find(
              (t) => t.id === (e.primaryResponseID || e.responses[0]?.id),
            )?.messages?.[0]?.content,
          )
        : getMessageText(e.content)) || "";
    return messages
      .filter(
        (t) =>
          !!t.role &&
          "tool" !== t.role &&
          !t.tool_calls &&
          "character-welcome-message" !== t.type &&
          "training-message" !== t.type &&
          (!m || e(t)?.toLowerCase().includes(m.toLowerCase())),
      )
      .map((t) => {
        let s,
          a = e(t);
        if (m) {
          let e = Math.max(0, a.toLowerCase().indexOf(m.toLowerCase()) - 20),
            t = Math.max(e + 50, e + m.length + 20);
          s =
            (e > 0 ? "... " : "") +
            a.slice(e, t) +
            (t < a.length ? " ..." : "");
        } else s = a.length > 50 ? a.slice(0, 50) + "..." : a;
        return {
          ...t,
          content: s,
          highlightedContent: ((e, t) => {
            if (!t) return e || "";
            let s = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            return e
              .split(RegExp(`(${s})`, "gi"))
              .map((e, s) =>
                e.toLowerCase() === t.toLowerCase() ? (
                  <mark key={s}>{e}</mark>
                ) : (
                  <span key={s}>{e}</span>
                ),
              );
          })(s, m),
        };
      });
  }, [messages, m]);
  React.useEffect(() => {
    let e = (e) => {
      (buttonRef.current && buttonRef.current.contains(e.target)) ||
        (divRef.current && !divRef.current.contains(e.target) && d.current());
    };
    document.addEventListener("mousedown", e);
    return () => {
      document.removeEventListener("mousedown", e);
    };
  }, [buttonRef]);
  React.useEffect(() => {
    let e = (e) => {
      "Escape" === e.key && d.current();
    };
    document.addEventListener("keydown", e);
    return () => {
      document.removeEventListener("keydown", e);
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
          <input
            data-element-id="search-input"
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-2 py-2 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-zinc-800 text-base md:text-sm"
            type="search"
            placeholder={i18n._({
              id: "BWF1kC",
            })}
            value={c}
            onChange={(e) => u(e.target.value)}
            onKeyDownCapture={(e) => {
              if ("Escape" === e.key) {
                if (c) {
                  u("");
                  e.stopPropagation();
                } else onClose();
              }
            }}
            autoFocus={true}
          />
        </div>
        <div
          data-element-id="chat-minimap-content"
          className="py-1 -mb-1 overflow-auto custom-scrollbar"
          style={{
            maxHeight: "400px",
          }}
        >
          {0 === x.length ? (
            <div className="text-center text-slate-500 dark:text-slate-400 px-4 pb-4 pt-1 italic text-sm">
              <Trans id="NaaEPI" />{" "}
            </div>
          ) : (
            x.map((e) => (
              <LazyRenderContainer
                disabled={x.length < 100}
                minHeight={56}
                key={e.uuid}
              >
                <button
                  data-element-id="chat-minimap-message-button"
                  data-element-key={e.uuid}
                  className="text-slate-700 dark:text-slate-100 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/20 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25 rounded-[10px] gap-x-2 w-full text-start flex items-center p-2 text-sm cursor-pointer truncate"
                  onClick={() => {
                    onMessageSelected(e.uuid);
                    window.matchMedia("(max-width: 640px)").matches &&
                      onClose();
                  }}
                  type="button"
                >
                  <div className="flex items-center justify-center rounded-full overflow-hidden shrink-0 w-6 h-6 bg-slate-200 text-slate-500">
                    {"user" === e.role ? (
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
                        model={e.model}
                        defaultURL={
                          getModelInfo(e.model)?.iconUrl || DEFAULT_FAVICON_URL
                        }
                      />
                    )}
                  </div>
                  <p className="min-w-0 truncate grow">
                    {e.highlightedContent}
                  </p>
                  {e.updatedAt || e.createdAt ? (
                    <span
                      className="shrink-0 text-xs self-stretch flex items-center justify-center"
                      data-tooltip-id="global"
                      data-tooltip-content={formatLocalizedDate(
                        new Date(e.updatedAt || e.createdAt),
                        "dd MMM yyyy, HH:mm:ss",
                      )}
                    >
                      {formatLocalizedDate(
                        new Date(e.updatedAt || e.createdAt),
                        "HH:mm",
                      )}
                    </span>
                  ) : null}
                </button>
              </LazyRenderContainer>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
