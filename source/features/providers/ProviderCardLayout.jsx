import { tooltip } from "../../shared/ui/tooltip.js";
import { Column } from "../../shared/ui/Column.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Row } from "../../shared/ui/Row.jsx";
import { ProviderCardLabel } from "./ui/ProviderCardLabel.jsx";
import { translateApiSettingText } from "./translateApiSettingText.js";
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
      className={joinClassNames(
        variant === "popup" ? "" : "md:flex-row md:items-center md:justify-between",
      )}
    >
      <Row gap="2" fitHeight className={variant === "popup" ? "shrink-0" : "w-full md:w-[190px]"}>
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
            <ExternalLinkIcon className="w-4 h-4" />
          </GuideIconLink>
        ) : null}
        {statusOrMenu ? (
          <Box noShrink ms="auto" className="md:hidden">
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
