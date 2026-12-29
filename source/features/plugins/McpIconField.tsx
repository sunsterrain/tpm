import { ImageUploader } from "../attachments/ImageUploader.tsx";
import { useLingui, Trans } from "@lingui/react";

import { Row } from "../../shared/ui/Row.tsx";

import { RemoveTextButton } from "../../shared/ui/buttons/RemoveTextButton.tsx";
import { McpIconLabel, McpIconPreview } from "./McpConnectionFormElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface McpIconFieldProps {
  iconURL: string;
  setIconURL: Dispatch<SetStateAction<string>>;
  disabled: boolean;
}

/** The connection's icon: preview, upload and remove. */
export function McpIconField({ iconURL, setIconURL, disabled }: McpIconFieldProps) {
  const { _: translate } = useLingui();
  return (
    <Row direction="row" gap="2">
      <Row gap="4">
        {iconURL ? (
          <McpIconPreview
            src={iconURL}
            alt={translate({
              id: "pt2SOV" /* Connection icon */,
            })}
          />
        ) : (
          <McpIconLabel>
            <Trans id="wwu18a" /* Icon */ />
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
            <Trans id="t_YqKh" /* Remove */ />
          </RemoveTextButton>
        )}
      </Row>
    </Row>
  );
}
