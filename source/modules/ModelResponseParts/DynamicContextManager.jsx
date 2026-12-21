import "../ModelResponse.jsx";
import { EndpointsVariablesView } from "../plugins/DynamicContextManager.jsx";
export function createDynamicContextManager() {
  return class DynamicContextManager {
    constructor({ withCache, signal }) {
      this.list = [];
      this.onContextChangeCallback = () => {};
      this.withCache = withCache;
      this.signal = signal;
    }
    upsertToList({ source, status, details = {} }) {
      let u = this.list.findIndex((s) => s.source.id === source.id);
      -1 === u
        ? this.list.push({
            source,
            status,
            details,
          })
        : (this.list[u] = {
            source,
            status,
            details,
          });
      this.onContextChangeCallback?.([...this.list]);
    }
    async run({ endpoints, variables, source }) {
      try {
        this.upsertToList({
          source,
          status: "pending",
        });
        let u = await EndpointsVariablesView({
          endpoints,
          variables,
          withCache: this.withCache,
          signal: this.signal,
        });
        this.upsertToList({
          source,
          status: "done",
          details: {
            result: u,
          },
        });
        return u;
      } catch (error2) {
        this.upsertToList({
          source,
          status: "error",
          details: {
            error: error2.message,
          },
        });
        throw error2;
      }
    }
    clearCallbacks() {
      this.onContextChangeCallback = () => {};
    }
    onEndpointsChange(o) {
      this.onContextChangeCallback = o;
    }
  };
}
