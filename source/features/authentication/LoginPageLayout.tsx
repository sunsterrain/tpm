import type { ComponentProps } from "react";

import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../chat/conversation/MessageRendering.ts";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import { Tooltip } from "react-tooltip";
import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";

import { ProseBlock } from "../../shared/ui/common/ProseBlock.tsx";
import type { HostConfig } from "../../shared/types";

export function LoginPageLayout({ hostConfig }: { hostConfig: HostConfig }) {
  const loginMessage = hostConfig?.metadata?.loginMessage;
  const hasLoginMessage = loginMessage?.trim()?.length > 0;
  return (
    <LoginColumns data-element-id="login-page-bg" hasLoginMessage={hasLoginMessage}>
      <LoginContainer data-element-id="login-container">
        <div className="text-center mb-6">
          <div className="mb-4 inline-flex items-center gap-x-2 rounded-lg">
            <img
              className="rounded-lg w-10"
              src={hostConfig.logoURL || "/logo.png"}
              alt={hostConfig.name}
            />
          </div>
          <h2 className="text-center text-xl font-semibold">
            {"Login to "}
            {hostConfig.name}
          </h2>
        </div>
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
        <div
          className="grid md:px-10 px-2 max-w-full place-items-center md:overflow-y-auto"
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
        </div>
      ) : null}
    </LoginColumns>
  );
}

function LoginContainer(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-white dark:bg-white/5 w-full p-6 rounded-2xl sm:p-8 antialiased max-w-md m-auto"
      {...props}
    />
  );
}

function LoginColumns({
  hasLoginMessage,
  ...props
}: Omit<ComponentProps<"div">, "hasLoginMessage"> & { hasLoginMessage: boolean }) {
  return (
    <div
      className={`sm:bg-neutral-100 sm:dark:bg-neutral-900 px-6 py-8 overflow-auto h-screen ${hasLoginMessage ? "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6" : "flex"}`}
      {...props}
    />
  );
}
