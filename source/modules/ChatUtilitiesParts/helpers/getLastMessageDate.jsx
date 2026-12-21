import * as Lodash from "lodash";
export let latestDate = (items) =>
  Lodash.default.maxBy(items.filter(Boolean), (value2) =>
    new Date(value2).getTime(),
  );
export let getLastMessageDate = (value2) => {
  if (value2?.type !== "tm_multi_responses") return value2?.createdAt;
  let mapped = (value2.responses || []).map(
    (item) => item.messages?.[item.messages.length - 1]?.createdAt,
  );
  return latestDate([value2.createdAt, ...mapped]);
};
