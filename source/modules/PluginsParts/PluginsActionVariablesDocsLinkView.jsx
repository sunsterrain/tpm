import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { LinguiReact, ApiErrorTranslationsApi, JoinClassNamesApi, AccountFormStylesApi, PrefixedSelectApi, f, StyledTextInputApi, LabeledCheckboxApi, StyledTextareaApi, j, b, ThemedButtonApi, LoadingSpinnerApi, ArrowRightIconApi } from "../Plugins.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function PluginsActionVariablesDocsLinkView({
  onDelete,
  onFieldChange,
  httpAction,
  testFunction,
  variables = [],
  readOnly,
  hideDetails
}) {
  let {
      i18n,
      _
    } = (0, LinguiReact.z)(),
    [O, C] = (0, React.useState)(false),
    [S, P] = (0, React.useState)(null),
    [T, A] = (0, React.useState)(false),
    [E, L] = (0, React.useState)(""),
    I = async () => {
      if (C(true), P(null), E && !function (e) {
        try {
          let t = JSON.parse(e);
          return "object" == typeof t && null !== t && !Array.isArray(t);
        } catch {
          return false;
        }
      }(E)) {
        C(false), P({
          error: _({
            id: "ECmZ6p"
          })
        });
        return;
      }
      try {
        let e = await testFunction(httpAction, E ? JSON.parse(E) : void 0);
        P({
          error: "",
          text: e
        });
      } catch (error) {
        console.log("httpAction error", error), P({
          error: (0, ApiErrorTranslationsApi.f)({
            i18n,
            message: error?.message
          })
        });
      }
      C(false);
    },
    U = e => ["POST", "PUT", "PATCH"].includes(e);
  return <div className={(0, JoinClassNames)(AccountFormStylesApi.y, "p-4 space-y-4")}>
      {[<div className={AccountFormStylesApi.k}>
          {<div>
              {[<LinguiReact.O id={"TJCWpw"} />, ":", " ", variables.length ? variables.map(e => <code className={(0, JoinClassNames)(AccountFormStylesApi.g, "mx-0.5")} key={e}>{`{${e}}`}</code>) : _({
          id: "DzGwzA"
        }), ".", " ", <LinguiReact.O id={"2kRU2j"} />, " ", <a data-element-id={"plugins-action-variables-docs-link"} href={"/plugins-docs"} target={"_blank"} className={AccountFormStylesApi.Y}>
                  {<LinguiReact.O id={"zwWKhA"} />}
                </a>]}
            </div>}
        </div>, hideDetails ? null : <ReactJsxRuntime.Fragment>
            {[<div className={"flex flex-col sm:flex-row items-stretch sm:items-end gap-3"}>
                {[<div className={"shrink-0 w-full sm:w-40 space-y-2"}>
                    {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"bHXYoC"} />}</div>, <PrefixedSelect data-element-id={"plugins-action-method-select"} disabled={O || readOnly} value={httpAction.method} onChange={e => {
            onFieldChange("method", e.target.value), !U(e.target.value) && httpAction.hasBody && onFieldChange("hasBody", false);
          }} options={f} />]}
                  </div>, <div className={"w-full min-w-0 space-y-2"}>
                    {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"T3juzf"} />}</div>, <StyledTextInput data-element-id={"plugins-action-url-input"} dir={"ltr"} placeholder={"https://yourapi.example.com/last-10-tweets.json"} value={httpAction.url} onChange={e => {
            onFieldChange("url", e.target.value);
          }} disabled={O || readOnly} />]}
                  </div>]}
              </div>, <div className={"space-y-4"}>
                {[<div className={"flex flex-wrap items-center gap-x-6 gap-y-2"}>
                    {[<LabeledCheckbox data-element-id={"plugins-action-headers-checkbox"} checked={!!httpAction.hasHeaders} onChange={e => {
            onFieldChange("hasHeaders", e.target.checked);
          }} disabled={O || readOnly} labelClassName={"text-sm"} label={<LinguiReact.O id={"Ghn0ZA"} />} />, U(httpAction.method) ? <LabeledCheckbox data-element-id={"plugins-action-body-checkbox"} checked={!!httpAction.hasBody} onChange={e => {
            onFieldChange("hasBody", e.target.checked);
          }} disabled={O || readOnly} labelClassName={"text-sm"} label={<LinguiReact.O id={"KVJGUP"} />} /> : null, <LabeledCheckbox data-element-id={"plugins-action-post-processing-checkbox"} checked={!!httpAction.hasResultTransform} onChange={e => {
            onFieldChange("hasResultTransform", e.target.checked), e.target.checked && !httpAction.resultTransform && onFieldChange("resultTransform", {
              engine: "jmes",
              expression: ""
            });
          }} disabled={O || readOnly} labelClassName={"text-sm"} label={<LinguiReact.O id={"QGP6it"} />} />]}
                  </div>, httpAction.hasHeaders ? <div className={"space-y-2"}>
                      {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"ArNNAV"} />}</div>, <StyledTextarea data-element-id={"plugins-action-headers-textarea"} placeholder={`{
  "Content-Type": "application/json"
}`} rows={3} value={httpAction.requestHeaders} onChange={e => {
            onFieldChange("requestHeaders", e.target.value);
          }} disabled={O || readOnly} />]}
                    </div> : null, httpAction.hasBody ? <div className={"space-y-2"}>
                      {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"yWOswz"} />}</div>, <StyledTextarea data-element-id={"plugins-action-body-textarea"} placeholder={`{
  "userID": "{userID}"
}`} rows={3} value={httpAction.requestBody} onChange={e => {
            onFieldChange("requestBody", e.target.value);
          }} disabled={O || readOnly} />]}
                    </div> : null, httpAction.hasBody ? <div className={"space-y-2"}>
                      {[<div>
                          {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"dZjnSE"} />}</div>, <div className={(0, JoinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                              {<LinguiReact.O id={"Ffcffi"} />}
                            </div>]}
                        </div>, <PrefixedSelect data-element-id={"plugins-action-body-format-select"} value={httpAction.requestBodyFormat || "json"} onChange={e => {
            onFieldChange("requestBodyFormat", e.target.value);
          }} disabled={O || readOnly} options={j} />]}
                    </div> : null, httpAction.hasResultTransform ? <div className={"space-y-2"}>
                      {[<div>
                          {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"gF9SeK"} />}</div>, <div className={(0, JoinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                              {[<LinguiReact.O id={"EuE1GI"} />, " ", <a data-element-id={"plugins-action-post-processing-docs-link"} className={AccountFormStylesApi.Y} href={"/plugins-docs"} target={"_blank"}>
                                  {<LinguiReact.O id={"zwWKhA"} />}
                                </a>]}
                            </div>]}
                        </div>, <div className={"flex flex-col sm:flex-row items-stretch sm:items-start gap-3"}>
                          {[<div className={"shrink-0 w-full sm:w-64 space-y-2"}>
                              {[<div className={AccountFormStylesApi.P}>
                                  {<LinguiReact.O id={"k-M-xc"} />}
                                </div>, <PrefixedSelect data-element-id={"plugins-action-engine-select"} disabled={O || readOnly} value={httpAction.resultTransform?.engine} onChange={e => {
                onFieldChange("resultTransform", {
                  ...(httpAction.resultTransform || {}),
                  engine: e.target.value
                });
              }} options={b.map(e => ({
                ...e,
                label: i18n._(e.label)
              }))} />]}
                            </div>, httpAction.resultTransform?.engine === "jmes" ? <div className={"w-full min-w-0 space-y-2"}>
                                {[<label className={AccountFormStylesApi.P}>
                                    {<LinguiReact.O id={"JToDwi"} />}
                                  </label>, <StyledTextInput data-element-id={"plugins-action-expression-input"} placeholder={"locations[?state == 'WA'].name | sort(@) | {WashingtonCities: join(', ', @)}"} value={httpAction.resultTransform?.expression} onChange={e => {
                onFieldChange("resultTransform", {
                  ...(httpAction.resultTransform || {}),
                  expression: e.target.value
                });
              }} disabled={O || readOnly} />]}
                              </div> : httpAction.resultTransform?.engine === "handlebars" ? <div className={"w-full min-w-0 space-y-2"}>
                                {[<label className={AccountFormStylesApi.P}>
                                    {<LinguiReact.O id={"lHk6rb"} />}
                                  </label>, <StyledTextarea data-element-id={"plugins-action-template-textarea"} rows={3} placeholder={"<p>{{firstname}} {{lastname}}</p>"} value={httpAction.resultTransform?.templateString} onChange={e => {
                onFieldChange("resultTransform", {
                  ...(httpAction.resultTransform || {}),
                  templateString: e.target.value
                });
              }} disabled={O || readOnly} />]}
                              </div> : null]}
                        </div>]}
                    </div> : null]}
              </div>]}
          </ReactJsxRuntime.Fragment>, T ? <div className={"space-y-2"}>
            {[<div className={AccountFormStylesApi.P}>{<LinguiReact.O id={"cQfI46"} />}</div>, <StyledTextarea data-element-id={"plugins-action-test-variables-textarea"} placeholder={`{
  "userID": "{userID}"
}`} rows={3} value={E} onChange={e => {
        L(e.target.value);
      }} disabled={O} />]}
          </div> : null, <div className={"flex flex-wrap items-center gap-x-4 gap-y-2"}>
          {[<ThemedButton data-element-id={"plugins-action-test-button"} onClick={() => {
        I();
      }} type={"submit"} className={"!text-sm"} disabled={O}>
              {[O ? <LoadingSpinner className={"w-4 h-4"} /> : <ArrowRightIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"md0FZu"} />}</span>]}
            </ThemedButton>, <LabeledCheckbox data-element-id={"plugins-action-add-test-variables-checkbox"} checked={T} onChange={e => {
        A(e.target.checked), e.target.checked && !E && L(JSON.stringify(variables.reduce((e, t) => (e[t] = "test value", e), {}), null, 2));
      }} disabled={O} labelClassName={"text-sm"} label={<LinguiReact.O id={"QfjSf_"} />} />]}
        </div>, S ? <div className={"space-y-2"}>
            {[S.error ? <div className={"text-sm font-semibold text-red-600 dark:text-red-400"}>
                  {<LinguiReact.O id={"sCG3Yu"} />}
                </div> : <ReactJsxRuntime.Fragment>
                  {<div className={"text-sm font-semibold text-green-600 dark:text-green-400"}>
                      {[<LinguiReact.O id={"Wagt7O"} />, " (", <LinguiReact.O id={"IPXOXm"} values={{
            0: S.text?.length || 0
          }} />, ")"]}
                    </div>}
                </ReactJsxRuntime.Fragment>, S.error ? <StyledTextarea data-element-id={"plugins-action-test-result-textarea"} rows={3} value={S?.error} readOnly={true} /> : <StyledTextarea data-element-id={"plugins-action-test-result-textarea"} rows={3} value={S?.text} readOnly={true} />]}
          </div> : null]}
    </div>;
}
