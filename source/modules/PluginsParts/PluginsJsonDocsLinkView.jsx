import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LinguiReact, ChatRuntimeContextApi, PluginImportAndValidationApi, AccountFormStylesApi, ThemedButtonApi, StyledTextareaApi, LabeledCheckboxApi } from "../Plugins.jsx";
import * as React from "react";
import { PluginsGithubImportFormView } from "./PluginsGithubImportFormView.jsx";
import { PluginsActionVariablesDocsLinkView } from "./PluginsActionVariablesDocsLinkView.jsx";
export function PluginsJsonDocsLinkView({
  value,
  setValue,
  error,
  setError,
  testFunction,
  extraHTTPActionVariables
}) {
  let {
      _: u
    } = (0, LinguiReact.z)(),
    {
      serverHostConfig
    } = (0, ChatRuntimeContextApi.s)() || {},
    [p, g] = (0, React.useState)(false),
    [httpAction, setHttpAction] = (0, React.useState)(null),
    b = (0, React.useMemo)(() => /"implementationType":\s*"http"/g.test(value), [value]),
    [variables, setVariables] = (0, React.useState)([]);
  (0, React.useEffect)(() => {
    if (b && p) try {
      let t = JSON.parse(value);
      setError(""), setHttpAction(t.httpAction), setVariables([...(0, PluginImportAndValidationApi.parsedVariablesFromSpec)(t.openaiSpec, t.userSettings), ...extraHTTPActionVariables]);
    } catch (e) {
      setError(u({
        id: "JGKNhD"
      }));
    }
  }, [value, b, p]);
  let [C, S] = (0, React.useState)(false);
  return <div className={"w-full"}>
      {[<div>
          {<div className={AccountFormStylesApi.k}>
              {<LinguiReact.O id={"VYIIuD"} components={{
          0: <a data-element-id={"plugins-json-docs-link"} target={"_blank"} rel={"noreferrer"} className={AccountFormStylesApi.Y} href={serverHostConfig?.links?.sharePluginsViaGithub || "/guides/share-plugins-via-github"} />
        }} />}
            </div>}
        </div>, <div className={"mt-4"}>
          {[<ThemedButton data-element-id={"plugins-json-github-import-button"} theme={"light-slate"} onClick={() => {
        S(e => !e);
      }}>
              {<span>{<LinguiReact.O id={"dSVyu4"} />}</span>}
            </ThemedButton>, C ? <PluginsGithubImportFormView onSuccess={e => {
        setValue(JSON.stringify(e, null, 4)), S(false);
      }} /> : null]}
        </div>, <div className={"mt-4"}>
          {<StyledTextarea dir={"ltr"} data-element-id={"plugins-json-textarea"} value={value} onChange={e => setValue(e.target.value)} name={"json-file"} id={"json-file"} className={"font-mono min-h-[700px]"} placeholder={u({
        id: "rcutoA"
      })} rows={10} />}
        </div>, b ? <div className={"mt-4"}>
            {<LabeledCheckbox data-element-id={"plugins-json-test-http-action-checkbox"} label={u({
        id: "KCpMQB"
      })} labelClassName={"text-sm"} checked={p} onChange={e => {
        let checked = e.target.checked;
        checked || (setError(false), setHttpAction(void 0)), g(checked);
      }} />}
          </div> : null, b && p && httpAction && !error ? <div className={"mt-4"}>
            {<PluginsActionVariablesDocsLinkView hideDetails={true} readOnly={true} httpAction={httpAction} onFieldChange={() => {}} testFunction={testFunction} variables={variables} />}
          </div> : null]}
    </div>;
}
