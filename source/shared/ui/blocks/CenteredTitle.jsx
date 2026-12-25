import { Heading } from "../Heading.jsx";

export function CenteredTitle({ children }) {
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
