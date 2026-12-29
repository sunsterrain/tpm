import { CapabilityName } from "./ModelCapabilityElements.tsx";
import { CapabilityIcon } from "./ModelCapabilityElements.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ElementType, ReactNode } from "react";

interface ModelCapabilityProps {
  label: ReactNode;
  icon: ElementType<any>;
  isSupported: boolean;
  translate: (args: { id: string }) => any;
}

// One model feature with its icon, or greyed out with a cross when the model lacks it.
export function ModelCapability({
  label,
  icon: Icon,
  isSupported,
  translate,
}: ModelCapabilityProps) {
  return (
    <Row gap="2" cursor="default">
      <CapabilityIcon
        supported={isSupported}
        aria-label={
          isSupported
            ? translate({ id: "LLMkAZ" /* supported */ })
            : translate({ id: "Q6cB11" /* not supported */ })
        }
      >
        {isSupported ? <Icon className="w-3.5 h-3.5" /> : <CloseIcon size="3.5" />}
      </CapabilityIcon>
      <CapabilityName supported={isSupported}>{label}</CapabilityName>
    </Row>
  );
}
