import { RuntimeEnvironment } from "../../../services/browser/RuntimeEnvironment.js";

export const OPENAI_COMPLETION_ENDPOINTS = [
  "https://api.openai.com/v1/chat/completions",
  RuntimeEnvironment(),
];
