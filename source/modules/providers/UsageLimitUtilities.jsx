import { RuntimeEnvironmentApi as RuntimeEnvironmentApiImport } from "../state/RuntimeEnvironment.jsx";
import * as DateFnsLibToIntegerPackage from "date-fns/_lib/toInteger";
const DateFnsLibToIntegerImport = {
  f: DateFnsLibToIntegerPackage["default"]
};
import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["toDate"]
};
import * as DateFnsLibRequiredArgsPackage from "date-fns/_lib/requiredArgs";
const DateFnsLibRequiredArgsImport = {
  f: DateFnsLibRequiredArgsPackage["default"]
};
import * as DateFnsPackage2 from "date-fns";
const DateFnsImport2 = {
  f: DateFnsPackage2["addMilliseconds"]
};
import * as DateFnsLibGetTimezoneOffsetInMillisecondsPackage from "date-fns/_lib/getTimezoneOffsetInMilliseconds";
const DateFnsLibGetTimezoneOffsetInMillisecondsImport = {
  f: DateFnsLibGetTimezoneOffsetInMillisecondsPackage["default"]
};
import * as DateFnsPackage3 from "date-fns";
const DateFnsImport3 = {
  f: DateFnsPackage3["differenceInCalendarMonths"]
};
import * as DateFnsPackage4 from "date-fns";
const DateFnsImport4 = {
  f: DateFnsPackage4["differenceInMilliseconds"]
};
import * as DateFnsLibRoundingMethodsPackage from "date-fns/_lib/roundingMethods";
const DateFnsLibRoundingMethodsImport = {
  f: DateFnsLibRoundingMethodsPackage["default"]
};
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
let UsageLimitUtilitiesApi;
let UsageLimitUtilitiesSection1;
RuntimeEnvironmentApiImport, UsageLimitUtilitiesApi = {
  w: 1e10,
  V: 3,
  k: 12096e5,
  m: function (e) {
    return e ? Math.round(e / 1e9 * 100) / 100 : 0;
  },
  W: function (e) {
    if ("string" != typeof e || !e.includes("@")) return e;
    let [t, r] = e.split("@");
    return t.length <= 2 ? `${t[0] || "*"}***@${r}` : `${t.slice(0, 2)}***@${r}`;
  }
}, DateFnsLibToIntegerImport, DateFnsImport, DateFnsLibRequiredArgsImport, DateFnsImport2, DateFnsLibGetTimezoneOffsetInMillisecondsImport, DateFnsImport3, DateFnsImport4, DateFnsLibRoundingMethodsImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let r = {
  MESSAGES_BY_TIME: "messagesByTime",
  CHARACTERS_BY_MESSAGE: "charactersByMessage",
  CHARACTERS_BY_MESSAGE_AND_TIME: "charactersByMessageAndTime",
  TOKENS_BY_TIME: "tokensByTime"
};
r.CHARACTERS_BY_MESSAGE_AND_TIME, r.CHARACTERS_BY_MESSAGE, r.MESSAGES_BY_TIME, r.TOKENS_BY_TIME;
let i = e => !!e?.name;
UsageLimitUtilitiesSection1 = {
  W: r,
  o: {
    PERIOD: "period",
    EVERYTIME: "everytime"
  },
  p: {
    CHARACTER: "character",
    MODEL: "model",
    USER: "user",
    ORG: "org",
    PLUGIN: "plugin"
  },
  N: {
    HOUR: "hour",
    DAY: "day",
    MONTH: "month"
  },
  $: class e extends Error {
    constructor() {
      super("You have reached the limit of this chat. Please try again later.");
    }
  },
  P: {
    hour: 24,
    day: 31,
    month: 12
  },
  V: ({
    quantity,
    timeUnit,
    timeValue,
    limitBy,
    limitCheckIn
  }) => ({
    id: (0, UuidUtilitiesApi.f)(),
    limitBy,
    limitCheckIn,
    quantity,
    timeValue,
    timeUnit
  }),
  A: ({
    limitGroups,
    limit,
    i18n
  }) => limitGroups.filter(e => i(e) || e.id === limit.limitGroupID || e.id === limit.id).map(e => ({
    value: e.id,
    label: e.name || i18n._({
      id: "PDJ-fA"
    })
  })),
  k: e => {
    let t = e.filter(i).map(e => e.name.trim().toLowerCase()),
      r = t.length + 1;
    for (; t.includes(`ruleset ${r}`);) r += 1;
    return `Ruleset ${r}`;
  },
  Q: i,
  s: e => e.map(e => ({
    ...e,
    timeValue: e.timeValue && Number(e.timeValue),
    quantity: Number(e.quantity)
  }))
};
export { UsageLimitUtilitiesSection1, UsageLimitUtilitiesApi };
