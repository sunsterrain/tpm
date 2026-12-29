import type { ComponentProps, ElementType, Dispatch, SetStateAction } from "react";

import { type FieldProps, Field } from "../../shared/ui/Field.tsx";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";

import type { LexicalEditor } from "lexical";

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
          setLinkError(i18n._("Enter a valid http, https, or mailto link."));
        }
      }}
    >
      <LinkUrlField
        aria-label={i18n._("Link URL")}
        autoFocus={true}
        value={linkURL}
        onChange={(event) => setLinkURL(event.target.value)}
        placeholder="https://"
      />
      <Button
        variant="primaryFlat"
        className="rounded-md font-semibold text-xs px-3 py-2"
        type="submit"
      >
        <Trans id="Apply" />
      </Button>
      {toolbarState.link ? (
        <Button
          type="button"
          onClick={() => applyLink(null)}
          className="text-red-600 dark:text-red-400 text-xs px-2"
        >
          <Trans id="Remove link" />
        </Button>
      ) : null}
      <Button
        type="button"
        onClick={() => {
          setIsLinkEditorOpen(false);
          lexicalComposerContext.focus();
        }}
        className="text-xs px-2"
      >
        <Trans id="Cancel" />
      </Button>
      {linkError ? (
        <span role="alert" className="w-full text-xs text-red-600 dark:text-red-400">
          {linkError}
        </span>
      ) : null}
    </LinkUrlRow>
  );
}

function LinkUrlRow({ as: Tag = "div", ...props }: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex flex-wrap items-center gap-2 rounded-lg border border-gray-200 p-2 dark:border-zinc-700"
      {...props}
    />
  );
}

function LinkUrlField(props: FieldProps) {
  return (
    <Field
      className="rounded-md text-sm flex-1 bg-transparent min-w-0 border-gray-300 dark:border-zinc-600"
      {...props}
    />
  );
}
