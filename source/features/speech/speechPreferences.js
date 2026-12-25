import { createPersistedState } from "../../services/storage/persistedState.js";

export const useShowPlayButton = createPersistedState("useShowPlayButton");
export const useAutoSpeech = createPersistedState("useAutoSpeech");
export const useVoiceLanguage = createPersistedState("useVoiceLanguage");
export const useWhisperPrompt = createPersistedState("useWhisperPrompt");
export const useGroqWhisperModel = createPersistedState("useGroqWhisperModel");
export const useGroqWhisperPrompt = createPersistedState(
  "useGroqWhisperPrompt",
);

export const useGroqAPIKey = createPersistedState("useGroqAPIKey");
export const useAzureWhisperAPIKey = createPersistedState(
  "useAzureWhisperAPIKey",
);

export const useAzureWhisperEndpoint = createPersistedState(
  "useAzureWhisperEndpoint",
);

export const useAzureWhisperPrompt = createPersistedState(
  "useAzureWhisperPrompt",
);

export const useTranscribeService = createPersistedState(
  "useTranscribeService",
);

export const useAutoStartRecord = createPersistedState("useAutoStartRecord");
export const useBrowserVoice = createPersistedState("useBrowserVoice");
export const useBrowserVoiceRate = createPersistedState("useBrowserVoiceRate");
export const useBrowserVoicePitch = createPersistedState(
  "useBrowserVoicePitch",
);

export const useElevenStability = createPersistedState("useElevenStability");
export const useElevenClarity = createPersistedState("useElevenClarity");
export const useElevenVoice = createPersistedState("useElevenVoice");
export const useElevenAPIKey = createPersistedState("useElevenAPIKey");
export const useElevenModelID = createPersistedState("useElevenModelID");
export const useElevenCustomVoices = createPersistedState(
  "useElevenCustomVoices",
);

export const useOpenAISpeechVoice = createPersistedState(
  "useOpenAISpeechVoice",
);

export const useOpenAISpeechModel = createPersistedState(
  "useOpenAISpeechModel",
);

export const useOpenAISpeechSpeed = createPersistedState(
  "useOpenAISpeechSpeed",
);

export const useSpeechVolume = createPersistedState("useSpeechVolume");
export const useSpeechSource = createPersistedState("useSpeechSource");
