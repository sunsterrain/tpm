import { Trans } from "@lingui/react";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DefaultSection } from "./ModelDetailsCardElements.tsx";

export function DefaultModelBadge() {
  return (
    <DefaultSection>
      <CheckIcon size="4" />
      <Text scale="xs" weight="semibold">
        <Trans id="ovBPCi" /* Default */ />
      </Text>
    </DefaultSection>
  );
}
