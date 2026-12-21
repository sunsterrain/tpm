import { EventEmitterAdapterApi as EventEmitterAdapterApiImport } from "./EventEmitterAdapter.jsx";
import * as Eventemitter3Package from "eventemitter3";
const Eventemitter3Import = Eventemitter3Package;
EventEmitterAdapterApiImport;
var t;
var r;
var i;
var n;
var s;
var o;
var a;
var u;
var l;
var c;
var d;
var f;
var h;
var p;
var m;
var y;
var _;
var v;
var g;
var w;
var b;
var S;
var C;
var T;
var E;
var P;
var k;
var Eventemitter3 = Eventemitter3Import;
var Eventemitter3 = Eventemitter3;
class O extends Error {
  constructor(e) {
    super(e);
    this.name = "TimeoutError";
  }
}
class j extends Error {
  constructor(e) {
    super();
    this.name = "AbortError";
    this.message = e;
  }
}
let x = (e) =>
  void 0 === globalThis.DOMException ? new j(e) : new DOMException(e);
let R = (e) => {
  let t = void 0 === e.reason ? x("This operation was aborted.") : e.reason;
  return t instanceof Error ? t : x(t);
};
var z = function (e, t, r, i) {
  if ("a" === r && !i)
    throw TypeError("Private accessor was defined without a getter");
  if ("function" == typeof t ? e !== t || !i : !t.has(e))
    throw TypeError(
      "Cannot read private member from an object whose class did not declare it",
    );
  return "m" === r ? i : "a" === r ? i.call(e) : i ? i.value : t.get(e);
};
t = new WeakMap();
let F = class {
  constructor() {
    t.set(this, []);
  }
  enqueue(e, r) {
    let i = {
      priority: (r = {
        priority: 0,
        ...r,
      }).priority,
      run: e,
    };
    if (this.size && z(this, t, "f")[this.size - 1].priority >= r.priority)
      return void z(this, t, "f").push(i);
    let n = (function (e, t, r) {
      let i = 0,
        n = e.length;
      for (; n > 0; ) {
        let s = Math.trunc(n / 2),
          o = i + s;
        if (0 >= r(e[o], t)) {
          i = ++o;
          n -= s + 1;
        } else n = s;
      }
      return i;
    })(z(this, t, "f"), i, (e, t) => t.priority - e.priority);
    z(this, t, "f").splice(n, 0, i);
  }
  dequeue() {
    let e = z(this, t, "f").shift();
    return null == e ? void 0 : e.run;
  }
  filter(e) {
    return z(this, t, "f")
      .filter((t) => t.priority === e.priority)
      .map((e) => e.run);
  }
  get size() {
    return z(this, t, "f").length;
  }
};
var A = function (e, t, r, i, n) {
  if ("m" === i) throw TypeError("Private method is not writable");
  if ("a" === i && !n)
    throw TypeError("Private accessor was defined without a setter");
  if ("function" == typeof t ? e !== t || !n : !t.has(e))
    throw TypeError(
      "Cannot write private member to an object whose class did not declare it",
    );
  "a" === i ? n.call(e, r) : n ? (n.value = r) : t.set(e, r);
  return r;
};
var L = function (e, t, r, i) {
  if ("a" === r && !i)
    throw TypeError("Private accessor was defined without a getter");
  if ("function" == typeof t ? e !== t || !i : !t.has(e))
    throw TypeError(
      "Cannot read private member from an object whose class did not declare it",
    );
  return "m" === r ? i : "a" === r ? i.call(e) : i ? i.value : t.get(e);
};
class I extends Error {}
class AsyncPriorityQueue extends Eventemitter3.default {
  constructor(e) {
    var t, _, v, g;
    super();
    r.add(this);
    i.set(this, void 0);
    n.set(this, void 0);
    s.set(this, 0);
    o.set(this, void 0);
    a.set(this, void 0);
    u.set(this, 0);
    l.set(this, void 0);
    c.set(this, void 0);
    d.set(this, void 0);
    f.set(this, void 0);
    h.set(this, 0);
    p.set(this, void 0);
    m.set(this, void 0);
    y.set(this, void 0);
    Object.defineProperty(this, "timeout", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0,
    });
    if (
      !(
        "number" ==
          typeof (e = {
            carryoverConcurrencyCount: false,
            intervalCap: 1 / 0,
            interval: 0,
            concurrency: 1 / 0,
            autoStart: true,
            queueClass: F,
            ...e,
          }).intervalCap && e.intervalCap >= 1
      )
    )
      throw TypeError(
        `Expected \`intervalCap\` to be a number from 1 and up, got \`${null != (_ = null == (t = e.intervalCap) ? void 0 : t.toString()) ? _ : ""}\` (${typeof e.intervalCap})`,
      );
    if (
      void 0 === e.interval ||
      !(Number.isFinite(e.interval) && e.interval >= 0)
    )
      throw TypeError(
        `Expected \`interval\` to be a finite number >= 0, got \`${null != (g = null == (v = e.interval) ? void 0 : v.toString()) ? g : ""}\` (${typeof e.interval})`,
      );
    A(this, i, e.carryoverConcurrencyCount, "f");
    A(this, n, 1 / 0 === e.intervalCap || 0 === e.interval, "f");
    A(this, o, e.intervalCap, "f");
    A(this, a, e.interval, "f");
    A(this, d, new e.queueClass(), "f");
    A(this, f, e.queueClass, "f");
    this.concurrency = e.concurrency;
    this.timeout = e.timeout;
    A(this, y, true === e.throwOnTimeout, "f");
    A(this, m, false === e.autoStart, "f");
  }
  get concurrency() {
    return L(this, p, "f");
  }
  set concurrency(e) {
    if (!("number" == typeof e && e >= 1))
      throw TypeError(
        `Expected \`concurrency\` to be a number from 1 and up, got \`${e}\` (${typeof e})`,
      );
    A(this, p, e, "f");
    L(this, r, "m", E).call(this);
  }
  async add(e, t = {}) {
    t = {
      timeout: this.timeout,
      throwOnTimeout: L(this, y, "f"),
      ...t,
    };
    return new Promise((i, n) => {
      L(this, d, "f").enqueue(async () => {
        var o, a, u, l, c, d;
        A(this, h, ((a = L(this, h, "f")), ++a), "f");
        A(this, s, ((u = L(this, s, "f")), ++u), "f");
        try {
          let n, s;
          if (null == (o = t.signal) ? void 0 : o.aborted)
            throw new I("The task was aborted.");
          let a = e({
            signal: t.signal,
          });
          if (t.timeout) {
            l = Promise.resolve(a);
            c = t.timeout;
            (s = new Promise((e, t) => {
              if ("number" != typeof c || 1 !== Math.sign(c))
                throw TypeError(
                  `Expected \`milliseconds\` to be a positive number, got \`${c}\``,
                );
              if (1 / 0 === c) return void e(l);
              if (
                (d = {
                  customTimers: {
                    setTimeout,
                    clearTimeout,
                  },
                  ...d,
                }).signal
              ) {
                let { signal } = d;
                signal.aborted && t(R(signal));
                signal.addEventListener("abort", () => {
                  t(R(signal));
                });
              }
              n = d.customTimers.setTimeout.call(
                void 0,
                () => {
                  let e = new O(`Promise timed out after ${c} milliseconds`);
                  "function" == typeof l.cancel && l.cancel();
                  t(e);
                },
                c,
              );
              (async () => {
                try {
                  e(await l);
                } catch (error) {
                  t(error);
                } finally {
                  d.customTimers.clearTimeout.call(void 0, n);
                }
              })();
            })).clear = () => {
              clearTimeout(n);
              n = void 0;
            };
            a = s;
          }
          t.signal &&
            (a = Promise.race([a, L(this, r, "m", P).call(this, t.signal)]));
          let u = await a;
          i(u);
          this.emit("completed", u);
        } catch (error) {
          if (error instanceof O && !t.throwOnTimeout) return void i();
          n(error);
          this.emit("error", error);
        } finally {
          L(this, r, "m", g).call(this);
        }
      }, t);
      this.emit("add");
      L(this, r, "m", S).call(this);
    });
  }
  async addAll(e, t) {
    return Promise.all(e.map(async (e) => this.add(e, t)));
  }
  start() {
    if (L(this, m, "f")) {
      A(this, m, false, "f");
      L(this, r, "m", E).call(this);
    }
    return this;
  }
  pause() {
    A(this, m, true, "f");
  }
  clear() {
    A(this, d, new (L(this, f, "f"))(), "f");
  }
  async onEmpty() {
    0 !== L(this, d, "f").size &&
      (await L(this, r, "m", k).call(this, "empty"));
  }
  async onSizeLessThan(e) {
    L(this, d, "f").size < e ||
      (await L(this, r, "m", k).call(
        this,
        "next",
        () => L(this, d, "f").size < e,
      ));
  }
  async onIdle() {
    (0 !== L(this, h, "f") || 0 !== L(this, d, "f").size) &&
      (await L(this, r, "m", k).call(this, "idle"));
  }
  get size() {
    return L(this, d, "f").size;
  }
  sizeBy(e) {
    return L(this, d, "f").filter(e).length;
  }
  get pending() {
    return L(this, h, "f");
  }
  get isPaused() {
    return L(this, m, "f");
  }
}
i = new WeakMap();
n = new WeakMap();
s = new WeakMap();
o = new WeakMap();
a = new WeakMap();
u = new WeakMap();
l = new WeakMap();
c = new WeakMap();
d = new WeakMap();
f = new WeakMap();
h = new WeakMap();
p = new WeakMap();
m = new WeakMap();
y = new WeakMap();
r = new WeakSet();
_ = function () {
  return L(this, n, "f") || L(this, s, "f") < L(this, o, "f");
};
v = function () {
  return L(this, h, "f") < L(this, p, "f");
};
g = function () {
  var e;
  A(this, h, ((e = L(this, h, "f")), --e), "f");
  L(this, r, "m", S).call(this);
  this.emit("next");
};
w = function () {
  L(this, r, "m", T).call(this);
  L(this, r, "m", C).call(this);
  A(this, c, void 0, "f");
};
b = function () {
  let e = Date.now();
  if (void 0 === L(this, l, "f")) {
    let t = L(this, u, "f") - e;
    if (!(t < 0)) {
      void 0 === L(this, c, "f") &&
        A(
          this,
          c,
          setTimeout(() => {
            L(this, r, "m", w).call(this);
          }, t),
          "f",
        );
      return true;
    }
    A(this, s, L(this, i, "f") ? L(this, h, "f") : 0, "f");
  }
  return false;
};
S = function () {
  if (0 === L(this, d, "f").size) {
    L(this, l, "f") && clearInterval(L(this, l, "f"));
    A(this, l, void 0, "f");
    this.emit("empty");
    0 === L(this, h, "f") && this.emit("idle");
    return false;
  }
  if (!L(this, m, "f")) {
    let e = !L(this, r, "a", b);
    if (L(this, r, "a", _) && L(this, r, "a", v)) {
      let t = L(this, d, "f").dequeue();
      return (
        !!t &&
        (this.emit("active"), t(), e && L(this, r, "m", C).call(this), true)
      );
    }
  }
  return false;
};
C = function () {
  if (!(L(this, n, "f") || void 0 !== L(this, l, "f"))) {
    A(
      this,
      l,
      setInterval(
        () => {
          L(this, r, "m", T).call(this);
        },
        L(this, a, "f"),
      ),
      "f",
    );
    A(this, u, Date.now() + L(this, a, "f"), "f");
  }
};
T = function () {
  if (0 === L(this, s, "f") && 0 === L(this, h, "f") && L(this, l, "f")) {
    clearInterval(L(this, l, "f"));
    A(this, l, void 0, "f");
  }
  A(this, s, L(this, i, "f") ? L(this, h, "f") : 0, "f");
  L(this, r, "m", E).call(this);
};
E = function () {
  for (; L(this, r, "m", S).call(this); );
};
P = async function (e) {
  return new Promise((t, r) => {
    e.addEventListener(
      "abort",
      () => {
        r(new I("The task was aborted."));
      },
      {
        once: true,
      },
    );
  });
};
k = async function (e, t) {
  return new Promise((r) => {
    let i = () => {
      if (!t || t()) {
        this.off(e, i);
        r();
      }
    };
    this.on(e, i);
  });
};
export { AsyncPriorityQueue };
