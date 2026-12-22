import EventEmitter from "eventemitter3";
const SSE_DATA_REGEX = /(?:^|\n+)data: ([\s\S]*?)\n\n/;
const CLOSING_BRACKETS = {
  "{": "}",
  "[": "]",
  '"': '"',
};
const isCompleteJson = (pendingLineParts) => {
  const option =
    CLOSING_BRACKETS[
      ((items) => {
        for (const item of items) {
          const value3 = item.trimStart();
          if (value3) return value3[0];
        }
        return "";
      })(pendingLineParts)
    ];
  return (
    !option ||
    ((list) => {
      for (let index = list.length - 1; index >= 0; index--) {
        const list2 = list[index].trimEnd();
        if (list2) return list2[list2.length - 1];
      }
      return "";
    })(pendingLineParts) === option
  );
};
class EventStreamParser extends EventEmitter {
  constructor({ response, signal } = {}) {
    if (!response) throw Error("No response provided to JSONStreamReceiver");
    super();
    this.response = response;
    this.signal = signal;
    this.buffer = "";
    this.pendingLineParts = [];
    this.completed = false;
    this.aborted = signal?.aborted || false;
    this.started = false;
    if (this.signal) {
      this.signal.addEventListener(
        "abort",
        () => {
          this._emitAborted();
        },
        {
          once: true,
        },
      );
    }
  }
  async process() {
    if (this.started || this.completed)
      throw Error("JSONStreamReceiver can only process once");
    this.started = true;
    if (!this.aborted) {
      try {
        const reader = this.response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        for (;;) {
          const { value, done } = await reader.read();
          if (done) {
            if (this.buffer) {
              const value3 = this._parseOrNull(this.buffer);
              if (value3 !== null) {
                this.emit("fast-response", value3);
                return;
              }
            }
            if (this.pendingLineParts.length || this.buffer.trim())
              throw Error("Incomplete JSON data at end of stream");
            return;
          }
          if (this.aborted) return;
          this.buffer += value;
          this._processBuffer();
        }
      } catch (error) {
        if (error.name === "AbortError") {
          this._emitAborted();
          return;
        }
        this.emit("error", error);
      }
    }
  }
  _processBuffer() {
    let match = this.buffer.match(SSE_DATA_REGEX);
    for (; match; ) {
      const [pendingLinePart, ...items] = match[1].split("\n");
      const pendingLineParts = this.pendingLineParts;
      pendingLineParts.push(pendingLinePart);
      this.pendingLineParts = [];
      const filtered = [
        pendingLineParts,
        ...items.map((item) => [item]),
      ].filter((item) => item.some((item2) => item2.trim() !== ""));
      for (let index = 0; index < filtered.length; index++) {
        const pendingLineParts = filtered[index];
        const matches = index === filtered.length - 1;
        const value4 =
          !matches || isCompleteJson(pendingLineParts)
            ? this._parseOrNull(pendingLineParts.join(""))
            : null;
        if (value4 !== null) this.emit("data", value4);
        else if (matches) this.pendingLineParts = pendingLineParts;
        else {
          console.error(
            "Failed to parse item:",
            `${pendingLineParts.join("").length} characters`,
          );
          throw Error("Failed to parse sync stream item");
        }
      }
      this.buffer = this.buffer.substring(match[0].length);
      match = this.buffer.match(SSE_DATA_REGEX);
    }
  }
  _parseOrNull(text) {
    if (!text || text.trim() === "") return null;
    try {
      return JSON.parse(text.trim());
    } catch (error) {
      return null;
    }
  }
  _emitAborted() {
    if (!this.aborted) {
      this.aborted = true;
      this.emit("aborted");
    }
  }
}
export { EventStreamParser };
