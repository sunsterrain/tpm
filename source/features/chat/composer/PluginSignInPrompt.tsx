import type { ComponentProps } from "react";

import { Button } from "../../../shared/ui/Button.tsx";

import { i18n } from "@lingui/core";
import { CloseSolidIcon } from "../../../shared/icons/libraryIcons.ts";

import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { Trans } from "@lingui/react";
import { PluginOAuthAuthentication } from "../../plugins/PluginOAuthAuthentication.tsx";
import type { Message, Plugin } from "../../../shared/types";

interface PluginSignInPromptProps {
  setPluginNeedingSignIn: (value: null) => void;
  pluginNeedingSignIn: Plugin;
  getMainResponse: (messages: Message[]) => void;
  messages: Message[];
}

/** Asks the user to sign in to the plugin the reply needs. */
export function PluginSignInPrompt({
  setPluginNeedingSignIn,
  pluginNeedingSignIn,
  getMainResponse,
  messages,
}: PluginSignInPromptProps) {
  return (
    <div className="px-4">
      <DismissPluginAuthenticationSection>
        <Button
          data-element-id="chat-plugin-auth-dismiss-button"
          className="absolute top-2 end-2"
          aria-label={i18n._("Dismiss plugin authentication")}
          onClick={() => setPluginNeedingSignIn(null)}
        >
          <CloseSolidIcon className="w-6 h-6 text-gray-500 hover:opacity-50" />
        </Button>
        <div className="flex items-center justify-start gap-4 mb-2">
          <PluginIcon size="regular" plugin={pluginNeedingSignIn} />
          <div className="font-bold">
            <Trans
              id="{0}"
              values={{
                0: pluginNeedingSignIn.title,
              }}
            />
          </div>
        </div>
        <PluginOAuthAuthentication
          onAuthenticated={() => {
            setPluginNeedingSignIn(null);
            getMainResponse(messages);
          }}
          plugin={pluginNeedingSignIn}
        />
      </DismissPluginAuthenticationSection>
    </div>
  );
}

function DismissPluginAuthenticationSection(props: ComponentProps<"div">) {
  return (
    <div
      className="relative p-4 text-sm rounded-md border text-gray-500 border-gray-300 dark:border-gray-700"
      {...props}
    />
  );
}
