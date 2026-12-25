import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Canvas.jsx";
import { MagicWandIcon } from "../ChatStorage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";

import { Box } from "../components/ui/Box.jsx";

import { PopTransition } from "../components/ui/PopTransition.jsx";
import { CanvasRewriteOptionButton } from "../components/buttons/CanvasRewriteOptionButton.jsx";
import { EditorDropdown } from "../components/menus/EditorDropdown.jsx";
import { EditorMenuPanel } from "../components/menus/EditorMenuPanel.jsx";
import {
  RewriteButton,
  RewriteOptionsMenuButton,
} from "./CanvasRewriteActionsElements.jsx";
export const CanvasRewriteActions = ({
  loading,
  onRewrite,
  onEnterCustomPrompt,
  actions,
  variant = "default",
}) => {
  const matches = variant === "black";
  return (
    <>
      <fieldset
        className={joinClassNames(
          "flex h-7 shrink-0 rounded-md border disabled:opacity-50",
          matches
            ? "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white/20"
            : "border-gray-200 bg-white text-gray-700 dark:border-gray-500 dark:bg-zinc-900 dark:text-gray-200",
        )}
        disabled={loading}
      >
        <RewriteButton
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onRewrite()}
          className={joinClassNames(
            "rounded-s-md focus-visible:z-10",
            matches
              ? "enabled:hover:bg-white/10"
              : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700",
          )}
        >
          <MagicWandIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <Trans id="HLaotW" /* Rewrite */ />
        </RewriteButton>
        <EditorDropdown>
          <RewriteOptionsMenuButton
            disabled={loading}
            aria-label={i18n._({
              id: "2-YHv5" /* Rewrite options */,
            })}
            className={joinClassNames(
              "w-6 rounded-e-md focus-visible:z-10",
              matches
                ? "border-white/20 enabled:hover:bg-white/10 data-[open]:bg-white/10"
                : "border-gray-200 dark:border-gray-500 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-100 dark:data-[open]:bg-zinc-700",
            )}
          >
            <ChevronDownIcon aria-hidden="true" className="h-3 w-3" />
          </RewriteOptionsMenuButton>
          <PopTransition>
            <EditorMenuPanel
              modal={false}
              portal={true}
              anchor="bottom end"
              width="52"
              grow="topEnd"
            >
              <div>
                {actions.map((action) => (
                  <MenuItem key={action.prompt}>
                    <CanvasRewriteOptionButton
                      onClick={() => {
                        onRewrite(action.prompt);
                      }}
                    >
                      <span>{action.label}</span>
                    </CanvasRewriteOptionButton>
                  </MenuItem>
                ))}
                <Box line="gray" my="1" borderTop />
                <MenuItem>
                  <CanvasRewriteOptionButton
                    onClick={() => {
                      onEnterCustomPrompt();
                    }}
                  >
                    <span>
                      <Trans id="9oAIYm" /* Enter your prompt */ />
                    </span>
                  </CanvasRewriteOptionButton>
                </MenuItem>
              </div>
            </EditorMenuPanel>
          </PopTransition>
        </EditorDropdown>
      </fieldset>
    </>
  );
};
