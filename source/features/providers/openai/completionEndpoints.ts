import { RuntimeEnvironment } from "../../../services/browser/RuntimeEnvironment.ts";

export const OPENAI_COMPLETION_ENDPOINTS = [
  "https://api.openai.com/v1/chat/completions",
  RuntimeEnvironment(),
];
