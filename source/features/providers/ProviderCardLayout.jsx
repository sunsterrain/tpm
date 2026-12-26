import { tooltip } from "../../shared/ui/tooltip.ts";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ProviderCardLabel } from "./ui/ProviderCardLabel.jsx";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { Text } from "../../shared/ui/Text.jsx";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.jsx";
import { GuideIconLink } from "../../shared/ui/text/GuideIconLink.jsx";
import { ExternalLinkIcon } from "../../shared/icons/ExternalLinkIcon.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { useLingui } from "@lingui/react";

export function ProviderCardLayout({
  variant,
  requiredInputID,
  requiredSettings,
  provider,
  statusOrMenu,
  requiredFields,
  editActions,
}) {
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
