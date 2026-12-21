import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import { useVoiceLanguage2, LinguiCore, MountEffectHookApi, ReactIconsLargeSolidPackApi, LinguiReact, VoiceLanguageSelectView } from "../Recording.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function VoiceRecordingIconIndicatorView({
  startRecordOnMount,
  onCancel,
  onTextAvailable
}) {
  let [d, m] = (0, React.useState)(false),
    [h, f] = (0, React.useState)(""),
    [p, b] = (0, React.useState)(""),
    [g, j] = (0, React.useState)(false),
    [voiceLanguage2] = useVoiceLanguage2("en-US"),
    y = (0, React.useRef)(null),
    w = (0, React.useRef)(false),
    k = (0, React.useRef)("");
  (0, React.useEffect)(() => {
    (y.current && (y.current.abort(), y.current = null), "webkitSpeechRecognition" in window) ? (y.current = new window.webkitSpeechRecognition(), y.current.lang = voiceLanguage2, y.current.continuous = false, y.current.interimResults = true, y.current.onstart = function () {}, y.current.onresult = function (e) {
      for (var t = k.current + (k.current ? "\n" : ""), s = k.current + (k.current ? "\n" : ""), resultIndex = e.resultIndex; resultIndex < e.results.length; ++resultIndex) e.results[resultIndex].isFinal ? t += e.results[resultIndex][0].transcript : s += e.results[resultIndex][0].transcript;
      f(s), b(t);
    }, y.current.onerror = function (e) {
      "no-speech" !== e.error && (m(false), w.current = false, ("not-allowed" === e.error || "service-not-allowed" === e.error || "language-not-supported" === e.error) && (j(true), window.alert(LinguiCore.f._({
        id: "ZqFmVi"
      }))), console.error("failed", e));
    }, y.current.onend = function () {
      w.current && (b(e => (k.current = e, e)), f(""), y.current?.start());
    }) : j(true);
  }, [voiceLanguage2]), (0, MountEffectHook)(() => (startRecordOnMount && N(), () => {
    C(true);
  }));
  let N = async () => {
      k.current = "", f(""), b(""), m(true), w.current = true, w.current && y.current?.stop(), y.current?.start();
    },
    C = e => {
      w.current = false;
      let t = h && !p.includes(h.trim()) ? p + " " + h.trim() : p;
      m(false), y.current?.stop(), e || onTextAvailable(t);
    };
  return <div>
      {[<div className={"text-center my-2"}>
          {[<div data-element-id={"voice-recording-icon-indicator"} className={"rounded-full bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 p-6 inline-flex items-center justify-center transition-all hover:bg-gray-200 space-x-2"}>
              {<ReactIconsLargeSolidPackApi.F className={"w-8 h-8 " + (d ? "animate-listening" : "")} />}
            </div>, d ? <div data-element-id={"voice-recording-text-indicator"} className={"animate-listening whitespace-nowrap text-base my-2"}>
                {<LinguiReact.O id={"95r17U"} />}
              </div> : null]}
        </div>, g ? <div className={"my-2 text-red-500 font-semibold text-center"}>
            {<LinguiReact.O id={"04ofk2"} />}
          </div> : <div>
            {[<div className={"my-4 px-2 max-w-[250px] mx-auto"}>
                {<VoiceLanguageSelectView />}
              </div>, d ? <div className={"p-2 rounded-md border border-gray-200 dark:border-gray-700 dark:bg-gray-800 bg-gray-100 text-sm my-4 whitespace-pre-line"}>
                  {h || p ? <div>{h || p}</div> : <div className={"italic text-gray-500"}>
                      {<LinguiReact.O id={"hYlkID"} />}
                    </div>}
                </div> : null, <div className={"flex items-center justify-center gap-2"}>
                {d ? <ReactJsxRuntime.Fragment>
                    {[<button data-element-id={"finish-voice-record-button"} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"} onClick={() => {
            C(false);
          }} autoFocus={true} data-autofocus={true}>
                        {[<ReactIconsLargeSolidPackApi.W className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"JmZ_-d"} />}</span>]}
                      </button>, <button data-element-id={"cancel-voice-record-button"} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:bg-gray-400 gap-2"} onClick={() => C(true)}>
                        {[<ReactIconsLargeSolidPackApi.q className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"dEgA5A"} />}</span>]}
                      </button>]}
                  </ReactJsxRuntime.Fragment> : <div className={"text-center my-2"}>
                    {<button data-element-id={"voice-recorder-start-button"} onClick={N} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} autoFocus={true} data-autofocus={true}>
                        {[<ReactIconsLargeSolidPackApi.t className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"w80YWM"} />}</span>]}
                      </button>}
                  </div>}
              </div>]}
          </div>]}
    </div>;
}
