import { SvgIcon } from "../../components/ui/SvgIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { ERROR_NOTICE_CLASS } from "../../ui/AccountFormStyles.jsx";
import { Trans } from "@lingui/react";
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
    <Stack
      role="alert"
      layout="row"
      align="start"
      gap="2"
      className={joinClassNames(ERROR_NOTICE_CLASS)}
    >
      <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{forAdmin ? <Trans id="5v-u56" /> : <Trans id="1KZwxJ" />}</span>
    </Stack>
  );
}
export function SuspendedOrganization() {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      padding="4"
      className="min-h-screen"
    >
      <div className="w-full max-w-md">
        <ForAdminView />
      </div>
    </Stack>
  );
}
