import { SpeechSlider } from "./SpeechSlider.jsx";
import { ElevenLabsApiKeyField } from "./ElevenLabsApiKeyField.jsx";
import { ElevenLabsVoicePicker } from "./ElevenLabsVoicePicker.jsx";
import { ElevenLabsCustomVoices } from "./ElevenLabsCustomVoices.jsx";
import { ElevenLabsStabilityField } from "./ElevenLabsStabilityField.jsx";

import { useLingui, Trans } from "@lingui/react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import ElevenLabsVoiceCatalog from "./ElevenLabsVoiceCatalog.js";

import { useEffect, useState } from "react";

import {
  DEFAULT_ELEVEN_MODEL_ID,
  resolveElevenModelID,
} from "../../services/storage/ChatStorage.js";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import { v4 as uuidv4 } from "uuid";
import { Stack } from "../../shared/ui/Stack.jsx";

import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.jsx";

import {
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenAPIKey,
  useElevenModelID,
  useElevenCustomVoices,
} from "./speechPreferences.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

export function ElevenLabsSpeechSettings({
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  handleChangeSpeechSetting,
  useOrgEndpoint,
}) {
  const { i18n, _ } = useLingui();
  const [isTestingVoice, setIsTestingVoice] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState(null);
  const [elevenStability, setElevenStability] = useElevenStability(0.75);
  const [elevenClarity, setElevenClarity] = useElevenClarity(0.75);
  const [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL");
  const [elevenModelID, setElevenModelID] = useElevenModelID(DEFAULT_ELEVEN_MODEL_ID);
  const activeModelID = resolveElevenModelID(speechSettings?.elevenModelID ?? elevenModelID);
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
        chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey || useOrgEndpoint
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
      const json = await response.json();
      if (json?.voices) {
        setVoices(json.voices);
        const voices = json.voices;
        if (
          !speechSettings &&
          ![...voices, ...elevenCustomVoices].map((item) => item.voice_id).includes(elevenVoice)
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
    setIsTestingVoice(true);
    setIsTestSuccessful(false);
    setErrorMessage("");
    try {
      const response = await fetch("https://api.elevenlabs.io/v1/voices", {
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": elevenAPIKey,
        },
        method: "GET",
      });
      if (response.status >= 400) {
        const json = await response.json();
        setErrorMessage((json.detail && json.detail.message) || i18n._(somethingWentWrongMessage));
        setIsTestingVoice(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsTestingVoice(false);
        return;
      }
      setIsTestSuccessful(true);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsTestingVoice(false);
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
      {!chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey && !speechSettings && (
        <ElevenLabsApiKeyField
          elevenAPIKey={elevenAPIKey}
          isDisabled={isTestingVoice}
          setElevenAPIKey={setElevenAPIKey}
          testVoice={testVoice}
          errorMessage={errorMessage}
          isTestSuccessful={isTestSuccessful}
        />
      )}
      <ElevenLabsVoicePicker
        speechSettings={speechSettings}
        elevenVoice={elevenVoice}
        handleChangeSpeechSetting={handleChangeSpeechSetting}
        setElevenVoice={setElevenVoice}
        elevenCustomVoices={elevenCustomVoices}
        voices={voices}
        showAdvanced={showAdvanced}
        setShowAdvanced={setShowAdvanced}
      />
      {showAdvanced ? (
        <>
          {!speechSettings && (
            <ElevenLabsCustomVoices
              elevenCustomVoices={elevenCustomVoices}
              isDisabled={isTestingVoice}
              setElevenCustomVoices={setElevenCustomVoices}
              elevenVoice={elevenVoice}
              setElevenVoice={setElevenVoice}
              voices={voices}
            />
          )}
          <Stack space="1">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" /* Model: */ />
            </FieldLabel>
            <CompactSelectField
              data-element-id="settings-elevenlabs-model-select"
              id="model"
              variant="ringGrayDim"
              value={activeModelID}
              onChange={(event) =>
                handleChangeSpeechSetting
                  ? handleChangeSpeechSetting({
                      elevenModelID: event.target.value,
                    })
                  : setElevenModelID(event.target.value)
              }
            >
              <option value="eleven_multilingual_v2">Eleven Multilingual v2</option>
              <option value="eleven_turbo_v2">Eleven Turbo v2</option>
              <option value="eleven_turbo_v2_5">Eleven Turbo v2.5</option>
              <option value="eleven_flash_v2">Eleven Flash v2</option>
              <option value="eleven_flash_v2_5">Eleven Flash v2.5</option>
              <option value="eleven_v3">Eleven v3</option>
              <option value="eleven_v4">Eleven v4</option>
            </CompactSelectField>
          </Stack>
          <ElevenLabsStabilityField
            speechSettings={speechSettings}
            elevenStability={elevenStability}
            handleChangeSpeechSetting={handleChangeSpeechSetting}
            setElevenStability={setElevenStability}
            activeModelID={activeModelID}
          />
          <Stack space="1">
            <SplitRow>
              <FieldLabel weight="semibold" fixed>
                <Trans id="Og2jRc" /* Clarity + Similarity enhancement */ />
              </FieldLabel>
              <Text scale="xs" tone="body">
                {speechSettings?.elevenClarity ?? elevenClarity}
              </Text>
            </SplitRow>
            <SpeechSlider
              elementId="settings-elevenlabs-clarity-input"
              settingName="elevenClarity"
              max={1}
              step={0.05}
              speechSettings={speechSettings}
              handleChangeSpeechSetting={handleChangeSpeechSetting}
              savedValue={elevenClarity}
              onSaveValue={setElevenClarity}
              startLabel={<Trans id="nTWWCZ" /* Low */ />}
              endLabel={<Trans id="yx_fMc" /* High */ />}
            />
            <Text as="div" scale="xs" tone="captionGray">
              <Trans
                id="1RkbIp" /* High enhancement boosts overall voice clarity and target speaker similarity. Very high val... */
              />
            </Text>
          </Stack>
        </>
      ) : null}
    </Stack>
  );
}
