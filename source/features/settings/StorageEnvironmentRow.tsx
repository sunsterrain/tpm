import { i18n } from "@lingui/core";
import { Text } from "../../shared/ui/Text.tsx";
import { BrowserInfoRow } from "./StorageDebugElements.tsx";
import type { describeEnvironment } from "./storageReport.ts";
import type { ReactNode } from "react";

function EnvironmentFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span>
      <Text tone="faintGray">{label}</Text> {children}
    </span>
  );
}

function AvailabilityMark({ isAvailable }: { isAvailable: boolean }) {
  return <Text tone={isAvailable ? "positive" : "danger"}>{isAvailable ? "✓" : "✗"}</Text>;
}

/** One line with the browser, platform, host and which storage works. */
export function StorageEnvironmentRow({
  environment,
}: {
  environment: Awaited<ReturnType<typeof describeEnvironment>>;
}) {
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
