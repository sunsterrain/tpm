import "../ChatPage.jsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../MessageRendering.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Tooltip } from "react-tooltip";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { LoginContainer } from "../components/layout/LoginContainer.jsx";
import { LoginMessage } from "../components/layout/LoginMessage.jsx";
export function LoginPageBgView({ hostConfig }) {
  let loginMessage = hostConfig?.metadata?.loginMessage,
    matches = loginMessage?.trim()?.length > 0;
  return (
    <div
      data-element-id="login-page-bg"
      className={joinClassNames(
        matches ? "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6" : "flex",
        "sm:bg-neutral-100 sm:dark:bg-neutral-900 h-screen py-8 px-6 overflow-auto",
      )}
    >
      <LoginContainer>
        <div className="text-center mb-6">
          <div className="mb-4 inline-flex items-center gap-x-2 rounded-lg">
            <img
              className="w-10 rounded-lg"
              src={hostConfig.logoURL || "/logo.png"}
              alt={hostConfig.name}
            />
          </div>
          <h2 className="text-xl text-center font-semibold">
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
      {matches ? (
        <LoginMessage
          style={{
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="prose prose-sm dark:prose-invert">
            <MathRenderer
              remarkPlugins={REMARK_PLUGINS}
              rehypePlugins={REHYPE_PLUGINS}
              components={MARKDOWN_COMPONENTS}
            >
              {loginMessage}
            </MathRenderer>
          </div>
        </LoginMessage>
      ) : null}
    </div>
  );
}
