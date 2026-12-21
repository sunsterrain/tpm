import { PrefixedSelect } from "../../ui/PrefixedSelect.jsx";
import { ThemedBadge } from "../../ui/ThemedBadge.jsx";
import { StyledTextarea } from "../../ui/StyledTextarea.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { AccountFormStylesApi, LinguiReact, TabBarApi, ChevronRightIconApi, StyledTextInputApi, PluginIconApi, ImageUploaderApi, ChatUtilitiesApi, StyledTextareaApi, ThemedBadgeApi, PrefixedSelectApi, PluginsPermissionCheckboxView, DynamicContextEndpointEditorApi, ChatStorageSection13 } from "../../Plugins.jsx";
import { ParserOverridingErrorMessageView } from "../ParserOverridingErrorMessageView.jsx";
import { PluginsOauthDocsLinkView } from "../PluginsOauthDocsLinkView.jsx";
import { PluginFunctions } from "../PluginFunctions.jsx";
import { PluginsJsonDocsLinkView } from "../PluginsJsonDocsLinkView.jsx";
export function renderPluginsEditorModeTab({
  isSystemPlugin,
  plugin,
  G,
  q,
  V,
  loading,
  readOnly,
  U,
  ex,
  ep,
  eh,
  eg,
  ef,
  ej,
  eb,
  links,
  ev,
  D,
  ey,
  eN,
  oauthConfig,
  setOauthConfig,
  setSharedOAuthConnectionID,
  sharedOAuthConnectionID,
  sharedOAuthConnections,
  isAdmin,
  showTypingMindCustomAds,
  permissions,
  setPermissions,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  ez,
  eM,
  eD,
  eA,
  Q,
  X,
  eE,
  eL,
  eI,
  error,
  setError,
  extraHTTPActionVariables
}) {
  return <div className={"space-y-6"}>
              {[isSystemPlugin ? <div className={AccountFormStylesApi.E}>{<LinguiReact.O id={"aLYsEA"} />}</div> : null, plugin.system ? null : <TabBar data-element-id={"plugins-editor-mode-tab"} tabList={G} selectedTab={G.find(e => e.id === q)} setSelectedTab={e => V(e.id)} disabled={loading} />, "manually" === q ? <div className={"space-y-4"}>
                    {[<div className={"antialiased flex flex-col gap-1"}>
                        {[<p className={"px-2 text-sm font-semibold text-slate-500"}>
                            {<LinguiReact.O id={"a-arkZ"} />}
                          </p>, <details data-element-id={"plugins-editor-section-item"} data-element-key={"name-description"} open={true} className={"group no-marker"}>
                            {[<summary data-element-id={"plugins-editor-section-toggle-button"} className={"cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"}>
                                {[<ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"} />, <span>{<LinguiReact.O id={"vDh3Tu"} />}</span>]}
                              </summary>, <div className={"ps-7 pe-2 pt-2 pb-2 space-y-4"}>
                                {[<div className={"space-y-2"}>
                                    {[<div className={"flex flex-wrap items-baseline gap-x-2"}>
                                        {[<label htmlFor={"plugin-name"} className={AccountFormStylesApi.P}>
                                            {[<LinguiReact.O id={"OQiR6L"} />, " *"]}
                                          </label>, <span className={AccountFormStylesApi.k}>
                                            {["(", <LinguiReact.O id={"Cq1WP6"} />, ")"]}
                                          </span>]}
                                      </div>, <StyledTextInput data-element-id={"plugins-editor-name-input"} id={"plugin-name"} disabled={loading || readOnly} placeholder={U({
                id: "LnnVIT"
              })} autoComplete={"off"} value={ex} onChange={e => ep(e.target.value)} />]}
                                  </div>, <div className={"flex items-start gap-4"}>
                                    {[<div className={"w-[72px] h-[72px] shrink-0 rounded-xl bg-slate-100 dark:bg-white/10 overflow-hidden flex items-center justify-center text-slate-400"}>
                                        {eh ? <img src={eh} alt={U({
                  id: "yWuxBW"
                })} className={"w-full h-full object-cover"} /> : <PluginIconApi.f size={"medium"} />}
                                      </div>, <div className={"min-w-0 flex-1 space-y-2"}>
                                        {[<div className={"flex flex-wrap items-baseline gap-x-2"}>
                                            {[<label htmlFor={"plugin-icon-url"} className={AccountFormStylesApi.P}>
                                                {<LinguiReact.O id={"bd1Kuw"} />}
                                              </label>, <span className={AccountFormStylesApi.k}>
                                                {<LinguiReact.O id={"aBx50I"} />}
                                              </span>]}
                                          </div>, <div className={"flex flex-col sm:flex-row sm:items-center gap-2"}>
                                            {[<StyledTextInput data-element-id={"plugins-editor-icon-url-input"} id={"plugin-icon-url"} disabled={loading || readOnly} placeholder={U({
                    id: "0X8rUE"
                  })} autoComplete={"off"} value={eh} onChange={e => eg(e.target.value)} />, <ImageUploaderApi.f onUploaded={eg} disabled={loading || readOnly} />]}
                                          </div>]}
                                      </div>]}
                                  </div>, <div className={"space-y-2"}>
                                    {[<div>
                                        {[<div className={"flex flex-wrap items-baseline gap-x-2"}>
                                            {[<label htmlFor={"plugin-overview"} className={AccountFormStylesApi.P}>
                                                {<LinguiReact.O id={"6_dCYd"} />}
                                              </label>, <span className={AccountFormStylesApi.k}>
                                                {<LinguiReact.O id={"qz2cv8"} />}
                                              </span>]}
                                          </div>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                                            {<LinguiReact.O id={"i5udnt"} />}
                                          </div>]}
                                      </div>, <StyledTextarea data-element-id={"plugins-editor-overview-textarea"} id={"plugin-overview"} disabled={loading || readOnly} placeholder={U({
                id: "F1uW_d"
              })} autoComplete={"off"} value={ef} onChange={e => ej(e.target.value)} rows={5} />]}
                                  </div>]}
                              </div>]}
                          </details>]}
                      </div>, <span className={"block h-px w-full bg-slate-200 dark:bg-white/10"} />, <div className={"antialiased flex flex-col gap-1"}>
                        {[<p className={"px-2 text-sm font-semibold text-slate-500"}>
                            {<LinguiReact.O id={"tEYN0-"} />}
                          </p>, <details data-element-id={"plugins-editor-section-item"} data-element-key={"user-settings"} className={"group no-marker"}>
                            {[<summary data-element-id={"plugins-editor-section-toggle-button"} className={"cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"}>
                                {[<ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"} />, <span>{<LinguiReact.O id={"lcDO4m"} />}</span>, <ThemedBadge theme={"default-light"} className={"ms-1 dark:bg-white/10 dark:text-white"}>
                                    {(0, ChatUtilitiesApi.tryParseJson)(eb)?.length ? <LinguiReact.O id={"OgxyfT"} values={{
                0: (0, ChatUtilitiesApi.tryParseJson)(eb).length
              }} /> : U({
                id: "EdQY6l"
              })}
                                  </ThemedBadge>]}
                              </summary>, <div className={"ps-7 pe-2 pt-2 pb-2 space-y-4"}>
                                {[<div className={AccountFormStylesApi.k}>
                                    {<LinguiReact.O id={"ikLQLQ"} components={{
                0: <a data-element-id={"plugins-editor-user-settings-docs-link"} className={AccountFormStylesApi.Y} href={links?.pluginsDocs || "/plugins-docs"} target={"_blank"} rel={"noreferrer"} />
              }} />}
                                  </div>, <div>
                                    {[<button data-element-id={"plugins-editor-fill-example-settings-button"} type={"button"} onClick={() => {
                (!eb?.trim() || window.confirm(U({
                  id: "QhTPx2"
                }))) && ev(JSON.stringify(ChatUtilitiesApi.Ev, null, 2));
              }} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "ms-auto flex items-end mb-2")} disabled={loading || readOnly}>
                                        {<LinguiReact.O id={"GSpCHF"} />}
                                      </button>, <StyledTextarea data-element-id={"plugins-editor-user-settings-textarea"} id={"plugin-user-settings"} disabled={loading || readOnly} placeholder={U({
                id: "Yj2_Tk"
              })} autoComplete={"off"} rows={5} value={eb} onChange={e => ev(e.target.value)} />, <ParserOverridingErrorMessageView value={eb} parser={e => (0, ChatUtilitiesApi.eN)(JSON.parse(e))} />]}
                                  </div>]}
                              </div>]}
                          </details>, <details data-element-id={"plugins-editor-section-item"} data-element-key={"authentication"} className={"group no-marker"}>
                            {[<summary data-element-id={"plugins-editor-section-toggle-button"} className={"cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"}>
                                {[<ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"} />, <span>{<LinguiReact.O id={"P8fBlG"} />}</span>, <ThemedBadge theme={"default-light"} className={"ms-1 dark:bg-white/10 dark:text-white"}>
                                    {D.find(e => e.value === ey)?.label || U({
                id: "EdQY6l"
              })}
                                  </ThemedBadge>]}
                              </summary>, <div className={"ps-7 pe-2 pt-2 pb-2 space-y-4"}>
                                {[<PrefixedSelect data-element-id={"plugins-editor-auth-type-select"} value={ey} onChange={e => eN(e.target.value)} disabled={loading || readOnly} options={D} />, "AUTH_TYPE_NONE" === ey ? null : <div className={"ms-1.5 border-s border-slate-200 ps-4 dark:border-white/10"}>
                                      {"AUTH_TYPE_OAUTH" === ey ? <div className={"space-y-2"}>
                                          {[<div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                                              {<LinguiReact.O id={"p_gs19"} />}
                                            </div>, <PluginsOauthDocsLinkView links={links} oauthConfig={oauthConfig} onUpdated={(e, t) => {
                  setOauthConfig(e), setSharedOAuthConnectionID(t);
                }} sharedOAuthConnectionID={sharedOAuthConnectionID} sharedOAuthConnections={sharedOAuthConnections} isAdmin={isAdmin} />]}
                                        </div> : "AUTH_TYPE_API_KEY" === ey ? <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.E, "space-y-2")}>
                                          {[<div className={"font-semibold"}>
                                              {<LinguiReact.O id={"CcJuiO"} />}
                                            </div>, <div>
                                              {[<LinguiReact.O id={"ELgLcF"} components={{
                    0: <b />,
                    1: <b />,
                    2: <a data-element-id={"plugins-editor-api-key-docs-link"} className={AccountFormStylesApi.Y} target={"_blank"} rel={"noreferrer"} href={"https://docs.typingmind.com/plugins/build-a-typingmind-plugin#0e3d2ca8c78f4b62b1a8504957bbb268"} />
                  }} />, " ", showTypingMindCustomAds ? <span>
                                                    {<LinguiReact.O id={"C15I8F"} components={{
                      0: <a data-element-id={"plugins-editor-teams-link"} href={"https://custom.typingmind.com/?utm_source=plugin_oauth"} className={AccountFormStylesApi.Y} target={"_blank"} rel={"noreferrer"} />,
                      1: <a data-element-id={"plugins-editor-oauth-docs-link"} className={AccountFormStylesApi.Y} target={"_blank"} rel={"noreferrer"} href={"https://docs.typingmind.com/plugins/build-a-typingmind-plugin#0e3d2ca8c78f4b62b1a8504957bbb268"} />
                    }} />}
                                                  </span> : null]}
                                            </div>]}
                                        </div> : null}
                                    </div>]}
                              </div>]}
                          </details>, <details data-element-id={"plugins-editor-section-item"} data-element-key={"permissions"} className={"group no-marker"}>
                            {[<summary data-element-id={"plugins-editor-section-toggle-button"} className={"cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"}>
                                {[<ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"} />, <span>{<LinguiReact.O id={"9cDpsw"} />}</span>, <ThemedBadge theme={"default-light"} className={"ms-1 dark:bg-white/10 dark:text-white"}>
                                    {permissions.length ? <LinguiReact.O id={"dB_Iw4"} values={{
                0: permissions.length
              }} /> : U({
                id: "EdQY6l"
              })}
                                  </ThemedBadge>]}
                              </summary>, <div className={"ps-7 pe-2 pt-2 pb-2 space-y-4"}>
                                {[<div className={AccountFormStylesApi.k}>
                                    {<LinguiReact.O id={"iYKV2o"} />}
                                  </div>, <PluginsPermissionCheckboxView permissions={permissions} setPermissions={setPermissions} disabled={loading || readOnly} />]}
                              </div>]}
                          </details>]}
                      </div>, <span className={"block h-px w-full bg-slate-200 dark:bg-white/10"} />, <div className={"antialiased flex flex-col gap-1"}>
                        {[<p className={"px-2 text-sm font-semibold text-slate-500"}>
                            {<LinguiReact.O id={"TwnPwd"} />}
                          </p>, <details data-element-id={"plugins-editor-section-item"} data-element-key={"context"} className={"group no-marker"}>
                            {[<summary data-element-id={"plugins-editor-section-toggle-button"} className={"cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"}>
                                {[<ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"} />, <span>{<LinguiReact.O id={"M73whl"} />}</span>, <ThemedBadge theme={"default-light"} className={"ms-1 dark:bg-white/10 dark:text-white"}>
                                    {dynamicContextEndpoints.length ? <LinguiReact.O id={"6ki7F2"} values={{
                0: dynamicContextEndpoints.length
              }} /> : U({
                id: "EdQY6l"
              })}
                                  </ThemedBadge>]}
                              </summary>, <div className={"ps-7 pe-2 pt-2 pb-2 space-y-4"}>
                                {[<div className={AccountFormStylesApi.k}>
                                    {<LinguiReact.O id={"ChOctX"} />}
                                  </div>, <DynamicContextEndpointEditorApi.f showTips={false} defaultSource={"static"} dynamicContextEndpoints={dynamicContextEndpoints} setDynamicContextEndpoints={setDynamicContextEndpoints} hasCharacterIDVariable={false} disabled={loading || readOnly} additionalVariables={ez} />]}
                              </div>]}
                          </details>, <details data-element-id={"plugins-editor-section-item"} data-element-key={"functions"} className={"group no-marker"}>
                            {[<summary data-element-id={"plugins-editor-section-toggle-button"} className={"cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"}>
                                {[<ChevronRightIcon className={"w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"} />, <span>{<LinguiReact.O id={"xbRJgw"} />}</span>, <ThemedBadge theme={"default-light"} className={"ms-1 dark:bg-white/10 dark:text-white"}>
                                    {<LinguiReact.O id={"EXq5NQ"} values={{
                0: eM.length
              }} />}
                                  </ThemedBadge>]}
                              </summary>, <div className={"ps-7 pe-2 pt-2 pb-2 space-y-4"}>
                                {[<div className={AccountFormStylesApi.k}>
                                    {<LinguiReact.O id={"2xo_Qy"} />}
                                  </div>, <div className={"space-y-4"}>
                                    {eM.map(e => <PluginFunctions pluginFunction={e} disabled={loading || readOnly} availableVariables={ez} links={links} runTestHttpAction={eD} defaultExpanded={e.id === eA} onChange={t => {
                "LEGACY_DEFAULT_FUNCTION" !== e.id || Q.find(e => "LEGACY_DEFAULT_FUNCTION" === e.id) ? X(e => e.map(e => e.id === t.id ? t : e)) : X(e => [...e, t]);
              }} onDelete={() => {
                X(t => t.filter(t => t.id !== e.id));
              }} showDeleteButton={eM.length > 1 && !readOnly} key={e.id} />)}
                                  </div>, <button data-element-id={"plugins-editor-add-function-button"} type={"button"} onClick={() => {
              let e = (0, ChatUtilitiesApi.iB)();
              eE(e.id), X(t => [...t, e]);
            }} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "inline-flex items-center gap-1.5")} disabled={loading || readOnly}>
                                    {[<ChatStorageSection13.f className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"BNsYjM"} />}</span>]}
                                  </button>]}
                              </div>]}
                          </details>]}
                      </div>]}
                  </div> : "json" === q ? <PluginsJsonDocsLinkView value={eL} setValue={eI} error={error} setError={setError} extraHTTPActionVariables={extraHTTPActionVariables} testFunction={eD} /> : <div>{<LinguiReact.O id={"DuNZOe"} />}</div>]}
            </div>;
}
