import { Text } from "../../components/ui/Text.jsx";
import { CloudIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CheckCircleFilledIcon } from "../../icons/CheckCircleFilledIcon.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function CloudLoginPrivacyLink() {
  return (
    <div className="text-white p-8 bg-gradient-to-br from-blue-700 to-blue-600 h-full relative flex items-center justify-between flex-col gap-2 sm:gap-8">
      <Text
        as="h2"
        scale="xl"
        weight="semibold"
        layout="rowStart"
        gap="2"
        className="tracking-wide"
      >
        <CloudIcon className="w-8 h-8" />
        <span>
          <Trans id="Ie5XDH" />
        </span>
      </Text>
      <div className="hidden sm:block">
        <Stack
          layout="row"
          align="center"
          justify="start"
          gap="2"
          className="my-2"
        >
          <CheckCircleFilledIcon className="text-green-400" />
          <div>
            <Trans id="2UeFj9" />
          </div>
        </Stack>
        <Stack
          layout="row"
          align="center"
          justify="start"
          gap="2"
          className="my-2"
        >
          <CheckCircleFilledIcon className="text-green-400" />
          <div>
            <Trans id="bbwmyn" />
          </div>
        </Stack>
        <Stack
          layout="row"
          align="center"
          justify="start"
          gap="2"
          className="my-2"
        >
          <CheckCircleFilledIcon className="text-green-400" />
          <div>
            <Trans id="RQg3Qq" />
          </div>
        </Stack>
        <Stack
          layout="row"
          align="center"
          justify="start"
          gap="2"
          className="my-2"
        >
          <CheckCircleFilledIcon className="text-green-400" />
          <div>
            <Trans id="sW2vKi" />
          </div>
        </Stack>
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
    </div>
  );
}
