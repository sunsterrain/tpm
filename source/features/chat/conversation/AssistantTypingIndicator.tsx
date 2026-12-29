import { TypingIndicatorTransition } from "./AssistantTypingIndicatorElements.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { AssistantTypingIcon } from "./AssistantTypingIcon.tsx";
import { AnimatedEllipsis } from "../ui/AnimatedEllipsis.tsx";
import { useLingui, Trans } from "@lingui/react";
import { Fragment, useEffect, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";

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
      <TypingIndicatorTransition as={Fragment} show={show} isAssistantTyping={isAssistantTyping}>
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
      </TypingIndicatorTransition>
    );
  }
  return null;
}
