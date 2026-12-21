import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { u, speechRequestQueue, x } from "../SpeechPlayer.jsx";
import { DownloadTrayIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function FetchedAudioPlayer({
  onCancelled,
  onRefused,
  fetchAudio,
  allowDownload = true,
}) {
  let { i18n, _: f } = useLingui(),
    [p, m] = React.useState(false),
    [g, v] = React.useState(null),
    [b, y] = React.useState(false),
    [k] = u(),
    audioRef = React.useRef(null),
    C = React.useRef(null),
    S = React.useRef(k);
  MountEffectHook(() => {
    L();
  });
  React.useEffect(
    () => () => {
      C.current = true;
    },
    [],
  );
  React.useEffect(() => {
    S.current = k;
    audioRef.current && (audioRef.current.volume = k);
  }, [k, p]);
  let L = async () => {
      m(true);
      C.current = false;
      speechRequestQueue.add(
        () => {
          if (!C.current) {
            m(false);
            return A();
          }
        },
        void 0,
      );
    },
    E = async (e) => {
      if (e.errorMessage) return e.errorMessage;
      try {
        let t = await e.json();
        return (
          f({
            id: "9OIlwU",
          }) +
          " " +
          (t?.userMessage || t?.detail?.message || JSON.stringify(t))
        );
      } catch (error) {
        return i18n._(x);
      }
    },
    _ = async (e) => {
      let t = await E(e);
      C.current || (onRefused ? onRefused(t) : v(t));
    },
    N = async () => {
      if (allowDownload) {
        try {
          y(true);
          let t = await fetchAudio();
          if (!t.ok) {
            v(await E(t));
            y(false);
            return;
          }
          let r = await t.blob();
          var e = window.URL.createObjectURL(r);
          let n = document.createElement("a");
          n.setAttribute("href", e);
          n.setAttribute("download", `audio-${Date.now()}.mp3`);
          document.body.appendChild(n);
          n.click();
          n.remove();
        } catch (error) {
          console.error(error);
        }
        y(false);
      }
    },
    A = () =>
      new Promise(async (e, t) => {
        try {
          let t = await fetchAudio();
          if (!t.ok) {
            await _(t);
            e();
            return;
          }
          let r = "audio/mpeg";
          if (window.MediaSource && MediaSource.isTypeSupported(r)) {
            let n = t.body.getReader(),
              l = new MediaSource();
            audioRef.current.src = URL.createObjectURL(l);
            audioRef.current.addEventListener("ended", () => {
              e();
            });
            audioRef.current.addEventListener("pause", () => {
              e();
            });
            l.addEventListener("sourceopen", () => {
              let e = l.addSourceBuffer(r);
              !(async function t() {
                try {
                  let { done, value } = await n.read();
                  if (done) return void l.endOfStream();
                  e.appendBuffer(value);
                  e.addEventListener("updateend", t, {
                    once: true,
                  });
                } catch (error) {
                  v(i18n._(x) + " " + error.message);
                  console.error("Error reading from stream:", error);
                }
              })();
            });
            audioRef.current.volume = S.current;
            await audioRef.current.play();
          } else
            try {
              let r = await t.blob(),
                n = URL.createObjectURL(r);
              audioRef.current.addEventListener("ended", () => {
                e();
              });
              audioRef.current.addEventListener("pause", () => {
                e();
              });
              audioRef.current.src = n;
              audioRef.current.volume = S.current;
              await audioRef.current.play();
            } catch (error) {
              if (
                error instanceof DOMException &&
                "NotAllowedError" === error.name
              ) {
                v(
                  f({
                    id: "UrPLkb",
                  }),
                );
                e();
                return;
              }
              v(i18n._(x) + " " + error.message);
              e();
            }
        } catch (error) {
          console.error(error);
          e();
        }
      });
  return p ? (
    <div className="text-xs font-semibold text-gray-500 flex items-center justify-center gap-2 p-2">
      <LoadingSpinner />
      <div>
        <Trans id="kWu0yk" />
      </div>
      <button
        data-element-id="audio-player-cancel-button"
        onClick={onCancelled}
        className="text-red-500 hover:underline"
      >
        <Trans id="dEgA5A" />
      </button>
    </div>
  ) : (
    <ReactJsxRuntime.Fragment>
      <audio
        data-element-id="audio-player-audio"
        ref={audioRef}
        preload="none"
        controls={true}
      />
      {allowDownload ? (
        b ? (
          <LoadingSpinner />
        ) : (
          <button data-element-id="audio-player-download-button" onClick={N}>
            <DownloadTrayIcon className="w-4 h-4" />
          </button>
        )
      ) : null}
      {g ? <div className="text-xs font-semibold text-red-500">{g}</div> : null}
    </ReactJsxRuntime.Fragment>
  );
}
