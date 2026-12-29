import { LinkUrlRow, LinkUrlField, ApplyButton } from "./CanvasFormattingToolbarElements.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { LexicalEditor } from "lexical";
import type { Dispatch, SetStateAction } from "react";

interface CanvasLinkFormProps {
  linkURL: string;
  applyLink: (nextLinkURL: string | null) => void;
  setLinkError: Dispatch<SetStateAction<string>>;
  setLinkURL: Dispatch<SetStateAction<string>>;
  toolbarState: Record<string, any>;
  setIsLinkEditorOpen: Dispatch<SetStateAction<boolean>>;
  lexicalComposerContext: LexicalEditor;
  linkError: string;
}

export function CanvasLinkForm({
  linkURL,
  applyLink,
  setLinkError,
  setLinkURL,
  toolbarState,
  setIsLinkEditorOpen,
  lexicalComposerContext,
  linkError,
}: CanvasLinkFormProps) {
  return (
    <LinkUrlRow
      as="form"
      onSubmit={(event) => {
        event.preventDefault();
        const trimmed = linkURL.trim();
        try {
          if (!["https:", "http:", "mailto:"].includes(new URL(trimmed).protocol)) throw Error();
          applyLink(trimmed);
        } catch {
          setLinkError(
            i18n._({
              id: "LDjBhz" /* Enter a valid http, https, or mailto link. */,
            }),
          );
        }
      }}
    >
      <LinkUrlField
        aria-label={i18n._({
          id: "roAe2K" /* Link URL */,
        })}
        autoFocus={true}
        value={linkURL}
        onChange={(event) => setLinkURL(event.target.value)}
        placeholder="https://"
      />
      <ApplyButton type="submit">
        <Trans id="DB8zMK" /* Apply */ />
      </ApplyButton>
      {toolbarState.link ? (
        <Button
          type="button"
          onClick={() => applyLink(null)}
          tone="danger"
          scale="xs"
          padding="chip"
        >
          <Trans id="484LKL" /* Remove link */ />
        </Button>
      ) : null}
      <Button
        type="button"
        onClick={() => {
          setIsLinkEditorOpen(false);
          lexicalComposerContext.focus();
        }}
        scale="xs"
        padding="chip"
      >
        <Trans id="dEgA5A" /* Cancel */ />
      </Button>
      {linkError ? (
        <Text role="alert" fullWidth scale="xs" tone="danger">
          {linkError}
        </Text>
      ) : null}
    </LinkUrlRow>
  );
}
