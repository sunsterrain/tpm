import { LoginColumns } from "./LoginPageLayoutElements.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../chat/conversation/MessageRendering.ts";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import { Tooltip } from "react-tooltip";
import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { ProseBlock } from "../../shared/ui/common/ProseBlock.tsx";
import { LoginContainer, LoginLogoFrame, LoginMessage } from "./LoginPageLayoutElements.tsx";
import type { HostConfig } from "../../shared/types";

export function LoginPageLayout({ hostConfig }: { hostConfig: HostConfig }) {
  const loginMessage = hostConfig?.metadata?.loginMessage;
  const hasLoginMessage = loginMessage?.trim()?.length > 0;
  return (
    <LoginColumns data-element-id="login-page-bg" hasLoginMessage={hasLoginMessage}>
      <LoginContainer data-element-id="login-container">
        <Stack textAlign="center" mb="6">
          <LoginLogoFrame>
            <Box
              as="img"
              rounded="lg"
              w="10"
              src={hostConfig.logoURL || "/logo.png"}
              alt={hostConfig.name}
            />
          </LoginLogoFrame>
          <DialogHeading>
            {"Login to "}
            {hostConfig.name}
          </DialogHeading>
        </Stack>
        <OrganizationLogin
          hostConfig={hostConfig}
          onLoggedIn={() => {
            window.location.reload();
          }}
        />
      </LoginContainer>
      <Tooltip
        id="global"
        style={{
          zIndex: 9999,
          maxWidth: 280,
        }}
      />
      {hasLoginMessage ? (
        <LoginMessage
          data-element-id="login-message"
          style={{
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <ProseBlock>
            <MathRenderer
              remarkPlugins={REMARK_PLUGINS}
              rehypePlugins={REHYPE_PLUGINS}
              components={MARKDOWN_COMPONENTS}
            >
              {loginMessage}
            </MathRenderer>
          </ProseBlock>
        </LoginMessage>
      ) : null}
    </LoginColumns>
  );
}
