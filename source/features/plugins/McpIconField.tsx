import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { ImageUploader } from "../attachments/ImageUploader.tsx";
import { useLingui, Trans } from "@lingui/react";

import { RemoveTextButton } from "../../shared/ui/buttons/RemoveTextButton.tsx";

interface McpIconFieldProps {
  iconURL: string;
  setIconURL: Dispatch<SetStateAction<string>>;
  disabled: boolean;
}

/** The connection's icon: preview, upload and remove. */
export function McpIconField({ iconURL, setIconURL, disabled }: McpIconFieldProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center flex-row gap-2">
      <div className="flex items-center gap-4">
        {iconURL ? (
          <img
            className="w-14 h-14 rounded-lg object-cover border border-slate-900/20 dark:border-white/20"
            src={iconURL}
            alt={translate("Connection icon")}
          />
        ) : (
          <McpIconLabel>
            <Trans id="Icon" />
          </McpIconLabel>
        )}
        <ImageUploader onUploaded={setIconURL} onLoadingStateChanged={() => {}} />
        {iconURL && (
          <RemoveTextButton
            data-element-id="mcp-new-icon-remove-button"
            type="button"
            onClick={() => setIconURL("")}
            disabled={disabled}
          >
            <Trans id="Remove" />
          </RemoveTextButton>
        )}
      </div>
    </div>
  );
}

function McpIconLabel(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-600 dark:text-slate-400 p-4 rounded-lg text-sm border border-dashed border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}
