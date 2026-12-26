import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";

// One model feature with its icon, or greyed out with a cross when the model lacks it.
export function ModelCapability({ label, icon: Icon, isSupported, translate }) {
  return (
    <Row gap="2" cursor="default">
      <Text
        rounded="md"
        padding="1"
        className={
          isSupported
            ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
            : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600"
        }
        aria-label={
          isSupported
            ? translate({ id: "LLMkAZ" /* supported */ })
            : translate({ id: "Q6cB11" /* not supported */ })
        }
      >
        {isSupported ? <Icon className="w-3.5 h-3.5" /> : <CloseIcon className="w-3.5 h-3.5" />}
      </Text>
      <Text
        scale="sm"
        className={
          isSupported ? "text-slate-900 dark:text-white" : "text-neutral-400 dark:text-neutral-500"
        }
      >
        {label}
      </Text>
    </Row>
  );
}
