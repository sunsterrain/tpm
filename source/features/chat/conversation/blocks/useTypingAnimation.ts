import { useMountEffect } from "../../../../shared/hooks/useMountEffect.ts";

/** Reveals the message a few characters at a time, then sets the typed text to null. */
export function useTypingAnimation({
  animateCharacters,
  messageText,
  setTypedText,
}: {
  animateCharacters?: boolean;
  messageText: string;
  setTypedText: (value: any) => void;
}) {
  useMountEffect(() => {
    if (!animateCharacters) return;
    const intervalID = setInterval(() => {
      setTypedText((previousText: any[]) => {
        if (previousText === null || !(previousText.length < messageText.length)) {
          clearInterval(intervalID);
          return null;
        }
        const addedCharacters = Math.floor(8 * Math.random()) + 3;
        return messageText.substring(0, previousText.length + addedCharacters);
      });
    }, 50);
    return () => {
      clearInterval(intervalID);
    };
  });
}
