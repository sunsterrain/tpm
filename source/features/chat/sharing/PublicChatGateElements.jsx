import { Button } from "../../../shared/ui/Button.jsx";
import { Column } from "../../../shared/ui/Column.jsx";

export function PublicChatSessionGateColumn(props) {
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

export function PublicChatSessionMemberLoginButton(props) {
  return (
    <Button
      scale="sm"
      tone="captionSlate"
      underline
      className="hover:text-slate-900"
      {...props}
    />
  );
}
