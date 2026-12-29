import type { ComponentProps, ReactNode } from "react";

import { i18n } from "@lingui/core";

import type { describeEnvironment } from "./storageReport.ts";

function EnvironmentFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span>
      <span className="text-gray-400 dark:text-gray-500">{label}</span> {children}
    </span>
  );
}

function AvailabilityMark({ isAvailable }: { isAvailable: boolean }) {
  return (
    <span
      className={
        isAvailable ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
      }
    >
      {isAvailable ? "✓" : "✗"}
    </span>
  );
}

/** One line with the browser, platform, host and which storage works. */
export function StorageEnvironmentRow({
  environment,
}: {
  environment: Awaited<ReturnType<typeof describeEnvironment>>;
}) {
  return (
    <BrowserInfoRow>
      <EnvironmentFact label={i18n._("Browser:")}>{environment.browser}</EnvironmentFact>
      <EnvironmentFact label={i18n._("Platform:")}>{environment.platform}</EnvironmentFact>
      <EnvironmentFact label={i18n._("Host:")}>
        {environment.hostname}
        {environment.port ? `:${environment.port}` : ""}
      </EnvironmentFact>
      <EnvironmentFact label={i18n._("LocalStorage:")}>
        <AvailabilityMark isAvailable={environment.localStorageAvailable} />
      </EnvironmentFact>
      <EnvironmentFact label={i18n._("IndexedDB:")}>
        <AvailabilityMark isAvailable={environment.indexedDBAvailable} />
      </EnvironmentFact>
    </BrowserInfoRow>
  );
}

function BrowserInfoRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-wrap text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded text-xs gap-x-4 gap-y-1 px-3 py-2"
      {...props}
    />
  );
}
