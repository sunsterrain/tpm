import { EventEmitter } from "./EventEmitterAdapter.jsx";
let r = /(?:^|\n+)data: ([\s\S]*?)\n\n/,
  n = {
    "{": "}",
    "[": "]",
    '"': '"',
  },
  i = (e) => {
    let t =
      n[
        ((e) => {
          for (let t of e) {
            let e = t.trimStart();
            if (e) return e[0];
          }
          return "";
        })(e)
      ];
    return (
      !t ||
      ((e) => {
        for (let t = e.length - 1; t >= 0; t--) {
          let r = e[t].trimEnd();
          if (r) return r[r.length - 1];
        }
        return "";
      })(e) === t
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
        let e = this.response.body
          .pipeThrough(new TextDecoderStream())
          .getReader();
        for (;;) {
          let { value, done } = await e.read();
          if (done) {
            if (this.buffer) {
              let e = this._parseOrNull(this.buffer);
              if (null !== e) return void this.emit("fast-response", e);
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
    let e = this.buffer.match(r);
    for (; e; ) {
      let [t, ...n] = e[1].split("\n"),
        pendingLineParts = this.pendingLineParts;
      pendingLineParts.push(t);
      this.pendingLineParts = [];
      let s = [pendingLineParts, ...n.map((e) => [e])].filter((e) =>
        e.some((e) => "" !== e.trim()),
      );
      for (let e = 0; e < s.length; e++) {
        let t = s[e],
          r = e === s.length - 1,
          n = !r || i(t) ? this._parseOrNull(t.join("")) : null;
        if (null !== n) this.emit("data", n);
        else if (r) this.pendingLineParts = t;
        else {
          console.error(
            "Failed to parse item:",
            `${t.join("").length} characters`,
          );
          throw Error("Failed to parse sync stream item");
        }
      }
      this.buffer = this.buffer.substring(e[0].length);
      e = this.buffer.match(r);
    }
  }
  _parseOrNull(e) {
    if (!e || "" === e.trim()) return null;
    try {
      return JSON.parse(e.trim());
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
