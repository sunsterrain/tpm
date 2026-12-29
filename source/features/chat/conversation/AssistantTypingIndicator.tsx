import { Transition } from "@headlessui/react";
import { type ComponentProps, Fragment, useEffect, useState } from "react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { AssistantTypingIcon } from "./AssistantTypingIcon.tsx";
import { AnimatedEllipsis } from "../ui/AnimatedEllipsis.tsx";
import { useLingui, Trans } from "@lingui/react";

type TypingIndicatorTransitionProps = Omit<
  ComponentProps<typeof Transition>,
  "isAssistantTyping"
> & {
  isAssistantTyping: boolean;
};

function TypingIndicatorTransition({
  isAssistantTyping,
  ...props
}: TypingIndicatorTransitionProps) {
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

interface AssistantTypingIndicatorProps {
  loading: boolean;
  isAssistantTyping: boolean;
  assistantTitle?: boolean;
}

export function AssistantTypingIndicator({
  loading,
  isAssistantTyping,
  assistantTitle,
}: AssistantTypingIndicatorProps) {
  const { _: translate } = useLingui();
  const [show, setShow] = useState(false);
  const assistantName = assistantTitle || translate("Assistant");
  useEffect(() => {
    setShow(true);
  }, []);
  if (loading) {
    return (
      <TypingIndicatorTransition as={Fragment} show={show} isAssistantTyping={isAssistantTyping}>
        <div>
          <div className="rounded-lg mb-2 p-4">
            <div className="flex items-center text-sm text-gray-500 space-x-2">
              {isAssistantTyping ? <AssistantTypingIcon /> : <LoadingSpinner />}
              <div>
                {isAssistantTyping ? (
                  <Trans
                    id="{assistantName} is typing"
                    values={{
                      assistantName,
                    }}
                  />
                ) : (
                  <Trans
                    id="{assistantName} is thinking"
                    values={{
                      assistantName,
                    }}
                  />
                )}
                <AnimatedEllipsis />
              </div>
            </div>
          </div>
        </div>
      </TypingIndicatorTransition>
    );
  }
  return null;
}
