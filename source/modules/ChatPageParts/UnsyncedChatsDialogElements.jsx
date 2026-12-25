import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function UnsyncedChatsList(props) {
  return (
    <Stack
      layout="column"
      overflow="yAuto"
      className="max-h-[50vh] overflow-x-hidden -mx-2"
      {...props}
    />
  );
}

export function UnsyncedChatsChatItem(props) {
  return (
    <Button
      rounded="lg"
      layout="plainRow"
      padding="iconMd"
      align="start"
      group
      spaceX="2"
      className="hover:bg-gray-100 dark:hover:bg-gray-600"
      {...props}
    />
  );
}

export function NewChatText(props) {
  return <Text flex column fullWidth minZero {...props} />;
}
