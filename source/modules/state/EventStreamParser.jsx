import { EventEmitter } from "./EventEmitterAdapter.jsx";
let value2 = /(?:^|\n+)data: ([\s\S]*?)\n\n/,
  options = {
    "{": "}",
    "[": "]",
    '"': '"',
  },
  callback = (value) => {
    let option =
      options[
        ((items) => {
          for (let item of items) {
            let value3 = item.trimStart();
            if (value3) return value3[0];
          }
          return "";
        })(value)
      ];
    return (
      !option ||
      ((list) => {
        for (let index = list.length - 1; index >= 0; index--) {
          let list2 = list[index].trimEnd();
          if (list2) return list2[list2.length - 1];
        }
        return "";
      })(value) === option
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
    this.signal &&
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
  async process() {
    if (this.started || this.completed)
      throw Error("JSONStreamReceiver can only process once");
    this.started = true;
    if (!this.aborted)
      try {
        let reader = this.response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        for (;;) {
          let { value, done } = await reader.read();
          if (done) {
            if (this.buffer) {
              let value3 = this._parseOrNull(this.buffer);
              if (null !== value3)
                return void this.emit("fast-response", value3);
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
        if ("AbortError" === error.name) return void this._emitAborted();
        this.emit("error", error);
      }
  }
  _processBuffer() {
    let match = this.buffer.match(value2);
    for (; match; ) {
      let [value, ...items] = match[1].split("\n"),
        pendingLineParts = this.pendingLineParts;
      pendingLineParts.push(value);
      this.pendingLineParts = [];
      let filtered = [pendingLineParts, ...items.map((item) => [item])].filter(
        (item) => item.some((item2) => "" !== item2.trim()),
      );
      for (let index = 0; index < filtered.length; index++) {
        let value3 = filtered[index],
          matches = index === filtered.length - 1,
          value4 =
            !matches || callback(value3)
              ? this._parseOrNull(value3.join(""))
              : null;
        if (null !== value4) this.emit("data", value4);
        else if (matches) this.pendingLineParts = value3;
        else {
          console.error(
            "Failed to parse item:",
            `${value3.join("").length} characters`,
          );
          throw Error("Failed to parse sync stream item");
        }
      }
      this.buffer = this.buffer.substring(match[0].length);
      match = this.buffer.match(value2);
    }
  }
  _parseOrNull(text) {
    if (!text || "" === text.trim()) return null;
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
