import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import ElevenLabsVoiceCatalog from "./ElevenLabsVoiceCatalog.jsx";
import uniqBy from "lodash/uniqBy";
import { useEffect, useState } from "react";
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
import { Box } from "../components/ui/Box.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const useElevenStability = createPersistedState("useElevenStability");
const useElevenClarity = createPersistedState("useElevenClarity");
const useElevenVoice = createPersistedState("useElevenVoice");
const useElevenAPIKey = createPersistedState("useElevenAPIKey");
const useElevenModelID = createPersistedState("useElevenModelID");
const useElevenCustomVoices = createPersistedState("useElevenCustomVoices");
function ElevenLabsSpeechSettings({
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  handleChangeSpeechSetting,
  useOrgEndpoint,
}) {
  const { i18n, _ } = useLingui();
  const [isDisabled, setIsDisabled] = useState(false);
  const [state, setState] = useState(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState(null);
  const [elevenStability, setElevenStability] = useElevenStability(0.75);
  const [elevenClarity, setElevenClarity] = useElevenClarity(0.75);
  const [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL");
  const [elevenModelID, setElevenModelID] = useElevenModelID(
    DEFAULT_ELEVEN_MODEL_ID,
  );
  const elevenModelID2 = resolveElevenModelID(
    speechSettings?.elevenModelID ?? elevenModelID,
  );
  const [elevenAPIKey, setElevenAPIKey] = useElevenAPIKey("");
  const [elevenCustomVoices, setElevenCustomVoices] = useElevenCustomVoices([]);
  const [voices, setVoices] = useState(ElevenLabsVoiceCatalog.voices);
  const debouncedValue = useDebouncedValue(elevenAPIKey, 1e3);
  const chatRuntimeContext = useChatRuntimeContext();
  const loadVoices = async () => {
    try {
      if (
        !elevenAPIKey &&
        !chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey &&
        !useOrgEndpoint
      ) {
        setVoices(ElevenLabsVoiceCatalog.voices);
        return;
      }
      const response = await fetch(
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
      );
      const data = await response.json();
      if (data?.voices) {
        setVoices(data.voices);
        var voices = data.voices;
        if (
          !speechSettings &&
          ![...voices, ...elevenCustomVoices]
            .map((item) => item.voice_id)
            .includes(elevenVoice)
        ) {
          setElevenCustomVoices((previousElevenCustomVoices) => [
            ...previousElevenCustomVoices,
            {
              id: uuidv4(),
              name: "",
              voice_id: elevenVoice,
            },
          ]);
        }
      } else setVoices(ElevenLabsVoiceCatalog.voices);
    } catch (error) {
      setVoices(ElevenLabsVoiceCatalog.voices);
      console.error(error);
    }
  };
  useEffect(() => {
    loadVoices();
  }, [debouncedValue]);
  const testVoice = async () => {
    setIsDisabled(true);
    setIsTestSuccessful(false);
    setState("");
    try {
      const response = await fetch("https://api.elevenlabs.io/v1/voices", {
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": elevenAPIKey,
        },
        method: "GET",
      });
      if (response.status >= 400) {
        const data = await response.json();
        setState((data.detail && data.detail.message) || i18n._(messageFWsBTs));
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setState(i18n._(messageFWsBTs));
        setIsDisabled(false);
        return;
      }
      setIsTestSuccessful(true);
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
        <Box textSize="xs" tone="error">
          <Trans
            id="jF__iB" /* Please enter your ElevenLabs API key to start using text-to-speech. */
          />
        </Box>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey &&
        !speechSettings && (
          <Stack space="1">
            <FieldLabel weight="semibold" fixed>
              <span className={elevenAPIKey ? "" : "text-red-500"}>
                <Trans id="gJaAE1" /* ElevenLabs API Key */ />
              </span>
              : (
              <TextLink
                data-element-id="settings-elevenlabs-register-link"
                href="https://beta.elevenlabs.io/"
                target="_blank"
                rel="noopener noreferrer"
                variant="link"
              >
                <Trans id="JhXfkQ" /* Register Here */ />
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
                onClick={() => testVoice()}
                type="submit"
                disabled={isDisabled}
                gap="2"
                className="flex-shrink-0"
              >
                <span>
                  <Trans id="hlKjs_" /* Check Key */ />
                </span>
              </ActionButton>
            </CenteredRow>
            {state ? <RedSmallNote>{state}</RedSmallNote> : null}
            {isTestSuccessful ? (
              <GreenSmallBlock>
                <Trans id="eDPfNj" /* 🎉 Awesome. API Key is working! */ />
              </GreenSmallBlock>
            ) : null}
            <Stack textSize="xs" tone="captionGray" my="4">
              <Trans
                id="UIpYys" /* Note: You pay for your own API usage directly to ElevenLabs. API requests to ElevenLabs ar... */
              />
            </Stack>
          </Stack>
        )}
      <CenteredRow gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="cKuv8v" /* Voice: */ />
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
              ...voices,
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
                    id: "e6ecnA" /* Custom ({voiceID}) */,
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
            <Trans id="A-GCyx" /* Hide Advanced */ />
          </LinkIconButton>
        ) : (
          <LinkIconButton
            data-element-id="settings-elevenlabs-show-advanced-button"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" /* Advanced Options */ />
          </LinkIconButton>
        )}
      </CenteredRow>
      {showAdvanced ? (
        <>
          {!speechSettings && (
            <Stack space="1">
              <FieldLabel weight="semibold" fixed>
                <Trans id="_xJLUo" /* Custom Voices: */ />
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
                      id: "6YtxFj" /* Name */,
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
                      const elevenCustomVoices2 = [...elevenCustomVoices];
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
                      id: "3BQnyB" /* Voice ID */,
                    })}
                    variant="raisedLight"
                    scale="field"
                    rounded="md"
                    layout="none"
                    autoComplete="off"
                    disabled={isDisabled}
                    value={elevenCustomVoice.voice_id}
                    onChange={(event) => {
                      const elevenCustomVoices2 = [...elevenCustomVoices];
                      elevenCustomVoices2[index].voice_id = event.target.value;
                      setElevenCustomVoices(elevenCustomVoices2);
                    }}
                  />
                  <ConfirmationButton
                    data-element-id="settings-elevenlabs-custom-voice-remove-button"
                    weight="semibold"
                    tone="error"
                    className="min-w-[55px]"
                    onConfirmed={() => {
                      const elevenCustomVoices2 = [...elevenCustomVoices];
                      elevenCustomVoices2.splice(index, 1);
                      setElevenCustomVoices(elevenCustomVoices2);
                      if (elevenVoice === elevenCustomVoices[index].voice_id) {
                        setElevenVoice(voices[0]?.voice_id);
                      }
                    }}
                  >
                    <Trans id="t_YqKh" /* Remove */ />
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
                    <Trans id="JRnw1i" /* Add Custom Voice */ />
                  </span>
                </LinkButton>
              </Row>
            </Stack>
          )}
          <Stack space="1">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" /* Model: */ />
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
                <Trans id="_sL-_p" /* Stability */ />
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
                start={<Trans id="SjsPQu" /* More variable */ />}
                end={<Trans id="3xm05L" /* More stable */ />}
              />
            </Stack>
            <GrayCaption>
              <Trans
                id="6sxUIo" /* Increasing stability will make the voice more consistent between re-generations, but it ca... */
              />
            </GrayCaption>
            {elevenModelID2 === "eleven_v3" &&
              ![0, 0.5, 1].includes(
                parseFloat(speechSettings?.elevenStability ?? elevenStability),
              ) && (
                <Box
                  line="redSoft"
                  padding="2"
                  rounded="lg"
                  textSize="xs"
                  mt="2"
                  bordered
                  tone="red"
                  fill="danger"
                  className="dark:text-red-500 dark:bg-red-900/10"
                >
                  <Trans
                    id="dgxHR7" /* ⚠️ Eleven v3 model only supports Stability values of 0, 0.5, or 1. Please adjust the slide... */
                  />
                </Box>
              )}
          </Stack>
          <Stack space="1">
            <SplitRow>
              <FieldLabel weight="semibold" fixed>
                <Trans id="Og2jRc" /* Clarity + Similarity enhancement */ />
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
                start={<Trans id="nTWWCZ" /* Low */ />}
                end={<Trans id="yx_fMc" /* High */ />}
              />
            </Stack>
            <GrayCaption>
              <Trans
                id="1RkbIp" /* High enhancement boosts overall voice clarity and target speaker similarity. Very high val... */
              />
            </GrayCaption>
          </Stack>
        </>
      ) : null}
    </Stack>
  );
}
export { ElevenLabsSpeechSettings };
