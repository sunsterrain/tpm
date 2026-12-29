import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useShowPlayButton = createPersistedState<boolean>("useShowPlayButton");
export const useAutoSpeech = createPersistedState<boolean>("useAutoSpeech");
export const useVoiceLanguage = createPersistedState<string>("useVoiceLanguage");
export const useWhisperPrompt = createPersistedState<string>("useWhisperPrompt");
export const useGroqWhisperModel = createPersistedState<string>("useGroqWhisperModel");
export const useGroqWhisperPrompt = createPersistedState<string>("useGroqWhisperPrompt");

export const useGroqAPIKey = createPersistedState<string>("useGroqAPIKey");
export const useAzureWhisperAPIKey = createPersistedState<string>("useAzureWhisperAPIKey");

export const useAzureWhisperEndpoint = createPersistedState<string>("useAzureWhisperEndpoint");

export const useAzureWhisperPrompt = createPersistedState<string>("useAzureWhisperPrompt");

export const useTranscribeService = createPersistedState<string>("useTranscribeService");

export const useAutoStartRecord = createPersistedState<boolean>("useAutoStartRecord");
export const useBrowserVoice = createPersistedState<any>("useBrowserVoice");
export const useBrowserVoiceRate = createPersistedState<number>("useBrowserVoiceRate");
export const useBrowserVoicePitch = createPersistedState<number>("useBrowserVoicePitch");

export const useElevenStability = createPersistedState<number>("useElevenStability");
export const useElevenClarity = createPersistedState<number>("useElevenClarity");
export const useElevenVoice = createPersistedState<string>("useElevenVoice");
export const useElevenAPIKey = createPersistedState<string>("useElevenAPIKey");
export const useElevenModelID = createPersistedState<string>("useElevenModelID");
export const useElevenCustomVoices = createPersistedState<any[]>("useElevenCustomVoices");

export const useOpenAISpeechVoice = createPersistedState<string>("useOpenAISpeechVoice");

export const useOpenAISpeechModel = createPersistedState<string>("useOpenAISpeechModel");

export const useOpenAISpeechSpeed = createPersistedState<number>("useOpenAISpeechSpeed");

export const useSpeechVolume = createPersistedState<number>("useSpeechVolume");
export const useSpeechSource = createPersistedState<string>("useSpeechSource");
