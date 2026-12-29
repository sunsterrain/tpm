import { Box } from "../../shared/ui/Box.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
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
    <Box tone="heading" grow textSize="sm">
      <Paragraph layout="row" gap="1">
        <SidebarIconButton size="4" tone="green-600 | green-400" />
        {via ? (
          onViaTextClicked ? (
            <Trans
              id="34Ytzl"
              /* Connected via <0>{via}</0> */ values={{
                via,
              }}
              components={{
                0: (
                  <LinkButton
                    data-element-id="mcp-connection-connector-button"
                    onClick={onViaTextClicked}
                    variant="linkSoft"
                    weight="medium"
                    cursor="pointer"
                  />
                ),
              }}
            />
          ) : (
            <Trans
              id="34Ytzl"
              /* Connected via <0>{via}</0> */ values={{
                via,
              }}
              components={{
                0: <Text tone="link" weight="medium" />,
              }}
            />
          )
        ) : (
          <Trans id="QHcLEN" /* Connected */ />
        )}
      </Paragraph>
      {connection.openID ? (
        <Paragraph scale="xs" mt="1">
          {[
            connection.openID.name && (
              <span key="name">
                <Trans
                  id="Cm4XhN"
                  /* Name: <0>{openIDName}</0> */ values={{
                    openIDName: name,
                  }}
                  components={{
                    0: <Text weight="medium" />,
                  }}
                />
              </span>
            ),
            connection.openID.email && (
              <span key="email">
                <Trans
                  id="ZTjkx1"
                  /* Email: {openIDEmail} */ values={{
                    openIDEmail: email,
                  }}
                />
              </span>
            ),
            connection.openID.preferred_username && (
              <span key="username">
                <Trans
                  id="mylc__"
                  /* Username: <0>{openIDUsername}</0> */ values={{
                    openIDUsername: preferred_username,
                  }}
                  components={{
                    0: <Text weight="medium" />,
                  }}
                />
              </span>
            ),
            connection.openID.sub && (
              <span key="id">
                <Trans
                  id="InpekH"
                  /* ID: <0>{openIDSub}</0> */ values={{
                    openIDSub: sub,
                  }}
                  components={{
                    0: <Text weight="medium" />,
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
        </Paragraph>
      ) : connection.connectedAccountName ? (
        <Paragraph scale="xs" mt="1">
          <Trans
            id="HWWO9J"
            /* Access ID: ...{connectedAccountName} */ values={{
              connectedAccountName,
            }}
          />
          <TokenExpirationStatus expirationInfo={expirationInfo} />
        </Paragraph>
      ) : null}
    </Box>
  );
}
