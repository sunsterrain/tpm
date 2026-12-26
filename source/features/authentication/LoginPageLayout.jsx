import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../chat/conversation/MessageRendering.ts";
import { MathRenderer } from "../../shared/ui/MathRenderer.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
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
    <div
      data-element-id="login-page-bg"
      className={joinClassNames(
        hasLoginMessage ? "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6" : "flex",
        "sm:bg-neutral-100 sm:dark:bg-neutral-900 h-screen py-8 px-6 overflow-auto",
      )}
    >
      <LoginContainer data-element-id="login-container">
        <Stack textAlign="center" mb="6">
          <LoginLogoFrame>
            <img
              className="w-10 rounded-lg"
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
    </div>
  );
}
