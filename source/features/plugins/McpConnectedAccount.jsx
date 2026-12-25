import { Box } from "../../shared/ui/Box.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.jsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { TokenExpirationStatus } from "./TokenExpirationStatus.jsx";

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
}) {
  return (
    <Box tone="heading" grow textSize="sm">
      <Paragraph layout="row" gap="1">
        <SidebarIconButton className="w-4 h-4 text-green-600 dark:text-green-400" />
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
