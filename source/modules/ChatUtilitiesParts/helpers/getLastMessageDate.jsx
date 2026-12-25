import * as Lodash from "lodash";
export const latestDate = (items) =>
  Lodash.default.maxBy(items.filter(Boolean), (date) =>
    new Date(date).getTime(),
  );
export const getLastMessageDate = (message) => {
  if (message?.type !== "tm_multi_responses") return message?.createdAt;
  const mapped = (message.responses || []).map(
    (response) => response.messages?.[response.messages.length - 1]?.createdAt,
  );
  return latestDate([message.createdAt, ...mapped]);
};
