import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { ComponentProps } from "react";

export function WillRequireTwoFRow(props: ComponentProps<typeof Row>) {
  return <Row minZero grow wrapItems gapX="3" gapY="1" {...props} />;
}

export function MfaRequiredBannerDismissButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="inlineCenter"
      box="9"
      noShrink
      outlineColor="blue"
      className="-me-1 hover:bg-blue-100 dark:hover:bg-blue-500/20"
      {...props}
    />
  );
}

export function MfaBannerFrame({
  fullWidth,
  ...props
}: Omit<ComponentProps<"div">, "fullWidth"> & { fullWidth: boolean }) {
  return (
    <div
      className={fullWidth ? "sticky top-0 z-40 bg-white dark:bg-[--main-dark-color]" : undefined}
      {...props}
    />
  );
}
