import type { ComponentProps } from "react";
import { CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { CheckedItem } from "./ui/CheckedItem.tsx";

function TypingMindCloudColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-between gap-2 relative p-8 sm:gap-8 h-full text-white bg-gradient-to-br from-blue-700 to-blue-600"
      {...props}
    />
  );
}

export function CloudLoginIntro() {
  return (
    <TypingMindCloudColumn>
      <h2 className="text-xl font-semibold tracking-wide flex items-center justify-start gap-2">
        <CloudIcon className="w-8 h-8" />
        <span>
          <Trans id="TypingMind Cloud" />
        </span>
      </h2>
      <div className="hidden sm:block">
        <CheckedItem>
          <Trans id={"Backup & sync data across devices"} />
        </CheckedItem>
        <CheckedItem>
          <Trans id="Simple license management via email" />
        </CheckedItem>
        <CheckedItem>
          <Trans id={"Knowledge base & embedding processing"} />
        </CheckedItem>
        <CheckedItem>
          <Trans id="Start for free, upgrade any time" />
        </CheckedItem>
      </div>
      <div className="text-xs opacity-50">
        <a
          data-element-id="cloud-login-privacy-link"
          target="_blank"
          href="/privacy"
          className="hover:underline"
        >
          <Trans id="Privacy Policy" />
        </a>
        {" | "}
        <a
          data-element-id="cloud-login-terms-link"
          target="_blank"
          href="/terms"
          className="hover:underline"
        >
          <Trans id="Terms of Service" />
        </a>
      </div>
    </TypingMindCloudColumn>
  );
}
