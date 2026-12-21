import { ThemedButton } from "../ui/ThemedButton.jsx";
import { promptLibraryEmptyActions } from "../Settings.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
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
        <Text as="p" tone="grayMuted" scale="sm">
          <Trans id="WiOE_C" />
        </Text>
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
            <Text
              as="span"
              scale="sm"
              weight="medium"
              className="text-gray-700 dark:text-gray-200"
            >
              {promptLibraryEmptyAction.label}
            </Text>
          </div>
        ))}
      </div>
    </div>
  );
}
