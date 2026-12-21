import {
  getWrapper,
  sandboxError,
  getPluginSandboxCSP,
  executionBootstrap,
} from "../ModelResponse.jsx";
export function createPluginSandbox({ name, networkAccess, onClose }) {
  let options,
    callback,
    callback2,
    wrapper = getWrapper(),
    { port1, port2 } = new MessageChannel(),
    isMissing = !1,
    promise = new Promise((resolve, reject) => {
      callback = resolve;
      callback2 = reject;
    }),
    callback3 = ({ result, error: error2 }) => {
      if (!options) return;
      clearTimeout(options.timer);
      let value = options;
      options = null;
      error2 ? value.reject(error2) : value.resolve(result);
    },
    _ = {
      isConnected: () => !isMissing && wrapper.iframe.isConnected,
      fail(value) {
        callback2(value);
        callback3({
          error: value,
        });
        _.destroy();
      },
      destroy() {
        if (!isMissing) {
          isMissing = !0;
          wrapper.clients.delete(_);
          port1.postMessage({
            type: "destroy",
          });
          port1.close();
          port2.close();
          callback2(sandboxError("Plugin execution frame was removed."));
          callback3({
            error: sandboxError("Plugin execution frame was removed."),
          });
          onClose?.();
        }
      },
      execute: ({ id: id, untrustedCode, timeout = 12e4 }) =>
        _.isConnected()
          ? options
            ? Promise.reject(Error("Plugin execution frame is already busy."))
            : new Promise((resolve, reject) => {
                options = {
                  id: id,
                  resolve: resolve,
                  reject: reject,
                  timer: setTimeout(() => {
                    _.fail(
                      sandboxError(
                        `Plugin execution timed out after ${timeout}ms.`,
                      ),
                    );
                  }, timeout),
                };
                promise
                  .then(() => {
                    options &&
                      !isMissing &&
                      port1.postMessage({
                        type: "execute",
                        id: id,
                        code: untrustedCode,
                      });
                  })
                  .catch(_.fail);
              })
          : Promise.reject(
              sandboxError("Plugin execution frame is unavailable."),
            ),
    };
  port1.onmessage = ({ data }) => {
    data?.type === "ready"
      ? callback()
      : data?.type === "closed"
        ? _.fail(sandboxError(data.message))
        : data?.type === "result" &&
          data.result?.id === options?.id &&
          callback3({
            result: data.result,
          });
  };
  port1.onmessageerror = () =>
    _.fail(sandboxError("Invalid plugin sandbox message."));
  wrapper.clients.add(_);
  promise.catch(() => {});
  wrapper.ready
    .then(() => {
      isMissing ||
        wrapper.iframe.contentWindow.postMessage(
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
