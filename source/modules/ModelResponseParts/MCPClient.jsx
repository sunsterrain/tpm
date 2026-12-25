import {
  MCPSessionTerminatedError,
  AuthenticationRequiredError,
  MCPClientError,
} from "../ModelResponse.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { v4 as uuidv4 } from "uuid";
export function createMCPClient() {
  return class MCPClient {
    constructor({
      connection: { id, url, userHeaders },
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
      if (!this.sseSessionEndpoint) {
        await this._waitForSSESession();
      }
      const uRL = new URL(this.url);
      return new URL(this.sseSessionEndpoint, uRL.origin).toString();
    };
    _sendNotification = async ({ method, params }) => {
      if (this.disconnected)
        throw Error(
          `MCP client is disconnected (tried to send notification: ${method})`,
        );
      const headers = await this._buildHeaders();
      this._log(`Sending MCP notification: ${method}`, JSON.stringify(params));
      const url = this.transport === "sse" ? await this._getSSEURL() : this.url;
      const response = await this.fetchFn(url, {
        method: "POST",
        headers,
        body: JSON.stringify({
          jsonrpc: "2.0",
          method,
          params,
        }),
      });
      if (!response.ok) {
        if (response.status === 404 && this.sessionID)
          throw new MCPSessionTerminatedError(
            "MCP session terminated, please connect again.",
          );
        throw Error(
          `MCP notification failed: ${response.status} ${response.statusText}`,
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
      const headers = await this._buildHeaders();
      const id = this._getCommandID();
      const rpcRequest = {
        jsonrpc: "2.0",
        id,
        method,
        params,
      };
      this._log(`Running MCP command: ${method}`, JSON.stringify(params));
      if (this.transport === "sse") {
        const sseURL = await this._getSSEURL();
        const promise = this._waitForSSEResponse(id);
        this._log("Sending MCP command via SSE endpoint", sseURL);
        const response = await this.fetchFn(sseURL, {
          method: "POST",
          headers,
          body: JSON.stringify(rpcRequest),
        });
        if (!response.ok) {
          if (response.status === 404 && this.sessionID)
            throw new MCPSessionTerminatedError(
              "MCP session terminated, please connect again.",
            );
          throw Error(
            `MCP command failed: ${response.status} ${response.statusText}`,
          );
        }
        return {
          headers: {},
          result: (await promise).result,
        };
      }
      this._log("Sending MCP command via HTTP", this.url);
      const response = await this.fetchFn(this.url, {
        method: "POST",
        headers,
        body: JSON.stringify(rpcRequest),
      });
      const headers2 = {};
      response.headers.forEach((header, index) => {
        headers2[index] = header;
      });
      if (!response.ok) {
        if (discoverSSE && response.status === 404) {
          this._updateTransport("sse");
          return await this._runCommand({
            method,
            params,
            discoverSSE: false,
          });
        }
        if (response.status === 404 && this.sessionID)
          throw new MCPSessionTerminatedError(
            "MCP session terminated, please connect again.",
          );
        if (response.status === 401) {
          const text = await response.clone().text();
          this.disconnect();
          throw new AuthenticationRequiredError(
            "Authentication required. " + text,
            {
              responseHeaders: headers2,
              responseBodyText: text,
            },
          );
        }
        const responseData = await response.clone().json();
        if (responseData && responseData.userMessage)
          throw new MCPClientError(responseData.userMessage);
        const responseText = await response.clone().text();
        throw Error(`MCP command failed (${response.status}): ${responseText}`);
      }
      if (
        (response.headers.get("Content-Type") || "").includes(
          "text/event-stream",
        )
      ) {
        this._log("Received SSE response");
        if (response.status !== 200) {
          this._updateTransport("sse");
          if (reconnectOnTransportSwitch) {
            await this.connect();
          }
          return await this._runCommand({
            method,
            params,
            discoverSSE: false,
            reconnectOnTransportSwitch,
          });
        }
        {
          const reader = response.body.getReader();
          let rpcResponse = null;
          let hasNewEndpoint = false;
          await this._parseSSEStream(reader, {
            onEvent: (eventName, eventData, eventID) => {
              if (eventName === "message" && eventData && eventData.id === id)
                rpcResponse = eventData;
              else if (eventName === "endpoint") {
                this._log(
                  "SSE endpoint event received in command response:",
                  eventData,
                );
                hasNewEndpoint = true;
              }
            },
            onDone: () => {},
            onError: (streamError) => {
              console.error("SSE stream parsing error:", streamError);
              throw streamError;
            },
          });
          if (hasNewEndpoint) {
            this._log("Switching to SSE transport as indicated by server");
            this._updateTransport("sse");
            if (reconnectOnTransportSwitch) {
              await this.connect();
            }
            return await this._runCommand({
              method,
              params,
              discoverSSE: false,
              reconnectOnTransportSwitch,
            });
          }
          if (!rpcResponse) throw Error("No response received for command");
          if (rpcResponse.error)
            throw Error(
              rpcResponse.error.message || JSON.stringify(rpcResponse.error),
            );
          this._log("Received command response", rpcResponse);
          return {
            headers: headers2,
            result: rpcResponse.result,
          };
        }
      }
      this._log("Received JSON response");
      return {
        headers: headers2,
        result: (await response.json()).result,
      };
    };
    disconnect = (reason = "") => {
      this._log("disconnect", reason);
      this._stopSSEReconnect();
      if (this.sseReader) {
        try {
          this.sseReader.cancel();
        } catch (error) {}
        this.sseReader = null;
      }
      this.disconnected = true;
      this.sessionID = null;
      this.sseSessionEndpoint = "";
      this.lastEventID = null;
      const ErrorResult = Error("MCP client disconnected");
      for (const [
        key,
        pendingSSEResponse,
      ] of this.pendingSSEResponses.entries()) {
        this.pendingSSEResponses.delete(key);
        pendingSSEResponse.reject(ErrorResult);
      }
      this.onDisconnect?.();
    };
    _parseSSEStream = async (reader, { onEvent, onDone, onError }) => {
      const textDecoder = new TextDecoder();
      let text = "";
      let eventName = "message";
      let items = [];
      let lastEventID = null;
      const processLine = (line) => {
        let fieldName;
        let fieldValue;
        if (line === "") {
          (() => {
            if (items.length > 0) {
              const joined = items.join("\n");
              try {
                const parsed = JSON.parse(joined);
                onEvent(eventName, parsed, lastEventID);
              } catch (error) {
                onEvent(eventName, joined, lastEventID);
              }
            }
            eventName = "message";
            items = [];
            lastEventID = null;
          })();
          return;
        }
        if (line.startsWith(":")) return;
        const index = line.indexOf(":");
        if (index === -1) {
          fieldName = line;
          fieldValue = "";
        } else {
          fieldName = line.slice(0, index);
          fieldValue = line.slice(index + 1);
          if (fieldValue.startsWith(" ")) {
            fieldValue = fieldValue.slice(1);
          }
        }
        switch (fieldName) {
          case "event":
            eventName = fieldValue;
            break;
          case "data":
            items.push(fieldValue);
            break;
          case "id":
            lastEventID = fieldValue === "" ? null : fieldValue;
        }
      };
      try {
        for (;;) {
          const { done, value: chunk } = await reader.read();
          if (done) {
            onDone?.();
            break;
          }
          const parts = (text += textDecoder.decode(chunk, {
            stream: true,
          })).split(/\r\n|\r|\n/);
          for (const item of ((text = parts.pop() || ""), parts))
            processLine(item);
        }
      } catch (error) {
        if (onError) onError(error);
        else throw error;
      } finally {
        try {
          reader.releaseLock();
        } catch (error) {}
      }
    };
    _onSSEEvent = (eventName, error, lastEventID) => {
      if (lastEventID != null) {
        this.lastEventID = lastEventID;
      } else if (lastEventID === null) {
        this.lastEventID = null;
      }
      if (eventName === "endpoint") this.sseSessionEndpoint = error;
      else if (eventName === "message") {
        if (error && error.id) {
          const pendingSSEResponse = this.pendingSSEResponses.get(error.id);
          if (pendingSSEResponse) {
            this.pendingSSEResponses.delete(error.id);
            if (error.error) {
              pendingSSEResponse.reject(
                Error(error.error.message || JSON.stringify(error.error)),
              );
            } else {
              pendingSSEResponse.resolve({
                result: error.result,
              });
            }
          }
        }
      } else if (eventName === "error") {
        let message = "SSE stream error";
        if (error instanceof Error) message = error.message || message;
        else if (error && typeof error == "object") {
          if (error.id) {
            const pendingSSEResponse = this.pendingSSEResponses.get(error.id);
            if (pendingSSEResponse) {
              this.pendingSSEResponses.delete(error.id);
              message =
                error.message || error.error?.message || JSON.stringify(error);
              pendingSSEResponse.reject(Error(message));
              return;
            }
          } else
            message =
              error.message || error.error?.message || JSON.stringify(error);
        } else if (typeof error == "string") {
          message = error;
        }
        const ErrorResult = Error(message);
        for (const [
          key,
          pendingSSEResponse,
        ] of this.pendingSSEResponses.entries()) {
          this.pendingSSEResponses.delete(key);
          pendingSSEResponse.reject(ErrorResult);
        }
      }
    };
    _waitForSSEResponse = (pendingSSEResponse) =>
      new Promise((resolve, reject) => {
        const setTimeoutResult = setTimeout(() => {
          if (this.pendingSSEResponses.has(pendingSSEResponse)) {
            this.pendingSSEResponses.delete(pendingSSEResponse);
            reject(
              Error(`SSE response timeout for command ${pendingSSEResponse}`),
            );
          }
        }, 6e4);
        this.pendingSSEResponses.set(pendingSSEResponse, {
          resolve: (result) => {
            clearTimeout(setTimeoutResult);
            resolve(result);
          },
          reject: (reason) => {
            clearTimeout(setTimeoutResult);
            reject(reason);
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
        const setIntervalResult = setInterval(() => {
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
      const reconnectDelay = Math.min(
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
        } catch (error) {
          console.error("SSE reconnection attempt failed:", error);
          this.sseReconnecting = false;
          this._reconnectSSE();
        }
      }, reconnectDelay);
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
      const options = {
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
      };
      const response = await this.fetchFn(this.url, {
        method: "GET",
        headers: options,
      });
      if (!response.ok) {
        console.error("SSE stream failed:", response.status);
        this._onSSEEvent("error", Error(`Failed: ${response.status}`));
        this._reconnectSSE();
        return;
      }
      this._log("SSE stream ready. Now reading stream...");
      const reader = response.body.getReader();
      this.sseReader = reader;
      this.sseReconnectAttempts = 0;
      this.sseReconnectDelay = 1e3;
      this.sseReconnecting = false;
      this.sseShouldReconnect = true;
      try {
        await this._parseSSEStream(reader, {
          onEvent: (eventName, eventData, eventID) => {
            this._log("SSE event received:", eventName, eventData);
            this._onSSEEvent(eventName, eventData, eventID);
          },
          onDone: () => {
            this._log("SSE event closed");
            this._onSSEEvent("close", null);
            this.sseReader = null;
            if (this.transport === "sse" && this.sseShouldReconnect) {
              this._reconnectSSE();
            }
          },
          onError: (streamError) => {
            this._log("SSE event error", streamError);
            console.error("SSE stream error:", streamError);
            this._onSSEEvent("error", streamError);
            this.sseReader = null;
            if (this.transport === "sse" && this.sseShouldReconnect) {
              this._reconnectSSE();
            }
          },
        });
      } finally {
        this.sseReader = null;
      }
    };
    _log = (...args) => {
      if (SharedEnvironment.sharedEnv.MCP_LOG) {
        console.log("[❇️ MCPClient]", this.id, ...args);
      }
    };
    connect = async () => {
      this._log("Connect", this.url);
      const { headers, result } = await this._runCommand({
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
      if (headers["mcp-session-id"]) {
        await this._updateSessionID(headers["mcp-session-id"]);
      }
      try {
        await this._sendNotification({
          method: "notifications/initialized",
          params: {},
        });
      } catch (error) {
        this._log(
          "Server may not handle notifications/initialized method (non-standard, but fine); continue",
          error,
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
    _updateSessionID = async (sessionID) => {
      this._log("Updating session ID to", sessionID);
      this.sessionID = sessionID;
      await this.onSessionUpdated?.(this._getSessionData());
    };
    _updateTransport = async (transport) => {
      this._log("Updating transport to", transport);
      this.transport = transport;
      await this.onSessionUpdated?.(this._getSessionData());
    };
    getTools = async () => {
      const { result } = await this._runCommand({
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
      const { result } = await this._runCommand({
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
