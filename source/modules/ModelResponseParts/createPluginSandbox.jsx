import {
  getWrapper,
  sandboxError,
  getPluginSandboxCSP,
  executionBootstrap,
} from "../ModelResponse.jsx";
export function createPluginSandbox({ name, networkAccess, onClose }) {
  let options;
  let resolve2;
  let reject2;
  const wrapper = getWrapper();
  const { port1: port, port2 } = new MessageChannel();
  let isDestroyed = false;
  const promise = new Promise((resolve, reject) => {
    resolve2 = resolve;
    reject2 = reject;
  });
  const settleExecution = ({ result, error }) => {
    if (!options) return;
    clearTimeout(options.timer);
    const pendingSSEResponse = options;
    options = null;
    if (error) {
      pendingSSEResponse.reject(error);
    } else {
      pendingSSEResponse.resolve(result);
    }
  };
  const _ = {
    isConnected: () => !isDestroyed && wrapper.iframe.isConnected,
    fail(error) {
      reject2(error);
      settleExecution({
        error,
      });
      _.destroy();
    },
    destroy() {
      if (!isDestroyed) {
        isDestroyed = true;
        wrapper.clients.delete(_);
        port.postMessage({
          type: "destroy",
        });
        port.close();
        port2.close();
        reject2(sandboxError("Plugin execution frame was removed."));
        settleExecution({
          error: sandboxError("Plugin execution frame was removed."),
        });
        onClose?.();
      }
    },
    execute: ({ id, untrustedCode, timeout = 12e4 }) =>
      _.isConnected()
        ? options
          ? Promise.reject(Error("Plugin execution frame is already busy."))
          : new Promise((resolve, reject) => {
              options = {
                id,
                resolve,
                reject,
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
                  if (options && !isDestroyed) {
                    port.postMessage({
                      type: "execute",
                      id,
                      code: untrustedCode,
                    });
                  }
                })
                .catch(_.fail);
            })
        : Promise.reject(
            sandboxError("Plugin execution frame is unavailable."),
          ),
  };
  port.onmessage = ({ data }) => {
    if (data?.type === "ready") {
      resolve2();
    } else if (data?.type === "closed") {
      _.fail(sandboxError(data.message));
    } else if (data?.type === "result" && data.result?.id === options?.id) {
      settleExecution({
        result: data.result,
      });
    }
  };
  port.onmessageerror = () =>
    _.fail(sandboxError("Invalid plugin sandbox message."));
  wrapper.clients.add(_);
  promise.catch(() => {});
  wrapper.ready
    .then(() => {
      if (!isDestroyed) {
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
      }
    })
    .catch(_.fail);
  return _;
}
