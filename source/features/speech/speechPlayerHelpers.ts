import PQueue from "p-queue";
import { useSpeechVolume } from "./speechPreferences.ts";

export const speechRequestQueue = new PQueue({
  concurrency: 1,
});

export function useClampedSpeechVolume() {
  const [speechVolume, setSpeechVolume] = useSpeechVolume(1);
  const numericVolume = Number(speechVolume);
  return [
    Number.isFinite(numericVolume) ? Math.min(1, Math.max(0, numericVolume)) : 1,
    setSpeechVolume,
  ];
}
