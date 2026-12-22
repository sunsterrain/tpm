import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { OpenBookIcon } from "./icons/OpenBookIcon.jsx";
import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AppDialog } from "./Dialog.jsx";
import { useHostedUser } from "./account/HostedUserProvider.jsx";
import { SkillArchiveUtilities } from "./agents/SkillArchiveUtilities.jsx";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import { SEARCH_KB_PLUGIN_ID } from "./state/ApplicationConstants.jsx";
import { resolveApiOrigin } from "./ChatUtilities.jsx";
import { ScreenScroller } from "./components/common/ScreenScroller.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";
import { RedBlock } from "./components/common/RedBlock.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
import { IndentedStack } from "./components/common/IndentedStack.jsx";
let FilesApi;
let messageFWsBTs = {
  id: "fWsBTs",
};
function Files({ goToAgentPage, onLoginCloudSync }) {
  let [flag, setFlag] = React.useState(true),
    [state, setState] = React.useState(null),
    [src, setSrc] = React.useState(null),
    { cloudTokenPayload } = useHostedUser(),
    [isOpen, setIsOpen] = React.useState(false),
    { allPlugins, installBuiltInPlugins } = SkillArchiveUtilities();
  allPlugins.find((allPlugin) => allPlugin.id === SEARCH_KB_PLUGIN_ID);
  React.useEffect(() => {
    cloudTokenPayload && callback();
  }, [cloudTokenPayload]);
  let callback = async () => {
    try {
      setFlag(true);
      setState("");
      let response = await fetch(
        resolveApiOrigin() + "/api/cloud/knowledge/portal",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
          },
        },
      );
      if (response.status >= 400) {
        let data = await response.json();
        setState(data.userMessage || i18n._(messageFWsBTs));
        return;
      }
      if (!response.ok) return void setState(i18n._(messageFWsBTs));
      let data2 = await response.json();
      setSrc(data2.url);
    } catch (error) {
      setState(i18n._(messageFWsBTs));
      console.error(error);
    } finally {
      setFlag(false);
    }
  };
  return (
    <ScreenScroller>
      <Stack fullWidth fullHeight layout="column">
        <Stack
          padding="6"
          layout="row"
          responsiveRow
          className="flex-col"
          align="start"
          justify="between"
          gap="2"
          fullWidth
        >
          <div>
            <Text as="h2" scale="xl3" weight="bold" layout="rowStart" gap="2">
              <span>
                <Trans id="yWH3P0" />{" "}
              </span>
            </Text>
            <Stack className="text-gray-500" textSize="sm" mt="2">
              <Trans id="qgyLhK" />
            </Stack>
          </div>
          <ThemedButton
            data-element-id="kb-files-guide-button"
            onClick={() => setIsOpen(true)}
            theme="blue"
            className="whitespace-nowrap"
          >
            <span>
              <Trans id="8AULTO" />
            </span>
          </ThemedButton>
        </Stack>
        {cloudTokenPayload ? (
          <ReactJsxRuntime.Fragment>
            {src ? (
              <iframe
                className="flex-grow border-t border-gray-200"
                src={src}
              />
            ) : (
              <Stack
                fullWidth
                fullHeight
                layout="row"
                align="center"
                justify="center"
              >
                {flag ? <LoadingSpinner /> : null}
                {state ? <RedBlock>{state}</RedBlock> : null}
              </Stack>
            )}
          </ReactJsxRuntime.Fragment>
        ) : (
          <Stack
            layout="row"
            align="center"
            justify="center"
            className="flex-grow flex-col"
          >
            <img
              src="/assets/kb-connections-small.png"
              className="w-full max-w-[467px] aspect-[895/467]"
            />
            <Stack
              className="max-w-xl"
              mx="auto"
              textAlign="center"
              textSize="sm"
            >
              <Stack my="4" className="text-gray-500" space="2">
                <div>
                  <Trans id="XviHNU" />
                </div>
              </Stack>
              <Stack my="4" mb="2" textSize="sm" weight="medium">
                <Trans id="Oal4RA" />
              </Stack>
              <ThemedButton
                data-element-id="kb-files-enable-cloud-button"
                onClick={onLoginCloudSync}
              >
                →
                <span>
                  <Trans id="CYhTmg" />
                </span>
              </ThemedButton>
              <Stack textSize="sm" className="text-gray-500" my="4">
                <TextLink
                  data-element-id="kb-files-docs-link"
                  href="https://docs.typingmind.com/knowledge-base-(rag)"
                  className="text-blue-500"
                  variant="hoverUnderline"
                  weight="semibold"
                  target="_blank"
                >
                  {" "}
                  {"→ "}
                  <Trans id="BpKSYw" />
                </TextLink>
              </Stack>
            </Stack>
          </Stack>
        )}
      </Stack>
      <AppDialog
        data-element-id="kb-files-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        wide={true}
      >
        <Stack container antialiased space="5" spaceSm="7">
          <Stack textAlign="center" weight="semibold" className="text-2xl">
            <Trans id="8AULTO" />
          </Stack>
          <Stack textSize="base" space="2">
            <Stack layout="row" align="center" gap="2">
              <div className="h-fit bg-blue-600 text-white p-1.5 rounded-full">
                <OpenBookIcon className="w-4 h-4" />
              </div>
              <Text as="p" scale="lg" weight="semibold">
                <Trans id="QTYFtz" />
              </Text>
            </Stack>
            <IndentedStack>
              <p>
                <Trans id="FPqUH0" />
              </p>
              <div className="border overflow-hidden border-slate-200 dark:border-slate-700 w-[250px] @[400px]:w-[320px] aspect-[756/226] mx-auto rounded-2xl">
                <img
                  src="/assets/enable-search-knowledge-base-guide.png"
                  className="w-full"
                  alt={i18n._({
                    id: "m3Q4rl",
                  })}
                />
              </div>
            </IndentedStack>
          </Stack>
          <Stack textSize="base" space="2">
            <Stack layout="row" align="center" gap="2">
              <div className="h-fit bg-blue-600 text-white p-1.5 rounded-full">
                <ChatbotIcon className="w-4 h-4" />
              </div>
              <Text as="p" scale="lg" weight="semibold">
                <Trans id="QP1jA8" />
              </Text>
            </Stack>
            <IndentedStack>
              <ul className="list-disc space-y-2 ms-4">
                {[
                  i18n._({
                    id: "ThcfT_",
                  }),
                  i18n._({
                    id: "cJCrbM",
                  }),
                  i18n._({
                    id: "S3fff1",
                  }),
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </IndentedStack>
          </Stack>
          <Stack
            borderTop
            className="border-slate-200 dark:border-slate-700"
            pt="5"
            extraClassName="sm:pt-7"
            textAlign="center"
            layout="column"
            align="center"
            justify="center"
            gap="2"
            gapSm="4"
          >
            <ThemedButton
              data-element-id="kb-files-guide-agents-button"
              onClick={goToAgentPage}
            >
              <span>
                <Trans id="ItbKtc" />
              </span>
            </ThemedButton>
            <a
              data-element-id="kb-files-guide-docs-link"
              href="https://docs.typingmind.com/knowledge-base-(rag)"
              className="text-blue-600 hover:underline dark:text-blue-500"
              target="_blank"
            >
              <Trans id="BpKSYw" />
              {" →"}
            </a>
          </Stack>
        </Stack>
      </AppDialog>
    </ScreenScroller>
  );
}
FilesApi = {
  default: Files,
};
export { FilesApi };
