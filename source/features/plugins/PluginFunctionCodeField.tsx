import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { Trans, useLingui } from "@lingui/react";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginFunctionCodeFieldProps {
  links: any;
  disabled: boolean;
  code: string;
  setCode: Dispatch<SetStateAction<string>>;
  networkAccess: any;
  setNetworkAccess: (checked: boolean) => void;
}

export function PluginFunctionCodeField({
  links,
  disabled,
  code,
  setCode,
  networkAccess,
  setNetworkAccess,
}: PluginFunctionCodeFieldProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-2">
      <FieldHeading
        label={
          <>
            <Trans id="JavaScript Code Implementation" />
            {" *"}
          </>
        }
        hint={
          <Trans
            id="The code that will be executed when the function is called. Must be a valid JavaScript code. <0>Learn how the code is executed here.</0>"
            components={{
              0: (
                <InlineLink
                  data-element-id="plugins-function-code-docs-link"
                  href={links?.pluginsDocs || "/plugins-docs"}
                  target="_blank"
                  rel="noreferrer"
                />
              ),
            }}
          />
        }
      />
      <StyledTextarea
        dir="ltr"
        data-element-id="plugins-function-code-textarea"
        disabled={disabled}
        placeholder={translate("Add your JS code here...")}
        autoComplete="off"
        rows={5}
        value={code}
        onChange={(event) => setCode(event.target.value)}
      />
      <LabeledCheckbox
        data-element-id="plugins-function-network-access-checkbox"
        checked={networkAccess !== false}
        onChange={(event) => setNetworkAccess(event.target.checked)}
        disabled={disabled}
        labelClassName="text-sm"
        label={<Trans id="Allow network access" />}
        description={<Trans id="When disabled, the sandbox restricts network access." />}
      />
    </div>
  );
}
