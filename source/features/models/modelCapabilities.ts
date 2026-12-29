import type { Model, Translate } from "../../shared/types";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.tsx";
import { RadialIndicatorIcon } from "../../shared/icons/RadialIndicatorIcon.tsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.tsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.tsx";
import { EyeIcon } from "../../shared/icons/EyeIcon.tsx";
import { PuzzlePieceIcon } from "../../shared/icons/PuzzlePieceIcon.tsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.tsx";

// What a model can do, in the order the details card lists it.
export function describeModelCapabilities(modelInfo: Model, translate: Translate) {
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
