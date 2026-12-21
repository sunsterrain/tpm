import {
  getWrapper,
  sandboxError,
  getPluginSandboxCSP,
  executionBootstrap,
} from "../ModelResponse.jsx";
export function createPluginSandbox({ name, networkAccess, onClose }) {
  let u,
    c,
    d,
    p = getWrapper(),
    { port1, port2 } = new MessageChannel(),
    g = !1,
    f = new Promise((o, s) => {
      c = o;
      d = s;
    }),
    y = ({ result, error: error2 }) => {
      if (!u) return;
      clearTimeout(u.timer);
      let l = u;
      u = null;
      error2 ? l.reject(error2) : l.resolve(result);
    },
    _ = {
      isConnected: () => !g && p.iframe.isConnected,
      fail(o) {
        d(o);
        y({
          error: o,
        });
        _.destroy();
      },
      destroy() {
        if (!g) {
          g = !0;
          p.clients.delete(_);
          port1.postMessage({
            type: "destroy",
          });
          port1.close();
          port2.close();
          d(sandboxError("Plugin execution frame was removed."));
          y({
            error: sandboxError("Plugin execution frame was removed."),
          });
          onClose?.();
        }
      },
      execute: ({ id: o, untrustedCode, timeout = 12e4 }) =>
        _.isConnected()
          ? u
            ? Promise.reject(Error("Plugin execution frame is already busy."))
            : new Promise((c, d) => {
                u = {
                  id: o,
                  resolve: c,
                  reject: d,
                  timer: setTimeout(() => {
                    _.fail(
                      sandboxError(
                        `Plugin execution timed out after ${timeout}ms.`,
                      ),
                    );
                  }, timeout),
                };
                f.then(() => {
                  u &&
                    !g &&
                    port1.postMessage({
                      type: "execute",
                      id: o,
                      code: untrustedCode,
                    });
                }).catch(_.fail);
              })
          : Promise.reject(
              sandboxError("Plugin execution frame is unavailable."),
            ),
    };
  port1.onmessage = ({ data }) => {
    data?.type === "ready"
      ? c()
      : data?.type === "closed"
        ? _.fail(sandboxError(data.message))
        : data?.type === "result" &&
          data.result?.id === u?.id &&
          y({
            result: data.result,
          });
  };
  port1.onmessageerror = () =>
    _.fail(sandboxError("Invalid plugin sandbox message."));
  p.clients.add(_);
  f.catch(() => {});
  p.ready
    .then(() => {
      g ||
        p.iframe.contentWindow.postMessage(
          {
            type: "typingmind-plugin-create",
            name,
            networkAccess,
            html: `<!doctype html><html><head>${getPluginSandboxCSP(networkAccess)}</head>
<body>TypingMind Plugin Sandbox<script>(${executionBootstrap.toString()})();</script></body></html>`,
          },
          "*",
          [port2],
        );
    })
    .catch(_.fail);
  return _;
}
