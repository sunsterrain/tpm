import { DEFAULT_ELEVEN_MODEL_ID } from "../../services/storage/ChatStorage.jsx";

export const keyboardShortcuts = {
  search: "K",
  sidebar: "B",
  newChat: "N",
  resetChat: "R",
  regenerate: "E",
  share: "S",
  clearContext: "J",
  togglePlugins: "P",
  copyLastMessage: "C",
  openVoiceInput: "V",
  toggleTempChat: "T",
};

export const OPENAI_SPEECH_VOICES = [
  "alloy",
  "echo",
  "fable",
  "onyx",
  "nova",
  "shimmer",
];

export const speechRecognitionProviders = {
  BROWSER: "browser",
  OPENAI_WHISPER: "whisper",
  GROQ_WHISPER: "groq-whisper",
  AZURE_WHISPER: "azure-whisper",
};

export const DEFAULT_SPEECH_SETTINGS = {
  elevenStability: 0.75,
  elevenClarity: 0.75,
  elevenVoice: "EXAVITQu4vr4xnSDxMaL",
  elevenModelID: DEFAULT_ELEVEN_MODEL_ID,
  openAISpeechVoice: OPENAI_SPEECH_VOICES[0],
  openAISpeechModel: "tts-1",
  openAISpeechSpeed: 1,
  browserVoiceRate: 1,
  browserVoicePitch: 1,
  autoSpeech: false,
};
