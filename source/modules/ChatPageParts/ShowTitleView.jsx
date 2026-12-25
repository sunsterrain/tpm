import { frequentlyAskedQuestions } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";

import {
  AnswerText,
  QuestionChevron,
  QuestionSummary,
} from "./ShowTitleViewElements.jsx";
export function FrequentlyAskedQuestions({ showTitle = false }) {
  const { i18n } = useLingui();
  return (
    <Stack mx="auto" maxWidth="4xl" space="8">
      {showTitle && (
        <DialogHeading scale="xl2" className="sm:text-4xl">
          <Trans id="a3pVqb" /* Frequently asked questions */ />
        </DialogHeading>
      )}
      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
          <details className="group" key={frequentlyAskedQuestion.question}>
            <QuestionSummary>
              <Text scale="base" weight="medium">
                {i18n._(frequentlyAskedQuestion.questionMsg)}
              </Text>
              <QuestionChevron />
            </QuestionSummary>
            <AnswerText>{i18n._(frequentlyAskedQuestion.answerMsg)}</AnswerText>
          </details>
        ))}
      </div>
    </Stack>
  );
}
