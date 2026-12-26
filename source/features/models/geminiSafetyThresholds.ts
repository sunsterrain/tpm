// The thresholds in slider order; each value also maps back to its position.
export const GEMINI_SAFETY_THRESHOLDS: any[] = [
  {
    label: "none",
    labelMsg: {
      id: "rx-A3z" /* Block none */,
    },
    value: "BLOCK_NONE",
  },
  {
    label: "few",
    labelMsg: {
      id: "CqwVKx" /* few */,
    },
    value: "BLOCK_ONLY_HIGH",
  },
  {
    label: "some",
    labelMsg: {
      id: "nkDDjy" /* some */,
    },
    value: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: "most",
    labelMsg: {
      id: "4_Hpmq" /* most */,
    },
    value: "BLOCK_LOW_AND_ABOVE",
  },
];

GEMINI_SAFETY_THRESHOLDS.forEach((item, index) => {
  GEMINI_SAFETY_THRESHOLDS[item.value] = index;
});
