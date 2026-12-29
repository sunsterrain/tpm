// The thresholds in slider order; each value also maps back to its position.
export const GEMINI_SAFETY_THRESHOLDS: any[] = [
  {
    label: "none",
    labelMsg: {
      id: "Block none",
    },
    value: "BLOCK_NONE",
  },
  {
    label: "few",
    labelMsg: {
      id: "few",
    },
    value: "BLOCK_ONLY_HIGH",
  },
  {
    label: "some",
    labelMsg: {
      id: "some",
    },
    value: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: "most",
    labelMsg: {
      id: "most",
    },
    value: "BLOCK_LOW_AND_ABOVE",
  },
];

GEMINI_SAFETY_THRESHOLDS.forEach((item, index) => {
  GEMINI_SAFETY_THRESHOLDS[item.value] = index;
});
