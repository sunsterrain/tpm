import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { Translation, useWidenMultiResponse, useContentWidth, ApplicationConstantsApi, ChatUtilitiesApi, FillSecondaryfillView3, ModelAndProviderIconsApi, ChevronDownIconApi, ChevronRightIconApi, HeadlessuiReact4, ChatStorageSection13, InfoCircleIconApi, ChevronLeftIconApi } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ModelSearchInputView } from "./ModelSearchInputView.jsx";
import { FinalizeResponseResetPromptButtonView } from "./FinalizeResponseResetPromptButtonView.jsx";
import { ResponseItem } from "./ResponseItem.jsx";
import { ResponseDeltaMessageView } from "./ResponseDeltaMessageView.jsx";
export function MultiResponseGroup({
  getModelInfo,
  lookupPluginByCallParam,
  onSetPrimaryResponse,
  onDeleteResponseItem,
  message,
  getGenerator,
  onAddFinalizeResponseClicked,
  onAddNewResponseClicked,
  availableModels = [],
  showModelSelection = true,
  onResponseReplied,
  onShowResponseInfo,
  showMultiResponseInfo,
  isLastMessageInThread,
  renderMessage,
  renderAvatar,
  showThinkingBlock,
  searchMatchedResponseID,
  readOnly = false
}) {
  let {
      _: w
    } = (0, Translation.z)(),
    [widenMultiResponse, setWidenMultiResponse] = useWidenMultiResponse(false),
    [contentWidth] = useContentWidth(ApplicationConstantsApi.j),
    C = (0, React.useMemo)(() => (message.responses || []).filter(Boolean), [message.responses]),
    [_, O] = (0, React.useState)(searchMatchedResponseID || message.primaryResponseID || C[0]?.id),
    [S, L] = (0, React.useState)(!!searchMatchedResponseID || !message.primaryResponseID),
    [M, I] = (0, React.useState)(null),
    [A, P] = (0, React.useState)({}),
    T = (0, React.useMemo)(() => C.findIndex(e => e.id === _), [C, _]),
    D = T > 0,
    U = T < C.length - 1,
    divRef = (0, React.useRef)(null),
    z = (0, React.useRef)(null),
    F = (0, React.useRef)(false),
    B = C.find(e => e.id === message.primaryResponseID),
    q = (0, React.useMemo)(() => !readOnly && B ? getGenerator(B.id) : null, [B, getGenerator, readOnly]),
    [deltaMessage, setDeltaMessage] = (0, React.useState)(null),
    [loading, setLoading] = (0, React.useState)(!!q && !q.isClosed()),
    Y = (0, React.useMemo)(() => C.some(e => e.combined), [C]),
    J = (0, React.useRef)(message.primaryResponseID);
  (0, React.useEffect)(() => {
    if (readOnly) return;
    let e = [];
    for (let t of C) {
      let s = getGenerator(t.id);
      if (!s || s.isClosed()) continue;
      P(e => ({
        ...e,
        [t.id]: true
      }));
      let a = () => {
        P(e => ({
          ...e,
          [t.id]: false
        }));
      };
      s.on("closed", a), e.push(() => {
        s.off("closed", a);
      });
    }
    return () => {
      for (let t of e) t();
    };
  }, [C, getGenerator, readOnly]), (0, React.useEffect)(() => {
    if (!q || q.isClosed()) {
      setLoading(false), setDeltaMessage(null);
      return;
    }
    setLoading(true);
    let e = e => {
        setDeltaMessage(e), setLoading(true);
      },
      t = () => {
        setLoading(false), setDeltaMessage(null);
      };
    return q.on("streamTextChunk", e), q.on("closed", t), () => {
      q.off("streamTextChunk", e), q.off("closed", t);
    };
  }, [q]), (0, React.useEffect)(() => {
    !readOnly && S && message.primaryResponseID && !J.current && L(false);
  }, [message.primaryResponseID, readOnly]);
  let Z = (0, React.useRef)(!!searchMatchedResponseID);
  (0, React.useEffect)(() => {
    if (Z.current) {
      Z.current = false;
      return;
    }
    S && message.primaryResponseID && (I(message.primaryResponseID), O(message.primaryResponseID), Q(message.primaryResponseID));
  }, [S, message.primaryResponseID]), (0, React.useEffect)(() => {
    searchMatchedResponseID && (S || (Z.current = true, L(true)), O(searchMatchedResponseID), Q(searchMatchedResponseID, {
      horizontalOnly: true,
      behavior: "auto"
    }));
  }, [searchMatchedResponseID]);
  let X = Object.fromEntries(C.map(t => [t.id, t.modelInfo || getModelInfo(t.model) || {
      title: t.model
    }])),
    Q = (e, {
      horizontalOnly = false,
      behavior = "smooth"
    } = {}) => {
      if (!e) return;
      let a = n => {
        let i = document.getElementById("response-" + e);
        if (!(i && i.getClientRects().length > 0)) {
          n > 0 && requestAnimationFrame(() => a(n - 1));
          return;
        }
        if (divRef.current) {
          F.current = true;
          let e = i.offsetLeft - divRef.current.offsetLeft,
            t = Number(window.getComputedStyle(divRef.current, null)?.getPropertyValue("padding-left")?.replace("px", ""));
          divRef.current.scrollTo({
            left: e - t - 10,
            behavior
          }), clearTimeout(z.current), z.current = setTimeout(() => {
            F.current = false;
          }, 2e3);
        }
        if (horizontalOnly) return;
        let r = document.querySelector('[data-element-id="chat-space-middle-part"]');
        if (r) {
          let e = i.querySelectorAll('[data-element-id="response-block"][data-message-role="user"]'),
            t = e[e.length - 1],
            s = i.querySelector('[data-element-id="multi-response-content"]') || i,
            scrollTop = r.scrollTop,
            n = r.getBoundingClientRect(),
            l = scrollTop + ((t || s).getBoundingClientRect().top - n.top) - 128,
            o = 5 > Math.abs(scrollTop - l);
          requestAnimationFrame(() => {
            r.scrollTo({
              top: l,
              behavior: o ? "auto" : "smooth"
            });
          });
        }
      };
      a(5);
    };
  if ((0, React.useEffect)(() => {
    let e = divRef.current;
    if (!e) return;
    let t = () => {
      if (F.current) return;
      let t = e.getBoundingClientRect(),
        s = t.left + t.width / 2,
        a = null,
        n = 1 / 0;
      C.forEach(e => {
        let t = document.getElementById("response-" + e.id);
        if (t) {
          let i = t.getBoundingClientRect(),
            r = Math.abs(i.left + i.width / 2 - s);
          r < n && (n = r, a = e.id);
        }
      }), a && a !== _ && (O(a), I(null));
    };
    return e.addEventListener("scroll", t), () => {
      e.removeEventListener("scroll", t);
    };
  }, [C, _]), (0, React.useEffect)(() => {
    if (readOnly) return;
    let e = divRef.current;
    if (!e || searchMatchedResponseID) return;
    let t = Number(window.getComputedStyle(e, null)?.getPropertyValue("padding-left")?.replace("px", "")),
      s = Math.min((e.scrollWidth - e.clientWidth) / 2, t);
    e.scrollTo({
      left: s,
      behavior: "auto"
    });
  }, [readOnly]), !C.length) return null;
  let ee = B || C.find(e => e.id === _) || C[0];
  return <div data-element-id={"multi-response-group"} data-element-key={message.uuid} className={(0, ChatUtilitiesApi.joinClassNames)(message.contextClearedAt ? "opacity-50 hover:opacity-100" : "")}>
      {[<div className={(0, ChatUtilitiesApi.joinClassNames)("mt-2 mb-2 mx-auto")} style={{
      maxWidth: contentWidth
    }}>
          {<button data-element-id={"multi-response-select-mode-button"} type={"button"} aria-expanded={S} onClick={() => {
        let e = !S;
        L(e), !readOnly && (e || B ? e && message.primaryResponseID && isLastMessageInThread && onSetPrimaryResponse({
          messageUUID: message.uuid,
          responseID: null
        }) : onSetPrimaryResponse({
          messageUUID: message.uuid,
          responseID: C[0].id
        }));
      }} className={"inline-flex items-center justify-center gap-2 text-sm text-gray-500 font-medium hover:text-gray-700 dark:text-white/80 dark:hover:text-white/100 ps-2"}>
              {[S ? <span>{<Translation.O id={"4naYOx"} />}</span> : <span className={"flex items-center justify-start ms-2"}>
                    {C.map(e => <span className={(0, ChatUtilitiesApi.joinClassNames)("relative -ms-2", e.id === message.primaryResponseID ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600" : "")} key={e.id}>
                        {e.combined ? <span className={"w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded-full relative flex items-center justify-center"}>
                            {<FillSecondaryfillView3 className={"w-3 h-3"} />}
                          </span> : <ModelAndProviderIconsApi.f model={e.model} size={"extra-small"} defaultURL={X[e.id]?.iconUrl} />}
                      </span>)}
                  </span>, S ? <ChevronDownIcon className={"w-4 h-4"} /> : <ChevronRightIcon className={"w-4 h-4"} />]}
            </button>}
        </div>, S ? <ReactJsxRuntime.Fragment>
            {[<div className={(0, ChatUtilitiesApi.joinClassNames)("sticky top-0 z-[5] mx-auto")} style={{
        maxWidth: contentWidth
      }}>
                {<div className={"px-2 -ms-2 sm:rounded-b-xl bg-white dark:bg-[--main-dark-color] flex items-center justify-start gap-1 sm:gap-2 sm:flex-wrap w-fit max-w-full flex-wrap"}>
                    {[C.map(e => <button data-element-id={"multi-response-tab"} data-element-key={e.id} data-tooltip-id={"global"} data-tooltip-content={(e.combined ? w({
            id: "ahsC2t"
          }) : "") + X[e.id]?.title || e.model} onClick={() => {
            O(e.id), I(e.id), Q(e.id);
          }} className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center justify-start gap-2 p-1 sm:p-2 border-b-2 transition-colors whitespace-nowrap", e.id === _ ? "border-blue-500" : "border-transparent hover:border-blue-300")} key={e.id}>
                          {<span className={(0, ChatUtilitiesApi.joinClassNames)("relative", e.id === message.primaryResponseID ? "outline outline-2 outline-green-500 rounded-full outline-offset-2" : "")}>
                              {[e.combined ? <span className={"w-7 h-7 bg-gray-200 dark:bg-gray-700 rounded-full relative flex items-center justify-center"}>
                                    {[<FillSecondaryfillView3 />, <span className={"absolute -bottom-2 -end-2"}>
                                        {<ModelAndProviderIconsApi.f model={e.model} size={"extra-small"} defaultURL={X[e.id]?.iconUrl} />}
                                      </span>]}
                                  </span> : <ModelAndProviderIconsApi.f model={e.model} size={"rounded-small"} defaultURL={X[e.id]?.iconUrl} />, e.error ? <span className={"w-2 h-2 rounded-full absolute bg-red-500 bottom-0 end-0"} /> : null, A[e.id] ? <span className={"w-2 h-2 rounded-full absolute bg-green-500 bottom-0 end-0 animate-pulse"} /> : null]}
                            </span>}
                        </button>), !readOnly && showModelSelection ? <div className={"ps-4 border-s border-gray-300 dark:border-gray-600 flex items-center justify-center gap-4"}>
                          {[availableModels.length ? <HeadlessuiReact4.V className={"relative"}>
                                {({
                open,
                close
              }) => <ReactJsxRuntime.Fragment>
                                    {[<HeadlessuiReact4.J data-element-id={"multi-response-add-model-button"} data-tooltip-id={"global"} data-tooltip-content={w({
                  id: "0eL7n8"
                })} className={(0, ChatUtilitiesApi.joinClassNames)(open ? "bg-gray-200 dark:bg-gray-600" : "hover:bg-gray-100 dark:hover:bg-gray-700 ", "w-7 h-7 border border-gray-500 rounded-full flex items-center justify-center transition-colors text-gray-600 dark:text-gray-300 relative")}>
                                        {<ChatStorageSection13.f />}
                                      </HeadlessuiReact4.J>, <HeadlessuiReact4.P data-element-id={"multi-response-add-model-panel"} anchor={"bottom"} className={"z-[100] mt-3 w-[300px] text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl shadow-lg p-2"}>
                                        {<ModelSearchInputView onSelected={e => {
                    let s = onAddNewResponseClicked({
                      messageUUID: message.uuid,
                      modelID: e.id
                    });
                    close(), setTimeout(() => {
                      O(s.id), setLoading(true), Q(s.id), I(s.id);
                    }, 100);
                  }} size={"rounded-small"} setModel={() => {}} allModels={availableModels} />}
                                      </HeadlessuiReact4.P>]}
                                  </ReactJsxRuntime.Fragment>}
                              </HeadlessuiReact4.V> : null, Y ? null : <HeadlessuiReact4.V className={"relative"}>
                                {({
                close,
                open
              }) => <ReactJsxRuntime.Fragment>
                                    {[<HeadlessuiReact4.J data-element-id={"multi-response-add-finalize-button"} data-tooltip-id={"global"} data-tooltip-content={w({
                  id: "sXf8fi"
                })} className={(0, ChatUtilitiesApi.joinClassNames)(open ? "bg-gray-200 dark:bg-gray-600" : "hover:bg-gray-100 dark:hover:bg-gray-700 ", "w-7 h-7 border border-gray-500 rounded-full flex items-center justify-center transition-colors text-gray-600 dark:text-gray-300 relative")}>
                                        {<FillSecondaryfillView3 />}
                                      </HeadlessuiReact4.J>, <HeadlessuiReact4.P data-element-id={"multi-response-add-finalize-panel"} anchor={"bottom"} className={"z-[100] mt-3 w-[calc(100vw-2rem)] sm:w-[360px] text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl shadow-lg p-4"}>
                                        {<FinalizeResponseResetPromptButtonView availableModels={availableModels} onSelected={({
                    model,
                    finalizePrompt
                  }) => {
                    let a = onAddFinalizeResponseClicked({
                      messageUUID: message.uuid,
                      modelID: model.id,
                      finalizePrompt
                    });
                    close(), O(a.id), L(false), setLoading(true);
                  }} />}
                                      </HeadlessuiReact4.P>]}
                                  </ReactJsxRuntime.Fragment>}
                              </HeadlessuiReact4.V>]}
                        </div> : null]}
                  </div>}
              </div>, readOnly || message.primaryResponseID ? null : <div className={(0, ChatUtilitiesApi.joinClassNames)("z-[5] mx-auto")} style={{
        maxWidth: contentWidth
      }}>
                  {<div className={"text-xs pt-4 text-gray-500 px-2"}>
                      {[<InfoCircleIcon className={"inline w-4 h-4 me-1 text-green-500"} />, <Translation.O id={"HHtxz6"} values={{
            0: C.length
          }} />]}
                    </div>}
                </div>, C.length > 1 ? <div className={"hidden sm:flex items-center justify-between -mt-6 mx-auto max-w-full sticky top-1/2 z-[5] pointer-events-none"}>
                  {[D ? <button data-element-id={"multi-response-previous-button"} onClick={() => {
          if (D) {
            let e = C[T - 1];
            O(e.id), I(e.id), Q(e.id);
          }
        }} className={"z-10 w-10 h-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-all pointer-events-auto"} data-tooltip-id={"global"} data-tooltip-content={w({
          id: "mll8XW"
        })}>
                        {<ChevronLeftIcon className={"w-5 h-5 text-gray-600 dark:text-gray-300"} />}
                      </button> : <div />, U ? <button data-element-id={"multi-response-next-button"} onClick={() => {
          if (U) {
            let e = C[T + 1];
            O(e.id), I(e.id), Q(e.id);
          }
        }} className={"z-10 w-10 h-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-lg hover:shadow-xl flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-all pointer-events-auto"} data-tooltip-id={"global"} data-tooltip-content={w({
          id: "13MqoW"
        })}>
                        {<ChevronRightIcon className={"w-5 h-5 text-gray-600 dark:text-gray-300"} />}
                      </button> : <div />]}
                </div> : null, <div ref={divRef} className={"block sm:flex items-stretch justify-start gap-4 py-4 px-2 sm:px-4 pb-20 overflow-x-auto no-scrollbar"} style={{
        paddingLeft: `max(calc((100% - ${contentWidth}px)/2), 5px)`,
        paddingRight: `max(calc((100% - ${contentWidth}px)/2), 5px)`
      }}>
                {C.map(e => <ResponseItem className={e.id === _ ? "" : "hidden sm:block"} response={e} showThinkingBlock={showThinkingBlock} readOnly={readOnly} muted={!readOnly && message.primaryResponseID && message.primaryResponseID !== e.id} modelInfo={X[e.id]} generator={readOnly ? null : getGenerator(e.id)} isPrimary={e.id === B?.id} isHighlighted={M === e.id} onTitleClick={() => {
          O(e.id), I(null), Q(e.id);
        }} onDelete={() => {
          if (onDeleteResponseItem({
            messageUUID: message.uuid,
            responseID: e.id
          }), e.id === _) {
            let t = C.findLastIndex(t => t.id !== e.id);
            if (t >= 0) {
              let e = C[t];
              O(e.id), I(e.id), Q(e.id);
            } else O(null), I(null);
          }
        }} onClickSetPrimary={() => {
          onSetPrimaryResponse({
            messageUUID: message.uuid,
            responseID: e.id
          }), L(false), I(null);
        }} renderMessage={renderMessage} renderAvatar={renderAvatar} lookupPluginByCallParam={lookupPluginByCallParam} widenResponse={widenMultiResponse} setWidenResponse={setWidenMultiResponse} finalized={Y} onReply={t => {
          onResponseReplied({
            responseID: e.id,
            messageUUID: message.uuid,
            replyContent: t
          });
        }} onShowResponseInfo={() => {
          onShowResponseInfo(e);
        }} showMultiResponseInfo={showMultiResponseInfo} key={e.id} />)}
              </div>]}
          </ReactJsxRuntime.Fragment> : <div>
            {[<ResponseDeltaMessageView contentWidth={contentWidth} response={ee} deltaMessage={deltaMessage} loading={loading} renderMessage={renderMessage} renderAvatar={renderAvatar} showThinkingBlock={showThinkingBlock} lookupPluginByCallParam={lookupPluginByCallParam} showAvatar={true} key={ee.id} />, ee.error ? <div style={{
        maxWidth: contentWidth
      }} className={"text-red-500 text-sm font-medium mt-4 mx-auto"}>
                  {ee.error}
                </div> : null]}
          </div>]}
    </div>;
}
