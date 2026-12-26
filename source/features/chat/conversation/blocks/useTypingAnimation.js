import { useMountEffect } from "../../../../shared/hooks/useMountEffect.js";

/** Reveals the message a few characters at a time, then sets the typed text to null. */
export function useTypingAnimation({ animateCharacters, messageText, setTypedText }) {
  useMountEffect(() => {
    if (!animateCharacters) return;
    const intervalID = setInterval(() => {
      setTypedText((previousText) => {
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
