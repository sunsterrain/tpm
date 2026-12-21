import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { AssistantTypingIcon, AnimatedEllipsis } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Transition } from "@headlessui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function LoadingIsAssistantTypingView({
  loading,
  isAssistantTyping,
  assistantTitle,
}) {
  let { _: _ } = useLingui(),
    [show, setShow] = React.useState(false),
    value =
      assistantTitle ||
      _({
        id: "d_bvvp",
      });
  return (React.useEffect(() => {
    setShow(true);
  }, []),
  loading) ? (
    <Transition
      as={React.Fragment}
      appear={true}
      show={show}
      className={isAssistantTyping ? "" : "transition delay-500"}
      enter="ease-out duration-300"
      enterFrom="opacity-0 translate-y-4"
      enterTo="opacity-100 translate-y-0"
      leave="ease-in duration-200"
      leaveFrom="opacity-100 translate-y-0"
      leaveTo="opacity-0 translate-y-4"
    >
      <div>
        <div className="rounded-lg mb-2 p-4">
          <Stack
            layout="row"
            align="center"
            textSize="sm"
            className="text-gray-500 space-x-2"
          >
            {isAssistantTyping ? <AssistantTypingIcon /> : <LoadingSpinner />}
            <div>
              {isAssistantTyping ? (
                <Trans
                  id="l-URiJ"
                  values={{
                    assistantName: value,
                  }}
                />
              ) : (
                <Trans
                  id="B65M3a"
                  values={{
                    assistantName: value,
                  }}
                />
              )}
              <AnimatedEllipsis />
            </div>
          </Stack>
        </div>
      </div>
    </Transition>
  ) : null;
}
