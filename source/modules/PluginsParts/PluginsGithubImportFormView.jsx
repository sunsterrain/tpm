import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LinguiReact, PluginImportAndValidationApi, StyledTextInputApi, ThemedButtonApi, LoadingSpinnerApi, AccountFormStylesApi } from "../Plugins.jsx";
import * as React from "react";
export const PluginsGithubImportFormView = ({
  onSuccess
}) => {
  let {
      _: a
    } = (0, LinguiReact.z)(),
    [l, i] = (0, React.useState)(""),
    [o, c] = (0, React.useState)(""),
    [u, m] = (0, React.useState)(false),
    p = async t => {
      t.preventDefault();
      try {
        c(""), m(true);
        let t = await (0, PluginImportAndValidationApi.fetchPluginFromGithub)(l);
        onSuccess(t);
      } catch (error) {
        console.error(error), c(a({
          id: "e6Mc3R"
        }));
      } finally {
        m(false);
      }
    };
  return <form data-element-id={"plugins-github-import-form"} onSubmit={p} className={"mt-2 space-y-2"}>
      {[<div className={"flex flex-col sm:flex-row sm:items-center gap-2"}>
          {[<StyledTextInput data-element-id={"plugin-url-input"} name={"url"} required={true} pattern={PluginImportAndValidationApi.GITHUB_PLUGIN_REGEX.source} placeholder={a({
        id: "c6C22d"
      })} value={l} onChange={e => i(e.target.value)} disabled={u} />, <ThemedButton type={"submit"} disabled={u} data-element-id={"continue-import-plugin-button"} className={"shrink-0"}>
              {[u ? <LoadingSpinner className={"w-4 h-4"} /> : null, <span>{<LinguiReact.O id={"KhmHXQ"} />}</span>]}
            </ThemedButton>]}
        </div>, o ? <div className={AccountFormStylesApi.w}>{o}</div> : null]}
    </form>;
};
