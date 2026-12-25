import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { formatDistanceToNow } from "date-fns";
import { useUserCharacters } from "./UserCharactersHook.jsx";
import { useMemo } from "react";
import { createPersistedState } from "../LocalState.jsx";
import { getMemoryTitleAndDescription } from "./MemoryCommandRuntime.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
function FolderFilledIcon({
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
          d="M2.5,7.75H1V3.75c0-.965,.785-1.75,1.75-1.75h3.797c.505,0,.986,.218,1.318,.599l2.324,2.657-1.129,.987-2.325-2.658c-.048-.055-.116-.085-.188-.085H2.75c-.138,0-.25,.112-.25,.25V7.75Z"
          fill="currentColor"
        />
        <path
          d="M14.25,16H3.75c-1.517,0-2.75-1.233-2.75-2.75V7.75c0-1.517,1.233-2.75,2.75-2.75H14.25c1.517,0,2.75,1.233,2.75,2.75v5.5c0,1.517-1.233,2.75-2.75,2.75Z"
          fill="currentColor"
        />
      </g>
    </SvgIcon>
  );
}
const useFolderList = createPersistedState("useFolderList");
const options = {
  global: {
    Icon: GlobeIcon,
    className: "bg-green-50 text-green-500 dark:bg-green-500/10",
  },
  agent: {
    Icon: ChatbotIcon,
    className:
      "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
  project: {
    Icon: FolderFilledIcon,
    className:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
};
function MemoryDetailDialog({ memory, open, setOpen }) {
  const getMemoryTitleAndDescription2 = useMemo(
    () => getMemoryTitleAndDescription(memory),
    [memory],
  );
  const [userCharacters] = useUserCharacters(null);
  const [folderList] = useFolderList([]);
  const chatRuntimeContext = useChatRuntimeContext();
  const systemCharacters =
    chatRuntimeContext?.serverHostConfig?.systemCharacters || [];
  const updatedLabel = ((updatedAt) => {
    if (!updatedAt) return "";
    const date = new Date(updatedAt);
    return Number.isNaN(date.getTime())
      ? ""
      : formatDistanceToNow(date, {
          addSuffix: true,
        });
  })(memory?.updatedAt);
  const option = options[memory?.scope] || options.global;
  const _Viewv = option.Icon;
  let text = "";
  if (memory?.scope === "global")
    text = i18n._({
      id: "2GT3Hf" /* Global */,
    });
  else if (memory?.scope === "agent") {
    const found = [...(userCharacters || []), ...systemCharacters].find(
      (item) => item?.id === memory.entityID,
    );
    text =
      found?.title ||
      found?.id ||
      i18n._({
        id: "Ef7StM" /* Unknown */,
      });
  } else if (memory?.scope === "project") {
    const found = (folderList || []).find(
      (folder) => folder?.id === memory.entityID,
    );
    text =
      localizeExamplesFolderTitle(found) ||
      found?.id ||
      i18n._({
        id: "Ef7StM" /* Unknown */,
      });
  }
  return (
    <AppDialog
      data-element-id="memory-detail-dialog"
      open={open}
      setOpen={setOpen}
      wide={true}
    >
      <Row align="start" gap="3">
        <CenteredRow
          noShrink
          rounded="xl"
          className={`h-10 w-10 ${option.className}`}
        >
          <_Viewv className="h-5 w-5" aria-hidden="true" />
        </CenteredRow>
        <Stack minZero grow>
          <Heading
            level={3}
            scale="lg"
            weight="semibold"
            className="leading-snug"
            tone="strong"
          >
            {getMemoryTitleAndDescription2.title}
          </Heading>
          <WrappingRow mt="2" align="center" gapX="2" gapY="1">
            {text ? (
              <Text
                scale="xs"
                weight="medium"
                truncate
                rounded="md"
                px="1.5"
                py="0.5"
                tone="bodyLight"
                fill="slate"
                maxWidth="full"
              >
                {text}
              </Text>
            ) : null}
            {updatedLabel ? (
              <Text scale="xs" tone="soft">
                <Trans
                  id="arb7Bd"
                  /* Updated {updatedLabel} */ values={{
                    updatedLabel,
                  }}
                />
              </Text>
            ) : null}
          </WrappingRow>
        </Stack>
      </Row>
      <Stack
        rounded="xl"
        mt="4"
        px="4"
        py="3"
        overflow="yAuto"
        scrollbar
        fill="mist"
        className="max-h-[50vh]"
      >
        {memory ? (
          <Paragraph tone="ink" scale="sm" leading="relaxed" preLine>
            {memory.detail}
          </Paragraph>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
export { FolderFilledIcon };
export { MemoryDetailDialog };
