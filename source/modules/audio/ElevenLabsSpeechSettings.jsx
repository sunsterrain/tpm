import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import ElevenLabsVoiceCatalog from "./ElevenLabsVoiceCatalog.jsx";
import * as LodashUniqBy from "lodash/uniqBy";
import * as React from "react";
import { PlusIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "../ChatStorage.jsx";
import { resolveElevenModelID } from "../ChatStorage.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { LocalState } from "../LocalState.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { Stack1, Stack4 } from "../components/layout/Stack.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { BlueLink } from "../components/links/Links.jsx";
import { RowBetween, RowCentered2 } from "../components/layout/Row.jsx";
import {
  DarkTextInput,
  RangeInput,
  TextInput,
} from "../components/forms/Inputs.jsx";
import { SettingsElevenlabsCheckKeyButton } from "../components/buttons/SettingsElevenlabsCheckKeyButton.jsx";
import { SettingsElevenlabsVoiceSelect } from "../components/forms/SettingsElevenlabsVoiceSelect.jsx";
import { LinkIconButton } from "../components/buttons/TextButtons.jsx";
import { SettingsElevenlabsCustomVoiceNameInput } from "../components/forms/SettingsElevenlabsCustomVoiceNameInput.jsx";
import { SettingsElevenlabsAddCustomVoiceButton } from "../components/buttons/SettingsElevenlabsAddCustomVoiceButton.jsx";
import { SettingsElevenlabsModelSelect } from "../components/forms/SettingsElevenlabsModelSelect.jsx";
import { GrayCaption } from "../components/text/Muted.jsx";
var ChatStorageSection4 = ChatStorageSection4Import;
let messageFWsBTs = {
  id: "fWsBTs",
};
let useElevenStability = LocalState("useElevenStability");
let useElevenClarity = LocalState("useElevenClarity");
let useElevenVoice = LocalState("useElevenVoice");
let useElevenAPIKey = LocalState("useElevenAPIKey");
let useElevenModelID = LocalState("useElevenModelID");
let useElevenCustomVoices = LocalState("useElevenCustomVoices");
function ElevenLabsSpeechSettings({
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  handleChangeSpeechSetting,
  useOrgEndpoint,
}) {
  let { i18n, _: _ } = useLingui(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [elevenStability, setElevenStability] = useElevenStability(0.75),
    [elevenClarity, setElevenClarity] = useElevenClarity(0.75),
    [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL"),
    [elevenModelID, setElevenModelID] = useElevenModelID(ChatStorageSection4.z),
    elevenModelID2 = resolveElevenModelID(
      speechSettings?.elevenModelID ?? elevenModelID,
    ),
    [elevenAPIKey, setElevenAPIKey] = useElevenAPIKey(""),
    [elevenCustomVoices, setElevenCustomVoices] = useElevenCustomVoices([]),
    [state3, setState3] = React.useState(ElevenLabsVoiceCatalog.voices),
    debouncedValue = useDebouncedValue(elevenAPIKey, 1e3),
    chatRuntimeContext = useChatRuntimeContext(),
    callback = async () => {
      try {
        if (
          !elevenAPIKey &&
          !chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey &&
          !useOrgEndpoint
        )
          return void setState3(ElevenLabsVoiceCatalog.voices);
        let response = await fetch(
            chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey ||
              useOrgEndpoint
              ? "/api/hosted-users/voice/voices"
              : "https://api.elevenlabs.io/v1/voices",
            {
              headers: {
                "Content-Type": "application/json",
                "xi-api-key": elevenAPIKey,
              },
              method: "GET",
            },
          ),
          data = await response.json();
        if (data?.voices) {
          var items;
          setState3(data.voices);
          items = data.voices;
          !speechSettings &&
            ([...items, ...elevenCustomVoices]
              .map((item) => item.voice_id)
              .includes(elevenVoice) ||
              setElevenCustomVoices((previousElevenCustomVoices) => [
                ...previousElevenCustomVoices,
                {
                  id: uuidv4(),
                  name: "",
                  voice_id: elevenVoice,
                },
              ]));
        } else setState3(ElevenLabsVoiceCatalog.voices);
      } catch (error) {
        setState3(ElevenLabsVoiceCatalog.voices);
        console.error(error);
      }
    };
  React.useEffect(() => {
    callback();
  }, [debouncedValue]);
  let callback2 = async () => {
    setIsDisabled(true);
    setState2(false);
    setState("");
    try {
      let response = await fetch("https://api.elevenlabs.io/v1/voices", {
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": elevenAPIKey,
        },
        method: "GET",
      });
      if (response.status >= 400) {
        let data = await response.json();
        setState((data.detail && data.detail.message) || i18n._(messageFWsBTs));
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setState(i18n._(messageFWsBTs));
        setIsDisabled(false);
        return;
      }
      setState2(true);
    } catch (error) {
      setState(i18n._(messageFWsBTs));
      console.error(error);
    }
    setIsDisabled(false);
  };
  return (
    <Stack4>
      {elevenAPIKey ||
      chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey ||
      speechSettings ? null : (
        <div className="text-xs text-red-500">
          <Trans id="jF__iB" />
        </div>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey &&
        !speechSettings && (
          <Stack1>
            <FieldLabel>
              <span className={elevenAPIKey ? "" : "text-red-500"}>
                <Trans id="gJaAE1" />
              </span>
              : (
              <BlueLink
                data-element-id="settings-elevenlabs-register-link"
                href="https://beta.elevenlabs.io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Trans id="JhXfkQ" />
              </BlueLink>
              )
            </FieldLabel>
            <RowCentered2>
              <DarkTextInput
                data-element-id="settings-elevenlabs-api-key-input"
                type="password"
                disabled={isDisabled}
                placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                autoComplete="off"
                value={elevenAPIKey}
                onChange={(event) => setElevenAPIKey(event.target.value)}
              />
              <SettingsElevenlabsCheckKeyButton
                onClick={() => callback2()}
                type="submit"
                disabled={isDisabled}
              >
                <span>
                  <Trans id="hlKjs_" />
                </span>
              </SettingsElevenlabsCheckKeyButton>
            </RowCentered2>
            {state ? <div className="text-red-500 text-sm">{state}</div> : null}
            {state2 ? (
              <div className="text-green-500 text-sm">
                <Trans id="eDPfNj" />
              </div>
            ) : null}
            <div className="text-xs text-gray-500 my-4">
              <Trans id="UIpYys" />
            </div>
          </Stack1>
        )}
      <div className=" flex items-center justify-center gap-2">
        <FieldLabel>
          <Trans id="cKuv8v" />
        </FieldLabel>
        <SettingsElevenlabsVoiceSelect
          id="model"
          value={speechSettings?.elevenVoice ?? elevenVoice}
          onChange={(event) =>
            handleChangeSpeechSetting
              ? handleChangeSpeechSetting({
                  elevenVoice: event.target.value,
                })
              : setElevenVoice(event.target.value)
          }
        >
          {(0, LodashUniqBy.default)(
            [
              ...elevenCustomVoices,
              ...state3,
              {
                voice_id: elevenVoice,
              },
            ],
            "voice_id",
          )
            .filter((item) => item.voice_id)
            .map(({ voice_id, name }) => (
              <option value={voice_id} key={voice_id}>
                {name ||
                  _({
                    id: "e6ecnA",
                    values: {
                      voiceID: voice_id,
                    },
                  })}
              </option>
            ))}
        </SettingsElevenlabsVoiceSelect>
        {showAdvanced ? (
          <LinkIconButton
            data-element-id="settings-elevenlabs-hide-advanced-button"
            onClick={() => setShowAdvanced(false)}
          >
            <Trans id="A-GCyx" />
          </LinkIconButton>
        ) : (
          <LinkIconButton
            data-element-id="settings-elevenlabs-show-advanced-button"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" />
          </LinkIconButton>
        )}
      </div>
      {showAdvanced ? (
        <ReactJsxRuntime.Fragment>
          {!speechSettings && (
            <Stack1>
              <FieldLabel>
                <Trans id="_xJLUo" />
              </FieldLabel>
              {elevenCustomVoices.map((elevenCustomVoice, index) => (
                <RowCentered2
                  data-element-id="settings-elevenlabs-custom-voice-item"
                  data-element-key={elevenCustomVoice.id}
                  key={elevenCustomVoice.id}
                >
                  <SettingsElevenlabsCustomVoiceNameInput
                    data-element-key={elevenCustomVoice.id}
                    type="text"
                    placeholder={_({
                      id: "6YtxFj",
                    })}
                    autoComplete="off"
                    disabled={isDisabled}
                    value={elevenCustomVoice.name}
                    onChange={(event) => {
                      let elevenCustomVoices2 = [...elevenCustomVoices];
                      elevenCustomVoices2[index].name = event.target.value;
                      setElevenCustomVoices(elevenCustomVoices2);
                    }}
                  />
                  <TextInput
                    dir="ltr"
                    data-element-id="settings-elevenlabs-custom-voice-id-input"
                    data-element-key={elevenCustomVoice.id}
                    type="text"
                    placeholder={_({
                      id: "3BQnyB",
                    })}
                    autoComplete="off"
                    disabled={isDisabled}
                    value={elevenCustomVoice.voice_id}
                    onChange={(event) => {
                      let elevenCustomVoices2 = [...elevenCustomVoices];
                      elevenCustomVoices2[index].voice_id = event.target.value;
                      setElevenCustomVoices(elevenCustomVoices2);
                    }}
                  />
                  <ConfirmationButton
                    data-element-id="settings-elevenlabs-custom-voice-remove-button"
                    className="text-red-500 font-semibold min-w-[55px]"
                    onConfirmed={() => {
                      let elevenCustomVoices2 = [...elevenCustomVoices];
                      elevenCustomVoices2.splice(index, 1);
                      setElevenCustomVoices(elevenCustomVoices2);
                      elevenVoice === elevenCustomVoices[index].voice_id &&
                        setElevenVoice(state3[0]?.voice_id);
                    }}
                  >
                    <Trans id="t_YqKh" />
                  </ConfirmationButton>
                </RowCentered2>
              ))}
              <div className="flex items-center justify-start gap-2 mt-2">
                <SettingsElevenlabsAddCustomVoiceButton
                  onClick={() => {
                    setElevenCustomVoices((previousElevenCustomVoices) => [
                      ...previousElevenCustomVoices,
                      {
                        id: uuidv4(),
                        name: "",
                        voice_id: "",
                      },
                    ]);
                  }}
                >
                  <PlusIcon className="w-4 h-4" />{" "}
                  <span>
                    <Trans id="JRnw1i" />
                  </span>
                </SettingsElevenlabsAddCustomVoiceButton>
              </div>
            </Stack1>
          )}
          <Stack1>
            <FieldLabel>
              <Trans id="hDkkvu" />
            </FieldLabel>
            <SettingsElevenlabsModelSelect
              id="model"
              value={elevenModelID2}
              onChange={(event) =>
                handleChangeSpeechSetting
                  ? handleChangeSpeechSetting({
                      elevenModelID: event.target.value,
                    })
                  : setElevenModelID(event.target.value)
              }
            >
              <option value="eleven_multilingual_v2">
                Eleven Multilingual v2
              </option>
              <option value="eleven_turbo_v2">Eleven Turbo v2</option>
              <option value="eleven_turbo_v2_5">Eleven Turbo v2.5</option>
              <option value="eleven_flash_v2">Eleven Flash v2</option>
              <option value="eleven_flash_v2_5">Eleven Flash v2.5</option>
              <option value="eleven_v3">Eleven v3</option>
              <option value="eleven_v4">Eleven v4</option>
            </SettingsElevenlabsModelSelect>
          </Stack1>
          <Stack1>
            <RowBetween>
              <FieldLabel>
                <Trans id="_sL-_p" />
              </FieldLabel>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {speechSettings?.elevenStability ?? elevenStability}
              </span>
            </RowBetween>
            <div className="w-full">
              <RangeInput
                data-element-id="settings-elevenlabs-stability-input"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={speechSettings?.elevenStability ?? elevenStability}
                onChange={(event) =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        elevenStability: event.target.value,
                      })
                    : setElevenStability(event.target.value)
                }
              />
              <div className="text-gray-500 text-xs flex items-center justify-between">
                <div>
                  <Trans id="SjsPQu" />
                </div>
                <div>
                  <Trans id="3xm05L" />
                </div>
              </div>
            </div>
            <GrayCaption>
              <Trans id="6sxUIo" />
            </GrayCaption>
            {"eleven_v3" === elevenModelID2 &&
              ![0, 0.5, 1].includes(
                parseFloat(speechSettings?.elevenStability ?? elevenStability),
              ) && (
                <div className="text-xs text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-2 mt-2">
                  <Trans id="dgxHR7" />
                </div>
              )}
          </Stack1>
          <Stack1>
            <RowBetween>
              <FieldLabel>
                <Trans id="Og2jRc" />
              </FieldLabel>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {speechSettings?.elevenClarity ?? elevenClarity}
              </span>
            </RowBetween>
            <div className="w-full">
              <RangeInput
                data-element-id="settings-elevenlabs-clarity-input"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={speechSettings?.elevenClarity ?? elevenClarity}
                onChange={(event) =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        elevenClarity: event.target.value,
                      })
                    : setElevenClarity(event.target.value)
                }
              />
              <div className="text-gray-500 text-xs flex items-center justify-between">
                <div>
                  <Trans id="nTWWCZ" />
                </div>
                <div>
                  <Trans id="yx_fMc" />
                </div>
              </div>
            </div>
            <GrayCaption>
              <Trans id="1RkbIp" />
            </GrayCaption>
          </Stack1>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </Stack4>
  );
}
export { ElevenLabsSpeechSettings };
