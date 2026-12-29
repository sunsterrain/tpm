import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function TestimonialColumn(props: StackProps) {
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

export function BackdropLogo(props: StackProps) {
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

export function TestimonialAuthor(props: StackProps) {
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
