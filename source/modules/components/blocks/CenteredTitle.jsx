// A centred bold dialog title.
import { Heading } from "../ui/Heading.jsx";
export function CenteredTitle({ children }) {
  return (
    <Heading
      className="text-center"
      scale="xl"
      weight="bold"
      layout="row"
      extraClassName="justify-center space-x-2"
    >
      <span>{children}</span>
    </Heading>
  );
}
