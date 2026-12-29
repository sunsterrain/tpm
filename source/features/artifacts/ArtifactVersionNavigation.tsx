import { Button } from "../../shared/ui/Button.tsx";

import { i18n } from "@lingui/core";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";

import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import type { ReactNode } from "react";

interface ArtifactVersionNavigationProps {
  isFirstVersion: boolean;
  selectArtifact?: (latestArtifactUUID: string) => void;
  artifactsGroup: any;
  selectedVersionIndex: number;
  versionNumber: ReactNode;
  versionCount: ReactNode;
  isLatestVersion: boolean;
}

export function ArtifactVersionNavigation({
  isFirstVersion,
  selectArtifact,
  artifactsGroup,
  selectedVersionIndex,
  versionNumber,
  versionCount,
  isLatestVersion,
}: ArtifactVersionNavigationProps) {
  return (
    <div role="group" aria-label={i18n._("Versions")} className="flex items-center shrink-0">
      <Button
        data-element-id="artifacts-panel-previous-version-button"
        type="button"
        aria-label={i18n._("Previous version")}
        aria-disabled={isFirstVersion}
        variant="tabBase"
        className="text-slate-900 dark:text-white w-9 aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent"
        onClick={() => {
          if (!isFirstVersion) {
            selectArtifact!(artifactsGroup[selectedVersionIndex - 1].uuid);
          }
        }}
      >
        <ChevronLeftIcon className="w-4 h-4 shrink-0" />
      </Button>
      <span
        className="whitespace-nowrap text-sm tabular-nums text-slate-500 dark:text-slate-400"
        aria-hidden="true"
      >
        {versionNumber}
        {" / "}
        {versionCount}
      </span>
      <ScreenReaderText aria-live="polite">
        {i18n._("Version {versionNumber} of {versionCount}", {
          versionNumber,
          versionCount,
        })}
      </ScreenReaderText>
      <Button
        data-element-id="artifacts-panel-next-version-button"
        type="button"
        aria-label={i18n._("Next version")}
        aria-disabled={isLatestVersion}
        variant="tabBase"
        className="text-slate-900 dark:text-white w-9 aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent"
        onClick={() => {
          if (!isLatestVersion) {
            selectArtifact!(artifactsGroup[selectedVersionIndex + 1].uuid);
          }
        }}
      >
        <ChevronRightIcon className="w-4 h-4 shrink-0" />
      </Button>
    </div>
  );
}
