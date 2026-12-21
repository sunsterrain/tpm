import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { ChatStorageSection3 as ChatStorageSection3Import } from "../ChatStorage.jsx";
let McpConnectorClientApi;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport,
  ChatStorageSection3 = ChatStorageSection3Import;
class a extends Error {
  constructor(e) {
    super(e), this.name = "MCPConnectorFetchError";
  }
}
class s extends Error {
  constructor(e) {
    super(e), this.name = "MCPConnectorUpgradeRequiredError";
  }
}
McpConnectorClientApi = {
  f: a,
  G: s,
  U: class {
    constructor({
      url,
      authToken
    }) {
      this.url = url, this.authToken = authToken;
    }
    getServers = async () => {
      let e;
      try {
        e = await (0, PublicNetworkAddressValidationApi.C)(this.url + "/clients", {
          headers: {
            Authorization: `Bearer ${this.authToken}`
          }
        });
      } catch (error) {
        if (error instanceof TypeError) return [];
        throw error;
      }
      if (!e.ok) throw console.error("Failed to get servers", e.statusText), Error("Failed to get servers: " + (await e.text()));
      return await e.json();
    };
    startSingleServer = async ({
      serverID,
      serverConfig
    }) => {
      if (serverConfig) return this.startServers({
        mcpServers: {
          [serverID]: serverConfig
        }
      });
    };
    startServers = async e => {
      let r = await (0, PublicNetworkAddressValidationApi.C)(this.url + "/start", {
        headers: {
          Authorization: `Bearer ${this.authToken}`,
          "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify(e)
      });
      if (!r.ok) throw console.error("Failed to start servers", r.statusText), Error("Failed to start servers: " + (await r.text()));
      return await r.json();
    };
    getTools = async ({
      serverID,
      serverConfig
    }) => {
      await this.startSingleServer({
        serverID,
        serverConfig
      });
      let a = await (0, PublicNetworkAddressValidationApi.C)(`${this.url}/clients/${serverID}/tools`, {
        headers: {
          Authorization: `Bearer ${this.authToken}`
        }
      });
      return await a.json();
    };
    callTool = async ({
      serverID,
      name,
      params,
      serverConfig
    } = {}) => {
      await this.startSingleServer({
        serverID,
        serverConfig
      });
      let i = await (0, PublicNetworkAddressValidationApi.C)(this.url + `/clients/${serverID}/call_tools`, {
        headers: {
          Authorization: `Bearer ${this.authToken}`,
          "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify({
          name,
          arguments: params
        })
      });
      if (!i.ok) throw Error("Failed to call tool: " + (await i.text()));
      return await i.json();
    };
    stopServer = async e => {
      let r = await (0, PublicNetworkAddressValidationApi.C)(this.url + `/clients/${e}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${this.authToken}`
        }
      });
      if (!r.ok) throw console.error("Failed to stop server", r.statusText), Error("Failed to stop server: " + (await r.text()));
      return await r.json();
    };
    ping = async () => {
      try {
        let e = await (0, ChatStorageSection3.A)({
          url: this.url + "/ping",
          options: {
            headers: {
              Authorization: `Bearer ${this.authToken}`
            }
          },
          timeout: 1e4
        });
        if (!e.ok) {
          console.error("Failed to ping server", e.statusText);
          let t = await e.text();
          throw Error("Failed to ping server: " + t);
        }
        return await e.json();
      } catch (error) {
        return false;
      }
    };
    fetch = async (e, t) => {
      try {
        let a = await (0, ChatStorageSection3.A)({
          url: this.url + "/mcp-connect",
          options: {
            headers: {
              Authorization: `Bearer ${this.authToken}`,
              "Content-Type": "application/json"
            },
            method: "POST",
            body: JSON.stringify({
              url: e,
              options: t
            })
          },
          timeout: 3e4
        });
        if (404 === a.status) throw new s("Update required. Please restart your MCP Connector to upgrade to the latest version that support Remote MCP servers with authentication.");
        return a;
      } catch (error) {
        if (error instanceof s) throw error;
        throw new a("Unable to connect to MCP Connector server at " + this.url);
      }
    };
  }
};
export { McpConnectorClientApi };
