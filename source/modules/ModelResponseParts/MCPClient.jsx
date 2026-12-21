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
      connection: { id: o, url, userHeaders },
      fetchFn,
      clientInfo,
      onSessionUpdated,
      onDisconnect,
      getAccessToken,
      useNumericCommandID = false,
    }) {
      this.id = o;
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
      let l = await this._buildHeaders();
      this._log(`Sending MCP notification: ${method}`, JSON.stringify(params));
      let u = "sse" === this.transport ? await this._getSSEURL() : this.url,
        c = await this.fetchFn(u, {
          method: "POST",
          headers: l,
          body: JSON.stringify({
            jsonrpc: "2.0",
            method,
            params,
          }),
        });
      if (!c.ok) {
        if (404 === c.status && this.sessionID)
          throw new MCPSessionTerminatedError(
            "MCP session terminated, please connect again.",
          );
        throw Error(`MCP notification failed: ${c.status} ${c.statusText}`);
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
      let c = await this._buildHeaders(),
        d = this._getCommandID(),
        p = {
          jsonrpc: "2.0",
          id: d,
          method,
          params,
        };
      this._log(`Running MCP command: ${method}`, JSON.stringify(params));
      if ("sse" === this.transport) {
        let o = await this._getSSEURL(),
          s = this._waitForSSEResponse(d);
        this._log("Sending MCP command via SSE endpoint", o);
        let l = await this.fetchFn(o, {
          method: "POST",
          headers: c,
          body: JSON.stringify(p),
        });
        if (!l.ok) {
          if (404 === l.status && this.sessionID)
            throw new MCPSessionTerminatedError(
              "MCP session terminated, please connect again.",
            );
          throw Error(`MCP command failed: ${l.status} ${l.statusText}`);
        }
        return {
          headers: {},
          result: (await s).result,
        };
      }
      this._log("Sending MCP command via HTTP", this.url);
      let m = await this.fetchFn(this.url, {
          method: "POST",
          headers: c,
          body: JSON.stringify(p),
        }),
        h = {};
      m.headers.forEach((o, s) => {
        h[s] = o;
      });
      if (!m.ok) {
        if (discoverSSE && 404 === m.status) {
          this._updateTransport("sse");
          return await this._runCommand({
            method,
            params,
            discoverSSE: false,
          });
        }
        if (404 === m.status && this.sessionID)
          throw new MCPSessionTerminatedError(
            "MCP session terminated, please connect again.",
          );
        if (401 === m.status) {
          let o = await m.clone().text();
          this.disconnect();
          throw new AuthenticationRequiredError(
            "Authentication required. " + o,
            {
              responseHeaders: h,
              responseBodyText: o,
            },
          );
        }
        let u = await m.clone().json();
        if (u && u.userMessage) throw new MCPClientError(u.userMessage);
        let c = await m.clone().text();
        throw Error(`MCP command failed (${m.status}): ${c}`);
      }
      if ((m.headers.get("Content-Type") || "").includes("text/event-stream")) {
        this._log("Received SSE response");
        if (200 !== m.status) {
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
          let l = m.body.getReader(),
            c = null,
            p = false;
          await this._parseSSEStream(l, {
            onEvent: (o, s, l) => {
              if ("message" === o && s && s.id === d) c = s;
              else if ("endpoint" === o) {
                this._log(
                  "SSE endpoint event received in command response:",
                  s,
                );
                p = true;
              }
            },
            onDone: () => {},
            onError: (o) => {
              console.error("SSE stream parsing error:", o);
              throw o;
            },
          });
          if (p) {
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
          if (!c) throw Error("No response received for command");
          if (c.error) throw Error(c.error.message || JSON.stringify(c.error));
          this._log("Received command response", c);
          return {
            headers: h,
            result: c.result,
          };
        }
      }
      this._log("Received JSON response");
      return {
        headers: h,
        result: (await m.json()).result,
      };
    };
    disconnect = (o = "") => {
      this._log("disconnect", o);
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
      let s = Error("MCP client disconnected");
      for (let [o, l] of this.pendingSSEResponses.entries()) {
        this.pendingSSEResponses.delete(o);
        l.reject(s);
      }
      this.onDisconnect?.();
    };
    _parseSSEStream = async (o, { onEvent, onDone, onError }) => {
      let textDecoder = new TextDecoder(),
        d = "",
        p = "message",
        m = [],
        h = null,
        g = (o) => {
          let l, u;
          if ("" === o)
            return void (() => {
              if (m.length > 0) {
                let o = m.join("\n");
                try {
                  let l = JSON.parse(o);
                  onEvent(p, l, h);
                } catch (error2) {
                  onEvent(p, o, h);
                }
              }
              p = "message";
              m = [];
              h = null;
            })();
          if (o.startsWith(":")) return;
          let c = o.indexOf(":");
          switch (
            (-1 === c
              ? ((l = o), (u = ""))
              : ((l = o.slice(0, c)),
                (u = o.slice(c + 1)).startsWith(" ") && (u = u.slice(1))),
            l)
          ) {
            case "event":
              p = u;
              break;
            case "data":
              m.push(u);
              break;
            case "id":
              h = "" === u ? null : u;
          }
        };
      try {
        for (;;) {
          let { done, value } = await o.read();
          if (done) {
            onDone?.();
            break;
          }
          let p = (d += textDecoder.decode(value, {
            stream: true,
          })).split(/\r\n|\r|\n/);
          for (let o of ((d = p.pop() || ""), p)) g(o);
        }
      } catch (error2) {
        if (onError) onError(error2);
        else throw error2;
      } finally {
        try {
          o.releaseLock();
        } catch (error2) {}
      }
    };
    _onSSEEvent = (o, s, l) => {
      null != l
        ? (this.lastEventID = l)
        : null === l && (this.lastEventID = null);
      if ("endpoint" === o) this.sseSessionEndpoint = s;
      else if ("message" === o) {
        if (s && s.id) {
          let o = this.pendingSSEResponses.get(s.id);
          if (o) {
            this.pendingSSEResponses.delete(s.id);
            s.error
              ? o.reject(Error(s.error.message || JSON.stringify(s.error)))
              : o.resolve({
                  result: s.result,
                });
          }
        }
      } else if ("error" === o) {
        let o = "SSE stream error";
        if (s instanceof Error) o = s.message || o;
        else if (s && "object" == typeof s) {
          if (s.id) {
            let l = this.pendingSSEResponses.get(s.id);
            if (l) {
              this.pendingSSEResponses.delete(s.id);
              o = s.message || s.error?.message || JSON.stringify(s);
              l.reject(Error(o));
              return;
            }
          } else o = s.message || s.error?.message || JSON.stringify(s);
        } else "string" == typeof s && (o = s);
        let l = Error(o);
        for (let [o, s] of this.pendingSSEResponses.entries()) {
          this.pendingSSEResponses.delete(o);
          s.reject(l);
        }
      }
    };
    _waitForSSEResponse = (o) =>
      new Promise((s, l) => {
        let u = setTimeout(() => {
          if (this.pendingSSEResponses.has(o)) {
            this.pendingSSEResponses.delete(o);
            l(Error(`SSE response timeout for command ${o}`));
          }
        }, 6e4);
        this.pendingSSEResponses.set(o, {
          resolve: (o) => {
            clearTimeout(u);
            s(o);
          },
          reject: (o) => {
            clearTimeout(u);
            l(o);
          },
        });
      });
    restoreSession = ({ sessionID, transport }) => {
      this._log("Restoring session", sessionID, transport);
      this.sessionID = sessionID;
      this.transport = transport;
    };
    _waitForSSESession = () =>
      new Promise((o) => {
        let s = setInterval(() => {
          if (this.sseSessionEndpoint) {
            clearInterval(s);
            o();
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
      let o = Math.min(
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
      }, o);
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
      let o = {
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
        s = await this.fetchFn(this.url, {
          method: "GET",
          headers: o,
        });
      if (!s.ok) {
        console.error("SSE stream failed:", s.status);
        this._onSSEEvent("error", Error(`Failed: ${s.status}`));
        this._reconnectSSE();
        return;
      }
      this._log("SSE stream ready. Now reading stream...");
      let l = s.body.getReader();
      this.sseReader = l;
      this.sseReconnectAttempts = 0;
      this.sseReconnectDelay = 1e3;
      this.sseReconnecting = false;
      this.sseShouldReconnect = true;
      try {
        await this._parseSSEStream(l, {
          onEvent: (o, s, l) => {
            this._log("SSE event received:", o, s);
            this._onSSEEvent(o, s, l);
          },
          onDone: () => {
            this._log("SSE event closed");
            this._onSSEEvent("close", null);
            this.sseReader = null;
            "sse" === this.transport &&
              this.sseShouldReconnect &&
              this._reconnectSSE();
          },
          onError: (o) => {
            this._log("SSE event error", o);
            console.error("SSE stream error:", o);
            this._onSSEEvent("error", o);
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
    _log = (...o) => {
      SharedEnvironment.sharedEnv.MCP_LOG &&
        console.log("[❇️ MCPClient]", this.id, ...o);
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
    _updateSessionID = async (o) => {
      this._log("Updating session ID to", o);
      this.sessionID = o;
      await this.onSessionUpdated?.(this._getSessionData());
    };
    _updateTransport = async (o) => {
      this._log("Updating transport to", o);
      this.transport = o;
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
