import { Heading } from "../components/ui/Heading.jsx";

export function AdminAuthPanel(props) {
  return (
    <div className="antialiased bg-white -m-4 sm:-m-6 p-4 sm:p-6" {...props} />
  );
}

export function AdminAuthHeading(props) {
  return (
    <Heading
      mt="6"
      scale="xl"
      weight="semibold"
      tone="slateStrong"
      {...props}
    />
  );
}
