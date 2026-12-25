import {
  PromptEditorHeader,
  PromptTitleRow,
  PromptStarredIcon,
  PromptUnstarredIcon,
  InUseRow,
} from "./PromptFormElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Column } from "../../shared/ui/Column.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { IconButton } from "../../shared/ui/IconButton.jsx";
import { StatusDot } from "../../shared/ui/StatusDot.jsx";
import { Trans, useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";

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
}) {
  const { _: translate } = useLingui();
  return (
    <PromptEditorHeader
      data-element-id="prompt-editor-header"
      className={joinClassNames(
        "@[640px]:sticky @[640px]:gap-5 dark:border-zinc-700",
        editorHeaderClassName,
      )}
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
            data-element-id="add-new-prompt-button"
            disabled={loading}
            onClick={submitPrompt}
          >
            {loading ? <LoadingSpinner /> : <PlusIcon className="w-4 h-4" />}
            <span>
              <Trans id="OawP82" /* Add prompt */ />
            </span>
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
