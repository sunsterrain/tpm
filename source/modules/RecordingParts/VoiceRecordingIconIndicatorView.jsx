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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
        if (value.error !== "no-speech") {
          setFlag(false);
          ref2.current = false;
          if (
            value.error === "not-allowed" ||
            value.error === "service-not-allowed" ||
            value.error === "language-not-supported"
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
      <Stack textAlign="center" my="2">
        <div
          data-element-id="voice-recording-icon-indicator"
          className="rounded-full bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 p-6 inline-flex items-center justify-center transition-all hover:bg-gray-200 space-x-2"
        >
          <MicrophoneIcon
            className={"w-8 h-8 " + (flag ? "animate-listening" : "")}
          />
        </div>
        {flag ? (
          <div
            data-element-id="voice-recording-text-indicator"
            className="animate-listening whitespace-nowrap text-base my-2"
          >
            <Trans id="95r17U" />
          </div>
        ) : null}
      </Stack>
      {flag2 ? (
        <Stack
          my="2"
          className="text-red-500"
          weight="semibold"
          textAlign="center"
        >
          <Trans id="04ofk2" />
        </Stack>
      ) : (
        <div>
          <Stack my="4" px="2" className="max-w-[250px]" mx="auto">
            <VoiceLanguageSelectView />
          </Stack>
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
          <Stack layout="row" align="center" justify="center" gap="2">
            {flag ? (
              <ReactJsxRuntime.Fragment>
                <Button
                  data-element-id="finish-voice-record-button"
                  variant="danger"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="base"
                  padding="md"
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
                </Button>
                <Button
                  data-element-id="cancel-voice-record-button"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="base"
                  padding="md"
                  border
                  className="border-transparent shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:ring-gray-500 disabled:bg-gray-400"
                  onClick={() => callback(true)}
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="dEgA5A" />
                  </span>
                </Button>
              </ReactJsxRuntime.Fragment>
            ) : (
              <Stack textAlign="center" my="2">
                <Button
                  data-element-id="voice-recorder-start-button"
                  onClick={handleClick}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="base"
                  padding="md"
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <CircleSolidIcon className="w-4 h-4" />
                  <span>
                    <Trans id="w80YWM" />
                  </span>
                </Button>
              </Stack>
            )}
          </Stack>
        </div>
      )}
    </div>
  );
}
