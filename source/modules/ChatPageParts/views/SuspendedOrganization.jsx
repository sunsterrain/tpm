import { SvgIcon } from "../../components/ui/SvgIcon.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { ERROR_NOTICE_CLASS } from "../../ui/AccountFormStyles.jsx";
import { Trans } from "@lingui/react";
import { Box } from "../../components/ui/Box.jsx";
export function ExclamationIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1={9} y1="2.75" x2={9} y2="10.75" />
        <path
          d="M9,16c.551,0,1-.449,1-1s-.449-1-1-1-1,.449-1,1,.449,1,1,1Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </SvgIcon>
  );
}
function ForAdminView({ forAdmin = false }) {
  return (
    <Row
      role="alert"
      align="start"
      gap="2"
      className={joinClassNames(ERROR_NOTICE_CLASS)}
    >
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
        <ForAdminView />
      </Box>
    </CenteredRow>
  );
}
