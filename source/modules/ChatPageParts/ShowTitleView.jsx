import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { frequentlyAskedQuestions } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
export function ShowTitleView({ showTitle = false }) {
  let { i18n } = useLingui();
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {showTitle && (
        <Text
          as="h2"
          scale="xl2"
          weight="semibold"
          layout="center"
          className="sm:text-4xl"
        >
          <Trans id="a3pVqb" />
        </Text>
      )}
      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
          <details className="group" key={frequentlyAskedQuestion.question}>
            <summary
              className={
                "py-4 flex w-full cursor-pointer items-start justify-between text-start list-none [&::-webkit-details-marker]:hidden"
              }
            >
              <Text as="span" scale="base" weight="medium">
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
    </div>
  );
}
