import type { WebSearchSource } from "../../../shared/types";
import { fetchDynamicContextEndpoints } from "../../plugins/dynamicContextEndpoints.ts";

export class DynamicContextManager {
  declare list: any;
  declare onContextChangeCallback: (...args: any[]) => any;
  declare signal: AbortSignal;
  declare withCache: any;

  constructor({ withCache, signal }: { withCache: any; signal: AbortSignal }) {
    this.list = [];
    this.onContextChangeCallback = () => {};
    this.withCache = withCache;
    this.signal = signal;
  }
  upsertToList({
    source,
    status,
    details = {},
  }: {
    source: WebSearchSource;
    status: string;
    details?: Record<string, any>;
  }) {
    const index = this.list.findIndex((item: any) => item.source.id === source.id);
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
  async run({
    endpoints,
    variables,
    source,
  }: {
    endpoints: any[];
    variables: Record<string, any>;
    source: any;
  }) {
    try {
      this.upsertToList({
        source,
        status: "pending",
      });
      const EndpointsVariablesViewResult = await fetchDynamicContextEndpoints({
        endpoints,
        variables,
        withCache: this.withCache,
        signal: this.signal,
      });
      this.upsertToList({
        source,
        status: "done",
        details: {
          result: EndpointsVariablesViewResult,
        },
      });
      return EndpointsVariablesViewResult;
    } catch (error: any) {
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
  onEndpointsChange(onContextChangeCallback: (endpoints: any) => void) {
    this.onContextChangeCallback = onContextChangeCallback;
  }
}
