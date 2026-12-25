import { formatDistanceToNow } from "date-fns";

export function getUpdatedLabel(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime())
    ? ""
    : formatDistanceToNow(date, {
        addSuffix: true,
      });
}
