import { ShieldIcon } from "../../icons/ShieldIcon.jsx";
import { OpenPackageIcon } from "../../icons/OpenPackageIcon.jsx";
import {
  documentFormatFeatures,
  NameView,
} from "../PluginOAuthCredentialsForm.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function PluginOAuthCredentialsFormView() {
  const { i18n, _ } = useLingui();
  const { serverHostConfig } = useChatRuntimeContext();
  const managed = serverHostConfig?.managed;
  return (
    <Stack space="5">
      <Stack
        layout="row"
        align="center"
        gap="4"
        padding="4"
        rounded="xl"
        className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-500/10 dark:to-white/[0.02]"
      >
        <Stack
          tone="link"
          box="12"
          layout="row"
          align="center"
          justify="center"
          noShrink
          rounded="xl"
          fill="white"
          shadow="sm"
          className="ring-1 ring-blue-100 dark:bg-blue-400/10 dark:ring-blue-400/20"
        >
          <OpenPackageIcon className="h-7 w-7" />
        </Stack>
        <div>
          <h3 className="m-0 text-lg font-semibold text-slate-900 dark:text-slate-100">
            <Trans id="F-LOPH" /* TypingMind Toolbox */ />
          </h3>
          <Paragraph flushMargin mt="1" scale="sm" tone="soft">
            <Trans id="-IKaP2" /* A powerful toolbox for everyday tasks. */ />
          </Paragraph>
        </div>
      </Stack>
      <Paragraph flushMargin scale="sm" extraClassName="leading-6" tone="body">
        <Trans
          id="XUSmtV" /* Toolbox gives your AI the tools to work with files, analyze data, and create documents, me... */
        />{" "}
        {managed ? (
          <Trans
            id="Srp5ck" /* Included in TypingMind. Runs in your organization's server sandbox. */
          />
        ) : (
          <Trans
            id="-p1zA3" /* Runs privately in your browser. No server required. Free with TypingMind. */
          />
        )}
      </Paragraph>
      <ResponsiveGrid
        as="ul"
        columns={{
          base: 1,
          sm: 2,
        }}
        gap="2.5"
        className="m-0 list-none p-0"
      >
        {documentFormatFeatures.map(({ title, icon: _Viewa, badges }) => (
          <li
            className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-white p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
            key={title.id}
          >
            <Text
              aria-hidden="true"
              tone="soft"
              layout="row"
              fill="mist"
              box="8"
              noShrink
              rounded="lg"
              justify="center"
            >
              <_Viewa className="h-5 w-5" />
            </Text>
            <Stack minZero>
              <span>{i18n._(title)}</span>
              <WrappingRow mt="2" gap="1.5">
                {badges.map((badge) => (
                  <NameView name={badge} key={badge} />
                ))}
              </WrappingRow>
            </Stack>
          </li>
        ))}
      </ResponsiveGrid>
      <Row
        align="start"
        gap="3"
        borderTop
        line="slateLight"
        pt="4"
        extraClassName="dark:border-white/10"
      >
        <ShieldIcon
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
        />
        <Paragraph
          flushMargin
          scale="xs"
          extraClassName="leading-6"
          tone="soft"
        >
          <Trans id="2t4RT4" /* Network access is disabled by default. */ />
        </Paragraph>
      </Row>
    </Stack>
  );
}
