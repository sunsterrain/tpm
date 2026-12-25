import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Canvas.jsx";
import { MagicWandIcon } from "../ChatStorage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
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
        <Button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onRewrite()}
          weight="medium"
          layout="row"
          gap="1.5"
          scale="xs"
          padding="chip"
          wrap="nowrap"
          position="relative"
          focusOutline="blueStrong"
          className={joinClassNames(
            "rounded-s-md focus-visible:z-10",
            matches
              ? "enabled:hover:bg-white/10"
              : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700",
          )}
        >
          <MagicWandIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <Trans id="HLaotW" /* Rewrite */ />
        </Button>
        <Dropdown
          position="relative"
          layout="row"
          align="start"
          pushEnd
          layer="10"
        >
          <MenuTrigger
            disabled={loading}
            aria-label={i18n._({
              id: "2-YHv5" /* Rewrite options */,
            })}
            layout="rowCenter"
            focusOutline="blueStrong"
            position="relative"
            sideLine="start"
            className={joinClassNames(
              "w-6 rounded-e-md focus-visible:z-10",
              matches
                ? "border-white/20 enabled:hover:bg-white/10 data-[open]:bg-white/10"
                : "border-gray-200 dark:border-gray-500 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-100 dark:data-[open]:bg-zinc-700",
            )}
          >
            <ChevronDownIcon aria-hidden="true" className="h-3 w-3" />
          </MenuTrigger>
          <PopTransition>
            <MenuPanel
              modal={false}
              portal={true}
              anchor="bottom end"
              surface="editor"
              rounded="md"
              padding="1"
              offset="1"
              layer="80"
              width="52"
              grow="topEnd"
              scroll="hidden"
            >
              <div>
                {actions.map((action) => (
                  <MenuItem key={action.prompt}>
                    <Button
                      onClick={() => {
                        onRewrite(action.prompt);
                      }}
                      rounded="sm"
                      weight="normal"
                      layout="rowBetween"
                      gap="2"
                      fullWidth
                      scale="sm"
                      padding="chip"
                      align="start"
                      cursor="pointer"
                      wrap="nowrap"
                      focusRow="gray"
                      py="1.5"
                    >
                      <span>{action.label}</span>
                    </Button>
                  </MenuItem>
                ))}
                <Box line="gray" my="1" borderTop />
                <MenuItem>
                  <Button
                    onClick={() => {
                      onEnterCustomPrompt();
                    }}
                    rounded="sm"
                    weight="normal"
                    layout="rowBetween"
                    gap="2"
                    fullWidth
                    scale="sm"
                    padding="chip"
                    align="start"
                    cursor="pointer"
                    wrap="nowrap"
                    focusRow="gray"
                    py="1.5"
                  >
                    <span>
                      <Trans id="9oAIYm" /* Enter your prompt */ />
                    </span>
                  </Button>
                </MenuItem>
              </div>
            </MenuPanel>
          </PopTransition>
        </Dropdown>
      </fieldset>
    </>
  );
};
