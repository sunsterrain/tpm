import { Button } from "../../../shared/ui/Button.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { DismissPluginAuthenticationSection } from "./ConversationBodyElements.tsx";
import { i18n } from "@lingui/core";
import { CloseSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { Row } from "../../../shared/ui/Row.tsx";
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
    <Stack px="4">
      <DismissPluginAuthenticationSection>
        <Button
          data-element-id="chat-plugin-auth-dismiss-button"
          position="absolute"
          edge="top2"
          end="2"
          aria-label={i18n._({
            id: "UM7E_l" /* Dismiss plugin authentication */,
          })}
          onClick={() => setPluginNeedingSignIn(null)}
        >
          <CloseSolidIcon className="w-6 h-6 text-gray-500 hover:opacity-50" />
        </Button>
        <Row justify="start" gap="4" mb="2">
          <PluginIcon size="regular" plugin={pluginNeedingSignIn} />
          <Stack weight="bold">
            <Trans
              id="J_hVSQ"
              /* {0} */ values={{
                0: pluginNeedingSignIn.title,
              }}
            />
          </Stack>
        </Row>
        <PluginOAuthAuthentication
          onAuthenticated={() => {
            setPluginNeedingSignIn(null);
            getMainResponse(messages);
          }}
          plugin={pluginNeedingSignIn}
        />
      </DismissPluginAuthenticationSection>
    </Stack>
  );
}
