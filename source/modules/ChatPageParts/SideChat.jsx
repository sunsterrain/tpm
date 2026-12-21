import { CloseIcon } from "../icons/CloseIcon.jsx";
import { FillSecondaryfillView4 } from "../ChatPage.jsx";
import { EmbeddedChat } from "../chat/EmbeddedChat.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { i18n } from "@lingui/core";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
    [state, setState] = React.useState(position),
    [record, setRecord] = React.useState({
      width: 400,
      height: 500,
    }),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    ref = React.useRef({
      x: 0,
      y: 0,
    }),
    ref2 = React.useRef({
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    });
  React.useEffect(() => {
    setState({
      x: Math.min(position.x, window.innerWidth - 400 - 20),
      y: Math.min(position.y, window.innerHeight - 500 - 20),
    });
  }, [position]);
  React.useEffect(() => {
    if (!flag) return;
    let handleMousemove = (event) => {
        setState({
          x: event.clientX - ref.current.x,
          y: event.clientY - ref.current.y,
        });
      },
      handleMouseup = () => {
        setFlag(false);
      };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [flag]);
  React.useEffect(() => {
    if (!flag2) return;
    let handleMousemove = (event) => {
        let amount = event.clientX - ref2.current.x,
          amount2 = event.clientY - ref2.current.y;
        setRecord({
          width: Math.max(300, Math.min(800, ref2.current.width + amount)),
          height: Math.max(300, Math.min(800, ref2.current.height + amount2)),
        });
      },
      handleMouseup = () => {
        setFlag2(false);
      };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [flag2]);
  let defaultInputText = `> ${question.replace(/\n/g, "\n> ")}

`;
  return (
    <div
      data-element-id="side-chat-window"
      style={{
        left: `${state.x}px`,
        top: `${state.y}px`,
        width: `${record.width}px`,
        height: `${record.height}px`,
      }}
      className="fixed bg-white border border-gray-300 rounded-2xl shadow-lg z-[200] overflow-hidden flex items-center justify-center flex-col dark:bg-black dark:border-gray-600"
    >
      <div
        onMouseDown={(event) => {
          setFlag(true);
          ref.current = {
            x: event.clientX - state.x,
            y: event.clientY - state.y,
          };
        }}
        className="cursor-move select-none px-4 py-4 bg-gray-50 border-b border-gray-200 rounded-t-xl flex items-center justify-center relative shrink-0 w-full dark:bg-gray-900 dark:border-gray-700"
      >
        <Stack layout="row" gap="1">
          <div className="w-1 h-1 rounded-full bg-gray-400" />
          <div className="w-1 h-1 rounded-full bg-gray-400" />
          <div className="w-1 h-1 rounded-full bg-gray-400" />
        </Stack>
        {onClose && (
          <Button
            data-element-id="side-chat-close-button"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            rounded="full"
            transition="colors"
            padding="icon"
            cursor="pointer"
            position="absolute"
            className="end-2 top-1/2 -translate-y-1/2 hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label={i18n._({
              id: "yz7wBu",
            })}
          >
            <CloseIcon />
          </Button>
        )}
      </div>
      <Stack fullWidth textSize="sm" className="grow">
        <EmbeddedChat
          maxHeight={`${record.height - 40}px`}
          defaultModel={modelID}
          showModelPicker={showModelPicker}
          onModelChange={onModelChange}
          withBorders={false}
          showRegenerate={false}
          emptyPlaceholder={i18n._({
            id: "D45kN9",
          })}
          defaultInputText={defaultInputText}
          implicitHistoryMessages={historyMessages}
          initialAttachmentRegistry={attachmentRegistry}
          onEscapeWithoutContent={() => {
            onClose();
          }}
        />
      </Stack>
      <div
        onMouseDown={(event) => {
          event.stopPropagation();
          setFlag2(true);
          ref2.current = {
            width: record.width,
            height: record.height,
            x: event.clientX,
            y: event.clientY,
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
