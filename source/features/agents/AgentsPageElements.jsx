import { GenIcon } from "react-icons";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { UsedByLimitsList } from "./UsedByLimitsList.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { AgentsStoreSelectAllCheckbox } from "./AgentsStoreSelectAllCheckbox.jsx";
import { Trans } from "@lingui/react";
import { GearIcon } from "../attachments/TrainingDataFileUploader.jsx";
import { ScrollIcon } from "../../shared/icons/ScrollIcon.jsx";
import { StackedDocumentsIcon } from "../../shared/icons/StackedDocumentsIcon.jsx";
import { BookmarkRibbonIcon } from "../../shared/icons/BookmarkRibbonIcon.jsx";

export function ChevronRightIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": "true",
    },
    child: [
      {
        tag: "path",
        attr: {
          fillRule: "evenodd",
          d: "M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z",
          clipRule: "evenodd",
        },
        child: [],
      },
    ],
  })(props);
}

export function GradientMagicWandIcon({ className }) {
  return (
    <SvgIcon
      className={joinClassNames(className || "w-5 h-5")}
      stroke="currentColor"
      fill="url(#grad456)"
      strokeWidth="0"
      viewBox="0 0 512 512"
    >
      <defs>
        <linearGradient id="grad456" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            style={{
              stopColor: "rgb(96 165 250)",
              stopOpacity: 1,
            }}
          />
          <stop
            offset="100%"
            style={{
              stopColor: "rgb(34 211 238)",
              stopOpacity: 1,
            }}
          />
        </linearGradient>
      </defs>
      <path d="M256 288c79.5 0 144-64.5 144-144S335.5 0 256 0 112 64.5 112 144s64.5 144 144 144zm128 32h-55.1c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16H128C57.3 320 0 377.3 0 448v16c0 26.5 21.5 48 48 48h416c26.5 0 48-21.5 48-48v-16c0-70.7-57.3-128-128-128z" />
    </SvgIcon>
  );
}

export function UsedByLimitsNote({ usedByLimits }) {
  return (
    <UsedByLimitsList>
      {usedByLimits.map((usedByLimit) => (
        <Stack as="li" minZero key={usedByLimit.id}>
          <Text weight="semibold" tone="strong">
            {usedByLimit.title}
          </Text>
          {usedByLimit.appliesToText
            ? ` \xb7 ${usedByLimit.appliesToText}`
            : null}
        </Stack>
      ))}
    </UsedByLimitsList>
  );
}

export function FolderSearchIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M2.25,8.75V4.75c0-1.105,.895-2,2-2h1.951c.607,0,1.18,.275,1.56,.748l.603,.752h5.386c1.105,0,2,.895,2,2v2.844" />
        <path d="M15.75,9.594v-.844c0-1.104-.895-2-2-2H4.25c-1.105,0-2,.896-2,2v4.5c0,1.104,.895,2,2,2h5.188" />
        <circle cx="14" cy="14" r="2.25" />
        <line x1="15.59" y1="15.59" x2="17.25" y2="17.25" />
      </g>
    </SvgIcon>
  );
}

export function LockFilledIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M12.25,9c-.414,0-.75-.336-.75-.75v-3.25c0-1.378-1.122-2.5-2.5-2.5s-2.5,1.122-2.5,2.5v3.25c0,.414-.336,.75-.75,.75s-.75-.336-.75-.75v-3.25c0-2.206,1.794-4,4-4s4,1.794,4,4v3.25c0,.414-.336,.75-.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M12.75,7.5H5.25c-1.517,0-2.75,1.233-2.75,2.75v4c0,1.517,1.233,2.75,2.75,2.75h7.5c1.517,0,2.75-1.233,2.75-2.75v-4c0-1.517-1.233-2.75-2.75-2.75Zm-3,5.25c0,.414-.336,.75-.75,.75s-.75-.336-.75-.75v-1c0-.414,.336-.75,.75-.75s.75,.336,.75,.75v1Z"
          fill="currentColor"
        />
      </g>
    </SvgIcon>
  );
}

