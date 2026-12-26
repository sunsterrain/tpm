import { Trans } from "@lingui/react";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DefaultSection } from "./ModelDetailsCardElements.jsx";

export function DefaultModelBadge() {
  return (
    <DefaultSection>
      <CheckIcon className="w-4 h-4" />
      <Text scale="xs" weight="semibold">
        <Trans id="ovBPCi" /* Default */ />
      </Text>
    </DefaultSection>
  );
}
