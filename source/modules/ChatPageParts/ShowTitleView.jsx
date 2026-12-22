import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { frequentlyAskedQuestions } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
export function FrequentlyAskedQuestions({ showTitle = false }) {
  const { i18n } = useLingui();
  return (
    <Stack mx="auto" className="max-w-4xl" space="8">
      {showTitle && (
        <DialogHeading scale="xl2" className="sm:text-4xl">
          <Trans id="a3pVqb" /* Frequently asked questions */ />
        </DialogHeading>
      )}
      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
          <details className="group" key={frequentlyAskedQuestion.question}>
            <summary
              className={
                "py-4 flex w-full cursor-pointer items-start justify-between text-start list-none [&::-webkit-details-marker]:hidden"
              }
            >
              <Text scale="base" weight="medium">
                {i18n._(frequentlyAskedQuestion.questionMsg)}
              </Text>
              <ChevronDownIcon className="shrink-0 h-3 w-3 text-slate-600 dark:text-slate-300 group-open:rotate-180 transition-transform" />
            </summary>
            <p className="pb-4 text-base leading-7 text-slate-600 dark:text-slate-300">
              {i18n._(frequentlyAskedQuestion.answerMsg)}
            </p>
          </details>
        ))}
      </div>
    </Stack>
  );
}
