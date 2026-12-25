import { Button } from "../components/ui/Button.jsx";

export function AdminDomainCheckButton(props) {
  return (
    <Button
      hoverFill="gray"
      rounded="full"
      transition="all"
      scale="xs"
      padding="chip"
      border
      overflowHidden
      line="gray500"
      ms="2"
      className="py-0 my-0 max-w-[24px] group-hover:max-w-[100px]"
      {...props}
    />
  );
}
