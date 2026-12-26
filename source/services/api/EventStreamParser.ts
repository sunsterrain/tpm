import EventEmitter from "eventemitter3";

const SSE_DATA_REGEX = /(?:^|\n+)data: ([\s\S]*?)\n\n/;
const CLOSING_BRACKETS: Record<string, string> = {
  "{": "}",
  "[": "]",
  '"': '"',
};

function getLastCharacter(list: string[]) {
  for (let index = list.length - 1; index >= 0; index--) {
    const trimmedLine = list[index].trimEnd();
    if (trimmedLine) return trimmedLine[trimmedLine.length - 1];
  }
  return "";
}

function getFirstCharacter(items: string[]) {
  for (const item of items) {
    const trimmedLine = item.trimStart();
    if (trimmedLine) return trimmedLine[0];
  }
  return "";
}

const isCompleteJson = (pendingLineParts: string[]) => {
  const option = CLOSING_BRACKETS[getFirstCharacter(pendingLineParts)];
  return !option || getLastCharacter(pendingLineParts) === option;
};

export class EventStreamParser extends EventEmitter {
  response: Response;
  signal?: AbortSignal;
  buffer: string;
  pendingLineParts: string[];
  completed: boolean;
  aborted: boolean;
  started: boolean;

  constructor({ response, signal }: { response?: Response; signal?: AbortSignal } = {}) {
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
    if (this.started || this.completed) throw Error("JSONStreamReceiver can only process once");
    this.started = true;
    if (!this.aborted) {
      try {
        const reader = this.response.body!.pipeThrough(new TextDecoderStream()).getReader();
        for (;;) {
          const { value: chunk, done } = await reader.read();
          if (done) {
            if (this.buffer) {
              const parsedBuffer = this._parseOrNull(this.buffer);
              if (parsedBuffer !== null) {
                this.emit("fast-response", parsedBuffer);
                return;
              }
            }
            if (this.pendingLineParts.length || this.buffer.trim())
              throw Error("Incomplete JSON data at end of stream");
            return;
          }
          if (this.aborted) return;
          this.buffer += chunk;
          this._processBuffer();
        }
      } catch (error: any) {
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
    while (match) {
      const [pendingLinePart, ...remainingLines] = match[1].split("\n");
      const pendingLineParts = this.pendingLineParts;
      pendingLineParts.push(pendingLinePart);
      this.pendingLineParts = [];
      const lines = [pendingLineParts, ...remainingLines.map((item) => [item])].filter((item) =>
        item.some((linePart) => linePart.trim() !== ""),
      );
      for (let index = 0; index < lines.length; index++) {
        const pendingLineParts = lines[index];
        const isLastLine = index === lines.length - 1;
        const parsedLine =
          !isLastLine || isCompleteJson(pendingLineParts)
            ? this._parseOrNull(pendingLineParts.join(""))
            : null;
        if (parsedLine !== null) this.emit("data", parsedLine);
        else if (isLastLine) this.pendingLineParts = pendingLineParts;
        else {
          console.error("Failed to parse item:", `${pendingLineParts.join("").length} characters`);
          throw Error("Failed to parse sync stream item");
        }
      }
      this.buffer = this.buffer.substring(match[0].length);
      match = this.buffer.match(SSE_DATA_REGEX);
    }
  }
  _parseOrNull(text: string) {
    if (!text || text.trim() === "") return null;
    try {
      return JSON.parse(text.trim());
    } catch (error: any) {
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
