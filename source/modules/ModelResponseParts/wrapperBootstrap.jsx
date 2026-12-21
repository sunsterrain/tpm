export function wrapperBootstrap() {
  let o = new Map();
  window.addEventListener("message", (s) => {
    let l;
    if (s.source === window.parent) {
      if (s.data?.type !== "typingmind-plugin-create" || 1 !== s.ports.length)
        return;
      let l = s.ports[0],
        u = document.createElement("iframe");
      u.name = s.data.name;
      u.title = s.data.name;
      u.sandbox = "allow-scripts allow-modals";
      s.data.networkAccess || u.setAttribute("connectionallowlist", "()");
      u.style.display = "none";
      let c = {
          iframe: u,
          port: l,
          loaded: !1,
          activeID: null,
        },
        d = (s) => {
          o.delete(u.contentWindow);
          u.onload = null;
          u.onerror = null;
          s &&
            l.postMessage({
              type: "closed",
              message: s,
            });
          l.close();
          u.remove();
        };
      l.onmessage = ({ data }) => {
        if (data?.type === "destroy") d();
        else if (
          data?.type === "execute" &&
          c.loaded &&
          null === c.activeID &&
          "string" == typeof data.id &&
          "string" == typeof data.code
        ) {
          c.activeID = data.id;
          u.contentWindow.postMessage(
            {
              type: "typingmind-plugin-execute",
              id: data.id,
              code: data.code,
              parentOrigin: s.origin,
            },
            "*",
          );
        }
      };
      u.onload = () => {
        if (c.loaded) d("Plugin execution frame navigated and was terminated.");
        else {
          c.loaded = !0;
          l.postMessage({
            type: "ready",
          });
        }
      };
      u.onerror = () => d("Failed to load plugin execution frame.");
      u.srcdoc = s.data.html;
      document.body.appendChild(u);
      o.set(u.contentWindow, c);
      return;
    }
    let u = o.get(s.source);
    if (u && null !== u.activeID) {
      try {
        l = JSON.parse(s.data);
      } catch {
        return;
      }
      if (l && l.id === u.activeID) {
        u.activeID = null;
        u.port.postMessage({
          type: "result",
          result: l,
        });
      }
    }
  });
}
