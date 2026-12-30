import { useRef, useState } from "react";
import { i18n } from "@lingui/core";
import { trackVercelEvent } from "./accountHelpers.ts";

/** Copying a referral link, and the addresses that share it by email, X and LinkedIn. */
export function useReferralLink(link: string, source: "modal" | "settings") {
  const [isCopied, setIsCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const encodedMessage = encodeURIComponent(
    i18n._(
      "Try TypingMind — a BYOK chat app for AI power users. Use my invite link and we both get 0.5 GB of free cloud storage:",
    ),
  );
  const encodedLink = encodeURIComponent(link);
  const encodedTitle = encodeURIComponent(i18n._("Try TypingMind"));
  const shareLinks = {
    email: `mailto:?subject=${encodedTitle}&body=${encodedMessage}%20${encodedLink}`,
    x: `https://twitter.com/intent/tweet?text=${encodedMessage}&url=${encodedLink}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedLink}`,
  };
  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setIsCopied(true);
      trackVercelEvent("referral-link-copied", { source });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error("clipboard write failed", error);
      inputRef.current?.select();
    }
  };
  return { isCopied, inputRef, shareLinks, copyReferralLink };
}
