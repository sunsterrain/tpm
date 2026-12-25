import { Anchor } from "../components/ui/Anchor.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Text } from "../components/ui/Text.jsx";

export function WorkspaceChangelogUpdateLinkFrame(props) {
  return (
    <Anchor
      outline="blue"
      block
      rounded="xl"
      px="2.5"
      py="2"
      transition="colors"
      group
      className="hover:bg-slate-900/5 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function ChangelogUpdateTitle(props) {
  return (
    <h3
      className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400"
      {...props}
    />
  );
}

export function ChangelogUpdateDate(props) {
  return (
    <time
      className="shrink-0 text-[11px] font-medium leading-5 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}

export function ChangelogUpdateSummary(props) {
  return (
    <Paragraph
      mt="0.5"
      layout="row"
      gap="1.5"
      scale="xs"
      className="leading-[18px]"
      tone="soft"
      {...props}
    />
  );
}

export function ChangelogUpdateTag(props) {
  return (
    <Text
      weight="medium"
      noShrink
      rounded="full"
      px="1.5"
      scale="tiny"
      {...props}
    />
  );
}
