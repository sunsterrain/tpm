import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import ElevenLabsVoiceCatalog from "./ElevenLabsVoiceCatalog.jsx";
import uniqBy from "lodash/uniqBy";
import * as React from "react";
import { PlusIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import {
  DEFAULT_ELEVEN_MODEL_ID,
  resolveElevenModelID,
} from "../ChatStorage.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { createPersistedState } from "../LocalState.jsx";
import { v4 as uuidv4 } from "uuid";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Field } from "../components/ui/Field.jsx";
import { RangeSlider } from "../components/ui/RangeSlider.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { LinkIconButton } from "../components/common/LinkIconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GrayCaption } from "../components/common/GrayCaption.jsx";
import { RangeEndLabels } from "../components/blocks/RangeEndLabels.jsx";
let messageFWsBTs = {
  id: "fWsBTs",
};
let useElevenStability = createPersistedState("useElevenStability");
let useElevenClarity = createPersistedState("useElevenClarity");
let useElevenVoice = createPersistedState("useElevenVoice");
let useElevenAPIKey = createPersistedState("useElevenAPIKey");
let useElevenModelID = createPersistedState("useElevenModelID");
let useElevenCustomVoices = createPersistedState("useElevenCustomVoices");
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
    [elevenModelID, setElevenModelID] = useElevenModelID(
      DEFAULT_ELEVEN_MODEL_ID,
    ),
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
            <CenteredRow gap="2">
              <Field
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
              <ActionButton
                data-element-id="settings-elevenlabs-check-key-button"
                onClick={() => callback2()}
                type="submit"
                disabled={isDisabled}
                gap="2"
                className="flex-shrink-0"
              >
                <span>
                  <Trans id="hlKjs_" />
                </span>
              </ActionButton>
            </CenteredRow>
            {state ? <RedSmallNote>{state}</RedSmallNote> : null}
            {state2 ? (
              <GreenSmallBlock>
                <Trans id="eDPfNj" />
              </GreenSmallBlock>
            ) : null}
            <Stack textSize="xs" className="text-gray-500" my="4">
              <Trans id="UIpYys" />
            </Stack>
          </Stack>
        )}
      <CenteredRow gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="cKuv8v" />
        </FieldLabel>
        <SelectField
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
          {uniqBy(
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
        </SelectField>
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
      </CenteredRow>
      {showAdvanced ? (
        <>
          {!speechSettings && (
            <Stack space="1">
              <FieldLabel weight="semibold" fixed>
                <Trans id="_xJLUo" />
              </FieldLabel>
              {elevenCustomVoices.map((elevenCustomVoice, index) => (
                <CenteredRow
                  data-element-id="settings-elevenlabs-custom-voice-item"
                  data-element-key={elevenCustomVoice.id}
                  gap="2"
                  key={elevenCustomVoice.id}
                >
                  <Field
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
                </CenteredRow>
              ))}
              <Row justify="start" gap="2" mt="2">
                <LinkButton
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
                  weight="semibold"
                  layout="rowStart"
                  gap="2"
                >
                  <PlusIcon className="w-4 h-4" />{" "}
                  <span>
                    <Trans id="JRnw1i" />
                  </span>
                </LinkButton>
              </Row>
            </Stack>
          )}
          <Stack space="1">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" />
            </FieldLabel>
            <SelectField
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
            </SelectField>
          </Stack>
          <Stack space="1">
            <SplitRow>
              <FieldLabel weight="semibold" fixed>
                <Trans id="_sL-_p" />
              </FieldLabel>
              <Text scale="xs" tone="body">
                {speechSettings?.elevenStability ?? elevenStability}
              </Text>
            </SplitRow>
            <Stack fullWidth>
              <RangeSlider
                data-element-id="settings-elevenlabs-stability-input"
                type="range"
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
              <RangeEndLabels
                start={<Trans id="SjsPQu" />}
                end={<Trans id="3xm05L" />}
              />
            </Stack>
            <GrayCaption>
              <Trans id="6sxUIo" />
            </GrayCaption>
            {elevenModelID2 === "eleven_v3" &&
              ![0, 0.5, 1].includes(
                parseFloat(speechSettings?.elevenStability ?? elevenStability),
              ) && (
                <div className="text-xs text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-2 mt-2">
                  <Trans id="dgxHR7" />
                </div>
              )}
          </Stack>
          <Stack space="1">
            <SplitRow>
              <FieldLabel weight="semibold" fixed>
                <Trans id="Og2jRc" />
              </FieldLabel>
              <Text scale="xs" tone="body">
                {speechSettings?.elevenClarity ?? elevenClarity}
              </Text>
            </SplitRow>
            <Stack fullWidth>
              <RangeSlider
                data-element-id="settings-elevenlabs-clarity-input"
                type="range"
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
              <RangeEndLabels
                start={<Trans id="nTWWCZ" />}
                end={<Trans id="yx_fMc" />}
              />
            </Stack>
            <GrayCaption>
              <Trans id="1RkbIp" />
            </GrayCaption>
          </Stack>
        </>
      ) : null}
    </Stack>
  );
}
export { ElevenLabsSpeechSettings };
