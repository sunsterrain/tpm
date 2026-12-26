export function wrapperBootstrap() {
  const sandboxes = new Map();
  window.addEventListener("message", (event) => {
    let parsedEventData;
    if (event.source === window.parent) {
      if (
        event.data?.type !== "typingmind-plugin-create" ||
        event.ports.length !== 1
      )
        return;
      const port = event.ports[0];
      const iframe = document.createElement("iframe");
      iframe.name = event.data.name;
      iframe.title = event.data.name;
      iframe.sandbox = "allow-scripts allow-modals";
      if (!event.data.networkAccess) {
        iframe.setAttribute("connectionallowlist", "()");
      }
      iframe.style.display = "none";
      const sandbox = {
        iframe,
        port,
        loaded: false,
        activeID: null,
      };
      const handleClosePort = (message) => {
        sandboxes.delete(iframe.contentWindow);
        iframe.onload = null;
        iframe.onerror = null;
        if (message) {
          port.postMessage({
            type: "closed",
            message,
          });
        }
        port.close();
        iframe.remove();
      };
      port.onmessage = ({ data }) => {
        if (data?.type === "destroy") handleClosePort();
        else if (
          data?.type === "execute" &&
          sandbox.loaded &&
          sandbox.activeID === null &&
          typeof data.id == "string" &&
          typeof data.code == "string"
        ) {
          sandbox.activeID = data.id;
          iframe.contentWindow.postMessage(
            {
              type: "typingmind-plugin-execute",
              id: data.id,
              code: data.code,
              parentOrigin: event.origin,
            },
            "*",
          );
        }
      };
      iframe.onload = () => {
        if (sandbox.loaded)
          handleClosePort(
            "Plugin execution frame navigated and was terminated.",
          );
        else {
          sandbox.loaded = true;
          port.postMessage({
            type: "ready",
          });
        }
      };
      iframe.onerror = () =>
        handleClosePort("Failed to load plugin execution frame.");
      iframe.srcdoc = event.data.html;
      document.body.appendChild(iframe);
      sandboxes.set(iframe.contentWindow, sandbox);
      return;
    }
    const frameState = sandboxes.get(event.source);
    if (frameState && frameState.activeID !== null) {
      try {
        parsedEventData = JSON.parse(event.data);
      } catch {
        return;
      }
      if (parsedEventData && parsedEventData.id === frameState.activeID) {
        frameState.activeID = null;
        frameState.port.postMessage({
          type: "result",
          result: parsedEventData,
        });
      }
    }
  });
}
