import PQueue from "p-queue";
import { useSpeechVolume } from "./speechPreferences.js";

export const speechRequestQueue = new PQueue({
  concurrency: 1,
});

export function useClampedSpeechVolume() {
  const [speechVolume, setSpeechVolume] = useSpeechVolume(1);
  const NumberResult = Number(speechVolume);
  return [
    Number.isFinite(NumberResult) ? Math.min(1, Math.max(0, NumberResult)) : 1,
    setSpeechVolume,
  ];
}
