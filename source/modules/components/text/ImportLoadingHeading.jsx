import { Heading } from "../ui/Heading.jsx";

export function ImportLoadingHeading(props) {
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
