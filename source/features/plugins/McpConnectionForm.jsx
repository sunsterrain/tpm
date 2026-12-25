import { McpCustomHeadersFields } from "./McpCustomHeadersFields.jsx";
import { McpOAuthClientFields } from "./McpOAuthClientFields.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { ImageUploader } from "../attachments/ImageUploader.jsx";
import { v4 as uuidv4 } from "uuid";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";

import { ConnectionField } from "./ui/ConnectionField.jsx";

import { FormFieldLabel } from "./ui/FormFieldLabel.jsx";
import { RemoveTextButton } from "../../shared/ui/buttons/RemoveTextButton.jsx";
import {
  McpConnectionActions,
  McpConnectionFields,
  McpFormError,
  McpFormHeading,
  McpIconLabel,
  McpIconPreview,
  McpNewAdvancedToggle,
  McpNewDescriptionText,
} from "./McpConnectionFormElements.jsx";

export function McpConnectionForm({ onClose, onSubmit, connection, callbackURL }) {
  const { _: translate } = useLingui();
  const hasConnection = !!connection;
  const [url, setUrl] = useState("");
  const [connectionName, setConnectionName] = useState("");
  const [connectionDescription, setConnectionDescription] = useState("");
  const [iconURL, setIconURL] = useState("");
  const [showChevronDownIcon, setShowChevronDownIcon] = useState(false);
  const [hasCustomHeaders, setHasCustomHeaders] = useState(false);
  const [hasCustomOAuth, setHasCustomOAuth] = useState(false);
  const [headerRows, setHeaderRows] = useState([
    {
      id: uuidv4(),
      key: "",
      value: "",
    },
  ]);
  const [clientID, setClientID] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [locked, setLocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    if (connection) {
      setUrl(connection.url || "");
      setConnectionName(connection.name || "");
      setConnectionDescription(connection.description || "");
      setIconURL(connection.iconURL || "");
      const userHeaderEntries = Object.entries(connection.userHeaders || {});
      if (userHeaderEntries.length > 0) {
        setHeaderRows(
          userHeaderEntries.map(([key, headerValue]) => ({
            id: key,
            key,
            value: headerValue,
          })),
        );
        setHasCustomHeaders(true);
        setShowChevronDownIcon(true);
      } else
        setHeaderRows([
          {
            id: uuidv4(),
            key: "",
            value: "",
          },
        ]);
      const userOauthClient = connection.userOauthClient || {};
      if (userOauthClient.clientID || userOauthClient.clientSecret) {
        setClientID(userOauthClient.clientID || "");
        setClientSecret(userOauthClient.clientSecret || "");
        setHasCustomOAuth(true);
        setShowChevronDownIcon(true);
      }
    }
  }, [connection]);
  const updateItems = (index, fieldName, inputValue) => {
    const updatedItems = [...headerRows];
    updatedItems[index][fieldName] = inputValue;
    setHeaderRows(updatedItems);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    if (!url.trim()) {
      setErrorMessage(
        translate({
          id: "HtrFfw" /* URL is required */,
        }),
      );
      return;
    }
    try {
      new URL(url);
    } catch (error) {
      setErrorMessage(
        translate({
          id: "dQP_IT" /* Invalid URL format */,
        }),
      );
      return;
    }
    const userOauthClient =
      hasCustomOAuth && (clientID.trim() || clientSecret.trim())
        ? {
            clientID: clientID.trim() || undefined,
            clientSecret: clientSecret.trim() || undefined,
          }
        : undefined;
    const userHeaders = {};
    headerRows.forEach((headerRow) => {
      if (headerRow.key.trim()) {
        userHeaders[headerRow.key.trim()] = headerRow.value.trim();
      }
    });
    const connectionInput = {
      url: url.trim(),
      userHeaders,
      userOauthClient,
      name: connectionName.trim() || url.trim() || undefined,
      description: connectionDescription.trim() || undefined,
      iconURL: iconURL || undefined,
    };
    if (hasConnection && connection?.id) {
      connectionInput.id = connection.id;
    }
    if (onSubmit) {
      setLocked(true);
      try {
        await onSubmit(connectionInput);
      } catch (error) {
        setErrorMessage(
          error.message ||
            translate({
              id: "ub2JFW" /* Failed to submit connection */,
            }),
        );
      } finally {
        setLocked(false);
      }
    }
  };
  return (
    <McpConnectionFields>
      <McpFormHeading>
        {hasConnection
          ? translate({
              id: "d_pX-f" /* Edit MCP Connection */,
            })
          : translate({
              id: "V57Qz9" /* Add Custom MCP Server URL */,
            })}
      </McpFormHeading>
      {errorMessage ? <McpFormError>{errorMessage}</McpFormError> : null}
      <Stack as="form" data-element-id="mcp-new-connection-form" onSubmit={handleSubmit} space="4">
        <Row className="flex-row" gap="2">
          <Row gap="4">
            {iconURL ? (
              <McpIconPreview
                src={iconURL}
                alt={translate({
                  id: "pt2SOV" /* Connection icon */,
                })}
              />
            ) : (
              <McpIconLabel>
                <Trans id="wwu18a" /* Icon */ />
              </McpIconLabel>
            )}
            <ImageUploader
              onUploaded={(event) => setIconURL(event)}
              onLoadingStateChanged={(event) => {}}
            />
            {iconURL && (
              <RemoveTextButton
                data-element-id="mcp-new-icon-remove-button"
                type="button"
                onClick={() => setIconURL("")}
                disabled={locked}
              >
                <Trans id="t_YqKh" /* Remove */ />
              </RemoveTextButton>
            )}
          </Row>
        </Row>
        <div>
          <FormFieldLabel htmlFor="mcp-url">
            <Trans id="9rG25a" /* Server URL */ />
            {" *"}
          </FormFieldLabel>
          <ConnectionField
            data-element-id="mcp-new-url-input"
            dir="ltr"
            id="mcp-url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com/mcp"
            required={true}
            disabled={locked}
          />
        </div>
        <div>
          <FormFieldLabel htmlFor="mcp-name">
            <Trans id="JEoqaL" /* Connection name */ />
          </FormFieldLabel>
          <ConnectionField
            data-element-id="mcp-new-name-input"
            id="mcp-name"
            type="text"
            value={connectionName}
            onChange={(event) => setConnectionName(event.target.value)}
            placeholder={translate({
              id: "JEoqaL" /* Connection name */,
            })}
            disabled={locked}
          />
        </div>
        <div>
          <FormFieldLabel htmlFor="mcp-description">
            <Trans id="m1x-M6" /* Description (Markdown supported) */ />
          </FormFieldLabel>
          <McpNewDescriptionText
            data-element-id="mcp-new-description-textarea"
            id="mcp-description"
            value={connectionDescription}
            onChange={(event) => setConnectionDescription(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                const formElement = event.target.closest("form");
                if (formElement) {
                  formElement.requestSubmit();
                }
              }
            }}
            placeholder={translate({
              id: "wDLneH" /* Enter a detailed description for this MCP connection... */,
            })}
            rows={4}
            disabled={locked}
          />
        </div>
        <div>
          <McpNewAdvancedToggle
            data-element-id="mcp-new-advanced-toggle-button"
            type="button"
            onClick={() => setShowChevronDownIcon(!showChevronDownIcon)}
          >
            {showChevronDownIcon ? (
              <ChevronDownIcon className="w-3 h-3" />
            ) : (
              <ChevronRightIcon className="w-3 h-3" />
            )}
            <span>
              <Trans id="x4BdSX" /* Advanced options */ />
            </span>
          </McpNewAdvancedToggle>
          {showChevronDownIcon && (
            <Stack mt="3" space="6" ps="7">
              <McpCustomHeadersFields
                hasCustomHeaders={hasCustomHeaders}
                setHasCustomHeaders={setHasCustomHeaders}
                locked={locked}
                headerRows={headerRows}
                updateItems={updateItems}
                setHeaderRows={setHeaderRows}
              />
              <McpOAuthClientFields
                hasCustomOAuth={hasCustomOAuth}
                setHasCustomOAuth={setHasCustomOAuth}
                locked={locked}
                callbackURL={callbackURL}
                clientID={clientID}
                setClientID={setClientID}
                clientSecret={clientSecret}
                setClientSecret={setClientSecret}
              />
            </Stack>
          )}
        </div>
        <McpConnectionActions>
          <ThemedButton
            data-element-id="mcp-new-cancel-button"
            type="button"
            onClick={onClose}
            disabled={locked}
            theme="transparent"
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="mcp-new-submit-button"
            type="submit"
            disabled={locked}
            theme="blue"
          >
            {locked ? (
              hasConnection ? (
                <Trans id="RXbEvi" /* Updating... */ />
              ) : (
                <Trans id="HM56Bx" /* Creating... */ />
              )
            ) : hasConnection ? (
              <Trans id="O42pv9" /* Update connection */ />
            ) : (
              <Trans id="O7sXbf" /* Create connection */ />
            )}
          </ThemedButton>
        </McpConnectionActions>
      </Stack>
    </McpConnectionFields>
  );
}
