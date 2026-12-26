import { Row } from "../../shared/ui/Row.jsx";
import { i18n } from "@lingui/core";
import { versionButtonClassName } from "./versionButtonClassName.ts";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.jsx";
import { ArtifactAmountText } from "./ArtifactsPanelElements.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";

export function ArtifactVersionNavigation({
  isFirstVersion,
  selectArtifact,
  artifactsGroup,
  selectedVersionIndex,
  versionNumber,
  versionCount,
  isLatestVersion,
}) {
  return (
    <Row
      role="group"
      aria-label={i18n._({
        id: "IYNSdp" /* Versions */,
      })}
      noShrink
    >
      <button
        data-element-id="artifacts-panel-previous-version-button"
        type="button"
        aria-label={i18n._({
          id: "N-Y6v8" /* Previous version */,
        })}
        aria-disabled={isFirstVersion}
        className={versionButtonClassName}
        onClick={() => {
          if (!isFirstVersion) {
            selectArtifact(artifactsGroup[selectedVersionIndex - 1].uuid);
          }
        }}
      >
        <ChevronLeftIcon className="w-4 h-4 shrink-0" />
      </button>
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
      <button
        data-element-id="artifacts-panel-next-version-button"
        type="button"
        aria-label={i18n._({
          id: "YZ_zO_" /* Next version */,
        })}
        aria-disabled={isLatestVersion}
        className={versionButtonClassName}
        onClick={() => {
          if (!isLatestVersion) {
            selectArtifact(artifactsGroup[selectedVersionIndex + 1].uuid);
          }
        }}
      >
        <ChevronRightIcon className="w-4 h-4 shrink-0" />
      </button>
    </Row>
  );
}