export function AgentsStoreDialogView({
  open,
  setOpen,
  onSelected,
  installedIDs,
}) {
  return (
    <AppDialog
      data-element-id="agents-store-dialog"
      open={open}
      setOpen={setOpen}
      sevenXlWide={true}
      showCloseButton={false}
      position="top"
    >
      <AgentsStoreSelectAllCheckbox
        installedIDs={installedIDs}
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}

export const emptyCreateButtonOptions = [
  {
    icon: function ({
      className = "",
      width = "18px",
      height = "18px",
      ...rest
    }) {
      return (
        <SvgIcon
          className={className}
          width={width}
          height={height}
          viewBox="0 0 18 18"
          {...rest}
        >
          <g fill="currentColor">
            <path
              d="M15.414,8.665c.233,.117,.509,.104,.73-.032,.221-.137,.356-.378,.356-.638v-1.744c0-1.517-1.233-2.75-2.75-2.75h-1.775c.01-.083,.025-.164,.025-.25,0-1.103-.897-2-2-2s-2,.897-2,2c0,.086,.015,.167,.025,.25h-1.775c-1.517,0-2.75,1.233-2.75,2.75v1.775c-.083-.011-.164-.025-.25-.025-1.103,0-2,.897-2,2s.897,2,2,2c.086,0,.167-.015,.25-.025v1.775c0,1.517,1.233,2.75,2.75,2.75h1.744c.26,0,.501-.135,.638-.355,.136-.221,.149-.498,.033-.73-.109-.219-.165-.442-.165-.665,0-.827,.673-1.5,1.5-1.5s1.5,.673,1.5,1.5c0,.221-.056,.445-.166,.666-.116,.232-.103,.508,.034,.729,.137,.221,.378,.355,.638,.355h1.744c1.517,0,2.75-1.233,2.75-2.75v-1.744c0-.26-.135-.501-.356-.638s-.498-.15-.73-.032c-1.027,.515-2.164-.285-2.164-1.335,0-1.05,1.134-1.85,2.164-1.335Z"
              fill="currentColor"
            />
          </g>
        </SvgIcon>
      );
    },
    label: <Trans id="PJ-Oxg" /* Assigned Plugins */ />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: GearIcon,
    label: <Trans id="JbjO30" /* Model & Parameters */ />,
    gradient: "from-slate-500 to-zinc-600",
  },
  {
    icon: ScrollIcon,
    label: <Trans id="_Pk9Vb" /* Custom Instructions */ />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: StackedDocumentsIcon,
    label: <Trans id="2Aje97" /* Training Files */ />,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: BookmarkRibbonIcon,
    label: <Trans id="u6WP9K" /* Access Knowledge Base */ />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: function ({
      className = "",
      width = "18px",
      height = "18px",
      ...rest
    }) {
      return (
        <SvgIcon
          className={className}
          width={width}
          height={height}
          viewBox="0 0 18 18"
          {...rest}
        >
          <g fill="currentColor">
            <path
              d="M15.6449 7.0522C15.474 6.7114 15.1317 6.5 14.7504 6.5H10.2948L10.559 2.0312C10.5844 1.6025 10.3305 1.2148 9.9272 1.0668C9.5244 0.920302 9.0791 1.0507 8.8222 1.3949L2.4492 9.9008C2.2207 10.206 2.185 10.6069 2.3554 10.9477C2.5258 11.2885 2.8686 11.4999 3.2494 11.4999H7.705L7.4408 15.9687C7.4154 16.3974 7.6693 16.7851 8.0726 16.9331C8.1825 16.9731 8.2957 16.9927 8.4076 16.9927C8.705 16.9927 8.9906 16.855 9.1776 16.605L15.5511 8.0991C15.7791 7.7944 15.8153 7.393 15.6449 7.0522Z"
              fill="currentColor"
            />
          </g>
        </SvgIcon>
      );
    },
    label: <Trans id="0xp5zI" /* Link Dynamic Context */ />,
    gradient: "from-yellow-400 to-amber-500",
  },
];
