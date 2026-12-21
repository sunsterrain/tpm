import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { frequentlyAskedQuestions } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
export function ShowTitleView({ showTitle = false }) {
  let { i18n } = useLingui();
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {showTitle && (
        <h2 className="text-2xl sm:text-4xl font-semibold text-center">
          <Trans id="a3pVqb" />
        </h2>
      )}
      <div className="divide-y divide-slate-900/10 dark:divide-white/10">
        {frequentlyAskedQuestions.map((frequentlyAskedQuestion) => (
          <details className="group" key={frequentlyAskedQuestion.question}>
            <summary
              className={
                "py-4 flex w-full cursor-pointer items-start justify-between text-start list-none [&::-webkit-details-marker]:hidden"
              }
            >
              <span className="text-base font-medium">
                {i18n._(frequentlyAskedQuestion.questionMsg)}
              </span>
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
