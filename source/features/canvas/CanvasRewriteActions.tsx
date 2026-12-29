import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";

import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.tsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";

import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { CanvasRewriteOptionButton } from "./ui/CanvasRewriteOptionButton.tsx";
import { EditorDropdown } from "./ui/EditorDropdown.tsx";
import { EditorMenuPanel } from "./ui/EditorMenuPanel.tsx";

interface CanvasRewriteActionsProps {
  loading: boolean;
  onRewrite: (event?: string) => void;
  onEnterCustomPrompt: () => void;
  actions: { label: string; prompt: string }[];
  variant?: "black" | "default";
}

export const CanvasRewriteActions = ({
  loading,
  onRewrite,
  onEnterCustomPrompt,
  actions,
  variant = "default",
}: CanvasRewriteActionsProps) => {
  const isBlackVariant = variant === "black";
  return (
    <>
      <RewriteActionsPanel isBlackVariant={isBlackVariant} disabled={loading}>
        <RewriteButton
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onRewrite()}
          className="rounded-s-md focus-visible:z-10"
          isBlackVariant={isBlackVariant}
        >
          <MagicWandIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <Trans id="Rewrite" />
        </RewriteButton>
        <EditorDropdown>
          <RewriteOptionsMenuButton
            disabled={loading}
            aria-label={i18n._("Rewrite options")}
            className="w-6 rounded-e-md focus-visible:z-10"
            isBlackVariant={isBlackVariant}
          >
            <ChevronDownIcon aria-hidden="true" className="w-3 h-3" />
          </RewriteOptionsMenuButton>
          <PopTransition>
            <EditorMenuPanel
              modal={false}
              portal={true}
              anchor="bottom end"
              className="w-52 origin-top-right"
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
                <div className="border-gray-200 dark:border-gray-700 my-1 border-t" />
                <MenuItem>
                  <CanvasRewriteOptionButton
                    onClick={() => {
                      onEnterCustomPrompt();
                    }}
                  >
                    <span>
                      <Trans id="Enter your prompt" />
                    </span>
                  </CanvasRewriteOptionButton>
                </MenuItem>
              </div>
            </EditorMenuPanel>
          </PopTransition>
        </EditorDropdown>
      </RewriteActionsPanel>
    </>
  );
};

function RewriteButton({
  isBlackVariant,
  ...props
}: Omit<ButtonProps, "isBlackVariant"> & { isBlackVariant: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `font-medium flex items-center gap-1.5 text-xs px-2 whitespace-nowrap relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          isBlackVariant
            ? "enabled:hover:bg-white/10"
            : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700"
        }`,
        props.className,
      )}
    />
  );
}

type RewriteOptionsMenuButtonProps = Omit<MenuTriggerProps, "isBlackVariant"> & {
  isBlackVariant: boolean;
};

function RewriteOptionsMenuButton({ isBlackVariant, ...props }: RewriteOptionsMenuButtonProps) {
  return (
    <MenuTrigger
      {...props}
      className={joinClassNames(
        `flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 relative border-s ${
          isBlackVariant
            ? "border-white/20 enabled:hover:bg-white/10 data-[open]:bg-white/10"
            : "border-gray-200 dark:border-gray-500 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-100 dark:data-[open]:bg-zinc-700"
        }`,
        props.className,
      )}
    />
  );
}

function RewriteActionsPanel({
  isBlackVariant,
  ...props
}: Omit<ComponentProps<"fieldset">, "isBlackVariant"> & { isBlackVariant: boolean }) {
  return (
    <fieldset
      className={`flex shrink-0 rounded-md border h-7 disabled:opacity-50 ${
        isBlackVariant
          ? "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white/20"
          : "border-gray-200 bg-white text-gray-700 dark:border-gray-500 dark:bg-zinc-900 dark:text-gray-200"
      }`}
      {...props}
    />
  );
}
