import { Box } from "../../shared/ui/Box.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { OrDivider } from "./ui/OrDivider.jsx";
import { BackArrowIcon } from "./ui/BackArrowIcon.jsx";

/** Switches between single sign-on and the other ways to log in. */
export function OrgLoginSsoSwitch({ hostConfig, isSsoSelected, setIsSsoSelected }) {
  return isSsoSelected ? (
    <Box mt={hostConfig.allowLoginWithEmail ? undefined : "8"}>
      {hostConfig.allowLoginWithEmail ? (
        <OrDivider>
          <Trans id="BzEFor" /* or */ />
        </OrDivider>
      ) : null}
      <ThemedButton
        data-element-id="org-login-use-email-button"
        fullWidth
        text="sm"
        height="11"
        theme="slate"
        onClick={() => setIsSsoSelected(false)}
      >
        {hostConfig.allowLoginWithEmail ? (
          <>
            <span>
              <Trans id="11JwGr" /* Login with email */ />
            </span>
          </>
        ) : (
          <>
            <BackArrowIcon />
            <span>
              <Trans id="tF5RPI" /* Back to options */ />
            </span>
          </>
        )}
      </ThemedButton>
    </Box>
  ) : (
    <Stack mt="4">
      <ThemedButton
        data-element-id="org-login-use-sso-button"
        fullWidth
        text="sm"
        height="11"
        theme="outline"
        onClick={() => setIsSsoSelected(true)}
      >
        <span>
          <Trans id="8E8Xaa" /* Use single sign-on (SSO) */ />
        </span>
      </ThemedButton>
    </Stack>
  );
}
