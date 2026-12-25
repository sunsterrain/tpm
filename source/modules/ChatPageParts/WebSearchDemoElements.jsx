import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function WebSearchDemoCard(props) {
  return (
    <Stack
      cursor="default"
      fullWidth
      maxWidth="xs"
      padding="4"
      rounded="2xl"
      extraClassName="bg-slate-100"
      {...props}
    />
  );
}

export function WebSearchDemoLogo(props) {
  return (
    <Stack
      box="12"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="full"
      overflow="hidden"
      fill="white"
      className="ring-1 ring-slate-200"
      {...props}
    />
  );
}

export function MarqueeFadeStart(props) {
  return (
    <Box
      position="absolute"
      fullHeight
      layer="10"
      edges="all"
      insetTo="start"
      w="20"
      {...props}
    />
  );
}

export function MarqueeFadeEnd(props) {
  return (
    <Box
      position="absolute"
      fullHeight
      layer="10"
      edges="row"
      insetTo="end"
      w="20"
      {...props}
    />
  );
}
