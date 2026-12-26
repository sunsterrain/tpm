import { v4 as uuidv4 } from "uuid";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";

export function createEmptyHeaderRow() {
  return { id: uuidv4(), key: "", value: "" };
}

/** Everything the "add or edit MCP connection" form remembers, checks and sends. */
export function useMcpConnectionForm({
  connection,
  onSubmit,
}: {
  connection: any;
  onSubmit: (...args: any[]) => any;
}) {
  const { _: translate } = useLingui();
  const hasConnection = !!connection;
  const [url, setUrl] = useState("");
  const [connectionName, setConnectionName] = useState("");
  const [connectionDescription, setConnectionDescription] = useState("");
  const [iconURL, setIconURL] = useState("");
  const [showsAdvancedOptions, setShowsAdvancedOptions] = useState(false);
  const [hasCustomHeaders, setHasCustomHeaders] = useState(false);
  const [hasCustomOAuth, setHasCustomOAuth] = useState(false);
  const [headerRows, setHeaderRows] = useState([createEmptyHeaderRow()]);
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
      const userHeaderEntries: any = Object.entries(connection.userHeaders || {});
      if (userHeaderEntries.length > 0) {
        setHeaderRows(
          userHeaderEntries.map(([key, headerValue]: any) => ({
            id: key,
            key,
            value: headerValue,
          })),
        );
        setHasCustomHeaders(true);
        setShowsAdvancedOptions(true);
      } else setHeaderRows([createEmptyHeaderRow()]);
      const userOauthClient = connection.userOauthClient || {};
      if (userOauthClient.clientID || userOauthClient.clientSecret) {
        setClientID(userOauthClient.clientID || "");
        setClientSecret(userOauthClient.clientSecret || "");
        setHasCustomOAuth(true);
        setShowsAdvancedOptions(true);
      }
    }
  }, [connection]);
  const updateHeaderRow = (index: number, fieldName: any, inputValue: any) => {
    const updatedRows: any = [...headerRows];
    updatedRows[index][fieldName] = inputValue;
    setHeaderRows(updatedRows);
  };
  const submitConnection = async (event: any) => {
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
    } catch (error: any) {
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
    const userHeaders: Record<string, any> = {};
    headerRows.forEach((headerRow) => {
      if (headerRow.key.trim()) {
        userHeaders[headerRow.key.trim()] = headerRow.value.trim();
      }
    });
    const connectionInput: any = {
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
      } catch (error: any) {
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
  return {
    hasConnection,
    url,
    setUrl,
    connectionName,
    setConnectionName,
    connectionDescription,
    setConnectionDescription,
    iconURL,
    setIconURL,
    showsAdvancedOptions,
    setShowsAdvancedOptions,
    hasCustomHeaders,
    setHasCustomHeaders,
    hasCustomOAuth,
    setHasCustomOAuth,
    headerRows,
    setHeaderRows,
    updateHeaderRow,
    clientID,
    setClientID,
    clientSecret,
    setClientSecret,
    locked,
    errorMessage,
    submitConnection,
  };
}
