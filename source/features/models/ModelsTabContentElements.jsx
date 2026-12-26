import { Box } from "../../shared/ui/Box.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

export function ModelsTabContentFrame(props) {
  return (
    <ContainerBox
      pt="6"
      pb="4"
      px="4"
      className="h-[calc(100svh-var(--workspace-height))] sm:h-[100svh]"
      overflow="auto"
      {...props}
    />
  );
}

export function ModelsTabIntroduction(props) {
  return <Box tone="body" textSize="sm" mt="2" mtSm="0" ps="2" {...props} />;
}

export function ModelsTabColumn(props) {
  return (
    <Column
      growWide
      className="lg:flex-row"
      gap="6"
      minHeightZero
      fullWidth
      {...props}
    />
  );
}

export function ModelsBackButton(props) {
  return (
    <ThemedButton
      className="@[780px]:hidden flex dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
      {...props}
    />
  );
}

export function ParametersRow(props) {
  return (
    <Row gap="6" growWide minHeightZero fullWidth align="none" {...props} />
  );
}

export function ModelSettingsScrollArea(props) {
  return (
    <Box
      pxSm="4"
      scrollbar
      className="sm:h-full sm:overflow-y-auto"
      {...props}
    />
  );
}

export function ModelDetailsPlaceholder({ wideOnly, ...props }) {
  return (
    <Box
      as="aside"
      fill="main"
      fillLg="transparent | transparent"
      fullWidth
      position="sticky"
      mt="-2"
      pt="2"
      shrinkNone
      layer="20"
      top="-6"
      positionLg="static"
      layerLg="auto"
      wLg="290px"
      className={wideOnly ? "hidden @[780px]:block" : ""}
      {...props}
    />
  );
}
