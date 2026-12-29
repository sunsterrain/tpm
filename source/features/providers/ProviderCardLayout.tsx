import { tooltip } from "../../shared/ui/tooltip.ts";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ProviderCardLabel } from "./ui/ProviderCardLabel.tsx";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { Text } from "../../shared/ui/Text.tsx";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.tsx";
import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.tsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { useLingui } from "@lingui/react";
import type { Provider, ProviderSettingDefinition } from "../../shared/types";
import type { ReactNode } from "react";

interface ProviderCardLayoutProps {
  variant: "popup" | "card";
  requiredInputID: string | undefined;
  requiredSettings: ProviderSettingDefinition[];
  provider: Provider;
  statusOrMenu: ReactNode;
  requiredFields: ReactNode;
  editActions: ReactNode;
}

export function ProviderCardLayout({
  variant,
  requiredInputID,
  requiredSettings,
  provider,
  statusOrMenu,
  requiredFields,
  editActions,
}: ProviderCardLayoutProps) {
  const { i18n, _: translate } = useLingui();
  return (
    <Column
      gap="2"
      justifyMd={variant === "popup" ? undefined : "between"}
      directionMd={variant === "popup" ? undefined : "row"}
      alignMd={variant === "popup" ? undefined : "center"}
    >
      <Row
        gap="2"
        fitHeight
        noShrink={variant === "popup"}
        fullWidth={!(variant === "popup")}
        wMd={variant === "popup" ? undefined : "190px"}
      >
        {variant === "popup" ? (
          <ProviderCardLabel htmlFor={requiredInputID}>
            {translateApiSettingText({
              i18n,
              text: requiredSettings[0]?.label,
            })}{" "}
            <Text tone="error" aria-hidden="true">
              *
            </Text>
          </ProviderCardLabel>
        ) : (
          <>
            <ModelAndProviderIcons size="rounded-medium" defaultURL={provider.iconURL} />
            <ProviderCardLabel htmlFor={requiredInputID}>{provider.title}</ProviderCardLabel>
          </>
        )}
        {provider.guideURL ? (
          <GuideIconLink
            data-element-id="provider-settings-card-guide-link"
            href={provider.guideURL}
            target="_blank"
            rel="noopener noreferrer"
            hoverTone="accent"
            {...tooltip(
              translate({
                id: "R70oN4" /* Learn how to get your API key */,
              }),
            )}
            aria-label={translate({
              id: "R70oN4" /* Learn how to get your API key */,
            })}
          >
            <ExternalLinkIcon size="4" />
          </GuideIconLink>
        ) : null}
        {statusOrMenu ? (
          <Box noShrink ms="auto" displayMd="hidden">
            {statusOrMenu}
          </Box>
        ) : null}
      </Row>
      <Row minZero grow gap="2">
        {requiredFields}
        {editActions}
      </Row>
    </Column>
  );
}
