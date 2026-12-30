import { OpenPackageIcon } from "../../shared/icons/OpenPackageIcon.tsx";
import { documentFormatFeatures, DocumentFormatIcon } from "./documentFormatFeatures.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";

import { RoundedIconSlot } from "../../shared/ui/text/RoundedIconSlot.tsx";

import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";

import type { ComponentProps } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

function ToolboxIconTile(props: ComponentProps<"div">) {
  return (
    <div
      className="text-blue-600 dark:text-blue-400 h-12 w-12 flex items-center justify-center shrink-0 rounded-xl bg-white shadow-sm ring-1 ring-blue-100 dark:bg-blue-400/10 dark:ring-blue-400/20"
      {...props}
    />
  );
}

function ToolboxFeatureItem(props: ComponentProps<"li">) {
  return (
    <li
      className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-white p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
      {...props}
    />
  );
}

interface LocalInput {
  title: any;
  icon: any;
  badges: any;
}

export function PluginOAuthCredentialsFormView() {
  const { i18n, _: translate } = useLingui();
  const { serverHostConfig } = useChatRuntimeContext();
  const managed = serverHostConfig?.managed;
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-white dark:from-blue-500/10 dark:to-white/[0.02]">
        <ToolboxIconTile>
          <OpenPackageIcon className="h-7 w-7" />
        </ToolboxIconTile>
        <div>
          <h3 className="m-0 text-lg font-semibold text-slate-900 dark:text-slate-100">
            <Trans id="TypingMind Toolbox" />
          </h3>
          <p className="m-0 mt-1 text-sm text-slate-500 dark:text-slate-400">
            <Trans id="A powerful toolbox for everyday tasks." />
          </p>
        </div>
      </div>
      <HelpText className="m-0 leading-6">
        <Trans id="Toolbox gives your AI the tools to work with files, analyze data, and create documents, media, and visualizations." />{" "}
        {managed ? (
          <Trans id="Included in TypingMind. Runs in your organization's server sandbox." />
        ) : (
          <Trans id="Runs privately in your browser. No server required. Free with TypingMind." />
        )}
      </HelpText>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 list-none p-0">
        {documentFormatFeatures.map(({ title, icon: Icon, badges }: LocalInput) => (
          <ToolboxFeatureItem key={title.id}>
            <RoundedIconSlot
              aria-hidden="true"
              className="text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-white/5"
            >
              <Icon className="h-5 w-5" />
            </RoundedIconSlot>
            <div className="min-w-0">
              <span>{i18n._(title)}</span>
              <div className="flex flex-wrap mt-2 gap-1.5">
                {badges.map((badge: any) => (
                  <DocumentFormatIcon name={badge} key={badge} />
                ))}
              </div>
            </div>
          </ToolboxFeatureItem>
        ))}
      </ul>
      <div className="flex items-start gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
        <ShieldIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
          aria-hidden="true"
        />
        <p className="m-0 text-xs leading-6 text-slate-500 dark:text-slate-400">
          <Trans id="Network access is disabled by default." />
        </p>
      </div>
    </div>
  );
}
