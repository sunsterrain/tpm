import { useState } from "react";
import { ClipboardCheckIcon } from "../../shared/icons/ClipboardCheckIcon.jsx";
import { ClipboardIcon } from "../../shared/icons/ClipboardIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ModelJsonView } from "./ModelDetailsCardElements.jsx";

// The model's full definition as JSON, with a copy button.
export function ModelJson({ modelInfo, translate }) {
  const [isCopied, setIsCopied] = useState(false);
  const json = JSON.stringify(modelInfo, null, 2);
  const copyJson = () => {
    navigator.clipboard.writeText(json);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  return (
    <Stack mt="2" position="relative">
      <button
        data-element-id="models-detail-copy-json-button"
        onClick={copyJson}
        className="absolute top-2 end-2"
        aria-label={translate({ id: "kjMqSj" /* Copy JSON */ })}
      >
        {isCopied ? (
          <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
        ) : (
          <ClipboardIcon className="w-5 h-5" />
        )}
      </button>
      <ModelJsonView>{json}</ModelJsonView>
    </Stack>
  );
}
