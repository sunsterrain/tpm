import { type KeyboardEvent, useEffect, useRef, useState } from "react";

interface UseAttachmentRenamingInput {
  /** The name the attachment has now. */
  currentName: string | undefined;
  /** Left out when this attachment can't be renamed. */
  onRename?: (name: string) => void;
}

/** Renaming an attachment in place: Enter or leaving the field saves, Escape cancels. */
export function useAttachmentRenaming({ currentName, onRename }: UseAttachmentRenamingInput) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftName, setDraftName] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (isRenaming && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isRenaming]);
  const startRenaming = () => {
    setDraftName(currentName || "clipboard.txt");
    setIsRenaming(true);
  };
  const finishRenaming = () => {
    const trimmed = draftName.trim();
    if (trimmed && trimmed !== currentName) {
      onRename?.(trimmed);
    }
    setIsRenaming(false);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finishRenaming();
    } else if (event.key === "Escape") {
      setIsRenaming(false);
    }
  };
  return {
    canRename: !!onRename,
    isRenaming,
    draftName,
    setDraftName,
    inputRef,
    startRenaming,
    finishRenaming,
    handleKeyDown,
  };
}

export type AttachmentRenaming = ReturnType<typeof useAttachmentRenaming>;
