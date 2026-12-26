import type { Model } from "../../shared/types";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.jsx";
import { RadialIndicatorIcon } from "../../shared/icons/RadialIndicatorIcon.jsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { EyeIcon } from "../../shared/icons/EyeIcon.jsx";
import { PuzzlePieceIcon } from "../../shared/icons/PuzzlePieceIcon.jsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.jsx";

// What a model can do, in the order the details card lists it.
export function describeModelCapabilities(modelInfo: Model, translate: (...args: any[]) => any) {
  return [
    {
      label: translate({
        id: "ohUJJM" /* Plugins */,
      }),
      isSupported: modelInfo.pluginSupported,
      icon: PuzzlePieceIcon,
    },
    {
      label: translate({
        id: "KMO2YP" /* Vision */,
      }),
      isSupported: modelInfo.visionSupported,
      icon: EyeIcon,
    },
    {
      label: translate({
        id: "g0_9nA" /* Prompt caching */,
      }),
      isSupported: modelInfo.promptCachingSupported,
      icon: HistoryRefreshIcon,
    },
    {
      label: translate({
        id: "n39nZ6" /* System role */,
      }),
      isSupported: modelInfo.systemMessageSupported !== false,
      icon: UserOutlineIcon,
    },
    {
      label: translate({
        id: "_vJase" /* Streaming */,
      }),
      isSupported: modelInfo.streamOutputSupported !== false,
      icon: PlayIcon,
    },
    {
      label: translate({
        id: "Uxo4-G" /* Thinking mode */,
      }),
      isSupported: modelInfo.thinkingSupported,
      icon: RadialIndicatorIcon,
    },
    {
      label: translate({
        id: "rWBNca" /* Background mode */,
      }),
      isSupported: modelInfo.backgroundSupported,
      icon: ClockHistoryIcon,
    },
  ];
}
