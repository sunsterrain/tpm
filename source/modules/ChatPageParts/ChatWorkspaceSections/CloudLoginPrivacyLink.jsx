import { Column } from "../../components/ui/Column.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { CloudIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { CheckedItem } from "../../components/blocks/CheckedItem.jsx";
export function CloudLoginPrivacyLink() {
  return (
    <Column
      align="center"
      justify="between"
      gap="2"
      position="relative"
      padding="8"
      gapSm="8"
      fullHeight
      className="text-white bg-gradient-to-br from-blue-700 to-blue-600"
    >
      <Heading
        scale="xl"
        weight="semibold"
        className="tracking-wide"
        layout="rowStart"
        gap="2"
      >
        <CloudIcon className="w-8 h-8" />
        <span>
          <Trans id="Ie5XDH" />
        </span>
      </Heading>
      <div className="hidden sm:block">
        <CheckedItem>
          <Trans id="2UeFj9" />
        </CheckedItem>
        <CheckedItem>
          <Trans id="bbwmyn" />
        </CheckedItem>
        <CheckedItem>
          <Trans id="RQg3Qq" />
        </CheckedItem>
        <CheckedItem>
          <Trans id="sW2vKi" />
        </CheckedItem>
      </div>
      <div className="text-xs opacity-50">
        <TextLink
          data-element-id="cloud-login-privacy-link"
          target="_blank"
          href="/privacy"
          variant="hoverUnderline"
        >
          <Trans id="LcET2C" />
        </TextLink>
        {" | "}
        <TextLink
          data-element-id="cloud-login-terms-link"
          target="_blank"
          href="/terms"
          variant="hoverUnderline"
        >
          <Trans id="xowcRf" />
        </TextLink>
      </div>
    </Column>
  );
}
