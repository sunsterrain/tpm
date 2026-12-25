import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function LogoHeadingColumn(props) {
  return (
    <Stack
      className="flex-col"
      justify="start"
      align="center"
      gapY="3"
      layout="inline"
      {...props}
    />
  );
}

export function LogoHeadingRow(props) {
  return (
    <Stack
      className="h-16"
      justify="start"
      align="center"
      gapX="2"
      gapXMd="4"
      layout="inline"
      {...props}
    />
  );
}

export function LogoHeadingImage(props) {
  return (
    <img
      className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
      {...props}
    />
  );
}

export function WordmarkTyping(props) {
  return (
    <Text
      tone="strong"
      weight="bold"
      className="font-inter leading-10"
      {...props}
    />
  );
}

export function WordmarkMind(props) {
  return (
    <Text
      tone="link"
      weight="bold"
      className="font-inter leading-10"
      {...props}
    />
  );
}
