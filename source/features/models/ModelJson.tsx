import { type ComponentProps, useState } from "react";

import { Button } from "../../shared/ui/Button.tsx";
import { ClipboardCheckIcon } from "../../shared/icons/ClipboardCheckIcon.tsx";
import { ClipboardIcon } from "../../shared/icons/ClipboardIcon.tsx";

import type { Model, Translate } from "../../shared/types";

// The model's full definition as JSON, with a copy button.
export function ModelJson({ modelInfo, translate }: { modelInfo: Model; translate: Translate }) {
  const [isCopied, setIsCopied] = useState(false);
  const json = JSON.stringify(modelInfo, null, 2);
  const copyJson = () => {
    navigator.clipboard.writeText(json);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  return (
    <div className="mt-2 relative">
      <Button
        data-element-id="models-detail-copy-json-button"
        onClick={copyJson}
        className="absolute top-2 end-2"
        aria-label={translate("Copy JSON")}
      >
        {isCopied ? (
          <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
        ) : (
          <ClipboardIcon className="w-5 h-5" />
        )}
      </Button>
      <ModelJsonView>{json}</ModelJsonView>
    </div>
  );
}

function ModelJsonView(props: ComponentProps<"pre">) {
  return (
    <pre
      className="bg-slate-900/10 dark:bg-white/10 text-xs rounded-xl p-3 w-full overflow-auto whitespace-pre-wrap"
      {...props}
    />
  );
}
