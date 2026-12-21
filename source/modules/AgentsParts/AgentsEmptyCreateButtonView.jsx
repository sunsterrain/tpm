import { ThemedButton } from "../ui/ThemedButton.jsx";
import { emptyCreateButtonOptions } from "../Agents.jsx";
import { Trans } from "@lingui/react";
export function AgentsEmptyCreateButtonView({ canAddNew, onCreateClick }) {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-lg mx-auto px-4">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            <Trans id="fdrxqc" />
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            <Trans id="Ke-qqv" />
          </p>
        </div>
        {canAddNew ? (
          <div className="hidden sm:flex justify-center mt-10 mb-20">
            <ThemedButton
              data-element-id="agents-empty-create-button"
              onClick={onCreateClick}
              size="lg"
            >
              <Trans id="LBTNP2" />
            </ThemedButton>
          </div>
        ) : null}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-20">
          {emptyCreateButtonOptions.map((e, t) => (
            <div
              className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 px-3 py-2.5 flex items-center gap-2"
              key={t}
            >
              <div
                className={`w-7 h-7 rounded-lg bg-gradient-to-br ${e.gradient} flex items-center justify-center flex-shrink-0`}
              >
                <e.icon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-medium text-gray-700 dark:text-gray-200 text-sm">
                {e.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
