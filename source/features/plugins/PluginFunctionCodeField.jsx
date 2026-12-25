import { Stack } from "../../shared/ui/Stack.jsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.jsx";
import { Trans, useLingui } from "@lingui/react";
import { InlineLink } from "../../shared/ui/InlineLink.jsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";

export function PluginFunctionCodeField({
  links,
  disabled,
  code,
  setCode,
  networkAccess,
  setNetworkAccess,
}) {
  const { _: translate } = useLingui();
  return (
    <Stack space="2">
      <FieldHeading
        label={
          <>
            <Trans id="uIjGvG" /* JavaScript Code Implementation */ />
            {" *"}
          </>
        }
        hint={
          <Trans
            id="LKCY1R"
            /* The code that will be executed when the function is called. Must be a valid JavaScript cod... */ components={{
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
        placeholder={translate({
          id: "YoxD8i" /* Add your JS code here... */,
        })}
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
        label={<Trans id="F-nyPd" /* Allow network access */ />}
        description={
          <Trans id="_2Dnct" /* When disabled, the sandbox restricts network access. */ />
        }
      />
    </Stack>
  );
}
