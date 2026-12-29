import type { Message } from "../../../shared/types";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { ArrowTurnRightIcon } from "../../../shared/icons/ArrowTurnRightIcon.tsx";
import { EmbeddedChat } from "../sharing/EmbeddedChat.tsx";
import { useAttachmentViewer } from "../../attachments/AttachmentAndImageViewer.tsx";
import { i18n } from "@lingui/core";
import { useEffect, useRef, useState, type ComponentProps } from "react";

import { GrayDot } from "../ui/GrayDot.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";

function SideChatWindowSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col border-gray-300 dark:border-gray-600 items-center justify-center fixed rounded-2xl overflow-hidden border bg-white shadow-lg z-[200] dark:bg-black"
      {...props}
    />
  );
}

function CloseSection(props: ComponentProps<"div">) {
  return (
    <div
      className="border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex items-center justify-center w-full shrink-0 relative px-4 py-4 border-b select-none cursor-move rounded-t-xl"
      {...props}
    />
  );
}

function SideChatCloseButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="rounded-full transition-colors cursor-pointer absolute top-1/2 -translate-y-1/2 end-2 hover:bg-gray-200 dark:hover:bg-gray-700"
      padding="icon"
      {...props}
    />
  );
}

function SideChatArrowTile(props: ComponentProps<"div">) {
  return (
    <div
      className="h-6 w-6 flex items-center justify-center absolute pb-1 group text-gray-300 bottom-0 right-0 pr-1 cursor-se-resize dark:text-gray-600"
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
        <div className="flex gap-1">
          <GrayDot />
          <GrayDot />
          <GrayDot />
        </div>
        {onClose && (
          <SideChatCloseButton
            data-element-id="side-chat-close-button"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            aria-label={i18n._("Close")}
          >
            <CloseIcon />
          </SideChatCloseButton>
        )}
      </CloseSection>
      <div className="text-sm grow w-full">
        <EmbeddedChat
          maxHeight={`${rect.height - 40}px`}
          defaultModel={modelID}
          showModelPicker={showModelPicker}
          onModelChange={onModelChange}
          withBorders={false}
          showRegenerate={false}
          emptyPlaceholder={i18n._(
            "A side chat is not saved. It has the context of all the previous messages in the conversation.",
          )}
          defaultInputText={defaultInputText}
          implicitHistoryMessages={historyMessages}
          initialAttachmentRegistry={attachmentRegistry}
          onEscapeWithoutContent={() => {
            onClose();
          }}
        />
      </div>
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
