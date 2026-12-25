import "../ChatPage.jsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../MessageRendering.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Tooltip } from "react-tooltip";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { ProseBlock } from "../components/common/ProseBlock.jsx";
import { Box } from "../components/ui/Box.jsx";
export function LoginPageLayout({ hostConfig }) {
  const loginMessage = hostConfig?.metadata?.loginMessage;
  const matches = loginMessage?.trim()?.length > 0;
  return (
    <div
      data-element-id="login-page-bg"
      className={joinClassNames(
        matches ? "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6" : "flex",
        "sm:bg-neutral-100 sm:dark:bg-neutral-900 h-screen py-8 px-6 overflow-auto",
      )}
    >
      <Box
        data-element-id="login-container"
        fill="glass"
        fullWidth
        padding="6"
        rounded="2xl"
        paddingSm="8"
        antialiased
        maxWidth="md"
        className="m-auto"
      >
        <Stack textAlign="center" mb="6">
          <Stack mb="4" layout="inline" align="center" gapX="2" rounded="lg">
            <img
              className="w-10 rounded-lg"
              src={hostConfig.logoURL || "/logo.png"}
              alt={hostConfig.name}
            />
          </Stack>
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
      </Box>
      <Tooltip
        id="global"
        style={{
          zIndex: 9999,
          maxWidth: 280,
        }}
      />
      {matches ? (
        <Stack
          data-element-id="login-message"
          layout="grid"
          pxMd="10"
          px="2"
          maxWidth="full"
          className="place-items-center md:overflow-y-auto"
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
        </Stack>
      ) : null}
    </div>
  );
}
