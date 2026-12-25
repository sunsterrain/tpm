import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { AssistantTypingIcon } from "./AssistantTypingIcon.jsx";
import { AnimatedEllipsis } from "../../../shared/ui/AnimatedEllipsis.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Transition } from "@headlessui/react";
import { Fragment, useEffect, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";

export function AssistantTypingIndicator({
  loading,
  isAssistantTyping,
  assistantTitle,
}) {
  const { _ } = useLingui();
  const [show, setShow] = useState(false);
  const assistantName =
    assistantTitle ||
    _({
      id: "d_bvvp" /* Assistant */,
    });
  useEffect(() => {
    setShow(true);
  }, []);
  if (loading) {
    return (
      <Transition
        as={Fragment}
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
          <Stack rounded="lg" mb="2" padding="4">
            <Row textSize="sm" tone="captionGray" spaceX="2">
              {isAssistantTyping ? <AssistantTypingIcon /> : <LoadingSpinner />}
              <div>
                {isAssistantTyping ? (
                  <Trans
                    id="l-URiJ"
                    /* {assistantName} is typing */ values={{
                      assistantName,
                    }}
                  />
                ) : (
                  <Trans
                    id="B65M3a"
                    /* {assistantName} is thinking */ values={{
                      assistantName,
                    }}
                  />
                )}
                <AnimatedEllipsis />
              </div>
            </Row>
          </Stack>
        </div>
      </Transition>
    );
  }
  return null;
}
