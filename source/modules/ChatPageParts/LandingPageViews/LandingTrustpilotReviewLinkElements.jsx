import { Heading } from "../../components/ui/Heading.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function BuiltFor0ProUsers0Section(props) {
  return (
    <Stack
      padding="4"
      paddingSm="8"
      className="rounded-[30px]"
      space="10"
      {...props}
    />
  );
}

export function BuiltFor0ProUsers0Grid(props) {
  return (
    <ResponsiveGrid
      gap={10}
      justify="between"
      className="max-w-6xl"
      mx="auto"
      {...props}
    />
  );
}

export function BuiltFor0ProUsers0Heading(props) {
  return (
    <Heading
      layout="start"
      className="text-5xl sm:text-6xl"
      weight="semibold"
      {...props}
    />
  );
}
