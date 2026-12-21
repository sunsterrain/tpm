import { ThemedButton } from "../ui/ThemedButton.jsx";
import { promptLibraryEmptyActions } from "../Settings.jsx";
import { Trans } from "@lingui/react";
export function PromptLibraryEmptyCreateButtonView({
  canAddNew,
  onAddClick,
  canBrowse,
  onBrowseClick,
}) {
  return (
    <div className="w-full max-w-md mx-auto px-4">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          <Trans id="Mr4Pln" />
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          <Trans id="WiOE_C" />
        </p>
      </div>
      {canAddNew || canBrowse ? (
        <div className="hidden sm:flex justify-center gap-2 mb-6">
          {canAddNew ? (
            <ThemedButton
              data-element-id="prompt-library-empty-create-button"
              onClick={onAddClick}
            >
              <Trans id="fqLhAY" />
            </ThemedButton>
          ) : null}
          {canBrowse ? (
            <ThemedButton
              data-element-id="prompt-library-empty-browse-button"
              onClick={onBrowseClick}
              theme="slate"
            >
              <Trans id="YYt3fR" />
            </ThemedButton>
          ) : null}
        </div>
      ) : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-20">
        {promptLibraryEmptyActions.map((promptLibraryEmptyAction, index) => (
          <div
            className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-700 px-3 py-2.5 flex items-center gap-2"
            key={index}
          >
            <div
              className={`w-7 h-7 rounded-lg bg-gradient-to-br ${promptLibraryEmptyAction.gradient} flex items-center justify-center flex-shrink-0`}
            >
              <promptLibraryEmptyAction.icon className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-medium text-gray-700 dark:text-gray-200 text-sm">
              {promptLibraryEmptyAction.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
