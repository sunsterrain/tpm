import { EventEmitterAdapterApi as EventEmitterAdapterApiImport } from "./EventEmitterAdapter.jsx";
import * as Eventemitter3Package from "eventemitter3";
const Eventemitter3Import = Eventemitter3Package;
EventEmitterAdapterApiImport;
var value;
var value2;
var value3;
var value4;
var value5;
var value6;
var value7;
var value8;
var value9;
var value10;
var value11;
var value12;
var value13;
var value14;
var value15;
var value16;
var _;
var value17;
var value18;
var value19;
var value20;
var value21;
var value22;
var value23;
var value24;
var value25;
var value26;
var Eventemitter3 = Eventemitter3Import;
var Eventemitter3 = Eventemitter3;
class value27 extends Error {
  constructor(value28) {
    super(value28);
    this.name = "TimeoutError";
  }
}
class value29 extends Error {
  constructor(value28) {
    super();
    this.name = "AbortError";
    this.message = value28;
  }
}
let callback = (value28) =>
  void 0 === globalThis.DOMException
    ? new value29(value28)
    : new DOMException(value28);
let callback2 = (value28) => {
  let value282 =
    void 0 === value28.reason
      ? callback("This operation was aborted.")
      : value28.reason;
  return value282 instanceof Error ? value282 : callback(value282);
};
var callback3 = function (value28, callback4, value30, value31) {
  if ("a" === value30 && !value31)
    throw TypeError("Private accessor was defined without a getter");
  if (
    "function" == typeof callback4
      ? value28 !== callback4 || !value31
      : !callback4.has(value28)
  )
    throw TypeError(
      "Cannot read private member from an object whose class did not declare it",
    );
  return "m" === value30
    ? value31
    : "a" === value30
      ? value31.call(value28)
      : value31
        ? value31.value
        : callback4.get(value28);
};
value = new WeakMap();
let value32 = class {
  constructor() {
    value.set(this, []);
  }
  enqueue(value28, value30) {
    let options = {
      priority: (value30 = {
        priority: 0,
        ...value30,
      }).priority,
      run: value28,
    };
    if (
      this.size &&
      callback3(this, value, "f")[this.size - 1].priority >= value30.priority
    )
      return void callback3(this, value, "f").push(options);
    let value31 = (function (list, value33, callback4) {
      let number = 0,
        length = list.length;
      for (; length > 0; ) {
        let value34 = Math.trunc(length / 2),
          amount = number + value34;
        if (0 >= callback4(list[amount], value33)) {
          number = ++amount;
          length -= value34 + 1;
        } else length = value34;
      }
      return number;
    })(
      callback3(this, value, "f"),
      options,
      (value33, value34) => value34.priority - value33.priority,
    );
    callback3(this, value, "f").splice(value31, 0, options);
  }
  dequeue() {
    let first = callback3(this, value, "f").shift();
    return null == first ? void 0 : first.run;
  }
  filter(value28) {
    return callback3(this, value, "f")
      .filter((item) => item.priority === value28.priority)
      .map((item) => item.run);
  }
  get size() {
    return callback3(this, value, "f").length;
  }
};
var callback5 = function (value28, callback4, value30, value31, value33) {
  if ("m" === value31) throw TypeError("Private method is not writable");
  if ("a" === value31 && !value33)
    throw TypeError("Private accessor was defined without a setter");
  if (
    "function" == typeof callback4
      ? value28 !== callback4 || !value33
      : !callback4.has(value28)
  )
    throw TypeError(
      "Cannot write private member to an object whose class did not declare it",
    );
  "a" === value31
    ? value33.call(value28, value30)
    : value33
      ? (value33.value = value30)
      : callback4.set(value28, value30);
  return value30;
};
var callback6 = function (value28, callback4, value30, value31) {
  if ("a" === value30 && !value31)
    throw TypeError("Private accessor was defined without a getter");
  if (
    "function" == typeof callback4
      ? value28 !== callback4 || !value31
      : !callback4.has(value28)
  )
    throw TypeError(
      "Cannot read private member from an object whose class did not declare it",
    );
  return "m" === value30
    ? value31
    : "a" === value30
      ? value31.call(value28)
      : value31
        ? value31.value
        : callback4.get(value28);
};
class value35 extends Error {}
class AsyncPriorityQueue extends Eventemitter3.default {
  constructor(value28) {
    var intervalCap, _, interval, value30;
    super();
    value2.add(this);
    value3.set(this, void 0);
    value4.set(this, void 0);
    value5.set(this, 0);
    value6.set(this, void 0);
    value7.set(this, void 0);
    value8.set(this, 0);
    value9.set(this, void 0);
    value10.set(this, void 0);
    value11.set(this, void 0);
    value12.set(this, void 0);
    value13.set(this, 0);
    value14.set(this, void 0);
    value15.set(this, void 0);
    value16.set(this, void 0);
    Object.defineProperty(this, "timeout", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0,
    });
    if (
      !(
        "number" ==
          typeof (value28 = {
            carryoverConcurrencyCount: false,
            intervalCap: 1 / 0,
            interval: 0,
            concurrency: 1 / 0,
            autoStart: true,
            queueClass: value32,
            ...value28,
          }).intervalCap && value28.intervalCap >= 1
      )
    )
      throw TypeError(
        `Expected \`intervalCap\` to be a number from 1 and up, got \`${null != (_ = null == (intervalCap = value28.intervalCap) ? void 0 : intervalCap.toString()) ? _ : ""}\` (${typeof value28.intervalCap})`,
      );
    if (
      void 0 === value28.interval ||
      !(Number.isFinite(value28.interval) && value28.interval >= 0)
    )
      throw TypeError(
        `Expected \`interval\` to be a finite number >= 0, got \`${null != (value30 = null == (interval = value28.interval) ? void 0 : interval.toString()) ? value30 : ""}\` (${typeof value28.interval})`,
      );
    callback5(this, value3, value28.carryoverConcurrencyCount, "f");
    callback5(
      this,
      value4,
      1 / 0 === value28.intervalCap || 0 === value28.interval,
      "f",
    );
    callback5(this, value6, value28.intervalCap, "f");
    callback5(this, value7, value28.interval, "f");
    callback5(this, value11, new value28.queueClass(), "f");
    callback5(this, value12, value28.queueClass, "f");
    this.concurrency = value28.concurrency;
    this.timeout = value28.timeout;
    callback5(this, value16, true === value28.throwOnTimeout, "f");
    callback5(this, value15, false === value28.autoStart, "f");
  }
  get concurrency() {
    return callback6(this, value14, "f");
  }
  set concurrency(number) {
    if (!("number" == typeof number && number >= 1))
      throw TypeError(
        `Expected \`concurrency\` to be a number from 1 and up, got \`${number}\` (${typeof number})`,
      );
    callback5(this, value14, number, "f");
    callback6(this, value2, "m", value24).call(this);
  }
  async add(callback4, value28 = {}) {
    value28 = {
      timeout: this.timeout,
      throwOnTimeout: callback6(this, value16, "f"),
      ...value28,
    };
    return new Promise((resolve, reject) => {
      callback6(this, value11, "f").enqueue(async () => {
        var signal2,
          callback6Result,
          callback6Result2,
          promise,
          number,
          options;
        callback5(
          this,
          value13,
          ((callback6Result = callback6(this, value13, "f")),
          ++callback6Result),
          "f",
        );
        callback5(
          this,
          value5,
          ((callback6Result2 = callback6(this, value5, "f")),
          ++callback6Result2),
          "f",
        );
        try {
          let value30, value31;
          if (null == (signal2 = value28.signal) ? void 0 : signal2.aborted)
            throw new value35("The task was aborted.");
          let value33 = callback4({
            signal: value28.signal,
          });
          if (value28.timeout) {
            promise = Promise.resolve(value33);
            number = value28.timeout;
            (value31 = new Promise((resolve2, reject2) => {
              if ("number" != typeof number || 1 !== Math.sign(number))
                throw TypeError(
                  `Expected \`milliseconds\` to be a positive number, got \`${number}\``,
                );
              if (1 / 0 === number) return void resolve2(promise);
              if (
                (options = {
                  customTimers: {
                    setTimeout,
                    clearTimeout,
                  },
                  ...options,
                }).signal
              ) {
                let { signal } = options;
                signal.aborted && reject2(callback2(signal));
                signal.addEventListener("abort", () => {
                  reject2(callback2(signal));
                });
              }
              value30 = options.customTimers.setTimeout.call(
                void 0,
                () => {
                  let value272 = new value27(
                    `Promise timed out after ${number} milliseconds`,
                  );
                  "function" == typeof promise.cancel && promise.cancel();
                  reject2(value272);
                },
                number,
              );
              (async () => {
                try {
                  resolve2(await promise);
                } catch (error) {
                  reject2(error);
                } finally {
                  options.customTimers.clearTimeout.call(void 0, value30);
                }
              })();
            })).clear = () => {
              clearTimeout(value30);
              value30 = void 0;
            };
            value33 = value31;
          }
          value28.signal &&
            (value33 = Promise.race([
              value33,
              callback6(this, value2, "m", value25).call(this, value28.signal),
            ]));
          let value34 = await value33;
          resolve(value34);
          this.emit("completed", value34);
        } catch (error) {
          if (error instanceof value27 && !value28.throwOnTimeout)
            return void resolve();
          reject(error);
          this.emit("error", error);
        } finally {
          callback6(this, value2, "m", value18).call(this);
        }
      }, value28);
      this.emit("add");
      callback6(this, value2, "m", value21).call(this);
    });
  }
  async addAll(items, value28) {
    return Promise.all(items.map(async (item) => this.add(item, value28)));
  }
  start() {
    if (callback6(this, value15, "f")) {
      callback5(this, value15, false, "f");
      callback6(this, value2, "m", value24).call(this);
    }
    return this;
  }
  pause() {
    callback5(this, value15, true, "f");
  }
  clear() {
    callback5(this, value11, new (callback6(this, value12, "f"))(), "f");
  }
  async onEmpty() {
    0 !== callback6(this, value11, "f").size &&
      (await callback6(this, value2, "m", value26).call(this, "empty"));
  }
  async onSizeLessThan(value28) {
    callback6(this, value11, "f").size < value28 ||
      (await callback6(this, value2, "m", value26).call(
        this,
        "next",
        () => callback6(this, value11, "f").size < value28,
      ));
  }
  async onIdle() {
    (0 !== callback6(this, value13, "f") ||
      0 !== callback6(this, value11, "f").size) &&
      (await callback6(this, value2, "m", value26).call(this, "idle"));
  }
  get size() {
    return callback6(this, value11, "f").size;
  }
  sizeBy(value28) {
    return callback6(this, value11, "f").filter(value28).length;
  }
  get pending() {
    return callback6(this, value13, "f");
  }
  get isPaused() {
    return callback6(this, value15, "f");
  }
}
value3 = new WeakMap();
value4 = new WeakMap();
value5 = new WeakMap();
value6 = new WeakMap();
value7 = new WeakMap();
value8 = new WeakMap();
value9 = new WeakMap();
value10 = new WeakMap();
value11 = new WeakMap();
value12 = new WeakMap();
value13 = new WeakMap();
value14 = new WeakMap();
value15 = new WeakMap();
value16 = new WeakMap();
value2 = new WeakSet();
_ = function () {
  return (
    callback6(this, value4, "f") ||
    callback6(this, value5, "f") < callback6(this, value6, "f")
  );
};
value17 = function () {
  return callback6(this, value13, "f") < callback6(this, value14, "f");
};
value18 = function () {
  var callback6Result;
  callback5(
    this,
    value13,
    ((callback6Result = callback6(this, value13, "f")), --callback6Result),
    "f",
  );
  callback6(this, value2, "m", value21).call(this);
  this.emit("next");
};
value19 = function () {
  callback6(this, value2, "m", value23).call(this);
  callback6(this, value2, "m", value22).call(this);
  callback5(this, value10, void 0, "f");
};
value20 = function () {
  let now = Date.now();
  if (void 0 === callback6(this, value9, "f")) {
    let amount = callback6(this, value8, "f") - now;
    if (!(amount < 0)) {
      void 0 === callback6(this, value10, "f") &&
        callback5(
          this,
          value10,
          setTimeout(() => {
            callback6(this, value2, "m", value19).call(this);
          }, amount),
          "f",
        );
      return true;
    }
    callback5(
      this,
      value5,
      callback6(this, value3, "f") ? callback6(this, value13, "f") : 0,
      "f",
    );
  }
  return false;
};
value21 = function () {
  if (0 === callback6(this, value11, "f").size) {
    callback6(this, value9, "f") && clearInterval(callback6(this, value9, "f"));
    callback5(this, value9, void 0, "f");
    this.emit("empty");
    0 === callback6(this, value13, "f") && this.emit("idle");
    return false;
  }
  if (!callback6(this, value15, "f")) {
    let isMissing = !callback6(this, value2, "a", value20);
    if (
      callback6(this, value2, "a", _) &&
      callback6(this, value2, "a", value17)
    ) {
      let callback4 = callback6(this, value11, "f").dequeue();
      return (
        !!callback4 &&
        (this.emit("active"),
        callback4(),
        isMissing && callback6(this, value2, "m", value22).call(this),
        true)
      );
    }
  }
  return false;
};
value22 = function () {
  if (
    !(callback6(this, value4, "f") || void 0 !== callback6(this, value9, "f"))
  ) {
    callback5(
      this,
      value9,
      setInterval(
        () => {
          callback6(this, value2, "m", value23).call(this);
        },
        callback6(this, value7, "f"),
      ),
      "f",
    );
    callback5(this, value8, Date.now() + callback6(this, value7, "f"), "f");
  }
};
value23 = function () {
  if (
    0 === callback6(this, value5, "f") &&
    0 === callback6(this, value13, "f") &&
    callback6(this, value9, "f")
  ) {
    clearInterval(callback6(this, value9, "f"));
    callback5(this, value9, void 0, "f");
  }
  callback5(
    this,
    value5,
    callback6(this, value3, "f") ? callback6(this, value13, "f") : 0,
    "f",
  );
  callback6(this, value2, "m", value24).call(this);
};
value24 = function () {
  for (; callback6(this, value2, "m", value21).call(this); );
};
value25 = async function (element) {
  return new Promise((resolve, reject) => {
    element.addEventListener(
      "abort",
      () => {
        reject(new value35("The task was aborted."));
      },
      {
        once: true,
      },
    );
  });
};
value26 = async function (value28, callback4) {
  return new Promise((resolve) => {
    let helper = () => {
      if (!callback4 || callback4()) {
        this.off(value28, helper);
        resolve();
      }
    };
    this.on(value28, helper);
  });
};
export { AsyncPriorityQueue };
