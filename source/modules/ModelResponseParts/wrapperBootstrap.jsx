export function wrapperBootstrap() {
  let map = new Map();
  window.addEventListener("message", (event) => {
    let value;
    if (event.source === window.parent) {
      if (
        event.data?.type !== "typingmind-plugin-create" ||
        1 !== event.ports.length
      )
        return;
      let value2 = event.ports[0],
        element = document.createElement("iframe");
      element.name = event.data.name;
      element.title = event.data.name;
      element.sandbox = "allow-scripts allow-modals";
      event.data.networkAccess ||
        element.setAttribute("connectionallowlist", "()");
      element.style.display = "none";
      let options = {
          iframe: element,
          port: value2,
          loaded: !1,
          activeID: null,
        },
        callback = (value3) => {
          map.delete(element.contentWindow);
          element.onload = null;
          element.onerror = null;
          value3 &&
            value2.postMessage({
              type: "closed",
              message: value3,
            });
          value2.close();
          element.remove();
        };
      value2.onmessage = ({ data }) => {
        if (data?.type === "destroy") callback();
        else if (
          data?.type === "execute" &&
          options.loaded &&
          null === options.activeID &&
          "string" == typeof data.id &&
          "string" == typeof data.code
        ) {
          options.activeID = data.id;
          element.contentWindow.postMessage(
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
      element.onload = () => {
        if (options.loaded)
          callback("Plugin execution frame navigated and was terminated.");
        else {
          options.loaded = !0;
          value2.postMessage({
            type: "ready",
          });
        }
      };
      element.onerror = () =>
        callback("Failed to load plugin execution frame.");
      element.srcdoc = event.data.html;
      document.body.appendChild(element);
      map.set(element.contentWindow, options);
      return;
    }
    let value4 = map.get(event.source);
    if (value4 && null !== value4.activeID) {
      try {
        value = JSON.parse(event.data);
      } catch {
        return;
      }
      if (value && value.id === value4.activeID) {
        value4.activeID = null;
        value4.port.postMessage({
          type: "result",
          result: value,
        });
      }
    }
  });
}
