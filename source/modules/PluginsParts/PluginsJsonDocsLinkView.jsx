import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../Plugins.jsx";
import {
  MUTED_TEXT_CLASS,
  INLINE_LINK_CLASS,
} from "../ui/AccountFormStyles.jsx";
import PluginImportAndValidation from "../plugins/PluginImportAndValidation.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { PluginsGithubImportFormView } from "./PluginsGithubImportFormView.jsx";
import { PluginsActionVariablesDocsLinkView } from "./PluginsActionVariablesDocsLinkView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function PluginsJsonDocsLinkView({
  value,
  setValue,
  error,
  setError,
  testFunction,
  extraHTTPActionVariables,
}) {
  let { _: _ } = useLingui(),
    { serverHostConfig } = useChatRuntimeContext() || {},
    [isChecked, setIsChecked] = React.useState(false),
    [httpAction, setHttpAction] = React.useState(null),
    value2 = React.useMemo(
      () => /"implementationType":\s*"http"/g.test(value),
      [value],
    ),
    [variables, setVariables] = React.useState([]);
  React.useEffect(() => {
    if (value2 && isChecked)
      try {
        let parsed = JSON.parse(value);
        setError("");
        setHttpAction(parsed.httpAction);
        setVariables([
          ...(0, PluginImportAndValidation.parsedVariablesFromSpec)(
            parsed.openaiSpec,
            parsed.userSettings,
          ),
          ...extraHTTPActionVariables,
        ]);
      } catch (error2) {
        setError(
          _({
            id: "JGKNhD",
          }),
        );
      }
  }, [value, value2, isChecked]);
  let [flag, setFlag] = React.useState(false);
  return (
    <Stack fullWidth>
      <div>
        <div className={MUTED_TEXT_CLASS}>
          <Trans
            id="VYIIuD"
            components={{
              0: (
                <a
                  data-element-id="plugins-json-docs-link"
                  target="_blank"
                  rel="noreferrer"
                  className={INLINE_LINK_CLASS}
                  href={
                    serverHostConfig?.links?.sharePluginsViaGithub ||
                    "/guides/share-plugins-via-github"
                  }
                />
              ),
            }}
          />
        </div>
      </div>
      <div className="mt-4">
        <ThemedButton
          data-element-id="plugins-json-github-import-button"
          theme="light-slate"
          onClick={() => {
            setFlag((previousFlag) => !previousFlag);
          }}
        >
          <span>
            <Trans id="dSVyu4" />
          </span>
        </ThemedButton>
        {flag ? (
          <PluginsGithubImportFormView
            onSuccess={(event) => {
              setValue(JSON.stringify(event, null, 4));
              setFlag(false);
            }}
          />
        ) : null}
      </div>
      <div className="mt-4">
        <StyledTextarea
          dir="ltr"
          data-element-id="plugins-json-textarea"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          name="json-file"
          id="json-file"
          className="font-mono min-h-[700px]"
          placeholder={_({
            id: "rcutoA",
          })}
          rows={10}
        />
      </div>
      {value2 ? (
        <div className="mt-4">
          <LabeledCheckbox
            data-element-id="plugins-json-test-http-action-checkbox"
            label={_({
              id: "KCpMQB",
            })}
            labelClassName="text-sm"
            checked={isChecked}
            onChange={(event) => {
              let checked = event.target.checked;
              if (!checked) {
                setError(false);
                setHttpAction(void 0);
              }
              setIsChecked(checked);
            }}
          />
        </div>
      ) : null}
      {value2 && isChecked && httpAction && !error ? (
        <div className="mt-4">
          <PluginsActionVariablesDocsLinkView
            hideDetails={true}
            readOnly={true}
            httpAction={httpAction}
            onFieldChange={() => {}}
            testFunction={testFunction}
            variables={variables}
          />
        </div>
      ) : null}
    </Stack>
  );
}
