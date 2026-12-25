import { Button } from "../components/ui/Button.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { Field } from "../components/ui/Field.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function FilterByTagsDropdown(props) {
  return (
    <Dropdown
      position="relative"
      layout="inline"
      align="start"
      className="antialiased self-stretch"
      {...props}
    />
  );
}

export function TagFilterTrigger(props) {
  return (
    <MenuTrigger
      variant="toolbar"
      layout="row"
      tone="body"
      fill="slate"
      rounded="xl"
      gap="2"
      transition="all"
      scale="base"
      padding="iconMd"
      truncate
      fullHeight
      {...props}
    />
  );
}

export function SelectedTagCount(props) {
  return (
    <Text
      weight="semibold"
      scale="sm"
      tone="accent"
      className="dark:text-blue-500"
      rounded="full"
      {...props}
    />
  );
}

export function TagFilterMenuPanel(props) {
  return (
    <MenuPanel
      line="slate"
      placement="start"
      layout="column"
      fill="popup"
      rounded="xl"
      offset="2"
      layer="20"
      quiet
      shadow="lg"
      {...props}
    />
  );
}

export function SearchTagsSection(props) {
  return (
    <Stack
      space="1"
      fullWidth
      grow
      padding="2"
      overflow="yAuto"
      scrollbar
      fitHeight
      className="max-h-[300px] overflow-x-hidden"
      {...props}
    />
  );
}

export function TagFilterSearchInput(props) {
  return (
    <Field
      variant="soft10"
      layout="filled"
      text="fine"
      rounded="lg"
      fullWidth
      py="1.5"
      px="2"
      {...props}
    />
  );
}

export function TagFilterTagMenuItem(props) {
  return (
    <Row
      position="relative"
      cursor="default"
      padding="2"
      rounded="lg"
      transition="all"
      className="hover:bg-slate-100 dark:hover:bg-white/20"
      {...props}
    />
  );
}

export function ClearAllTagsSection(props) {
  return <Stack px="2" py="1" borderTop line="gray" fullWidth {...props} />;
}

export function TagFilterClearButton(props) {
  return (
    <Button
      fullWidth
      py="1.5"
      padding="chip"
      scale="sm"
      extraClassName="text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
      rounded="lg"
      transition="colors"
      {...props}
    />
  );
}
