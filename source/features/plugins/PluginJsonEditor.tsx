import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";

import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { PluginsGithubImportForm } from "./PluginsGithubImportForm.tsx";
import { PluginHttpActionEditor } from "./PluginHttpActionEditor.tsx";

import type { HttpAction } from "../../shared/types";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface PluginJsonEditorProps {
  json: string;
  setValue: Dispatch<SetStateAction<string>>;
  error: boolean;
  setError: (value: string | boolean) => void;
  testFunction: (httpActionToTest: HttpAction, testVariables: Record<string, any>) => void;
  extraHTTPActionVariables: any[];
}

export function PluginJsonEditor({
  json,
  setValue,
  error,
  setError,
  testFunction,
  extraHTTPActionVariables,
}: PluginJsonEditorProps) {
  const { _: translate } = useLingui();
  const { serverHostConfig } = useChatRuntimeContext() || {};
  const [showsVisualEditor, setShowsVisualEditor] = useState(false);
  const [httpAction, setHttpAction] = useState<HttpAction | null | undefined>(null);
  const isHTTPPlugin = useMemo(() => /"implementationType":\s*"http"/g.test(json), [json]);
  const [variables, setVariables] = useState<any[]>([]);
  useEffect(() => {
    if (isHTTPPlugin && showsVisualEditor) {
      try {
        const parsed = JSON.parse(json);
        setError("");
        setHttpAction(parsed.httpAction);
        setVariables([
          ...PluginImportAndValidation.parsedVariablesFromSpec(
            parsed.openaiSpec,
            parsed.userSettings,
          ),
          ...extraHTTPActionVariables,
        ]);
      } catch (error) {
        setError(translate("Invalid plugin/HTTP Action JSON"));
      }
    }
  }, [json, isHTTPPlugin, showsVisualEditor]);
  const [showPluginsGithubImportForm, setShowPluginsGithubImportForm] = useState(false);
  return (
    <div className="w-full">
      <div>
        <HelpText as="div">
          <Trans
            id="For quick development and testing of a new plugin. You can also import a plugin from GitHub and modify it before saving it to use. For additional information on the plugin data format and instructions for sharing via GitHub, please refer to <0>this guide</0>."
            components={{
              0: (
                <InlineLink
                  data-element-id="plugins-json-docs-link"
                  target="_blank"
                  rel="noreferrer"
                  href={
                    serverHostConfig?.links?.sharePluginsViaGithub ||
                    "/guides/share-plugins-via-github"
                  }
                />
              ),
            }}
          />
        </HelpText>
      </div>
      <div className="mt-4">
        <ThemedButton
          data-element-id="plugins-json-github-import-button"
          theme="light-slate"
          onClick={() => {
            setShowPluginsGithubImportForm((previousFlag) => !previousFlag);
          }}
        >
          <span>
            <Trans id="Load from GitHub" />
          </span>
        </ThemedButton>
        {showPluginsGithubImportForm ? (
          <PluginsGithubImportForm
            onSuccess={(event) => {
              setValue(JSON.stringify(event, null, 4));
              setShowPluginsGithubImportForm(false);
            }}
          />
        ) : null}
      </div>
      <div className="mt-4">
        <StyledTextarea
          dir="ltr"
          data-element-id="plugins-json-textarea"
          value={json}
          onChange={(event) => setValue(event.target.value)}
          name="json-file"
          id="json-file"
          className="font-mono min-h-[700px]"
          placeholder={translate("Enter your JSON content here")}
          rows={10}
        />
      </div>
      {isHTTPPlugin ? (
        <div className="mt-4">
          <LabeledCheckbox
            data-element-id="plugins-json-test-http-action-checkbox"
            label={translate("Test HTTP Action")}
            labelClassName="text-sm"
            checked={showsVisualEditor}
            onChange={(event) => {
              const checked = event.target.checked;
              if (!checked) {
                setError(false);
                setHttpAction(undefined);
              }
              setShowsVisualEditor(checked);
            }}
          />
        </div>
      ) : null}
      {isHTTPPlugin && showsVisualEditor && httpAction && !error ? (
        <div className="mt-4">
          <PluginHttpActionEditor
            hideDetails={true}
            readOnly={true}
            httpAction={httpAction}
            onFieldChange={() => {}}
            testFunction={testFunction}
            variables={variables}
          />
        </div>
      ) : null}
    </div>
  );
}
