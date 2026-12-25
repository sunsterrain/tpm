import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ArrowTurnRightIcon } from "../ChatPage.jsx";
import { EmbeddedChat } from "../chat/EmbeddedChat.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { i18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { GrayDot } from "../components/common/GrayDot.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
export function SideChat({
  question,
  position,
  historyMessages,
  modelID,
  showModelPicker,
  onModelChange,
  onClose,
}) {
  const { attachmentRegistry } = useAttachmentViewer();
  const [state, setState] = useState(position);
  const [rect, setRect] = useState({
    width: 400,
    height: 500,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const ref = useRef({
    x: 0,
    y: 0,
  });
  const resizeStartRef = useRef({
    width: 0,
    height: 0,
    x: 0,
    y: 0,
  });
  useEffect(() => {
    setState({
      x: Math.min(position.x, window.innerWidth - 400 - 20),
      y: Math.min(position.y, window.innerHeight - 500 - 20),
    });
  }, [position]);
  useEffect(() => {
    if (!isDragging) return;
    const handleMousemove = (event) => {
      setState({
        x: event.clientX - ref.current.x,
        y: event.clientY - ref.current.y,
      });
    };
    const handleMouseup = () => {
      setIsDragging(false);
    };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [isDragging]);
  useEffect(() => {
    if (!isResizing) return;
    const handleMousemove = (event) => {
      const amount = event.clientX - resizeStartRef.current.x;
      const height = event.clientY - resizeStartRef.current.y;
      setRect({
        width: Math.max(
          300,
          Math.min(800, resizeStartRef.current.width + amount),
        ),
        height: Math.max(
          300,
          Math.min(800, resizeStartRef.current.height + height),
        ),
      });
    };
    const handleMouseup = () => {
      setIsResizing(false);
    };
    document.addEventListener("mousemove", handleMousemove);
    document.addEventListener("mouseup", handleMouseup);
    return () => {
      document.removeEventListener("mousemove", handleMousemove);
      document.removeEventListener("mouseup", handleMouseup);
    };
  }, [isResizing]);
  const defaultInputText = `> ${question.replace(/\n/g, "\n> ")}

`;
  return (
    <Stack
      data-element-id="side-chat-window"
      style={{
        left: `${state.x}px`,
        top: `${state.y}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
      }}
      layout="column"
      line="grayStrong"
      align="center"
      justify="center"
      position="fixed"
      rounded="2xl"
      overflow="hidden"
      bordered
      fill="white"
      shadow="lg"
      className="z-[200] dark:bg-black"
    >
      <Stack
        onMouseDown={(event) => {
          setIsDragging(true);
          ref.current = {
            x: event.clientX - state.x,
            y: event.clientY - state.y,
          };
        }}
        line="gray"
        fill="codeGray"
        layout="row"
        align="center"
        justify="center"
        fullWidth
        noShrink
        position="relative"
        px="4"
        py="4"
        borderBottom
        unselectable
        className="cursor-move rounded-t-xl"
      >
        <Row gap="1" align="none">
          <GrayDot />
          <GrayDot />
          <GrayDot />
        </Row>
        {onClose && (
          <IconButton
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
            insetTo="middle"
            edge="end2"
            className="hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label={i18n._({
              id: "yz7wBu" /* Close */,
            })}
          >
            <CloseIcon />
          </IconButton>
        )}
      </Stack>
      <Stack textSize="sm" growToFill fullWidth>
        <EmbeddedChat
          maxHeight={`${rect.height - 40}px`}
          defaultModel={modelID}
          showModelPicker={showModelPicker}
          onModelChange={onModelChange}
          withBorders={false}
          showRegenerate={false}
          emptyPlaceholder={i18n._({
            id: "D45kN9" /* A side chat is not saved. It has the context of all the previous messages in the conversat... */,
          })}
          defaultInputText={defaultInputText}
          implicitHistoryMessages={historyMessages}
          initialAttachmentRegistry={attachmentRegistry}
          onEscapeWithoutContent={() => {
            onClose();
          }}
        />
      </Stack>
      <Stack
        onMouseDown={(event) => {
          event.stopPropagation();
          setIsResizing(true);
          resizeStartRef.current = {
            width: rect.width,
            height: rect.height,
            x: event.clientX,
            y: event.clientY,
          };
        }}
        box="6"
        layout="row"
        align="center"
        justify="center"
        position="absolute"
        pb="1"
        group
        tone="grayPale"
        insetTo="bottom"
        className="right-0 pr-1 cursor-se-resize dark:text-gray-600"
        style={{
          touchAction: "none",
        }}
      >
        <ArrowTurnRightIcon className="scale-x-[-1] scale-y-[-1]" />
      </Stack>
    </Stack>
  );
}
