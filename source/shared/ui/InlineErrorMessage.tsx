import { AlertCircleIcon } from "../icons/AlertCircleIcon.tsx";

import { AlertCircleIconSection } from "./AlertCircleIconSection.tsx";

export function InlineErrorMessage({ message }: { message: string }) {
  return (
    <AlertCircleIconSection>
      <AlertCircleIcon className="w-4 h-4 shrink-0 mt-0.5" />
      <p className="whitespace-pre-wrap break-words">{message}</p>
    </AlertCircleIconSection>
  );
}
