import {
  getWrapper,
  sandboxError,
  getPluginSandboxCSP,
  executionBootstrap,
} from "./ModelResponse.ts";

export function createPluginSandbox({
  name,
  networkAccess,
  onClose,
}: {
  name: any;
  networkAccess: any;
  onClose?: (...args: any[]) => any;
}) {
  let options: any;
  let resolveResult: any;
  let rejectResult: any;
  const wrapper = getWrapper();
  const { port1: hostPort, port2: sandboxPort } = new MessageChannel();
  let isDestroyed = false;
  const promise = new Promise<any>((resolve, reject) => {
    resolveResult = resolve;
    rejectResult = reject;
  });
  const settleExecution = ({ result, error }: { result?: any; error?: any }) => {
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
  const sandboxClient = {
    isConnected: () => !isDestroyed && wrapper.iframe.isConnected,
    fail(error: any) {
      rejectResult(error);
      settleExecution({
        error,
      });
      sandboxClient.destroy();
    },
    destroy() {
      if (!isDestroyed) {
        isDestroyed = true;
        wrapper.clients.delete(sandboxClient);
        hostPort.postMessage({
          type: "destroy",
        });
        hostPort.close();
        sandboxPort.close();
        rejectResult(sandboxError("Plugin execution frame was removed."));
        settleExecution({
          error: sandboxError("Plugin execution frame was removed."),
        });
        onClose?.();
      }
    },
    execute: ({
      id,
      untrustedCode,
      timeout = 120_000,
    }: {
      id: string;
      untrustedCode: string;
      timeout?: number;
    }) =>
      sandboxClient.isConnected()
        ? options
          ? Promise.reject(Error("Plugin execution frame is already busy."))
          : new Promise<any>((resolve, reject) => {
              options = {
                id,
                resolve,
                reject,
                timer: setTimeout(() => {
                  sandboxClient.fail(
                    sandboxError(`Plugin execution timed out after ${timeout}ms.`),
                  );
                }, timeout),
              };
              promise
                .then(() => {
                  if (options && !isDestroyed) {
                    hostPort.postMessage({
                      type: "execute",
                      id,
                      code: untrustedCode,
                    });
                  }
                })
                .catch(sandboxClient.fail);
            })
        : Promise.reject(sandboxError("Plugin execution frame is unavailable.")),
  };
  hostPort.onmessage = ({ data }) => {
    if (data?.type === "ready") {
      resolveResult();
    } else if (data?.type === "closed") {
      sandboxClient.fail(sandboxError(data.message));
    } else if (data?.type === "result" && data.result?.id === options?.id) {
      settleExecution({
        result: data.result,
      });
    }
  };
  hostPort.onmessageerror = () =>
    sandboxClient.fail(sandboxError("Invalid plugin sandbox message."));
  wrapper.clients.add(sandboxClient);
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
          [sandboxPort],
        );
      }
    })
    .catch(sandboxClient.fail);
  return sandboxClient;
}
