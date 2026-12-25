import { GenIcon } from "react-icons";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { SettingsSmallButton } from "./ui/SettingsSmallButton.jsx";
import { ArchivedChatsIcon } from "./ArchivedChatsIcon.jsx";

export function SettingsPanelIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "currentColor",
    },
    child: [
      {
        tag: "path",
        attr: {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M13.5 1.5L15 0h7.5L24 1.5V9l-1.5 1.5H15L13.5 9V1.5zm1.5 0V9h7.5V1.5H15zM0 15V6l1.5-1.5H9L10.5 6v7.5H18l1.5 1.5v7.5L18 24H1.5L0 22.5V15zm9-1.5V6H1.5v7.5H9zM9 15H1.5v7.5H9V15zm1.5 7.5H18V15h-7.5v7.5z",
        },
        child: [],
      },
    ],
  })(props);
}

export function SettingsArchivedChatsViewButtonView({ onViewArchivedChats }) {
  return (
    <Stack my="4">
      <Heading level={3} scale="xl" weight="bold">
        <Trans id="-Lpf4M" /* Archived Chats */ />
      </Heading>
      <SettingsSmallButton
        data-element-id="settings-archived-chats-view-button"
        type="button"
        onClick={onViewArchivedChats}
      >
        <ArchivedChatsIcon aria-hidden="true" />
        <span>
          <Trans id="f9_4E5" /* View Archived Chats */ />
        </span>
      </SettingsSmallButton>
    </Stack>
  );
}

export const exportSectionOptions = [
  {
    id: "chats",
    label: <Trans id="8Q-lLG" /* Chats */ />,
  },
  {
    id: "folders",
    label: <Trans id="HSh8u_" /* Folders */ />,
  },
  {
    id: "prompts",
    label: <Trans id="Qmr3jO" /* Prompts */ />,
  },
  {
    id: "characters",
    label: <Trans id="8Uv5e6" /* Agents */ />,
  },
  {
    id: "plugins",
    label: <Trans id="ohUJJM" /* Plugins */ />,
  },
  {
    id: "profile",
    label: <Trans id="vrQQgz" /* Profiles */ />,
  },
  {
    id: "preferences",
    label: <Trans id="Q6hhn8" /* Preferences */ />,
  },
  {
    id: "modelSettings",
    label: <Trans id="VdtyvK" /* Model Settings */ />,
  },
  {
    id: "keyboardShortcuts",
    label: <Trans id="h7MgpO" /* Keyboard Shortcuts */ />,
  },
  {
    id: "customModels",
    label: <Trans id="4OzRwX" /* Custom Models */ />,
  },
  {
    id: "attachments",
    label: <Trans id="w_Sphq" /* Attachments */ />,
  },
];
