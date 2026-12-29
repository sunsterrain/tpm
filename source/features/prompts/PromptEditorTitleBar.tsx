import type { ComponentProps, MouseEvent } from "react";

import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.tsx";
import { StarOutlineIcon } from "../../shared/icons/StarOutlineIcon.tsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { IconButton } from "../../shared/ui/IconButton.tsx";
import { StatusDot } from "../../shared/ui/StatusDot.tsx";
import { Trans, useLingui } from "@lingui/react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";

interface PromptEditorTitleBarProps {
  editorHeaderClassName: any;
  title: boolean;
  showFavoriteAction: boolean;
  setFavoritedAt: (value: boolean) => void;
  favoritedAt: boolean;
  hasPromptItem: boolean;
  savePrompt: (event: MouseEvent<any>) => void;
  loading: boolean | undefined;
  submitPrompt: (event: MouseEvent<any>) => void;
  onCancel: (event: MouseEvent<any>) => void;
}

export function PromptEditorTitleBar({
  editorHeaderClassName,
  title,
  showFavoriteAction,
  setFavoritedAt,
  favoritedAt,
  hasPromptItem,
  savePrompt,
  loading,
  submitPrompt,
  onCancel,
}: PromptEditorTitleBarProps) {
  const { _: translate } = useLingui();
  return (
    <PromptEditorHeader
      data-element-id="prompt-editor-header"
      className={`dark:border-zinc-700 ${joinClassNames("@[640px]:sticky @[640px]:gap-5", editorHeaderClassName) ?? ""}`}
    >
      <div className="flex flex-col min-w-0 truncate">
        <div className="flex items-center truncate min-w-0 w-full gap-1 font-medium dark:text-white">
          <div className="truncate">{title || translate("My Prompt")}</div>
          {showFavoriteAction ? (
            <IconButton
              data-element-id="prompt-library-form-favorite-button"
              onClick={() => setFavoritedAt(!favoritedAt)}
              variant="menu"
              className="rounded-lg md:p-1 md:rounded-md"
              aria-label={translate("Favorite")}
            >
              {favoritedAt ? (
                <StarFilledIcon className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0" />
              ) : (
                <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
              )}
            </IconButton>
          ) : null}
        </div>
        <span className="flex items-center sm:mt-0 -mt-1 gap-1 text-xs text-gray-600 dark:text-gray-400">
          {hasPromptItem ? (
            <>
              <StatusDot tone="success" />
              <Trans id="In-use" />
            </>
          ) : (
            <>
              <StatusDot tone="idle" />
              <Trans id="Draft" />
            </>
          )}
        </span>
      </div>
      <div className="flex items-center gap-x-2 justify-end text-center">
        {hasPromptItem ? (
          <ThemedButton
            data-element-id="update-prompt-button"
            onClick={savePrompt}
            disabled={loading}
          >
            {loading && <LoadingSpinner />}
            <span className="sm:block hidden">
              <Trans id="Save Changes" />
            </span>
            <span className="block sm:hidden">
              <Trans id="Save" />
            </span>
          </ThemedButton>
        ) : (
          <ThemedButton
            loading={loading}
            icon={<PlusIcon className="w-4 h-4" />}
            data-element-id="add-new-prompt-button"
            disabled={loading}
            onClick={submitPrompt}
          >
            <Trans id="Add prompt" />
          </ThemedButton>
        )}
        <ThemedButton
          data-element-id="prompt-library-form-cancel-button"
          onClick={onCancel}
          disabled={loading}
          theme="transparent"
        >
          <Trans id="Cancel" />
        </ThemedButton>
      </div>
    </PromptEditorHeader>
  );
}

function PromptEditorHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`bg-white dark:bg-[--main-dark-color] flex items-center justify-between gap-2 w-full fixed px-4 py-3 sm:px-6 border-b z-10 top-0 ${className ?? ""}`}
      {...props}
    />
  );
}
