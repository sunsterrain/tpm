import { Transition } from "@headlessui/react";

export function TypingIndicatorTransition({ isAssistantTyping, ...props }) {
  return (
    <Transition
      appear={true}
      enter="ease-out duration-300"
      enterFrom="opacity-0 translate-y-4"
      enterTo="opacity-100 translate-y-0"
      leave="ease-in duration-200"
      leaveFrom="opacity-100 translate-y-0"
      leaveTo="opacity-0 translate-y-4"
      className={isAssistantTyping ? "" : "transition delay-500"}
      {...props}
    />
  );
}
