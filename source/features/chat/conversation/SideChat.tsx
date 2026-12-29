import type { Message } from "../../../shared/types";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { ArrowTurnRightIcon } from "../../../shared/icons/ArrowTurnRightIcon.tsx";
import { EmbeddedChat } from "../sharing/EmbeddedChat.tsx";
import { useAttachmentViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import { i18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { GrayDot } from "../ui/GrayDot.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { SetStateAction, ComponentProps } from "react";

function SideChatWindowSection(props: StackProps) {
  return (
    <Stack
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
      {...props}
    />
  );
}

function CloseSection(props: StackProps) {
  return (
    <Stack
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
      {...props}
    />
  );
}

function SideChatCloseButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      rounded="full"
      transition="colors"
      padding="icon"
      cursor="pointer"
      position="absolute"
      insetTo="middle"
      edge="end2"
      className="hover:bg-gray-200 dark:hover:bg-gray-700"
      {...props}
    />
  );
}

function SideChatArrowTile(props: StackProps) {
  return (
    <Stack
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
      {...props}
    />
  );
}

interface SideChatProps {
  question: any;
  position: any;
  historyMessages: Message[];
  modelID: string;
  showModelPicker: boolean;
  onModelChange: (modelID: string) => void;
  onClose: () => void;
}

export function SideChat({
  question,
  position,
  historyMessages,
  modelID,
  showModelPicker,
  onModelChange,
  onClose,
}: SideChatProps) {
  const { attachmentRegistry } = useAttachmentViewer();
  const [panelPosition, setPanelPosition] = useState(position);
  const [rect, setRect] = useState({
    width: 400,
    height: 500,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragOffsetRef = useRef({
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
    setPanelPosition({
      x: Math.min(position.x, window.innerWidth - 400 - 20),
      y: Math.min(position.y, window.innerHeight - 500 - 20),
    });
  }, [position]);
  useEffect(() => {
    if (!isDragging) return;
    const handleMousemove = (event: MouseEvent) => {
      setPanelPosition({
        x: event.clientX - dragOffsetRef.current.x,
        y: event.clientY - dragOffsetRef.current.y,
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
    const handleMousemove = (event: MouseEvent) => {
      const deltaX = event.clientX - resizeStartRef.current.x;
      const deltaY = event.clientY - resizeStartRef.current.y;
      setRect({
        width: Math.max(300, Math.min(800, resizeStartRef.current.width + deltaX)),
        height: Math.max(300, Math.min(800, resizeStartRef.current.height + deltaY)),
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
    <SideChatWindowSection
      data-element-id="side-chat-window"
      style={{
        left: `${panelPosition.x}px`,
        top: `${panelPosition.y}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
      }}
    >
      <CloseSection
        onMouseDown={(event) => {
          setIsDragging(true);
          dragOffsetRef.current = {
            x: event.clientX - panelPosition.x,
            y: event.clientY - panelPosition.y,
          };
        }}
      >
        <Row gap="1" align="none">
          <GrayDot />
          <GrayDot />
          <GrayDot />
        </Row>
        {onClose && (
          <SideChatCloseButton
            data-element-id="side-chat-close-button"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            aria-label={i18n._({
              id: "yz7wBu" /* Close */,
            })}
          >
            <CloseIcon />
          </SideChatCloseButton>
        )}
      </CloseSection>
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
      <SideChatArrowTile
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
        style={{
          touchAction: "none",
        }}
      >
        <ArrowTurnRightIcon className="scale-x-[-1] scale-y-[-1]" />
      </SideChatArrowTile>
    </SideChatWindowSection>
  );
}
