import { Box } from "../../shared/ui/Box.tsx";
import { frequentlyAskedQuestions } from "./questionsAndAnswers.ts";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import {
  AnswerText,
  QuestionChevron,
  QuestionSummary,
} from "./FrequentlyAskedQuestionsElements.tsx";

export function FrequentlyAskedQuestions({ showTitle = false }: { showTitle?: boolean }) {
  const { i18n } = useLingui();
  return (
    <Stack mx="auto" maxWidth="4xl" space="8">
      {showTitle && (
        <DialogHeading scale="xl2" textSizeSm="4xl">
          <Trans id="a3pVqb" /* Frequently asked questions */ />
        </DialogHeading>
      )}
      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
          <Box as="details" group key={frequentlyAskedQuestion.question}>
            <QuestionSummary>
              <Text scale="base" weight="medium">
                {i18n._(frequentlyAskedQuestion.questionMsg)}
              </Text>
              <QuestionChevron />
            </QuestionSummary>
            <AnswerText>{i18n._(frequentlyAskedQuestion.answerMsg)}</AnswerText>
          </Box>
        ))}
      </div>
    </Stack>
  );
}
