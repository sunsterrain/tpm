import { Heading } from "../Heading.tsx";
import type { ComponentProps } from "react";

export function ImportLoadingHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      scale="lg"
      align="center"
      my="10"
      layout="row"
      extraClassName="justify-center"
      gap="2"
      {...props}
    />
  );
}
