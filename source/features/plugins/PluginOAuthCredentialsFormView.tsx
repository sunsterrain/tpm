import { OpenPackageIcon } from "../../shared/icons/OpenPackageIcon.tsx";
import { documentFormatFeatures, DocumentFormatIcon } from "./documentFormatFeatures.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { RoundedIconSlot } from "../../shared/ui/text/RoundedIconSlot.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function TypingMindToolboxSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      gap="4"
      padding="4"
      rounded="xl"
      className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-500/10 dark:to-white/[0.02]"
      {...props}
    />
  );
}

function ToolboxIconTile(props: StackProps) {
  return (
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
      {...props}
    />
  );
}

function TypingMindToolboxHeading(props: ComponentProps<"h3">) {
  return <h3 className="m-0 text-lg font-semibold text-slate-900 dark:text-slate-100" {...props} />;
}

function ToolboxTagline(props: TextProps) {
  return <Paragraph flushMargin mt="1" scale="sm" tone="soft" {...props} />;
}

function ToolboxDescription(props: TextProps) {
  return <Paragraph flushMargin scale="sm" extraClassName="leading-6" tone="body" {...props} />;
}

function ToolboxFeatureGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gap="2.5" className="m-0 list-none p-0" {...props} />;
}

function ToolboxFeatureItem(props: ComponentProps<"li">) {
  return (
    <li
      className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-white p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
      {...props}
    />
  );
}

function ShieldIconRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      align="start"
      gap="3"
      borderTop
      line="slateLight"
      pt="4"
      extraClassName="dark:border-white/10"
      {...props}
    />
  );
}

function ToolboxShieldIcon(props: ComponentProps<typeof ShieldIcon>) {
  return (
    <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" {...props} />
  );
}

function ToolboxNetworkNote(props: TextProps) {
  return <Paragraph flushMargin scale="xs" extraClassName="leading-6" tone="soft" {...props} />;
}

interface LocalInput {
  title: any;
  icon: any;
  badges: any;
}

export function PluginOAuthCredentialsFormView() {
  const { i18n, _ } = useLingui();
  const { serverHostConfig } = useChatRuntimeContext();
  const managed = serverHostConfig?.managed;
  return (
    <Stack space="5">
      <TypingMindToolboxSection>
        <ToolboxIconTile>
          <OpenPackageIcon className="h-7 w-7" />
        </ToolboxIconTile>
        <div>
          <TypingMindToolboxHeading>
            <Trans id="F-LOPH" /* TypingMind Toolbox */ />
          </TypingMindToolboxHeading>
          <ToolboxTagline>
            <Trans id="-IKaP2" /* A powerful toolbox for everyday tasks. */ />
          </ToolboxTagline>
        </div>
      </TypingMindToolboxSection>
      <ToolboxDescription>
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
      </ToolboxDescription>
      <ToolboxFeatureGrid
        as="ul"
        columns={{
          base: 1,
          sm: 2,
        }}
      >
        {documentFormatFeatures.map(({ title, icon: Icon, badges }: LocalInput) => (
          <ToolboxFeatureItem key={title.id}>
            <RoundedIconSlot aria-hidden="true" tone="soft" fill="mist">
              <Icon className="h-5 w-5" />
            </RoundedIconSlot>
            <Stack minZero>
              <span>{i18n._(title)}</span>
              <WrappingRow mt="2" gap="1.5">
                {badges.map((badge: any) => (
                  <DocumentFormatIcon name={badge} key={badge} />
                ))}
              </WrappingRow>
            </Stack>
          </ToolboxFeatureItem>
        ))}
      </ToolboxFeatureGrid>
      <ShieldIconRow>
        <ToolboxShieldIcon aria-hidden="true" />
        <ToolboxNetworkNote>
          <Trans id="2t4RT4" /* Network access is disabled by default. */ />
        </ToolboxNetworkNote>
      </ShieldIconRow>
    </Stack>
  );
}
