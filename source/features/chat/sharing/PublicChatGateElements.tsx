import { Button } from "../../../shared/ui/Button.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function PublicChatSessionGateColumn(props: StackProps) {
  return (
    <Column
      align="center"
      justify="center"
      gap="4"
      textAlign="center"
      px="6"
      fill="white"
      className="min-h-dvh"
      {...props}
    />
  );
}

export function PublicChatSessionMemberLoginButton(props: ButtonProps) {
  return (
    <Button scale="sm" tone="captionSlate" underline className="hover:text-slate-900" {...props} />
  );
}
