import { ChatBubbleIcon } from "../../../shared/icons/ChatBubbleIcon.tsx";
import { ButtonHoverLayer, NewChatButtonLabel } from "./NewChatButtonElements.tsx";
import type { ComponentProps } from "react";

/** Sidebar button that starts a chat; shows only its icon when the sidebar is narrow. */
export function NewChatButton({
  text,
  ...props
}: Omit<ComponentProps<"button">, "text"> & { text: string }) {
  return (
    <button
      className="justify-center items-center inline-flex cursor-default focus-visible:outline-blue-600 focus-visible:outline-offset-2 transition-colors overflow-hidden relative w-full px-2 ps-3 pe-4 !px-2 @[250px]:!ps-3 @[250px]:!pe-4 h-11 rounded-xl bg-blue-600 text-white"
      {...props}
    >
      <ButtonHoverLayer />
      <ChatBubbleIcon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
      {text && <NewChatButtonLabel>{text}</NewChatButtonLabel>}
    </button>
  );
}
