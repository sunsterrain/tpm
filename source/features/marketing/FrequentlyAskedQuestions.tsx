import type { ComponentProps } from "react";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";

import { frequentlyAskedQuestions } from "./questionsAndAnswers.ts";
import { useLingui, Trans } from "@lingui/react";

export function FrequentlyAskedQuestions({ showTitle = false }: { showTitle?: boolean }) {
  const { i18n } = useLingui();
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {showTitle && (
        <h2 className="text-center text-2xl font-semibold sm:text-4xl">
          <Trans id="Frequently asked questions" />
        </h2>
      )}
      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
          <details className="group" key={frequentlyAskedQuestion.question}>
            <QuestionSummary>
              <span className="text-base font-medium">
                {i18n._(frequentlyAskedQuestion.questionMsg)}
              </span>
              <QuestionChevron />
            </QuestionSummary>
            <p className="text-slate-600 dark:text-slate-300 text-base pb-4 leading-7">
              {i18n._(frequentlyAskedQuestion.answerMsg)}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

function QuestionSummary(props: ComponentProps<"summary">) {
  return (
    <summary
      className="list-none [&::-webkit-details-marker]:hidden text-start py-4 flex w-full justify-between items-start cursor-pointer"
      {...props}
    />
  );
}

function QuestionChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className="shrink-0 h-3 w-3 text-slate-600 dark:text-slate-300 group-open:rotate-180 transition-transform"
      {...props}
    />
  );
}
