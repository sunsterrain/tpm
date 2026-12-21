import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import { useVoiceLanguage2, VoiceLanguageSelectView } from "../Recording.jsx";
import {
  MicrophoneIcon,
  StopSquareIcon,
  TrashIcon,
  CircleSolidIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { VoiceRecordingIconIndicator } from "../components/layout/VoiceRecordingIconIndicator.jsx";
import { VoiceRecordingTextIndicator } from "../components/layout/VoiceRecordingTextIndicator.jsx";
import { RowCentered2 } from "../components/layout/Row.jsx";
import {
  DangerButtonLarge,
  PrimaryButtonLarge,
} from "../components/buttons/PrimaryButtons.jsx";
import { CancelVoiceRecordButton } from "../components/buttons/CancelVoiceRecordButton.jsx";
export function VoiceRecordingIconIndicatorView({
  startRecordOnMount,
  onCancel,
  onTextAvailable,
}) {
  let [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [text2, setText2] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    [voiceLanguage2] = useVoiceLanguage2("en-US"),
    ref = React.useRef(null),
    ref2 = React.useRef(false),
    ref3 = React.useRef("");
  React.useEffect(() => {
    if (ref.current) {
      ref.current.abort();
      ref.current = null;
    }
    if ("webkitSpeechRecognition" in window) {
      ref.current = new window.webkitSpeechRecognition();
      ref.current.lang = voiceLanguage2;
      ref.current.continuous = false;
      ref.current.interimResults = true;
      ref.current.onstart = function () {};
      ref.current.onresult = function (value) {
        for (
          var index = ref3.current + (ref3.current ? "\n" : ""),
            index2 = ref3.current + (ref3.current ? "\n" : ""),
            resultIndex = value.resultIndex;
          resultIndex < value.results.length;
          ++resultIndex
        )
          value.results[resultIndex].isFinal
            ? (index += value.results[resultIndex][0].transcript)
            : (index2 += value.results[resultIndex][0].transcript);
        setText(index2);
        setText2(index);
      };
      ref.current.onerror = function (value) {
        if ("no-speech" !== value.error) {
          setFlag(false);
          ref2.current = false;
          if (
            "not-allowed" === value.error ||
            "service-not-allowed" === value.error ||
            "language-not-supported" === value.error
          ) {
            setFlag2(true);
            window.alert(
              i18n._({
                id: "ZqFmVi",
              }),
            );
          }
          console.error("failed", value);
        }
      };
      ref.current.onend = function () {
        if (ref2.current) {
          setText2((previousText2) => {
            ref3.current = previousText2;
            return previousText2;
          });
          setText("");
          ref.current?.start();
        }
      };
    } else setFlag2(true);
  }, [voiceLanguage2]);
  MountEffectHook(() => {
    startRecordOnMount && handleClick();
    return () => {
      callback(true);
    };
  });
  let handleClick = async () => {
      ref3.current = "";
      setText("");
      setText2("");
      setFlag(true);
      ref2.current = true;
      ref2.current && ref.current?.stop();
      ref.current?.start();
    },
    callback = (value) => {
      ref2.current = false;
      let amount =
        text && !text2.includes(text.trim())
          ? text2 + " " + text.trim()
          : text2;
      setFlag(false);
      ref.current?.stop();
      value || onTextAvailable(amount);
    };
  return (
    <div>
      <div className="text-center my-2">
        <VoiceRecordingIconIndicator>
          <MicrophoneIcon
            className={"w-8 h-8 " + (flag ? "animate-listening" : "")}
          />
        </VoiceRecordingIconIndicator>
        {flag ? (
          <VoiceRecordingTextIndicator>
            <Trans id="95r17U" />
          </VoiceRecordingTextIndicator>
        ) : null}
      </div>
      {flag2 ? (
        <div className="my-2 text-red-500 font-semibold text-center">
          <Trans id="04ofk2" />
        </div>
      ) : (
        <div>
          <div className="my-4 px-2 max-w-[250px] mx-auto">
            <VoiceLanguageSelectView />
          </div>
          {flag ? (
            <div className="p-2 rounded-md border border-gray-200 dark:border-gray-700 dark:bg-gray-800 bg-gray-100 text-sm my-4 whitespace-pre-line">
              {text || text2 ? (
                <div>{text || text2}</div>
              ) : (
                <div className="italic text-gray-500">
                  <Trans id="hYlkID" />
                </div>
              )}
            </div>
          ) : null}
          <RowCentered2>
            {flag ? (
              <ReactJsxRuntime.Fragment>
                <DangerButtonLarge
                  data-element-id="finish-voice-record-button"
                  onClick={() => {
                    callback(false);
                  }}
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <StopSquareIcon className="w-4 h-4" />
                  <span>
                    <Trans id="JmZ_-d" />
                  </span>
                </DangerButtonLarge>
                <CancelVoiceRecordButton onClick={() => callback(true)}>
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="dEgA5A" />
                  </span>
                </CancelVoiceRecordButton>
              </ReactJsxRuntime.Fragment>
            ) : (
              <div className="text-center my-2">
                <PrimaryButtonLarge
                  data-element-id="voice-recorder-start-button"
                  onClick={handleClick}
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <CircleSolidIcon className="w-4 h-4" />
                  <span>
                    <Trans id="w80YWM" />
                  </span>
                </PrimaryButtonLarge>
              </div>
            )}
          </RowCentered2>
        </div>
      )}
    </div>
  );
}
