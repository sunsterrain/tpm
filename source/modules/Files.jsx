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
import { KbFilesDocsLink } from "./components/links/KbFilesDocsLink.jsx";
import { Row2 } from "./components/layout/Row.jsx";
import { KbFilesGuideDocsLink } from "./components/links/KbFilesGuideDocsLink.jsx";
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
    <div className="h-screen overflow-y-auto">
      <div className="w-full h-full flex flex-col">
        <div className="p-6 flex sm:flex-row flex-col items-start justify-between gap-2 w-full">
          <div>
            <h2 className="text-3xl font-bold flex items-center justify-start gap-2">
              <span>
                <Trans id="yWH3P0" />{" "}
              </span>
            </h2>
            <div className="text-gray-500 text-sm mt-2">
              <Trans id="qgyLhK" />
            </div>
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
        </div>
        {cloudTokenPayload ? (
          <ReactJsxRuntime.Fragment>
            {src ? (
              <iframe
                className="flex-grow border-t border-gray-200"
                src={src}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                {flag ? <LoadingSpinner /> : null}
                {state ? <div className="text-red-500">{state}</div> : null}
              </div>
            )}
          </ReactJsxRuntime.Fragment>
        ) : (
          <div className="flex items-center justify-center flex-grow flex-col">
            <img
              src="/assets/kb-connections-small.png"
              className="w-full max-w-[467px] aspect-[895/467]"
            />
            <div className="max-w-xl mx-auto text-center text-sm">
              <div className="my-4 text-gray-500 space-y-2">
                <div>
                  <Trans id="XviHNU" />
                </div>
              </div>
              <div className="my-4 mb-2 text-sm font-medium">
                <Trans id="Oal4RA" />
              </div>
              <ThemedButton
                data-element-id="kb-files-enable-cloud-button"
                onClick={onLoginCloudSync}
              >
                →
                <span>
                  <Trans id="CYhTmg" />
                </span>
              </ThemedButton>
              <div className="text-sm text-gray-500 my-4">
                <KbFilesDocsLink
                  href="https://docs.typingmind.com/knowledge-base-(rag)"
                  target="_blank"
                >
                  {" "}
                  {"→ "}
                  <Trans id="BpKSYw" />
                </KbFilesDocsLink>
              </div>
            </div>
          </div>
        )}
      </div>
      <AppDialog
        data-element-id="kb-files-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        wide={true}
      >
        <div className="@container antialiased space-y-5 sm:space-y-7">
          <div className="text-center font-semibold text-2xl">
            <Trans id="8AULTO" />
          </div>
          <div className="text-base space-y-2">
            <Row2>
              <div className="h-fit bg-blue-600 text-white p-1.5 rounded-full">
                <OpenBookIcon className="w-4 h-4" />
              </div>
              <p className="text-lg font-semibold">
                <Trans id="QTYFtz" />
              </p>
            </Row2>
            <div className="ms-9 space-y-2">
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
            </div>
          </div>
          <div className="text-base space-y-2">
            <Row2>
              <div className="h-fit bg-blue-600 text-white p-1.5 rounded-full">
                <ChatbotIcon className="w-4 h-4" />
              </div>
              <p className="text-lg font-semibold">
                <Trans id="QP1jA8" />
              </p>
            </Row2>
            <div className="ms-9 space-y-2">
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
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 pt-5 sm:pt-7 text-center flex flex-col items-center justify-center gap-2 sm:gap-4">
            <ThemedButton
              data-element-id="kb-files-guide-agents-button"
              onClick={goToAgentPage}
            >
              <span>
                <Trans id="ItbKtc" />
              </span>
            </ThemedButton>
            <KbFilesGuideDocsLink
              href="https://docs.typingmind.com/knowledge-base-(rag)"
              target="_blank"
            >
              <Trans id="BpKSYw" />
              {" →"}
            </KbFilesGuideDocsLink>
          </div>
        </div>
      </AppDialog>
    </div>
  );
}
FilesApi = {
  default: Files,
};
export { FilesApi };
