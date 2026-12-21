import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { ChevronUpIcon } from "../../icons/ChevronUpIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ThemedButtonApi, Translation, LoadingSpinnerApi, Locale, CloseIconApi, FillSecondaryfillView6, ow, ChatPageView15, HeadlessuiReact, ChevronUpIconApi, ConfigurableToggleSwitchApi } from "../../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function renderSendControls({
  loading,
  edittingIndex,
  dF,
  oi,
  inert,
  aD,
  aF,
  rL,
  lF,
  l6,
  messages,
  enterToSend,
  setEnterToSend,
  rt,
  rw,
  l3,
  content,
  a_,
  on
}) {
  return <div className={"flex items-center justify-end gap-1"}>
                                            {[loading && -1 === edittingIndex && !dF ? <ThemedButton theme={"red"} size={"compact"} onClick={oi} data-element-id={"stop-button"}>
                                                  {<span>
                                                      {<Translation.O id={"ygCKqB"} />}
                                                    </span>}
                                                </ThemedButton> : null, inert ? <div className={"inline-flex rounded-md items-stretch"}>
                                                  {[<button type={"button"} disabled={true} data-element-id={"send-button"} className={"antialiased inline-flex h-9 items-center justify-center gap-1.5 rounded-s-lg px-3 text-sm font-medium leading-5 text-slate-600 dark:text-slate-300 sm:px-3.5"}>
                                                      {[<LoadingSpinner aria-hidden={"true"} className={"h-4 w-4 shrink-0"} />, <span role={"status"}>
                                                          {[<Translation.O id={"GxkJXS"} />, <span className={"ms-1 tabular-nums"}>
                                                              {[aD, "%"]}
                                                            </span>]}
                                                        </span>]}
                                                    </button>, <button type={"button"} aria-label={Locale.f._({
        id: "dEgA5A"
      })} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
        id: "dEgA5A"
      })} data-element-id={"cancel-pending-send-button"} onClick={() => {
        aF(), requestAnimationFrame(() => rL(true));
      }} className={"antialiased h-9 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 focus-visible:outline-offset-2 transition-colors rounded-s-none !px-0 w-9 aspect-square border-s border-slate-300 text-slate-600 hover:bg-black/5 active:bg-black/10 focus-visible:outline-slate-500 dark:border-neutral-700 dark:text-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15 dark:focus-visible:outline-slate-400"}>
                                                      {<CloseIcon aria-hidden={"true"} className={"h-4 w-4"} />}
                                                    </button>]}
                                                </div> : loading ? dF && -1 === edittingIndex && lF ? <ThemedButton size={"compact"} onClick={l6} disabled={!dF || inert} data-element-id={"send-button"} className={"truncate"}>
                                                    {[<FillSecondaryfillView6 className={"w-4 h-4"} />, <Translation.O id={"b24kPi"} />]}
                                                  </ThemedButton> : null : edittingIndex > -1 || dF ? <div>
                                                  {<div className={"inline-flex rounded-md items-stretch"}>
                                                      {[<ThemedButton size={"compact"} onClick={l6} disabled={!dF || inert} data-element-id={"send-button"} className={ow(-1 === edittingIndex ? "rounded-e-none" : "", "truncate")}>
                                                          {edittingIndex > -1 ? <ReactJsxRuntime.Fragment>
                                                              {"user" === messages[edittingIndex].role ? <span>
                                                                  {[<Translation.O id={"6exX-8"} />, " ", <ChatPageView15>
                                                                      {"↵"}
                                                                    </ChatPageView15>]}
                                                                </span> : <span>
                                                                  {[<Translation.O id={"EkH9pt"} />, " ", <ChatPageView15>
                                                                      {"↵"}
                                                                    </ChatPageView15>]}
                                                                </span>}
                                                            </ReactJsxRuntime.Fragment> : Locale.f._({
            id: "JlFcis"
          })}
                                                        </ThemedButton>, -1 === edittingIndex ? <HeadlessuiReact.k as={"div"} className={"relative flex"}>
                                                            {[<ThemedButton as={HeadlessuiReact.b} size={"compact"} data-element-id={"more-options-button"} disabled={!dF || inert} className={"data-[open]:bg-blue-800 rounded-s-none !px-0 w-9 aspect-square border-s border-black/40 disabled:border-black/5"}>
                                                                {[<span className={"sr-only"}>
                                                                    {<Translation.O id={"aR3Jrq"} />}
                                                                  </span>, <ChevronUpIcon aria-hidden={"true"} className={"h-5 w-5"} />]}
                                                              </ThemedButton>, <HeadlessuiReact.e data-element-id={"chat-input-options-menu"} transition={true} anchor={"top end"} className={"z-50 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"}>
                                                                {<div className={"mb-1 w-[200px] ring-inset ring-1 ring-black/5 dark:ring-white/[15%] rounded-xl bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)] p-1 grid grid-cols-1 dark:bg-[--main-dark-popup-color]"}>
                                                                    {[<HeadlessuiReact.d>
                                                                        {<ConfigurableToggleSwitch data-element-id={"chat-input-enter-to-send-toggle"} enabled={enterToSend} setEnabled={setEnterToSend} label={Locale.f._({
                  id: "hOnuPw"
                })} className={"antialiased px-2 py-0.5 text-slate-900 dark:text-white text-sm font-normal leading-5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-between gap-1"} />}
                                                                      </HeadlessuiReact.d>, <HeadlessuiReact.d>
                                                                        {<button data-element-id={"chat-input-insert-separator-button"} onClick={() => {
                  rt(e => {
                    let t = e + "\n----\n";
                    return setTimeout(() => {
                      rL(), rw.current?.setSelectionRange?.(t.length, t.length, "forward");
                    }, 200), t;
                  });
                }} className={"antialiased p-2 text-slate-900 dark:text-white rounded-lg text-sm font-normal leading-5 data-[focus]:bg-slate-100 dark:data-[focus]:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-start gap-2"}>
                                                                            {<span>
                                                                                {<Translation.O id={"RQWuCs"} />}
                                                                              </span>}
                                                                          </button>}
                                                                      </HeadlessuiReact.d>]}
                                                                  </div>}
                                                              </HeadlessuiReact.e>]}
                                                          </HeadlessuiReact.k> : null]}
                                                    </div>}
                                                </div> : null, !inert && edittingIndex > -1 ? <ReactJsxRuntime.Fragment>
                                                  {["user" === messages[edittingIndex].role ? <ThemedButton theme={"slate"} size={"compact"} data-element-id={"replace-only-button"} onClick={() => l3({
        edittingIndex,
        content,
        attachmentFiles: a_,
        regenerate: false
      })} disabled={loading || !dF} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
        id: "alTZor"
      })} className={"truncate"}>
                                                        {<span>
                                                            {[<Translation.O id={"fqSfXY"} />, " ", <ChatPageView15>
                                                                {"⌥↵"}
                                                              </ChatPageView15>]}
                                                          </span>}
                                                      </ThemedButton> : null, <ThemedButton theme={"transparent"} size={"compact"} onClick={on} disabled={loading} data-element-id={"cancel-edit-message-button"} className={"truncate"}>
                                                      {[<Translation.O id={"dEgA5A"} />, " ", <ChatPageView15>
                                                          {"⎋"}
                                                        </ChatPageView15>]}
                                                    </ThemedButton>]}
                                                </ReactJsxRuntime.Fragment> : null]}
                                          </div>;
}
