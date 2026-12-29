import { Button } from "../../shared/ui/Button.tsx";
import { useState } from "react";
import { ClipboardCheckIcon } from "../../shared/icons/ClipboardCheckIcon.tsx";
import { ClipboardIcon } from "../../shared/icons/ClipboardIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ModelJsonView } from "./ModelDetailsCardElements.tsx";
import type { Model, Translate } from "../../shared/types";

// The model's full definition as JSON, with a copy button.
export function ModelJson({
  modelInfo,
  translate,
}: {
  modelInfo: Model;
  translate: Translate;
}) {
  const [isCopied, setIsCopied] = useState(false);
  const json = JSON.stringify(modelInfo, null, 2);
  const copyJson = () => {
    navigator.clipboard.writeText(json);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  return (
    <Stack mt="2" position="relative">
      <Button
        data-element-id="models-detail-copy-json-button"
        onClick={copyJson}
        position="absolute"
        edge="top2"
        end="2"
        aria-label={translate({ id: "kjMqSj" /* Copy JSON */ })}
      >
        {isCopied ? (
          <ClipboardCheckIcon size="5" className="text-green-600 dark:text-green-500" />
        ) : (
          <ClipboardIcon size="5" />
        )}
      </Button>
      <ModelJsonView>{json}</ModelJsonView>
    </Stack>
  );
}
