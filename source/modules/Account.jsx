import { JoinClassNames } from "./ui/JoinClassNames.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import "@headlessui/react";
import "./Session.jsx";
import "./icons/ModularGridIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./ui/SidebarIconButton.jsx";
import "./icons/ClockSearchAndUtilityIcons.jsx";
import "./icons/StackedDocumentsIcon.jsx";
import "./icons/ShuffleIcon.jsx";
import "./icons/TrashIcon.jsx";
import "./i18n/DateTimeFormatting.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import "./attachments/LocalizedFileSizeFormatter.jsx";
import { resolveLocaleAlias } from "./Localization.jsx";
import "./account/CloudLoginForm.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import "./account/HostedUserProvider.jsx";
import "js-cookie";
import "react";
import "react-hot-toast";
import "./icons/ChevronLeftIcon.jsx";
import "./icons/WarningTriangleIcon.jsx";
import "./ui/TabBar.jsx";
import "./state/ServerHostConfigContext.jsx";
import "lodash/range";
import "react-tooltip";
import "./icons/InfoCircleIcon.jsx";
import "./icons/DownloadIcon.jsx";
import "./icons/CloseIcon.jsx";
import "./attachments/AttachmentBlobUrlHook.jsx";
import "./ui/ConfirmationButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import "@sentry/browser";
import "./i18n/ApiErrorTranslations.jsx";
import "./icons/MoreVerticalIcon.jsx";
import "./icons/UserOutlineIcon.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/CheckCircleFilledIcon.jsx";
import "./icons/CloudFilledIcon.jsx";
import "./Dialog.jsx";
import "./icons/ReactIconsSevenGlyphPack.jsx";
import {
  CLOUD_STORAGE_1GB_PRODUCT_IDS,
  CLOUD_STORAGE_5GB_PRODUCT_IDS,
} from "./state/ApplicationConstants.jsx";
import "./ui/ThemedButton.jsx";
import { LocalState } from "./LocalState.jsx";
import "./i18n/AccountLocaleAndAuthIcons.jsx";
import { GenIcon } from "react-icons";
import "./icons/RadialSpinnerIcon.jsx";
import "./icons/CopyIcon.jsx";
import {
  roundToBillions,
  UsageLimitUtilities_w,
} from "./providers/UsageLimitUtilities.jsx";
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { uuidv4 } from "./state/UuidUtilities.jsx";
import { getTrackingApiOrigin } from "./state/RuntimeEnvironment.jsx";
function StorageBreakdownLimitUsageBytesView({
  storageBreakdown,
  limitUsageBytes,
  syncLoading,
}) {
  let total = Object.values(storageBreakdown).reduce(
      (accumulator, item) => accumulator + item,
      0,
    ),
    number = limitUsageBytes > 0 ? (total / limitUsageBytes) * 100 : 0;
  return (
    <div className={JoinClassNames(syncLoading ? "opacity-50" : "", "w-full")}>
      <div className="w-full h-2.5 bg-white ring-1 ring-inset ring-slate-200 dark:ring-white/10 dark:bg-white/20 rounded-lg overflow-hidden">
        <div
          className={JoinClassNames(
            number > 90
              ? "bg-red-500"
              : number > 60
                ? "bg-yellow-500"
                : "bg-green-500",
            "h-full rounded-lg",
          )}
          style={{
            width: `${Math.min(number, 100)}%`,
          }}
        />
      </div>
    </div>
  );
}
function RobotChatIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M15.75,0h-4.5c-1.241,0-2.25,1.009-2.25,2.25v2c0,1.156,.876,2.111,2,2.236v1.264c0,.296,.174,.564,.444,.685,.098,.043,.202,.065,.306,.065,.182,0,.361-.066,.501-.192l2.013-1.808h1.486c1.241,0,2.25-1.009,2.25-2.25V2.25c0-1.241-1.009-2.25-2.25-2.25Z"
          fill="currentColor"
        />
        <path
          d="M15.25,7.5c-.414,0-.75,.336-.75,.75v6c0,.689-.561,1.25-1.25,1.25H3.75c-.689,0-1.25-.561-1.25-1.25v-5.5c0-.689,.561-1.25,1.25-1.25h4.38c.414,0,.75-.336,.75-.75s-.336-.75-.75-.75h-2.13V3.792c.446-.26,.75-.738,.75-1.292,0-.828-.672-1.5-1.5-1.5s-1.5,.672-1.5,1.5c0,.554,.304,1.032,.75,1.292v2.208h-.75c-1.517,0-2.75,1.233-2.75,2.75v5.5c0,1.517,1.233,2.75,2.75,2.75H13.25c1.517,0,2.75-1.233,2.75-2.75v-6c0-.414-.336-.75-.75-.75Z"
          fill="currentColor"
        />
        <path
          d="M7,12.5c0,.828,.672,1.5,1.5,1.5s1.5-.672,1.5-1.5c0-.276-.224-.5-.5-.5h-2c-.276,0-.5,.224-.5,.5Z"
          fill="currentColor"
        />
        <circle cx="5.5" cy="11" fill="currentColor" r="1" />
        <circle cx="11.5" cy="11" fill="currentColor" r="1" />
      </g>
    </svg>
  );
}
function StackedDocumentsIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M5.25,14h-1c-1.517,0-2.75-1.233-2.75-2.75V3.25C1.5,1.733,2.733,.5,4.25,.5h5c1.517,0,2.75,1.233,2.75,2.75v1.052c0,.414-.336,.75-.75,.75s-.75-.336-.75-.75v-1.052c0-.689-.561-1.25-1.25-1.25H4.25c-.689,0-1.25,.561-1.25,1.25V11.25c0,.689,.561,1.25,1.25,1.25h1c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M15.487,6.927l-2.914-2.914c-.331-.331-.77-.513-1.237-.513H7.25c-1.517,0-2.75,1.233-2.75,2.75V14.25c0,1.517,1.233,2.75,2.75,2.75h6c1.517,0,2.75-1.233,2.75-2.75v-6.086c0-.467-.182-.907-.513-1.237Zm-7.487,.573h1c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75h-1c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75Zm4.25,6.5h-4.25c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75h4.25c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Zm0-2.5h-4.25c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75h4.25c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Zm-.25-3.5c-.275,0-.5-.225-.5-.5v-2.432l.005-.002,2.929,2.929-.002,.005h-2.432Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
function ChatBubbleDotsIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      {...rest}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 1C4.589 1 1 4.589 1 9C1 10.396 1.371 11.776 2.062 12.971C2.3 13.417 1.967 14.973 1.22 15.72C1.011 15.929 0.944 16.242 1.05 16.518C1.156 16.794 1.415 16.983 1.71 16.999C1.789 17.003 1.87 17.005 1.951 17.005C3.096 17.005 4.486 16.598 5.391 16.134C6.066 16.477 6.781 16.721 7.522 16.862C8.006 16.954 8.504 17 9 17C13.411 17 17 13.411 17 9C17 4.589 13.411 1 9 1ZM5.5 10C4.948 10 4.5 9.551 4.5 9C4.5 8.449 4.948 8 5.5 8C6.052 8 6.5 8.449 6.5 9C6.5 9.551 6.052 10 5.5 10ZM9 10C8.448 10 8 9.551 8 9C8 8.449 8.448 8 9 8C9.552 8 10 8.449 10 9C10 9.551 9.552 10 9 10ZM12.5 10C11.948 10 11.5 9.551 11.5 9C11.5 8.449 11.948 8 12.5 8C13.052 8 13.5 8.449 13.5 9C13.5 9.551 13.052 10 12.5 10Z"
        fill="currentColor"
      />
    </svg>
  );
}
function BookmarkBookIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        d="M12.75 1H5.25C3.733 1 2.5 2.233 2.5 3.75V14.25C2.5 15.767 3.733 17 5.25 17H12.75C14.267 17 15.5 15.767 15.5 14.25V3.75C15.5 2.233 14.267 1 12.75 1ZM6 15.5H5.25C4.561 15.5 4 14.939 4 14.25V3.75C4 3.061 4.561 2.5 5.25 2.5H6V15.5ZM13 6.5C13 6.702 12.878 6.885 12.691 6.962C12.629 6.988 12.564 7 12.5 7C12.37 7 12.242 6.949 12.146 6.854L11 5.708L9.854 6.854C9.71 6.997 9.496 7.041 9.309 6.962C9.122 6.885 9 6.702 9 6.5V2.5H13V6.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
function WarningTriangleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M16.437,12.516L11.012,3.12c-.42-.727-1.172-1.161-2.012-1.161s-1.592,.434-2.012,1.161L1.563,12.516c-.42,.727-.42,1.595,0,2.322,.42,.728,1.172,1.162,2.012,1.162H14.425c.84,0,1.592-.434,2.012-1.162,.42-.727,.42-1.595,0-2.322ZM8.25,6.5c0-.414,.336-.75,.75-.75s.75,.336,.75,.75v3.5c0,.414-.336,.75-.75,.75s-.75-.336-.75-.75v-3.5Zm.75,7.069c-.552,0-1-.449-1-1s.448-1,1-1,1,.449,1,1-.448,1-1,1Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let options = {
  day: {
    id: "jhzPKy",
  },
  week: {
    id: "Ve0d9u",
  },
  month: {
    id: "vmg-Vl",
  },
  year: {
    id: "9gtzQe",
  },
};
let billingIntervalLabels = {
  day: {
    id: "JkyZo0",
  },
  week: {
    id: "TRkqBr",
  },
  month: {
    id: "dx9mue",
  },
  year: {
    id: "3UgkCz",
  },
};
let _ = {
  active: {
    id: "F6pfE9",
  },
  trialing: {
    id: "nDGpcY",
  },
  past_due: {
    id: "BFjW8X",
  },
  canceled: {
    id: "GGWsTU",
  },
  cancelled: {
    id: "GGWsTU",
  },
  unpaid: {
    id: "7yiFvZ",
  },
  incomplete: {
    id: "mtGDyy",
  },
  incomplete_expired: {
    id: "M1RnFv",
  },
  paused: {
    id: "URAE3q",
  },
};
let planIntervalLabels = {
  month: {
    id: "4yIVFc",
  },
  year: {
    id: "gak-iS",
  },
};
let planIntervalPerLabels = {
  month: {
    id: "cWiydO",
  },
  year: {
    id: "6qfyUG",
  },
};
function handleI18nInterval({ i18n, interval, count = 1 }) {
  if (!interval) return "";
  let option = options[interval];
  return option
    ? ` ${i18n._(option, {
        count,
      })}`
    : 1 === count
      ? ` / ${interval}`
      : ` / ${count} ${interval}s`;
}
function translateSubscriptionStatus({ i18n, status }) {
  let value = _[status];
  return value ? i18n._(value) : status;
}
function resolveI18nLocale(value) {
  return resolveLocaleAlias(value.locale);
}
import "./AccountParts/CloudSyncSettings.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
function DoubleChevronLeftIcon({
  className = "",
  mirrorInRtl = true,
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M8.25 13.25L4 9L8.25 4.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M13 13.25L8.75 9L13 4.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function DoubleChevronRightIcon({
  className = "",
  mirrorInRtl = true,
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M10.28,4.22c-.293-.293-.768-.293-1.061,0s-.293,.768,0,1.061l3.72,3.72-3.72,3.72c-.293,.293-.293,.768,0,1.061,.146,.146,.338,.22,.53,.22s.384-.073,.53-.22l4.25-4.25c.293-.293,.293-.768,0-1.061l-4.25-4.25Z"
          fill="currentColor"
        />
        <path
          d="M9.78,8.47L5.53,4.22c-.293-.293-.768-.293-1.061,0s-.293,.768,0,1.061l3.72,3.72-3.72,3.72c-.293,.293-.293,.768,0,1.061,.146,.146,.338,.22,.53,.22s.384-.073,.53-.22l4.25-4.25c.293-.293,.293-.768,0-1.061Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
let FillSecondaryfillView = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill={fill}>
        <path
          d="M2.25,6.25H12c2.071,0,3.75,1.679,3.75,3.75h0c0,2.071-1.679,3.75-3.75,3.75h-3.75"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="5.75 9.75 2.25 6.25 5.75 2.75"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
var LoadingSpinnerApi = LoadingSpinnerApiImport;
let messageFWsBTs = {
  id: "fWsBTs",
};
let defaultCloudFilesSection = "chat";
import "./AccountParts/CloudFiles.jsx";
function SignOutIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M6.25,5.75v-1.5c0-1.105,.895-2,2-2h5.5c1.105,0,2,.895,2,2V13.75c0,1.105-.895,2-2,2h-5.5c-1.105,0-2-.895-2-2v-1.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="3.5 11.75 .75 9 3.5 6.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1=".75"
          x2="9.25"
          y1="9"
          y2="9"
        />
      </g>
    </svg>
  );
}
function RocketIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M13.035,10.418c3.655-3.835,3.208-8.305,3.17-8.623-.319-.038-4.788-.485-8.623,3.17-2.323,2.214-3.105,4.686-3.332,5.513l3.272,3.272c.827-.227,3.299-1.009,5.513-3.332Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <circle
          cx="11.25"
          cy="6.75"
          r="1.75"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path
          d="M5.104,15.218c-.275,.608-.888,1.032-1.599,1.032H1.75v-1.754c0-.711,.423-1.324,1.032-1.599"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M12.972,10.484l.246,1.377c.224,1.253-.296,2.523-1.334,3.258l-2.654,1.881s.643-1.681,.279-4.005"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M7.516,5.028l-1.374-.246c-1.255-.225-2.527,.296-3.264,1.337l-1.878,2.651s1.681-.643,4.005-.279"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
let messageFWsBTs2 = {
  id: "fWsBTs",
};
let messageWR9573 = {
  id: "WR9573",
};
let messageB5sUkO = {
  id: "b5sUkO",
};
import { CloudStorageTitleButtonView } from "./AccountParts/CloudStorageTitleButtonView.jsx";
let messageFWsBTs3 = {
  id: "fWsBTs",
};
function formatPaddleAmount(value, value2) {
  let fixed = (Number(value) / 100).toFixed(2);
  return `${value2 || "USD"} ${fixed}`;
}
import "./AccountParts/CloudSubscription.jsx";
let messageFWsBTs4 = {
  id: "fWsBTs",
};
function formatStripeAmount(value, value2) {
  let fixed = (Number(value) / 100).toFixed(2);
  return `${(value2 || "USD").toUpperCase()} ${fixed}`;
}
function getCloudStoragePlanName(value) {
  return CLOUD_STORAGE_1GB_PRODUCT_IDS.includes(value)
    ? CoreI18n._({
        id: "8Y3p3U",
      })
    : CLOUD_STORAGE_5GB_PRODUCT_IDS.includes(value)
      ? CoreI18n._({
          id: "cZ63sX",
        })
      : CoreI18n._({
          id: "Ef7StM",
        });
}
function getSubscriptionItemProduct(value) {
  return value?.price?.product || value?.plan?.product || null;
}
function getSubscriptionItemAmount(value) {
  return Number(value?.price?.unit_amount ?? value?.plan?.amount ?? 0);
}
function getSubscriptionItemCurrency(value) {
  return value?.price?.currency || value?.plan?.currency || null;
}
import "./AccountParts/CloudSyncStripeSubscriptionItemView.jsx";
import { createAccountView } from "./AccountParts/AccountView.jsx";
let AccountView = createAccountView();
let messageFWsBTs5 = {
  id: "fWsBTs",
};
import "./AccountParts/DeleteCloudSyncAccountDialogView.jsx";
let useSyncSettingsEnabledMap = LocalState("useSyncSettingsEnabledMap");
let useSyncSettingsEnabledMapOpen = LocalState("useSyncSettingsEnabledMapOpen");
let syncOptionSections = [
  {
    id: "chats",
    label: {
      id: "8Q-lLG",
    },
  },
  {
    id: "prompts",
    label: {
      id: "Qmr3jO",
    },
  },
  {
    id: "characters",
    label: {
      id: "uHkL3b",
    },
  },
  {
    id: "plugins",
    label: {
      id: "ohUJJM",
    },
  },
  {
    id: "profile",
    label: {
      id: "vrQQgz",
    },
  },
  {
    id: "preferences",
    label: {
      id: "Q6hhn8",
    },
  },
  {
    id: "modelSettings",
    label: {
      id: "VdtyvK",
    },
  },
  {
    id: "keyboardShortcuts",
    label: {
      id: "h7MgpO",
    },
  },
  {
    id: "customModels",
    label: {
      id: "4OzRwX",
    },
  },
  {
    id: "pluginSettings",
    label: {
      id: "eKHY3W",
    },
  },
  {
    id: "attachments",
    label: {
      id: "8xZzPt",
    },
    fullWidth: true,
  },
  {
    id: "apiKeys",
    label: {
      id: "5ghbeJ",
    },
  },
];
import "./AccountParts/SettingsSyncOptionCheckboxView.jsx";
import "./AccountParts/SettingsCloudAccountSyncButtonView.jsx";
function AccountView2(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 448 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z",
        },
        child: [],
      },
    ],
  })(props);
}
function AccountView3(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 512 512",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z",
        },
        child: [],
      },
    ],
  })(props);
}
function KeyIcon(props) {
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
function CheckCircleIcon(props) {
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
function XSocialIcon(props) {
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
import "./AccountParts/TextIsDisabledView.jsx";
function MailIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M1.75,5.75l6.767,3.733c.301,.166,.665,.166,.966,0l6.767-3.733"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <rect
          height="11.5"
          width="14.5"
          fill="none"
          rx="2"
          ry="2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(18 18) rotate(180)"
          x="1.75"
          y="3.25"
        />
      </g>
    </svg>
  );
}
function GiftIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.788 4.5H15.25C16.215 4.5 17 5.282 17 6.25C17 7.218 16.215 8 15.25 8H2.75C1.785 8 1 7.224 1 6.25C1 5.276 1.785 4.5 2.75 4.5H3.212C3.077 4.193 3 3.856 3 3.5C3 2.122 4.121 1 5.5 1C7.261 1 8.364 2.232 9 3.339C9.636 2.231 10.739 1 12.5 1C13.879 1 15 2.122 15 3.5C15 3.856 14.923 4.193 14.788 4.5ZM13.5 3.5C13.5 2.949 13.052 2.5 12.5 2.5C11.257 2.5 10.486 3.64 10.081 4.5H12.5C13.052 4.5 13.5 4.051 13.5 3.5ZM5.5 2.5C4.948 2.5 4.5 2.949 4.5 3.5C4.5 4.051 4.948 4.5 5.5 4.5H7.915C7.507 3.64 6.734 2.5 5.5 2.5Z"
        fill="currentColor"
      />
      <path
        d="M3 9.5V14.25C3 15.767 4.233 17 5.75 17H8.25V9.5H3Z"
        fill="currentColor"
      />
      <path
        d="M9.75 9.5V17H12.25C13.767 17 15 15.767 15 14.25V9.5H9.75Z"
        fill="currentColor"
      />
    </svg>
  );
}
function callback() {
  return "u" > typeof window;
}
function callback2() {
  return (callback() ? window.vam : "production") || "production";
}
function callback3() {
  return "production" === callback2();
}
var ChatStorageSection2 = ChatStorageSection2Import;
let record = {
  "show-landing-page": "a0",
  "show-pricing-page": "a1",
  "license-purchased": "a2",
  "user-type": "a3",
  "send-message": "a4",
  "queue-message": "a5",
  "pinned-input-actions": "a6",
  "action-buttons": "a7",
  "landing-get-lifetime-license-clicked": "a8",
  "landing-try-for-free-clicked": "a9",
  "referral-link-copied": "b0",
  "referral-link-shared": "b1",
  "referral-modal-shown": "b2",
  "referral-modal-dismissed": "b3",
  scroll_past_hero: "b4",
  start_try_now: "b5",
  tip_install_mobile_app_shown: "b6",
  tip_install_mobile_app_dismissed: "b7",
  "zoom-picture": "b8",
  "close-review-widget": "b9",
  "snooze-review-widget": "c0",
  "good-experience-feedback": "c1",
  "bad-experience-feedback": "c2",
  "enter-email": "c3",
  "try-free-clicked": "c4",
  "start-purchase": "c5",
  "view-more-plans-clicked": "c6",
  "token-usage": "c7",
  "inline-agent-message-sent": "c8",
  "sidebar-buttons": "c9",
  "marketing-arrival": "d0",
};
let record2 = {
  data: "d",
  client: "t",
  origin: "o",
  path: "h",
  referrer: "f",
};
Object.fromEntries(
  Object.entries(record).map(([value, value2]) => [value2, value]),
);
Object.fromEntries(
  Object.entries(record2).map(([value, value2]) => [value2, value]),
);
let callback4 = (object, value) => {
  if (null == object || "object" != typeof object) return object;
  if (Array.isArray(object))
    return object.map((item) => callback4(item, value));
  let result = {};
  for (let [value2, object2] of Object.entries(object))
    result[value[value2] || value2] = callback4(object2, value);
  return result;
};
let helper = (object) => {
  if (!object || "object" != typeof object) return null;
  let recordEntry = record[object.eventName];
  if (!recordEntry) {
    object.eventName;
    return null;
  }
  return {
    n: recordEntry,
    p: callback4(object.props, record2),
  };
};
let text = "tm_tracking_client_id";
let callback5 = () => `${getTrackingApiOrigin()}/api/track/event`;
let items = [];
let value3 = null;
let handlePagehide = () => {
  if (value3) {
    clearTimeout(value3);
    value3 = null;
  }
  if (0 === items.length) return;
  let value = items;
  items = [];
  let value2 = (() => {
    try {
      let storedValue = window.localStorage.getItem(text);
      if (
        storedValue &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          storedValue,
        )
      )
        return storedValue;
      let uuidv4Result = uuidv4();
      window.localStorage.setItem(text, uuidv4Result);
      return uuidv4Result;
    } catch {
      return null;
    }
  })();
  if (!value2) return;
  let value4 = (({ clientID, events }) => ({
    c: clientID,
    e: (events || []).map(helper).filter(Boolean),
  }))({
    clientID: value2,
    events: value,
  });
  0 !== value4.e.length &&
    ((value5) => {
      try {
        if (navigator.sendBeacon(callback5(), value5)) return;
      } catch {}
      fetch(callback5(), {
        method: "POST",
        body: value5,
        keepalive: true,
      }).catch(() => {});
    })(JSON.stringify(value4));
};
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", handlePagehide);
  document.addEventListener("visibilitychange", () => {
    "hidden" === document.visibilityState && handlePagehide();
  });
}
let trackVercelEvent = (value, value2) => {
  if (!ChatStorageSection2.f) {
    !(function (value4, value5) {
      var va2, va3;
      if (!callback()) {
        let text2 =
          "[Vercel Web Analytics] Please import `track` from `@vercel/analytics/server` when using this function in a server environment";
        if (callback3()) console.warn(text2);
        else throw Error(text2);
        return;
      }
      if (!value5) {
        null == (va2 = window.va) ||
          va2.call(window, "event", {
            name: value4,
            options: void 0,
          });
        return;
      }
      try {
        let value6 = (function (record3, value7) {
          if (!record3) return;
          let value8 = record3,
            items2 = [];
          for (let [value9, object] of Object.entries(record3))
            "object" == typeof object &&
              null !== object &&
              (value7.strip
                ? (value8 = (function (
                    value10,
                    { [value10]: value11, ...rest },
                  ) {
                    return rest;
                  })(value9, value8))
                : items2.push(value9));
          if (items2.length > 0 && !value7.strip)
            throw Error(
              `The following properties are not valid: ${items2.join(", ")}. Only strings, numbers, booleans, and null are allowed.`,
            );
          return value8;
        })(value5, {
          strip: callback3(),
        });
        null == (va3 = window.va) ||
          va3.call(window, "event", {
            name: value4,
            data: value6,
            options: void 0,
          });
      } catch (error) {
        error instanceof Error &&
          "development" === callback2() &&
          console.error(error);
      }
    })(value, value2);
    (items.push({
      eventName: value,
      props: {
        data: value2 || {},
        client: {
          origin: window.location.hostname,
          path: window.location.pathname,
          referrer: document.referrer,
        },
      },
    }),
    items.length >= 20)
      ? handlePagehide()
      : value3 || (value3 = setTimeout(handlePagehide, 500));
  }
};
let referralBonusHardCapGB = roundToBillions(UsageLimitUtilities_w);
function AccountView4() {
  return (
    <Stack layout="row" align="start" gap="4" className="mb-6">
      <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
        <GiftIcon width="24px" height="24px" />
      </div>
      <Stack grow>
        <Text
          as="h3"
          tone="strong"
          scale="xl"
          weight="bold"
          className="tracking-tight"
        >
          <Trans id="LZs-zg" />
        </Text>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          <Trans
            id="MKp0K0"
            components={{
              0: <Text as="span" tone="strong" weight="semibold" />,
            }}
          />
        </p>
      </Stack>
    </Stack>
  );
}
function LabelView({ label: label2, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-5 py-4">
      <div className="text-xs uppercase tracking-wide font-semibold text-slate-500 dark:text-slate-400">
        {label2}
      </div>
      <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}
import "./AccountParts/SettingsReferralLinkInputView.jsx";
let messageFWsBTs6 = {
  id: "fWsBTs",
};
import "./AccountParts/SharedLinks.jsx";
let messageFWsBTs7 = {
  id: "fWsBTs",
};
import { CloudSyncTabListView } from "./AccountParts/CloudSyncTabListView.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";
function Account({ licensePayload, allowCloudSubscription, onNavigateToKB }) {
  return (
    <CloudSyncTabListView
      licensePayload={licensePayload}
      allowCloudSubscription={allowCloudSubscription}
      onNavigateToKB={onNavigateToKB}
    />
  );
}
export {
  resolveI18nLocale,
  StorageBreakdownLimitUsageBytesView,
  WarningTriangleIcon,
  ChatUtilitiesApi,
  StackedDocumentsIcon,
  ChatBubbleDotsIcon,
  BookmarkBookIcon,
  RobotChatIcon,
  defaultCloudFilesSection,
  messageFWsBTs,
  LoadingSpinnerApi,
  FillSecondaryfillView,
  DoubleChevronLeftIcon,
  DoubleChevronRightIcon,
  messageWR9573,
  messageB5sUkO,
  messageFWsBTs2,
  RocketIcon,
  handleI18nInterval,
  messageFWsBTs3,
  formatPaddleAmount,
  billingIntervalLabels,
  translateSubscriptionStatus,
  planIntervalLabels,
  planIntervalPerLabels,
  getCloudStoragePlanName,
  getSubscriptionItemProduct,
  getSubscriptionItemAmount,
  getSubscriptionItemCurrency,
  messageFWsBTs4,
  formatStripeAmount,
  messageFWsBTs5,
  AccountView,
  useSyncSettingsEnabledMap,
  useSyncSettingsEnabledMapOpen,
  syncOptionSections,
  SignOutIcon,
  AccountView4,
  trackVercelEvent as ts,
  LabelView,
  MailIcon,
  AccountView3,
  AccountView2,
  GiftIcon,
  referralBonusHardCapGB,
  ChatRuntimeContextApi,
  messageFWsBTs6,
  messageFWsBTs7,
};
export { CloudStorageTitleButtonView };
export { XSocialIcon, CheckCircleIcon, KeyIcon };
export { trackVercelEvent };
export { Account };
