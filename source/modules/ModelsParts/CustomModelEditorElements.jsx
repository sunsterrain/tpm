import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function CustomModelRequestNote(props) {
  return (
    <Paragraph
      mt="3"
      scale="sm"
      className="text-blue-700 dark:text-blue-300"
      {...props}
    />
  );
}

export function CustomModelActions(props) {
  return (
    <Stack
      layout="column"
      line="gray"
      fill="page"
      gap="3"
      position="sticky"
      mt="4"
      pb="1"
      pt="4"
      px="1"
      borderTop
      wrapItems
      layer="10"
      insetTo="bottom"
      className="-mx-1"
      {...props}
    />
  );
}
