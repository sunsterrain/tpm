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
let FilesApi;
let j = {
  id: "fWsBTs",
};
function Files({ goToAgentPage, onLoginCloudSync }) {
  let [p, b] = React.useState(true),
    [g, N] = React.useState(null),
    [v, w] = React.useState(null),
    { cloudTokenPayload } = useHostedUser(),
    [k, O] = React.useState(false),
    { allPlugins, installBuiltInPlugins } = SkillArchiveUtilities();
  allPlugins.find((e) => e.id === SEARCH_KB_PLUGIN_ID);
  React.useEffect(() => {
    cloudTokenPayload && C();
  }, [cloudTokenPayload]);
  let C = async () => {
    try {
      b(true);
      N("");
      let e = await fetch(resolveApiOrigin() + "/api/cloud/knowledge/portal", {
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
        },
      });
      if (e.status >= 400) {
        let s = await e.json();
        N(s.userMessage || i18n._(j));
        return;
      }
      if (!e.ok) return void N(i18n._(j));
      let s = await e.json();
      w(s.url);
    } catch (error) {
      N(i18n._(j));
      console.error(error);
    } finally {
      b(false);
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
            onClick={() => O(true)}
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
            {v ? (
              <iframe className="flex-grow border-t border-gray-200" src={v} />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                {p ? <LoadingSpinner /> : null}
                {g ? <div className="text-red-500">{g}</div> : null}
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
                <a
                  data-element-id="kb-files-docs-link"
                  href="https://docs.typingmind.com/knowledge-base-(rag)"
                  className="text-blue-500 hover:underline font-semibold"
                  target="_blank"
                >
                  {" "}
                  {"→ "}
                  <Trans id="BpKSYw" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      <AppDialog
        data-element-id="kb-files-guide-dialog"
        open={k}
        setOpen={O}
        showCloseButton={false}
        wide={true}
      >
        <div className="@container antialiased space-y-5 sm:space-y-7">
          <div className="text-center font-semibold text-2xl">
            <Trans id="8AULTO" />
          </div>
          <div className="text-base space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-fit bg-blue-600 text-white p-1.5 rounded-full">
                <OpenBookIcon className="w-4 h-4" />
              </div>
              <p className="text-lg font-semibold">
                <Trans id="QTYFtz" />
              </p>
            </div>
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
            <div className="flex items-center gap-2">
              <div className="h-fit bg-blue-600 text-white p-1.5 rounded-full">
                <ChatbotIcon className="w-4 h-4" />
              </div>
              <p className="text-lg font-semibold">
                <Trans id="QP1jA8" />
              </p>
            </div>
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
                ].map((e) => (
                  <li key={e}>{e}</li>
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
            <a
              data-element-id="kb-files-guide-docs-link"
              href="https://docs.typingmind.com/knowledge-base-(rag)"
              className="text-blue-600 hover:underline dark:text-blue-500"
              target="_blank"
            >
              <Trans id="BpKSYw" />
              {" →"}
            </a>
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
