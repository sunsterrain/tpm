import { i18n } from "@lingui/core";

export const thinkingEffortOptions = [
  {
    value: "low",
    label: () => i18n._("Low"),
    arrowCount: 1,
  },
  {
    value: "medium",
    label: () => i18n._("Medium"),
    arrowCount: 2,
  },
  {
    value: "high",
    label: () => i18n._("High"),
    arrowCount: 3,
  },
  {
    value: "xhigh",
    label: () => i18n._("Extra High"),
    icon: "bolt",
  },
  {
    value: "max",
    label: () => i18n._("Max"),
    icon: "bolt-plus",
  },
];
