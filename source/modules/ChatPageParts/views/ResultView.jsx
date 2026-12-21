import { Trans } from "@lingui/react";
export function ResultView({ result }) {
  return (
    <div>
      <div className="text-lg font-bold text-center mb-4">
        {result.source.name}
      </div>
      <div>
        {result.details.result ? (
          <div>
            <div className="my-2 font-semibold">
              <Trans id="7RHUPf" />
            </div>
            <div className="whitespace-pre-line font-mono bg-gray-100 dark:bg-gray-800 p-4 rounded-md max-h-[400px] overflow-auto">
              {result.details.result}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
