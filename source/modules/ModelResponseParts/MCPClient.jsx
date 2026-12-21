import {
  MCPSessionTerminatedError,
  AuthenticationRequiredError,
  MCPClientError,
} from "../ModelResponse.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
export function createMCPClient() {
  return class MCPClient {
    constructor({
      connection: { id: id, url, userHeaders },
      fetchFn,
      clientInfo,
      onSessionUpdated,
      onDisconnect,
      getAccessToken,
      useNumericCommandID = false,
    }) {
      this.id = id;
      this.fetchFn = fetchFn;
      this.getAccessToken = getAccessToken;
      this.onDisconnect = onDisconnect;
      this.onSessionUpdated = onSessionUpdated;
      this.clientInfo = clientInfo;
      this.useNumericCommandID = useNumericCommandID;
      this.url = url;
      this.userHeaders = userHeaders || {};
      this.sessionID = null;
      this.disconnected = false;
      this.cachedAccessToken = null;
      this.transport = "http";
      this.sseSessionEndpoint = "";
      this.pendingSSEResponses = new Map();
      this.sseReader = null;
      this.sseReconnecting = false;
      this.sseReconnectAttempts = 0;
      this.maxReconnectAttempts = 10;
      this.sseReconnectDelay = 1e3;
      this.sseReconnectTimeout = null;
      this.sseShouldReconnect = true;
      this.lastEventID = null;
    }
    _getCommandID = () =>
      this.useNumericCommandID
        ? Date.now() + Math.floor(1e3 * Math.random())
        : uuidv4();
    _buildHeaders = async () => {
      this.cachedAccessToken =
        this.cachedAccessToken || (await this.getAccessToken());
      return {
        "MCP-Protocol-Version": this.clientInfo.protocolVersion,
        "Content-Type": "application/json",
        Accept: "application/json,text/event-stream",
        ...(this.sessionID
          ? {
              "MCP-Session-ID": this.sessionID,
            }
          : {}),
        ...(this.cachedAccessToken
          ? {
              Authorization: `Bearer ${this.cachedAccessToken}`,
            }
          : {}),
        ...(this.userHeaders || {}),
      };
    };
    _getSSEURL = async () => {
      this._initiateSSEStream();
      this.sseSessionEndpoint || (await this._waitForSSESession());
      let uRL = new URL(this.url);
      return new URL(this.sseSessionEndpoint, uRL.origin).toString();
    };
    _sendNotification = async ({ method, params }) => {
      if (this.disconnected)
        throw Error(
          `MCP client is disconnected (tried to send notification: ${method})`,
        );
      let value = await this._buildHeaders();
      this._log(`Sending MCP notification: ${method}`, JSON.stringify(params));
      let url = "sse" === this.transport ? await this._getSSEURL() : this.url,
        value2 = await this.fetchFn(url, {
          method: "POST",
          headers: value,
          body: JSON.stringify({
            jsonrpc: "2.0",
            method,
            params,
          }),
        });
      if (!value2.ok) {
        if (404 === value2.status && this.sessionID)
          throw new MCPSessionTerminatedError(
            "MCP session terminated, please connect again.",
          );
        throw Error(
          `MCP notification failed: ${value2.status} ${value2.statusText}`,
        );
      }
    };
    _runCommand = async ({
      method,
      params,
      discoverSSE = false,
      reconnectOnTransportSwitch = true,
    }) => {
      if (this.disconnected)
        throw Error(
          `MCP client is disconnected (tried to run method: ${method})`,
        );
      let value = await this._buildHeaders(),
        value2 = this._getCommandID(),
        value3 = {
          jsonrpc: "2.0",
          id: value2,
          method,
          params,
        };
      this._log(`Running MCP command: ${method}`, JSON.stringify(params));
      if ("sse" === this.transport) {
        let value4 = await this._getSSEURL(),
          promise = this._waitForSSEResponse(value2);
        this._log("Sending MCP command via SSE endpoint", value4);
        let value5 = await this.fetchFn(value4, {
          method: "POST",
          headers: value,
          body: JSON.stringify(value3),
        });
        if (!value5.ok) {
          if (404 === value5.status && this.sessionID)
            throw new MCPSessionTerminatedError(
              "MCP session terminated, please connect again.",
            );
          throw Error(
            `MCP command failed: ${value5.status} ${value5.statusText}`,
          );
        }
        return {
          headers: {},
          result: (await promise).result,
        };
      }
      this._log("Sending MCP command via HTTP", this.url);
      let value6 = await this.fetchFn(this.url, {
          method: "POST",
          headers: value,
          body: JSON.stringify(value3),
        }),
        options = {};
      value6.headers.forEach((header, index) => {
        options[index] = header;
      });
      if (!value6.ok) {
        if (discoverSSE && 404 === value6.status) {
          this._updateTransport("sse");
          return await this._runCommand({
            method,
            params,
            discoverSSE: false,
          });
        }
        if (404 === value6.status && this.sessionID)
          throw new MCPSessionTerminatedError(
            "MCP session terminated, please connect again.",
          );
        if (401 === value6.status) {
          let text = await value6.clone().text();
          this.disconnect();
          throw new AuthenticationRequiredError(
            "Authentication required. " + text,
            {
              responseHeaders: options,
              responseBodyText: text,
            },
          );
        }
        let data = await value6.clone().json();
        if (data && data.userMessage)
          throw new MCPClientError(data.userMessage);
        let text2 = await value6.clone().text();
        throw Error(`MCP command failed (${value6.status}): ${text2}`);
      }
      if (
        (value6.headers.get("Content-Type") || "").includes("text/event-stream")
      ) {
        this._log("Received SSE response");
        if (200 !== value6.status) {
          this._updateTransport("sse");
          reconnectOnTransportSwitch && (await this.connect());
          return await this._runCommand({
            method,
            params,
            discoverSSE: false,
            reconnectOnTransportSwitch,
          });
        }
        {
          let reader = value6.body.getReader(),
            value4 = null,
            flag = false;
          await this._parseSSEStream(reader, {
            onEvent: (value5, value7, value8) => {
              if ("message" === value5 && value7 && value7.id === value2)
                value4 = value7;
              else if ("endpoint" === value5) {
                this._log(
                  "SSE endpoint event received in command response:",
                  value7,
                );
                flag = true;
              }
            },
            onDone: () => {},
            onError: (value5) => {
              console.error("SSE stream parsing error:", value5);
              throw value5;
            },
          });
          if (flag) {
            this._log("Switching to SSE transport as indicated by server");
            this._updateTransport("sse");
            reconnectOnTransportSwitch && (await this.connect());
            return await this._runCommand({
              method,
              params,
              discoverSSE: false,
              reconnectOnTransportSwitch,
            });
          }
          if (!value4) throw Error("No response received for command");
          if (value4.error)
            throw Error(value4.error.message || JSON.stringify(value4.error));
          this._log("Received command response", value4);
          return {
            headers: options,
            result: value4.result,
          };
        }
      }
      this._log("Received JSON response");
      return {
        headers: options,
        result: (await value6.json()).result,
      };
    };
    disconnect = (value = "") => {
      this._log("disconnect", value);
      this._stopSSEReconnect();
      if (this.sseReader) {
        try {
          this.sseReader.cancel();
        } catch (error2) {}
        this.sseReader = null;
      }
      this.disconnected = true;
      this.sessionID = null;
      this.sseSessionEndpoint = "";
      this.lastEventID = null;
      let ErrorResult = Error("MCP client disconnected");
      for (let [value2, value3] of this.pendingSSEResponses.entries()) {
        this.pendingSSEResponses.delete(value2);
        value3.reject(ErrorResult);
      }
      this.onDisconnect?.();
    };
    _parseSSEStream = async (value2, { onEvent, onDone, onError }) => {
      let textDecoder = new TextDecoder(),
        text = "",
        text2 = "message",
        items = [],
        value3 = null,
        callback = (text3) => {
          let value, text4;
          if ("" === text3)
            return void (() => {
              if (items.length > 0) {
                let joined = items.join("\n");
                try {
                  let parsed = JSON.parse(joined);
                  onEvent(text2, parsed, value3);
                } catch (error2) {
                  onEvent(text2, joined, value3);
                }
              }
              text2 = "message";
              items = [];
              value3 = null;
            })();
          if (text3.startsWith(":")) return;
          let index = text3.indexOf(":");
          switch (
            (-1 === index
              ? ((value = text3), (text4 = ""))
              : ((value = text3.slice(0, index)),
                (text4 = text3.slice(index + 1)).startsWith(" ") &&
                  (text4 = text4.slice(1))),
            value)
          ) {
            case "event":
              text2 = text4;
              break;
            case "data":
              items.push(text4);
              break;
            case "id":
              value3 = "" === text4 ? null : text4;
          }
        };
      try {
        for (;;) {
          let { done, value } = await value2.read();
          if (done) {
            onDone?.();
            break;
          }
          let parts = (text += textDecoder.decode(value, {
            stream: true,
          })).split(/\r\n|\r|\n/);
          for (let item of ((text = parts.pop() || ""), parts)) callback(item);
        }
      } catch (error2) {
        if (onError) onError(error2);
        else throw error2;
      } finally {
        try {
          value2.releaseLock();
        } catch (error2) {}
      }
    };
    _onSSEEvent = (value, object, value2) => {
      null != value2
        ? (this.lastEventID = value2)
        : null === value2 && (this.lastEventID = null);
      if ("endpoint" === value) this.sseSessionEndpoint = object;
      else if ("message" === value) {
        if (object && object.id) {
          let value3 = this.pendingSSEResponses.get(object.id);
          if (value3) {
            this.pendingSSEResponses.delete(object.id);
            object.error
              ? value3.reject(
                  Error(object.error.message || JSON.stringify(object.error)),
                )
              : value3.resolve({
                  result: object.result,
                });
          }
        }
      } else if ("error" === value) {
        let text = "SSE stream error";
        if (object instanceof Error) text = object.message || text;
        else if (object && "object" == typeof object) {
          if (object.id) {
            let value3 = this.pendingSSEResponses.get(object.id);
            if (value3) {
              this.pendingSSEResponses.delete(object.id);
              text =
                object.message ||
                object.error?.message ||
                JSON.stringify(object);
              value3.reject(Error(text));
              return;
            }
          } else
            text =
              object.message || object.error?.message || JSON.stringify(object);
        } else "string" == typeof object && (text = object);
        let ErrorResult = Error(text);
        for (let [value3, value4] of this.pendingSSEResponses.entries()) {
          this.pendingSSEResponses.delete(value3);
          value4.reject(ErrorResult);
        }
      }
    };
    _waitForSSEResponse = (value) =>
      new Promise((resolve, reject) => {
        let setTimeoutResult = setTimeout(() => {
          if (this.pendingSSEResponses.has(value)) {
            this.pendingSSEResponses.delete(value);
            reject(Error(`SSE response timeout for command ${value}`));
          }
        }, 6e4);
        this.pendingSSEResponses.set(value, {
          resolve: (value2) => {
            clearTimeout(setTimeoutResult);
            resolve(value2);
          },
          reject: (value2) => {
            clearTimeout(setTimeoutResult);
            reject(value2);
          },
        });
      });
    restoreSession = ({ sessionID, transport }) => {
      this._log("Restoring session", sessionID, transport);
      this.sessionID = sessionID;
      this.transport = transport;
    };
    _waitForSSESession = () =>
      new Promise((resolve) => {
        let setIntervalResult = setInterval(() => {
          if (this.sseSessionEndpoint) {
            clearInterval(setIntervalResult);
            resolve();
          }
        }, 100);
      });
    _reconnectSSE = async () => {
      if (!this.sseShouldReconnect || this.sseReconnecting) return;
      if (this.sseReconnectAttempts >= this.maxReconnectAttempts) {
        console.error(
          `SSE reconnection failed after ${this.maxReconnectAttempts} attempts`,
        );
        this.sseShouldReconnect = false;
        return;
      }
      this.sseReconnecting = true;
      this.sseReconnectAttempts++;
      let value = Math.min(
        this.sseReconnectDelay * Math.pow(2, this.sseReconnectAttempts - 1),
        3e4,
      );
      this.sseReconnectTimeout = setTimeout(async () => {
        try {
          this.sseSessionEndpoint = "";
          await this._initiateSSEStream();
          this.sseReconnectAttempts = 0;
          this.sseReconnectDelay = 1e3;
          this.sseReconnecting = false;
        } catch (error2) {
          console.error("SSE reconnection attempt failed:", error2);
          this.sseReconnecting = false;
          this._reconnectSSE();
        }
      }, value);
    };
    _stopSSEReconnect = () => {
      this.sseShouldReconnect = false;
      if (this.sseReconnectTimeout) {
        clearTimeout(this.sseReconnectTimeout);
        this.sseReconnectTimeout = null;
      }
    };
    _initiateSSEStream = async () => {
      if (this.sseReader) return;
      this.cachedAccessToken =
        this.cachedAccessToken || (await this.getAccessToken());
      let options = {
          Accept: "text/event-stream",
          ...(this.userHeaders || {}),
          ...(this.cachedAccessToken
            ? {
                Authorization: `Bearer ${this.cachedAccessToken}`,
              }
            : {}),
          ...(this.lastEventID
            ? {
                "Last-Event-ID": this.lastEventID,
              }
            : {}),
        },
        value = await this.fetchFn(this.url, {
          method: "GET",
          headers: options,
        });
      if (!value.ok) {
        console.error("SSE stream failed:", value.status);
        this._onSSEEvent("error", Error(`Failed: ${value.status}`));
        this._reconnectSSE();
        return;
      }
      this._log("SSE stream ready. Now reading stream...");
      let reader = value.body.getReader();
      this.sseReader = reader;
      this.sseReconnectAttempts = 0;
      this.sseReconnectDelay = 1e3;
      this.sseReconnecting = false;
      this.sseShouldReconnect = true;
      try {
        await this._parseSSEStream(reader, {
          onEvent: (value2, value3, value4) => {
            this._log("SSE event received:", value2, value3);
            this._onSSEEvent(value2, value3, value4);
          },
          onDone: () => {
            this._log("SSE event closed");
            this._onSSEEvent("close", null);
            this.sseReader = null;
            "sse" === this.transport &&
              this.sseShouldReconnect &&
              this._reconnectSSE();
          },
          onError: (value2) => {
            this._log("SSE event error", value2);
            console.error("SSE stream error:", value2);
            this._onSSEEvent("error", value2);
            this.sseReader = null;
            "sse" === this.transport &&
              this.sseShouldReconnect &&
              this._reconnectSSE();
          },
        });
      } finally {
        this.sseReader = null;
      }
    };
    _log = (...args) => {
      SharedEnvironment.sharedEnv.MCP_LOG &&
        console.log("[❇️ MCPClient]", this.id, ...args);
    };
    connect = async () => {
      this._log("Connect", this.url);
      let { headers, result } = await this._runCommand({
        method: "initialize",
        params: {
          protocolVersion: this.clientInfo.protocolVersion,
          capabilities: {
            roots: {},
            sampling: {},
            elicitation: {},
          },
          clientInfo: {
            name: this.clientInfo.name,
            title: this.clientInfo.title,
            version: this.clientInfo.version,
          },
        },
        discoverSSE: true,
        reconnectOnTransportSwitch: false,
      });
      headers["mcp-session-id"] &&
        (await this._updateSessionID(headers["mcp-session-id"]));
      try {
        await this._sendNotification({
          method: "notifications/initialized",
          params: {},
        });
      } catch (error2) {
        this._log(
          "Server may not handle notifications/initialized method (non-standard, but fine); continue",
          error2,
        );
      }
      return {
        ok: true,
      };
    };
    _getSessionData = () => ({
      sessionID: this.sessionID,
      transport: this.transport,
    });
    _updateSessionID = async (value) => {
      this._log("Updating session ID to", value);
      this.sessionID = value;
      await this.onSessionUpdated?.(this._getSessionData());
    };
    _updateTransport = async (value) => {
      this._log("Updating transport to", value);
      this.transport = value;
      await this.onSessionUpdated?.(this._getSessionData());
    };
    getTools = async () => {
      let { result } = await this._runCommand({
        method: "tools/list",
        params: {},
      });
      if (!Array.isArray(result?.tools))
        throw new MCPClientError(
          "MCP server returned invalid result for tools/list command",
        );
      return result?.tools;
    };
    runTool = async ({ name, params = {} }) => {
      let { result } = await this._runCommand({
        method: "tools/call",
        params: {
          name,
          arguments: params,
        },
      });
      return result;
    };
  };
}
