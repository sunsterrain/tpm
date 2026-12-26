import { LoginColumns } from "./LoginPageLayoutElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../chat/conversation/MessageRendering.ts";
import { MathRenderer } from "../../shared/ui/MathRenderer.jsx";
import { Tooltip } from "react-tooltip";
import { OrganizationLogin } from "../organization/OrganizationLogin.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { ProseBlock } from "../../shared/ui/common/ProseBlock.jsx";
import { LoginContainer, LoginLogoFrame, LoginMessage } from "./LoginPageLayoutElements.jsx";

export function LoginPageLayout({ hostConfig }) {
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
