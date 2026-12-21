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
import { Text } from "../components/ui/Text.jsx";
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
      <div
        data-element-id="login-container"
        className="antialiased w-full max-w-md m-auto bg-white dark:bg-white/5 p-6 sm:p-8 rounded-2xl"
      >
        <div className="text-center mb-6">
          <div className="mb-4 inline-flex items-center gap-x-2 rounded-lg">
            <img
              className="w-10 rounded-lg"
              src={hostConfig.logoURL || "/logo.png"}
              alt={hostConfig.name}
            />
          </div>
          <Text as="h2" scale="xl" weight="semibold" layout="center">
            {"Login to "}
            {hostConfig.name}
          </Text>
        </div>
        <OrganizationLogin
          hostConfig={hostConfig}
          onLoggedIn={() => {
            window.location.reload();
          }}
        />
      </div>
      <Tooltip
        id="global"
        style={{
          zIndex: 9999,
          maxWidth: 280,
        }}
      />
      {matches ? (
        <div
          data-element-id="login-message"
          className="grid place-items-center md:overflow-y-auto max-w-full px-2 md:px-10"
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
        </div>
      ) : null}
    </div>
  );
}
