import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { i18n } from "@lingui/core";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";
import { ArtifactAmountText } from "./ArtifactsPanelElements.tsx";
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
    <Row
      role="group"
      aria-label={i18n._({
        id: "IYNSdp" /* Versions */,
      })}
      noShrink
    >
      <Button
        data-element-id="artifacts-panel-previous-version-button"
        type="button"
        aria-label={i18n._({
          id: "N-Y6v8" /* Previous version */,
        })}
        aria-disabled={isFirstVersion}
        variant="tabBase"
        tone="strong"
        w="9"
        className="aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent"
        onClick={() => {
          if (!isFirstVersion) {
            selectArtifact!(artifactsGroup[selectedVersionIndex - 1].uuid);
          }
        }}
      >
        <ChevronLeftIcon size="4" noShrink />
      </Button>
      <ArtifactAmountText aria-hidden="true">
        {versionNumber}
        {" / "}
        {versionCount}
      </ArtifactAmountText>
      <ScreenReaderText aria-live="polite">
        {i18n._({
          id: "CnkKw1" /* Version {versionNumber} of {versionCount} */,
          values: {
            versionNumber,
            versionCount,
          },
        })}
      </ScreenReaderText>
      <Button
        data-element-id="artifacts-panel-next-version-button"
        type="button"
        aria-label={i18n._({
          id: "YZ_zO_" /* Next version */,
        })}
        aria-disabled={isLatestVersion}
        variant="tabBase"
        tone="strong"
        w="9"
        className="aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:hover:bg-transparent"
        onClick={() => {
          if (!isLatestVersion) {
            selectArtifact!(artifactsGroup[selectedVersionIndex + 1].uuid);
          }
        }}
      >
        <ChevronRightIcon size="4" noShrink />
      </Button>
    </Row>
  );
}
