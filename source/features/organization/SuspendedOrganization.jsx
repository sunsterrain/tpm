import { ExclamationIcon } from "../../shared/icons/ExclamationIcon.jsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.jsx";

function SuspendedOrganizationNotice({ forAdmin = false }) {
  return (
    <Row role="alert" align="start" gap="2" className={joinClassNames(ERROR_NOTICE_CLASS)}>
      <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        {forAdmin ? (
          <Trans
            id="5v-u56" /* This workspace has been suspended. Please contact support@typingmind.com to restore access... */
          />
        ) : (
          <Trans
            id="1KZwxJ" /* This workspace has been suspended. Please contact your admin for more information. */
          />
        )}
      </span>
    </Row>
  );
}

export function SuspendedOrganization() {
  return (
    <CenteredRow padding="4" minScreen>
      <Box fullWidth maxWidth="md">
        <SuspendedOrganizationNotice />
      </Box>
    </CenteredRow>
  );
}
