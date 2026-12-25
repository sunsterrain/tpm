import { Column } from "../../components/ui/Column.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function ITestedSoManyColumn(props) {
  return (
    <Column
      align="center"
      gap="6"
      position="relative"
      rounded="3xl"
      mx="auto"
      overflow="hidden"
      cursor="default"
      maxWidth="4xl"
      {...props}
    />
  );
}

export function BackdropLogo(props) {
  return (
    <Stack
      w="9"
      className="sm:w-12"
      rounded="full"
      overflow="hidden"
      shrinkNone
      squareAspect
      {...props}
    />
  );
}

export function CoFounderNextaseeAndAnticipalColumn(props) {
  return (
    <Column
      textSize="sm"
      className="sm:text-base"
      textAlign="start"
      extraClassName="text-slate-900"
      {...props}
    />
  );
}
