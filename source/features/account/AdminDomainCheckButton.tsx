import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function AdminDomainCheckButton(props: ButtonProps) {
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
