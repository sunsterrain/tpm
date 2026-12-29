import { RewriteActionsPanel } from "./CanvasRewriteActionsElements.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { MagicWandIcon } from "../../shared/icons/MagicWandIcon.tsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Box } from "../../shared/ui/Box.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { CanvasRewriteOptionButton } from "./ui/CanvasRewriteOptionButton.tsx";
import { EditorDropdown } from "./ui/EditorDropdown.tsx";
import { EditorMenuPanel } from "./ui/EditorMenuPanel.tsx";
import { RewriteButton, RewriteOptionsMenuButton } from "./CanvasRewriteActionsElements.tsx";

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
          roundedStart="md"
          focusVisibleLayer="10"
          isBlackVariant={isBlackVariant}
        >
          <MagicWandIcon size="3.5" aria-hidden="true" />
          <Trans id="HLaotW" /* Rewrite */ />
        </RewriteButton>
        <EditorDropdown>
          <RewriteOptionsMenuButton
            disabled={loading}
            aria-label={i18n._({
              id: "2-YHv5" /* Rewrite options */,
            })}
            w="6"
            roundedEnd="md"
            focusVisibleLayer="10"
            isBlackVariant={isBlackVariant}
          >
            <ChevronDownIcon aria-hidden="true" size="3" />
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
      </RewriteActionsPanel>
    </>
  );
};
