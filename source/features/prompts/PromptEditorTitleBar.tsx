import {
  PromptEditorHeader,
  PromptTitleRow,
  PromptStarredIcon,
  PromptUnstarredIcon,
  InUseRow,
} from "./PromptFormElements.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { StatusDot } from "../../shared/ui/StatusDot.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { MouseEvent } from "react";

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
      line="dark zinc-700"
      className={joinClassNames("@[640px]:sticky @[640px]:gap-5", editorHeaderClassName)}
    >
      <Column minZero truncate>
        <PromptTitleRow>
          <Stack truncate>
            {title ||
              translate({
                id: "_bH4kC" /* My Prompt */,
              })}
          </Stack>
          {showFavoriteAction ? (
            <IconButton
              data-element-id="prompt-library-form-favorite-button"
              onClick={() => setFavoritedAt(!favoritedAt)}
              variant="menu"
              rounded="lg"
              compactFrom="medium"
              aria-label={translate({
                id: "6Ki4Pv" /* Favorite */,
              })}
            >
              {favoritedAt ? <PromptStarredIcon /> : <PromptUnstarredIcon />}
            </IconButton>
          ) : null}
        </PromptTitleRow>
        <InUseRow>
          {hasPromptItem ? (
            <>
              <StatusDot tone="success" />
              <Trans id="Opr5hc" /* In-use */ />
            </>
          ) : (
            <>
              <StatusDot tone="idle" />
              <Trans id="eneWvv" /* Draft */ />
            </>
          )}
        </InUseRow>
      </Column>
      <Row gapX="2" justify="end" textAlign="center">
        {hasPromptItem ? (
          <ThemedButton
            data-element-id="update-prompt-button"
            onClick={savePrompt}
            disabled={loading}
          >
            {loading && <LoadingSpinner />}
            <Text from="small" hidden>
              <Trans id="IUwGEM" /* Save Changes */ />
            </Text>
            <Text block from="onlyPhone">
              <Trans id="tfDRzk" /* Save */ />
            </Text>
          </ThemedButton>
        ) : (
          <ThemedButton
            loading={loading}
            icon={<PlusIcon size="4" />}
            data-element-id="add-new-prompt-button"
            disabled={loading}
            onClick={submitPrompt}
          >
            <Trans id="OawP82" /* Add prompt */ />
          </ThemedButton>
        )}
        <ThemedButton
          data-element-id="prompt-library-form-cancel-button"
          onClick={onCancel}
          disabled={loading}
          theme="transparent"
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </ThemedButton>
      </Row>
    </PromptEditorHeader>
  );
}
