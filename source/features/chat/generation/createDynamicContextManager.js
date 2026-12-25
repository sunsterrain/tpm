import { fetchDynamicContextEndpoints } from "../../plugins/DynamicContextManager.js";

export function createDynamicContextManager() {
  return class DynamicContextManager {
    constructor({ withCache, signal }) {
      this.list = [];
      this.onContextChangeCallback = () => {};
      this.withCache = withCache;
      this.signal = signal;
    }
    upsertToList({ source, status, details = {} }) {
      const index = this.list.findIndex((item) => item.source.id === source.id);
      if (index === -1) {
        this.list.push({
          source,
          status,
          details,
        });
      } else {
        this.list[index] = {
          source,
          status,
          details,
        };
      }
      this.onContextChangeCallback?.([...this.list]);
    }
    async run({ endpoints, variables, source }) {
      try {
        this.upsertToList({
          source,
          status: "pending",
        });
        const EndpointsVariablesViewResult = await fetchDynamicContextEndpoints(
          {
            endpoints,
            variables,
            withCache: this.withCache,
            signal: this.signal,
          },
        );
        this.upsertToList({
          source,
          status: "done",
          details: {
            result: EndpointsVariablesViewResult,
          },
        });
        return EndpointsVariablesViewResult;
      } catch (error) {
        this.upsertToList({
          source,
          status: "error",
          details: {
            error: error.message,
          },
        });
        throw error;
      }
    }
    clearCallbacks() {
      this.onContextChangeCallback = () => {};
    }
    onEndpointsChange(onContextChangeCallback) {
      this.onContextChangeCallback = onContextChangeCallback;
    }
  };
}
