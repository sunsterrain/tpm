import { Heading } from "../Heading.tsx";
import type { ReactNode } from "react";

export function CenteredTitle({ children }: { children: ReactNode }) {
  return (
    <Heading
      align="center"
      scale="xl"
      weight="bold"
      layout="row"
      extraClassName="justify-center space-x-2"
    >
      <span>{children}</span>
    </Heading>
  );
}
