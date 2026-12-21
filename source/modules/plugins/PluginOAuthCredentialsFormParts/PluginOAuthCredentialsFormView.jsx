import { ShieldIcon } from "../../icons/ShieldIcon.jsx";
import { OpenPackageIcon } from "../../icons/OpenPackageIcon.jsx";
import {
  documentFormatFeatures,
  NameView,
} from "../PluginOAuthCredentialsForm.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack5 } from "../../components/layout/Stack.jsx";
export function PluginOAuthCredentialsFormView() {
  let { i18n, _: _ } = useLingui(),
    { serverHostConfig } = useChatRuntimeContext(),
    managed = serverHostConfig?.managed;
  return (
    <Stack5>
      <div className="flex items-center gap-4 rounded-xl bg-gradient-to-br from-blue-50 to-white p-4 dark:from-blue-500/10 dark:to-white/[0.02]">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm ring-1 ring-blue-100 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20">
          <OpenPackageIcon className="h-7 w-7" />
        </div>
        <div>
          <h3 className="m-0 text-lg font-semibold text-slate-900 dark:text-slate-100">
            <Trans id="F-LOPH" />
          </h3>
          <p className="m-0 mt-1 text-sm text-slate-500 dark:text-slate-400">
            <Trans id="-IKaP2" />
          </p>
        </div>
      </div>
      <p className="m-0 text-sm leading-6 text-slate-600 dark:text-slate-400">
        <Trans id="XUSmtV" />{" "}
        {managed ? <Trans id="Srp5ck" /> : <Trans id="-p1zA3" />}
      </p>
      <ul className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
        {documentFormatFeatures.map(({ title, icon: _Viewa, badges }) => (
          <li
            className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-white p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
            key={title.id}
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500 dark:bg-white/5 dark:text-slate-400"
            >
              <_Viewa className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <span>{i18n._(title)}</span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {badges.map((badge) => (
                  <NameView name={badge} key={badge} />
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex items-start gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
        <ShieldIcon
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
        />
        <p className="m-0 text-xs leading-6 text-slate-500 dark:text-slate-400">
          <Trans id="2t4RT4" />
        </p>
      </div>
    </Stack5>
  );
}
