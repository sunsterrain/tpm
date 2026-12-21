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
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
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
    <Stack space="4">
      {elevenAPIKey ||
      chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey ||
      speechSettings ? null : (
        <div className="text-xs text-red-500">
          <Trans id="jF__iB" />
        </div>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey &&
        !speechSettings && (
          <Stack space="1">
            <FieldLabel weight="semibold" fixed>
              <span className={elevenAPIKey ? "" : "text-red-500"}>
                <Trans id="gJaAE1" />
              </span>
              : (
              <TextLink
                data-element-id="settings-elevenlabs-register-link"
                href="https://beta.elevenlabs.io/"
                target="_blank"
                rel="noopener noreferrer"
                variant="link"
              >
                <Trans id="JhXfkQ" />
              </TextLink>
              )
            </FieldLabel>
            <Stack layout="row" align="center" justify="center" gap="2">
              <Field
                as="input"
                data-element-id="settings-elevenlabs-api-key-input"
                type="password"
                disabled={isDisabled}
                placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                variant="raised"
                scale="field"
                rounded="md"
                layout="none"
                autoComplete="off"
                value={elevenAPIKey}
                onChange={(event) => setElevenAPIKey(event.target.value)}
              />
              <Button
                data-element-id="settings-elevenlabs-check-key-button"
                onClick={() => callback2()}
                type="submit"
                disabled={isDisabled}
                variant="primary"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="sm"
                padding="md"
                className="flex-shrink-0"
              >
                <span>
                  <Trans id="hlKjs_" />
                </span>
              </Button>
            </Stack>
            {state ? <div className="text-red-500 text-sm">{state}</div> : null}
            {state2 ? (
              <div className="text-green-500 text-sm">
                <Trans id="eDPfNj" />
              </div>
            ) : null}
            <div className="text-xs text-gray-500 my-4">
              <Trans id="UIpYys" />
            </div>
          </Stack>
        )}
      <Stack layout="row" align="center" justify="center" gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="cKuv8v" />
        </FieldLabel>
        <Field
          as="select"
          data-element-id="settings-elevenlabs-voice-select"
          id="model"
          variant="ringGray"
          scale="selectCompact"
          rounded="md"
          layout="borderless"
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
        </Field>
        {showAdvanced ? (
          <button
            data-element-id="settings-elevenlabs-hide-advanced-button"
            className="text-blue-500 flex-shrink-0"
            onClick={() => setShowAdvanced(false)}
          >
            <Trans id="A-GCyx" />
          </button>
        ) : (
          <button
            data-element-id="settings-elevenlabs-show-advanced-button"
            className="text-blue-500 flex-shrink-0"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" />
          </button>
        )}
      </Stack>
      {showAdvanced ? (
        <ReactJsxRuntime.Fragment>
          {!speechSettings && (
            <Stack space="1">
              <FieldLabel weight="semibold" fixed>
                <Trans id="_xJLUo" />
              </FieldLabel>
              {elevenCustomVoices.map((elevenCustomVoice, index) => (
                <Stack
                  data-element-id="settings-elevenlabs-custom-voice-item"
                  data-element-key={elevenCustomVoice.id}
                  layout="row"
                  align="center"
                  justify="center"
                  gap="2"
                  key={elevenCustomVoice.id}
                >
                  <Field
                    as="input"
                    data-element-id="settings-elevenlabs-custom-voice-name-input"
                    data-element-key={elevenCustomVoice.id}
                    type="text"
                    placeholder={_({
                      id: "6YtxFj",
                    })}
                    variant="raisedLight"
                    scale="field"
                    rounded="md"
                    layout="none"
                    className="dark:border-gray-500"
                    autoComplete="off"
                    disabled={isDisabled}
                    value={elevenCustomVoice.name}
                    onChange={(event) => {
                      let elevenCustomVoices2 = [...elevenCustomVoices];
                      elevenCustomVoices2[index].name = event.target.value;
                      setElevenCustomVoices(elevenCustomVoices2);
                    }}
                  />
                  <Field
                    as="input"
                    dir="ltr"
                    data-element-id="settings-elevenlabs-custom-voice-id-input"
                    data-element-key={elevenCustomVoice.id}
                    type="text"
                    placeholder={_({
                      id: "3BQnyB",
                    })}
                    variant="raisedLight"
                    scale="field"
                    rounded="md"
                    layout="none"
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
                </Stack>
              ))}
              <Stack
                layout="row"
                align="center"
                justify="start"
                gap="2"
                className="mt-2"
              >
                <Button
                  data-element-id="settings-elevenlabs-add-custom-voice-button"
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
                  variant="link"
                  weight="semibold"
                  layout="rowStart"
                  gap="2"
                >
                  <PlusIcon className="w-4 h-4" />{" "}
                  <span>
                    <Trans id="JRnw1i" />
                  </span>
                </Button>
              </Stack>
            </Stack>
          )}
          <Stack space="1">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" />
            </FieldLabel>
            <Field
              as="select"
              data-element-id="settings-elevenlabs-model-select"
              id="model"
              variant="ringGrayDim"
              scale="selectCompact"
              rounded="md"
              layout="borderless"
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
            </Field>
          </Stack>
          <Stack space="1">
            <Stack layout="row" align="center" justify="between">
              <FieldLabel weight="semibold" fixed>
                <Trans id="_sL-_p" />
              </FieldLabel>
              <Text as="span" tone="body" scale="xs">
                {speechSettings?.elevenStability ?? elevenStability}
              </Text>
            </Stack>
            <Stack fullWidth>
              <Field
                as="input"
                data-element-id="settings-elevenlabs-stability-input"
                type="range"
                variant="filled"
                scale="slider"
                rounded="lg"
                className="transparent cursor-pointer appearance-none"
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
              <Stack
                layout="row"
                align="center"
                justify="between"
                textSize="xs"
                className="text-gray-500"
              >
                <div>
                  <Trans id="SjsPQu" />
                </div>
                <div>
                  <Trans id="3xm05L" />
                </div>
              </Stack>
            </Stack>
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
          </Stack>
          <Stack space="1">
            <Stack layout="row" align="center" justify="between">
              <FieldLabel weight="semibold" fixed>
                <Trans id="Og2jRc" />
              </FieldLabel>
              <Text as="span" tone="body" scale="xs">
                {speechSettings?.elevenClarity ?? elevenClarity}
              </Text>
            </Stack>
            <Stack fullWidth>
              <Field
                as="input"
                data-element-id="settings-elevenlabs-clarity-input"
                type="range"
                variant="filled"
                scale="slider"
                rounded="lg"
                className="transparent cursor-pointer appearance-none"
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
              <Stack
                layout="row"
                align="center"
                justify="between"
                textSize="xs"
                className="text-gray-500"
              >
                <div>
                  <Trans id="nTWWCZ" />
                </div>
                <div>
                  <Trans id="yx_fMc" />
                </div>
              </Stack>
            </Stack>
            <GrayCaption>
              <Trans id="1RkbIp" />
            </GrayCaption>
          </Stack>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </Stack>
  );
}
export { ElevenLabsSpeechSettings };
