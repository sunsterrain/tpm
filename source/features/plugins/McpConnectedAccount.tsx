import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { TokenExpirationStatus } from "./TokenExpirationStatus.tsx";
import type { MouseEventHandler } from "react";

interface McpConnectedAccountProps {
  via: string | null | undefined;
  onViaTextClicked: MouseEventHandler<HTMLButtonElement>;
  connection: any;
  name: string;
  email: string;
  preferred_username: any;
  sub: any;
  expirationInfo: { isExpired: boolean; remainingTime: string } | null;
  connectedAccountName: string;
}

export function McpConnectedAccount({
  via,
  onViaTextClicked,
  connection,
  name,
  email,
  preferred_username,
  sub,
  expirationInfo,
  connectedAccountName,
}: McpConnectedAccountProps) {
  return (
    <div className="text-slate-700 dark:text-slate-200 flex-1 text-sm">
      <p className="flex items-center gap-1">
        <SidebarIconButton className="w-4 h-4 text-green-600 dark:text-green-400" />
        {via ? (
          onViaTextClicked ? (
            <Trans
              id="Connected via <0>{via}</0>"
              values={{
                via,
              }}
              components={{
                0: (
                  <LinkButton
                    data-element-id="mcp-connection-connector-button"
                    onClick={onViaTextClicked}
                    variant="linkSoft"
                    className="font-medium cursor-pointer"
                  />
                ),
              }}
            />
          ) : (
            <Trans
              id="Connected via <0>{via}</0>"
              values={{
                via,
              }}
              components={{
                0: <span className="text-blue-600 dark:text-blue-400 font-medium" />,
              }}
            />
          )
        ) : (
          <Trans id="Connected" />
        )}
      </p>
      {connection.openID ? (
        <p className="text-xs mt-1">
          {[
            connection.openID.name && (
              <span key="name">
                <Trans
                  id="Name: <0>{openIDName}</0>"
                  values={{
                    openIDName: name,
                  }}
                  components={{
                    0: <span className="font-medium" />,
                  }}
                />
              </span>
            ),
            connection.openID.email && (
              <span key="email">
                <Trans
                  id="Email: {openIDEmail}"
                  values={{
                    openIDEmail: email,
                  }}
                />
              </span>
            ),
            connection.openID.preferred_username && (
              <span key="username">
                <Trans
                  id="Username: <0>{openIDUsername}</0>"
                  values={{
                    openIDUsername: preferred_username,
                  }}
                  components={{
                    0: <span className="font-medium" />,
                  }}
                />
              </span>
            ),
            connection.openID.sub && (
              <span key="id">
                <Trans
                  id="ID: <0>{openIDSub}</0>"
                  values={{
                    openIDSub: sub,
                  }}
                  components={{
                    0: <span className="font-medium" />,
                  }}
                />
              </span>
            ),
          ]
            .filter(Boolean)
            .map((item, index, list) => (
              <span key={item.key || index}>
                {item}
                {index < list.length - 1 ? " • " : null}
              </span>
            ))}
          <TokenExpirationStatus expirationInfo={expirationInfo} />
        </p>
      ) : connection.connectedAccountName ? (
        <p className="text-xs mt-1">
          <Trans
            id="Access ID: ...{connectedAccountName}"
            values={{
              connectedAccountName,
            }}
          />
          <TokenExpirationStatus expirationInfo={expirationInfo} />
        </p>
      ) : null}
    </div>
  );
}
