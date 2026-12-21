import { CloseIcon } from "../icons/CloseIcon.jsx";
import { FillSecondaryfillView4 } from "../ChatPage.jsx";
import { EmbeddedChat } from "../chat/EmbeddedChat.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { i18n } from "@lingui/core";
import * as React from "react";
export function SideChat({
  question,
  position,
  historyMessages,
  modelID,
  showModelPicker,
  onModelChange,
  onClose,
}) {
  let { attachmentRegistry } = useAttachmentViewer(),
    [o, d] = React.useState(position),
    [c, u] = React.useState({
      width: 400,
      height: 500,
    }),
    [m, x] = React.useState(false),
    [p, g] = React.useState(false),
    b = React.useRef({
      x: 0,
      y: 0,
    }),
    j = React.useRef({
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    });
  React.useEffect(() => {
    d({
      x: Math.min(position.x, window.innerWidth - 400 - 20),
      y: Math.min(position.y, window.innerHeight - 500 - 20),
    });
  }, [position]);
  React.useEffect(() => {
    if (!m) return;
    let e = (e) => {
        d({
          x: e.clientX - b.current.x,
          y: e.clientY - b.current.y,
        });
      },
      t = () => {
        x(false);
      };
    document.addEventListener("mousemove", e);
    document.addEventListener("mouseup", t);
    return () => {
      document.removeEventListener("mousemove", e);
      document.removeEventListener("mouseup", t);
    };
  }, [m]);
  React.useEffect(() => {
    if (!p) return;
    let e = (e) => {
        let t = e.clientX - j.current.x,
          s = e.clientY - j.current.y;
        u({
          width: Math.max(300, Math.min(800, j.current.width + t)),
          height: Math.max(300, Math.min(800, j.current.height + s)),
        });
      },
      t = () => {
        g(false);
      };
    document.addEventListener("mousemove", e);
    document.addEventListener("mouseup", t);
    return () => {
      document.removeEventListener("mousemove", e);
      document.removeEventListener("mouseup", t);
    };
  }, [p]);
  let v = `> ${question.replace(/\n/g, "\n> ")}

`;
  return (
    <div
      data-element-id="side-chat-window"
      style={{
        left: `${o.x}px`,
        top: `${o.y}px`,
        width: `${c.width}px`,
        height: `${c.height}px`,
      }}
      className="fixed bg-white border border-gray-300 rounded-2xl shadow-lg z-[200] overflow-hidden flex items-center justify-center flex-col dark:bg-black dark:border-gray-600"
    >
      <div
        onMouseDown={(e) => {
          x(true);
          b.current = {
            x: e.clientX - o.x,
            y: e.clientY - o.y,
          };
        }}
        className="cursor-move select-none px-4 py-4 bg-gray-50 border-b border-gray-200 rounded-t-xl flex items-center justify-center relative shrink-0 w-full dark:bg-gray-900 dark:border-gray-700"
      >
        <div className="flex gap-1">
          <div className="w-1 h-1 rounded-full bg-gray-400" />
          <div className="w-1 h-1 rounded-full bg-gray-400" />
          <div className="w-1 h-1 rounded-full bg-gray-400" />
        </div>
        {onClose && (
          <button
            data-element-id="side-chat-close-button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute end-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full transition-colors cursor-pointer dark:hover:bg-gray-700"
            aria-label={i18n._({
              id: "yz7wBu",
            })}
          >
            <CloseIcon />
          </button>
        )}
      </div>
      <div className="text-sm grow w-full">
        <EmbeddedChat
          maxHeight={`${c.height - 40}px`}
          defaultModel={modelID}
          showModelPicker={showModelPicker}
          onModelChange={onModelChange}
          withBorders={false}
          showRegenerate={false}
          emptyPlaceholder={i18n._({
            id: "D45kN9",
          })}
          defaultInputText={v}
          implicitHistoryMessages={historyMessages}
          initialAttachmentRegistry={attachmentRegistry}
          onEscapeWithoutContent={() => {
            onClose();
          }}
        />
      </div>
      <div
        onMouseDown={(e) => {
          e.stopPropagation();
          g(true);
          j.current = {
            width: c.width,
            height: c.height,
            x: e.clientX,
            y: e.clientY,
          };
        }}
        className="absolute bottom-0 right-0 w-6 h-6 pb-1 pr-1 cursor-se-resize group text-gray-300 flex items-center justify-center dark:text-gray-600"
        style={{
          touchAction: "none",
        }}
      >
        <FillSecondaryfillView4 className="scale-x-[-1] scale-y-[-1]" />
      </div>
    </div>
  );
}
