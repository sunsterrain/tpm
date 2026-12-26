import { i18n } from "@lingui/core";
import { Text } from "../../shared/ui/Text.jsx";
import { BrowserInfoRow } from "./StorageDebugElements.jsx";

function EnvironmentFact({ label, children }) {
  return (
    <span>
      <Text tone="faintGray">{label}</Text> {children}
    </span>
  );
}

function AvailabilityMark({ isAvailable }) {
  return <Text tone={isAvailable ? "positive" : "danger"}>{isAvailable ? "✓" : "✗"}</Text>;
}

/** One line with the browser, platform, host and which storage works. */
export function StorageEnvironmentRow({ environment }) {
  return (
    <BrowserInfoRow>
      <EnvironmentFact
        label={i18n._({
          id: "jCqIvz" /* Browser: */,
        })}
      >
        {environment.browser}
      </EnvironmentFact>
      <EnvironmentFact
        label={i18n._({
          id: "Ub5E2C" /* Platform: */,
        })}
      >
        {environment.platform}
      </EnvironmentFact>
      <EnvironmentFact
        label={i18n._({
          id: "zwE9Td" /* Host: */,
        })}
      >
        {environment.hostname}
        {environment.port ? `:${environment.port}` : ""}
      </EnvironmentFact>
      <EnvironmentFact
        label={i18n._({
          id: "eOtMnD" /* LocalStorage: */,
        })}
      >
        <AvailabilityMark isAvailable={environment.localStorageAvailable} />
      </EnvironmentFact>
      <EnvironmentFact
        label={i18n._({
          id: "bV4ePT" /* IndexedDB: */,
        })}
      >
        <AvailabilityMark isAvailable={environment.indexedDBAvailable} />
      </EnvironmentFact>
    </BrowserInfoRow>
  );
}
