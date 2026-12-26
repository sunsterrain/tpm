import { i18n } from "@lingui/core";

export const thinkingEffortOptions = [
  {
    value: "low",
    label: () =>
      i18n._({
        id: "nTWWCZ" /* Low */,
      }),
    arrowCount: 1,
  },
  {
    value: "medium",
    label: () =>
      i18n._({
        id: "agPptk" /* Medium */,
      }),
    arrowCount: 2,
  },
  {
    value: "high",
    label: () =>
      i18n._({
        id: "yx_fMc" /* High */,
      }),
    arrowCount: 3,
  },
  {
    value: "xhigh",
    label: () =>
      i18n._({
        id: "3Ski8l" /* Extra High */,
      }),
    icon: "bolt",
  },
  {
    value: "max",
    label: () =>
      i18n._({
        id: "CK1KXz" /* Max */,
      }),
    icon: "bolt-plus",
  },
];
