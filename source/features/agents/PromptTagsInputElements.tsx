import { List } from "../../shared/ui/List.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function TagInputTagItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      bordered
      line="medium"
      className="dark:border-gray-500"
      rounded="md"
      px="2"
      py="0.5"
      gap="2"
      extraClassName="hover:border-blue-500 dark:hover:border-blue-500"
      group
      cursor="pointer"
      {...props}
    />
  );
}

export function TagInputSuggestionList(props: StackProps) {
  return (
    <List
      tone="black"
      line="grayMid"
      fill="page"
      fullWidth
      position="absolute"
      rounded="lg"
      weight="medium"
      mt="1"
      overflow="hidden"
      bordered
      layer="10"
      edges="start"
      shadow="lg"
      scroll="y"
      className="top-full max-h-60"
      {...props}
    />
  );
}
