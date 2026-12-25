import "react-tooltip";
import { GenIcon } from "react-icons";
import { CloudSyncTabList } from "./CloudSyncTabList.jsx";
import {
  handlePagehide,
  TRACKING_FIELD_CODES,
  TRACKING_EVENT_CODES,
} from "./accountHelpers.js";

export function KeyIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 512 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M336 352c97.2 0 176-78.8 176-176S433.2 0 336 0S160 78.8 160 176c0 18.7 2.9 36.8 8.3 53.7L7 391c-4.5 4.5-7 10.6-7 17l0 80c0 13.3 10.7 24 24 24l80 0c13.3 0 24-10.7 24-24l0-40 40 0c13.3 0 24-10.7 24-24l0-40 40 0c6.4 0 12.5-2.5 17-7l33.3-33.3c16.9 5.4 35 8.3 53.7 8.3zM376 96a40 40 0 1 1 0 80 40 40 0 1 1 0-80z",
        },
        child: [],
      },
    ],
  })(props);
}

export function CheckCircleIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 512 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z",
        },
        child: [],
      },
    ],
  })(props);
}

export function XSocialIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm297.1 84L257.3 234.6 379.4 396H283.8L209 298.1 123.3 396H75.8l111-126.9L69.7 116h98l67.7 89.5L313.6 116h47.5zM323.3 367.6L153.4 142.9H125.1L296.9 367.6h26.3z",
        },
        child: [],
      },
    ],
  })(props);
}

Object.fromEntries(
  Object.entries(TRACKING_EVENT_CODES).map(([key, code]) => [code, key]),
);

Object.fromEntries(
  Object.entries(TRACKING_FIELD_CODES).map(([key, code]) => [code, key]),
);

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", handlePagehide);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      handlePagehide();
    }
  });
}

export function Account({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}) {
  return (
    <CloudSyncTabList
      licensePayload={licensePayload}
      allowCloudSubscription={allowCloudSubscription}
      onNavigateToKB={onNavigateToKB}
    />
  );
}
