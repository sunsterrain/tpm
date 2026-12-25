import { Anchor } from "../../shared/ui/Anchor.jsx";
import { ArrowUpRightCurvedIcon } from "../../shared/icons/ArrowUpRightCurvedIcon.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function WorkspaceChangelogAllUpdatesLink(props) {
  return (
    <Anchor
      tone="link"
      layout="inlineRow"
      outline="off"
      scale="sm"
      weight="medium"
      gap="1"
      rounded="md"
      transition="colors"
      hoverTone="accentStrong"
      group
      className="aria-disabled:cursor-default aria-disabled:opacity-50 dark:hover:text-blue-300"
      {...props}
    />
  );
}

export function UpdateLinkArrow(props) {
  return (
    <ArrowUpRightCurvedIcon
      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
      {...props}
    />
  );
}

export function WhatsNewSection(props) {
  return <Stack noShrink px="4" pb="2" pt="3.5" {...props} />;
}

export function UpdatesScrollArea(props) {
  return (
    <Stack
      scrollbar
      minHeightZero
      overflow="yAuto"
      px="1.5"
      pb="1.5"
      className="focus:outline-none"
      {...props}
    />
  );
}

export function UpdatesContent(props) {
  return (
    <Stack
      layout="column"
      transition="opacity"
      duration="300"
      className="col-start-1 row-start-1 motion-reduce:transition-none"
      {...props}
    />
  );
}

export function WorkspaceChangelogRetryButton(props) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="compact"
      cursor="default"
      tone="link"
      outlineColor="blueBright"
      className="mt-2 hover:bg-blue-600/10 dark:hover:bg-blue-400/10"
      {...props}
    />
  );
}

export function NewVersionFooter(props) {
  return (
    <Stack
      noShrink
      borderTop
      line="slateLight"
      padding="1.5"
      extraClassName="dark:border-white/10"
      {...props}
    />
  );
}

export function UpdatesFooter(props) {
  return (
    <Stack
      noShrink
      borderTop
      line="slateLight"
      px="4"
      py="3"
      extraClassName="dark:border-white/10"
      {...props}
    />
  );
}
