import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import { fetchPublicUrl } from "../ChatStorage.jsx";
class McpConnectorFetchError extends Error {
  constructor(errorMessage) {
    super(errorMessage);
    this.name = "MCPConnectorFetchError";
  }
}
class McpConnectorUpgradeRequiredError extends Error {
  constructor(errorMessage) {
    super(errorMessage);
    this.name = "MCPConnectorUpgradeRequiredError";
  }
}
const McpConnectorClient = class {
  constructor({ url, authToken }) {
    this.url = url;
    this.authToken = authToken;
  }
  getServers = async () => {
    let response;
    try {
      response = await fetchUrl(this.url + "/clients", {
        headers: {
          Authorization: `Bearer ${this.authToken}`,
        },
      });
    } catch (error) {
      if (error instanceof TypeError) return [];
      throw error;
    }
    if (!response.ok) {
      console.error("Failed to get servers", response.statusText);
      throw Error("Failed to get servers: " + (await response.text()));
    }
    return await response.json();
  };
  startSingleServer = async ({ serverID, serverConfig }) => {
    if (serverConfig)
      return this.startServers({
        mcpServers: {
          [serverID]: serverConfig,
        },
      });
  };
  startServers = async (serverConfigs) => {
    const url = await fetchUrl(this.url + "/start", {
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(serverConfigs),
    });
    if (!url.ok) {
      console.error("Failed to start servers", url.statusText);
      throw Error("Failed to start servers: " + (await url.text()));
    }
    return await url.json();
  };
  getTools = async ({ serverID, serverConfig }) => {
    await this.startSingleServer({
      serverID,
      serverConfig,
    });
    const url = await fetchUrl(`${this.url}/clients/${serverID}/tools`, {
      headers: {
        Authorization: `Bearer ${this.authToken}`,
      },
    });
    return await url.json();
  };
  callTool = async ({ serverID, name, params, serverConfig } = {}) => {
    await this.startSingleServer({
      serverID,
      serverConfig,
    });
    const url = await fetchUrl(this.url + `/clients/${serverID}/call_tools`, {
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        name,
        arguments: params,
      }),
    });
    if (!url.ok) throw Error("Failed to call tool: " + (await url.text()));
    return await url.json();
  };
  stopServer = async (clientID) => {
    const url = await fetchUrl(this.url + `/clients/${clientID}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
      },
    });
    if (!url.ok) {
      console.error("Failed to stop server", url.statusText);
      throw Error("Failed to stop server: " + (await url.text()));
    }
    return await url.json();
  };
  ping = async () => {
    try {
      const publicUrl = await fetchPublicUrl({
        url: this.url + "/ping",
        options: {
          headers: {
            Authorization: `Bearer ${this.authToken}`,
          },
        },
        timeout: 1e4,
      });
      if (!publicUrl.ok) {
        console.error("Failed to ping server", publicUrl.statusText);
        const text = await publicUrl.text();
        throw Error("Failed to ping server: " + text);
      }
      return await publicUrl.json();
    } catch (error) {
      return false;
    }
  };
  fetch = async (url, fetchOptions) => {
    try {
      const publicUrl = await fetchPublicUrl({
        url: this.url + "/mcp-connect",
        options: {
          headers: {
            Authorization: `Bearer ${this.authToken}`,
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            url,
            options: fetchOptions,
          }),
        },
        timeout: 3e4,
      });
      if (publicUrl.status === 404)
        throw new McpConnectorUpgradeRequiredError(
          "Update required. Please restart your MCP Connector to upgrade to the latest version that support Remote MCP servers with authentication.",
        );
      return publicUrl;
    } catch (error) {
      if (error instanceof McpConnectorUpgradeRequiredError) throw error;
      throw new McpConnectorFetchError(
        "Unable to connect to MCP Connector server at " + this.url,
      );
    }
  };
};
export {
  McpConnectorFetchError,
  McpConnectorClient,
  McpConnectorUpgradeRequiredError,
};
