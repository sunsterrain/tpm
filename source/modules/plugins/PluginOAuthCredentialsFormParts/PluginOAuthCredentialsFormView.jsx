import { OpenPackageIcon } from "../../icons/OpenPackageIcon.jsx";
import {
  documentFormatFeatures,
  NameView,
} from "../PluginOAuthCredentialsForm.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";

import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

import { RoundedIconSlot } from "../../components/text/RoundedIconSlot.jsx";
import {
  ShieldIconRow,
  ToolboxDescription,
  ToolboxFeatureGrid,
  ToolboxFeatureItem,
  ToolboxIconTile,
  ToolboxNetworkNote,
  ToolboxShieldIcon,
  ToolboxTagline,
  TypingMindToolboxHeading,
  TypingMindToolboxSection,
} from "./PluginOAuthCredentialsFormViewElements.jsx";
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
        {documentFormatFeatures.map(({ title, icon: _Viewa, badges }) => (
          <ToolboxFeatureItem key={title.id}>
            <RoundedIconSlot aria-hidden="true" tone="soft" fill="mist">
              <_Viewa className="h-5 w-5" />
            </RoundedIconSlot>
            <Stack minZero>
              <span>{i18n._(title)}</span>
              <WrappingRow mt="2" gap="1.5">
                {badges.map((badge) => (
                  <NameView name={badge} key={badge} />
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
