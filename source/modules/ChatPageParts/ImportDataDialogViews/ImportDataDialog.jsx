import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LazyRenderContainer } from "../../ui/LazyRenderContainer.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { AlertCircleIcon } from "../../icons/AlertCircleIcon.jsx";
import { SidebarIconButton } from "../../ui/SidebarIconButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { DialogApi, ImageUploaderSection1, Translation, cc, LoadingSpinnerApi, cm, SidebarIconButtonApi, ch, AlertCircleIconApi, WarningTriangleIconApi, Locale, LazyRenderContainerApi, Highlight, ThemedButtonApi, cu } from "../../ChatPage.jsx";
export function renderImportDataDialog({
  open,
  setOpen,
  ev,
  ec,
  ex,
  er,
  eo,
  i18n,
  data,
  em,
  eb,
  ej,
  ef
}) {
  return <DialogApi.f data-element-id={"import-data-dialog"} wide={true} open={open} setOpen={setOpen} showCloseButton={false} delayMount={true}>
      {[<div className={"flex items-center gap-3"}>
          {[<div className={"flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"}>
              {<ImageUploaderSection1.f className={"w-5 h-5"} aria-hidden={"true"} />}
            </div>, <div className={"min-w-0"}>
              {[<h2 className={"text-lg font-semibold text-slate-900 dark:text-white"}>
                  {<Translation.O id={"FhMhTR"} />}
                </h2>, ev ? <p className={"text-sm text-slate-500 dark:text-slate-400"}>
                    {<Translation.O id={"AmBtT_"} />}
                  </p> : null]}
            </div>]}
        </div>, <div className={"mt-5 space-y-5"}>
          {[ec === cc && ex ? <div className={"flex justify-center py-6"}>{<LoadingSpinner />}</div> : null, (() => {
        if (!er) return null;
        let _Viewe4 = null,
          t = "";
        return ec === cm ? (_Viewe4 = SidebarIconButton, t = "text-green-600 dark:text-green-400") : ec === ch && (_Viewe4 = AlertCircleIcon, t = "text-red-600 dark:text-red-400"), <div className={"flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300"}>
                    {[_Viewe4 ? <_Viewe4 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${t}`} aria-hidden={"true"} /> : null, <p className={"min-w-0 break-words"}>{er}</p>]}
                  </div>;
      })(), ev ? <ul className={"grid grid-cols-2 sm:grid-cols-3 gap-2"}>
                {eo.map(e => {
          let _Viewt4 = e.icon;
          return <li className={"flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-white/5 p-3 min-w-0"} key={e.key}>
                      {[<_Viewt4 className={"w-5 h-5 flex-shrink-0 text-slate-500 dark:text-slate-400"} aria-hidden={"true"} />, <div className={"min-w-0"}>
                          {[<div className={"text-base font-semibold tabular-nums text-slate-900 dark:text-white"}>
                              {e.count.toLocaleString(i18n.locale)}
                            </div>, <div className={"text-xs text-slate-500 dark:text-slate-400 truncate"}>
                              {e.label}
                            </div>]}
                        </div>]}
                    </li>;
        })}
              </ul> : null, ev ? <div role={"note"} className={"flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"}>
                {[<WarningTriangleIcon className={"w-4 h-4 flex-shrink-0"} aria-hidden={"true"} />, <p>{<Translation.O id={"t6puwr"} />}</p>]}
              </div> : null, data?.fail?.length > 0 && em && <details data-element-id={"import-data-skipped-chats-panel"} className={"!mt-4"}>
                {[<summary data-element-id={"import-data-skipped-chats-toggle-button"} className={"text-center hover:underline cursor-pointer"}>
                    {<Translation.O id={"Ada8m-"} values={{
            0: data?.fail?.length
          }} />}
                  </summary>, <div className={"mt-4 space-y-4 w-full"}>
                    {data?.fail.map((e, t) => <details data-element-id={"import-data-skipped-chat-item"} data-element-key={e.id} className={""} key={e.id}>
                        {[<summary data-element-id={"import-data-skipped-chat-toggle-button"} className={"max-w-[300px] mx-auto  hover:underline cursor-pointer"}>
                            {e.title || e.id || Locale.f._({
                id: "e43Ana"
              })}
                          </summary>, <LazyRenderContainer minHeight={200} className={"mt-1"}>
                            {<div>
                                {<Highlight.U language={"json"} className={"h-[200px] overflow-auto"}>
                                    {JSON.stringify(e, null, 2)}
                                  </Highlight.U>}
                              </div>}
                          </LazyRenderContainer>]}
                      </details>)}
                  </div>]}
              </details>, (() => {
        switch (ec) {
          case cm:
            return <div className={eb}>
                      {<ThemedButton data-element-id={"import-data-done-button"} theme={"slate"} className={ej} disabled={ex} onClick={() => {
                window.location.reload(), setOpen(false);
              }}>
                          {<Translation.O id={"zga9sT"} />}
                        </ThemedButton>}
                    </div>;
          case ch:
            return <div className={eb}>
                      {<ThemedButton data-element-id={"import-data-close-button"} theme={"slate"} className={ej} disabled={ex} onClick={() => setOpen(false)}>
                          {<Translation.O id={"zga9sT"} />}
                        </ThemedButton>}
                    </div>;
          case cu:
            return <div className={eb}>
                      {[<ThemedButton data-element-id={"import-data-cancel-button"} theme={"transparent"} className={ej} disabled={ex} onClick={() => setOpen(false)}>
                          {<Translation.O id={"dEgA5A"} />}
                        </ThemedButton>, <ThemedButton data-element-id={"import-data-confirm-button"} theme={"slate"} className={ej} disabled={ex} onClick={() => ef()}>
                          {[ex ? <LoadingSpinner width={16} height={16} /> : <ImageUploaderSection1.f width={16} height={16} />, <Translation.O id={"l3s5ri"} />]}
                        </ThemedButton>]}
                    </div>;
          default:
            return null;
        }
      })()]}
        </div>]}
    </DialogApi.f>;
}
