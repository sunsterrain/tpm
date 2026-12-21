import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { LinguiReact, JoinClassNamesApi, AccountFormStylesApi, PrefixedSelectApi, StyledTextInputApi, H, ThemedButtonApi, CheckIconApi, CloseIconApi } from "../Plugins.jsx";
import * as React from "react";
export function PluginsOauthDocsLinkView({
  oauthConfig,
  onUpdated,
  links,
  sharedOAuthConnectionID = null,
  sharedOAuthConnections,
  isAdmin
}) {
  let {
      i18n,
      _: m
    } = (0, LinguiReact.z)(),
    [g, f] = (0, React.useState)(sharedOAuthConnectionID),
    [j, b] = (0, React.useState)(oauthConfig?.scopes || ""),
    [v, w] = (0, React.useState)(oauthConfig?.contentType || "json"),
    [k, y] = (0, React.useState)(oauthConfig?.tokenURL || ""),
    [N, _] = (0, React.useState)(oauthConfig?.authorizationURL || ""),
    [O, C] = (0, React.useState)(oauthConfig?.accessType || "offline"),
    [T, A] = (0, React.useState)(oauthConfig?.prompt || ""),
    E = null === g,
    L = !E,
    I = (0, React.useMemo)(() => {
      null !== g && sharedOAuthConnections?.find(e => e.id === g);
    }, [g, sharedOAuthConnections]);
  return (0, React.useEffect)(() => {
    I ? (b(I.oauthConfig?.scopes || ""), w(I.oauthConfig?.contentType || "json"), y(I.oauthConfig?.tokenURL || ""), _(I.oauthConfig?.authorizationURL || "")) : (b(oauthConfig?.scopes || ""), w(oauthConfig?.contentType || "json"), y(oauthConfig?.tokenURL || ""), _(oauthConfig?.authorizationURL || ""));
  }, [I, oauthConfig]), <div className={(0, JoinClassNames)(AccountFormStylesApi.y, "p-4 space-y-4")}>
        {[sharedOAuthConnections?.length > 0 ? <div className={AccountFormStylesApi.E}>
              {<LinguiReact.O id={"If-9as"} components={{
        0: <b />
      }} />}
            </div> : null, E ? <div className={AccountFormStylesApi.k}>
              {<LinguiReact.O id={"s5AiGM"} components={{
        0: <b />,
        1: <b />,
        2: <a data-element-id={"plugins-oauth-docs-link"} href={links?.pluginsOauthDocs || "https://docs.typingmind.com/plugins/oauth-2.0-authentication-for-plugins"} className={AccountFormStylesApi.Y} target={"_blank"} rel={"noreferrer noopener"} />
      }} />}
            </div> : null, sharedOAuthConnections?.length > 0 ? <div className={"space-y-2"}>
              {[<label className={AccountFormStylesApi.P}>{<LinguiReact.O id={"8rcG6m"} />}</label>, <PrefixedSelect data-element-id={"plugins-oauth-source-select"} value={g || ""} onChange={e => f(e.target.value || null)} options={[{
        value: "",
        label: m({
          id: "Y3v3wr"
        })
      }, ...sharedOAuthConnections.map(e => ({
        value: e.id,
        label: e.title
      }))]} />]}
            </div> : null, <div className={"space-y-4"}>
            {[<label className={"block space-y-2"}>
                {[<span className={"block"}>
                    {[<span className={AccountFormStylesApi.P}>{<LinguiReact.O id={"WyzrCD"} />}</span>, <span className={(0, JoinClassNames)(AccountFormStylesApi.k, "block mt-1")}>
                        {<LinguiReact.O id={"vTNv5F"} />}
                      </span>]}
                  </span>, <StyledTextInput data-element-id={"plugins-oauth-authorization-url-input"} placeholder={"https://example.com/oauth/authorize"} disabled={L} value={N} onChange={e => _(e.target.value)} />]}
              </label>, <label className={"block space-y-2"}>
                {[<span className={"block"}>
                    {[<span className={AccountFormStylesApi.P}>{<LinguiReact.O id={"vWNv6D"} />}</span>, <span className={(0, JoinClassNames)(AccountFormStylesApi.k, "block mt-1")}>
                        {<LinguiReact.O id={"GSIi_s"} />}
                      </span>, isAdmin ? <span className={"block mt-1 text-sm text-amber-700 dark:text-amber-400"}>
                          {<LinguiReact.O id={"b0Xwjp"} components={{
              0: <a data-element-id={"plugins-oauth-debug-logs-link"} href={"/admin/audit-logs?tab=debug"} className={AccountFormStylesApi.Y} target={"_blank"} />
            }} />}
                        </span> : null]}
                  </span>, <StyledTextInput data-element-id={"plugins-oauth-token-url-input"} placeholder={"https://example.com/oauth/token"} disabled={L} value={k} onChange={e => y(e.target.value)} />]}
              </label>, <label className={"block space-y-2"}>
                {[<span className={"block"}>
                    {[<span className={AccountFormStylesApi.P}>{<LinguiReact.O id={"IbYr_u"} />}</span>, <span className={(0, JoinClassNames)(AccountFormStylesApi.k, "block mt-1")}>
                        {<LinguiReact.O id={"O6y01T"} />}
                      </span>]}
                  </span>, <PrefixedSelect data-element-id={"plugins-oauth-content-type-select"} disabled={L} value={v} onChange={e => w(e.target.value)} options={H.map(({
          labelMsg,
          ...t
        }) => ({
          ...t,
          label: labelMsg ? i18n._(labelMsg) : t.label
        }))} />]}
              </label>, <label className={"block space-y-2"}>
                {[<span className={"block"}>
                    {[<span className={AccountFormStylesApi.P}>{<LinguiReact.O id={"N_rFzD"} />}</span>, <span className={(0, JoinClassNames)(AccountFormStylesApi.k, "block mt-1")}>
                        {<LinguiReact.O id={"86dQmw"} />}
                      </span>]}
                  </span>, <StyledTextInput data-element-id={"plugins-oauth-scope-input"} placeholder={"openid email profile"} disabled={L} value={j} onChange={e => b(e.target.value)} />]}
              </label>, <label className={"block space-y-2"}>
                {[<span className={"block"}>
                    {[<span className={AccountFormStylesApi.P}>{<LinguiReact.O id={"eF9mAH"} />}</span>, <span className={(0, JoinClassNames)(AccountFormStylesApi.k, "block mt-1")}>
                        {<LinguiReact.O id={"hFoJs-"} />}
                      </span>]}
                  </span>, <StyledTextInput data-element-id={"plugins-oauth-access-type-input"} placeholder={"offline"} value={O} onChange={e => C(e.target.value)} disabled={L} />]}
              </label>, <label className={"block space-y-2"}>
                {[<span className={"block"}>
                    {[<span className={AccountFormStylesApi.P}>{<LinguiReact.O id={"W9uQXX"} />}</span>, <span className={(0, JoinClassNames)(AccountFormStylesApi.k, "block mt-1")}>
                        {<LinguiReact.O id={"0xdQjs"} />}
                      </span>]}
                  </span>, <StyledTextInput data-element-id={"plugins-oauth-prompt-input"} placeholder={"consent"} value={T} onChange={e => A(e.target.value)} disabled={L} />]}
              </label>]}
          </div>, sharedOAuthConnectionID !== g || E && (j !== oauthConfig?.scopes || v !== oauthConfig?.contentType || k !== oauthConfig?.tokenURL || N !== oauthConfig?.authorizationURL || O !== oauthConfig?.accessType || T !== oauthConfig?.prompt) ? <div className={"flex flex-wrap items-center gap-2"}>
              {[<ThemedButton data-element-id={"plugins-oauth-save-button"} onClick={() => {
        onUpdated({
          scopes: j,
          contentType: v,
          tokenURL: k,
          authorizationURL: N,
          accessType: O,
          prompt: T
        }, g);
      }} type={"submit"} className={"!text-sm"}>
                  {[<CheckIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"tfDRzk"} />}</span>]}
                </ThemedButton>, <ThemedButton data-element-id={"plugins-oauth-discard-button"} theme={"light-slate"} onClick={() => {
        f(sharedOAuthConnectionID), b(oauthConfig?.scopes || ""), w(oauthConfig?.contentType || "json"), y(oauthConfig?.tokenURL || ""), _(oauthConfig?.authorizationURL || ""), A(oauthConfig?.prompt || ""), C(oauthConfig?.accessType || "offline");
      }} type={"submit"} className={"!text-sm"}>
                  {[<CloseIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"3EbjfR"} />}</span>]}
                </ThemedButton>]}
            </div> : null]}
      </div>;
}
