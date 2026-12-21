import * as React from "react";
var defineProperty = Object.defineProperty,
  i = (e, t, i) => {
    let o;
    return (o = "symbol" != typeof t ? t + "" : t) in e
      ? defineProperty(e, o, {
          enumerable: true,
          configurable: true,
          writable: true,
          value: i,
        })
      : (e[o] = i);
  },
  o = new Map(),
  s = new WeakMap(),
  l = 0,
  r = void 0;
function a(e, t, n = {}, i = r) {
  if (void 0 === window.IntersectionObserver && void 0 !== i) {
    let o = e.getBoundingClientRect();
    t(i, {
      isIntersecting: i,
      target: e,
      intersectionRatio: "number" == typeof n.threshold ? n.threshold : 0,
      time: 0,
      boundingClientRect: o,
      intersectionRect: o,
      rootBounds: o,
    });
    return () => {};
  }
  let {
      id: u,
      observer,
      elements,
    } = (function (e) {
      let t = Object.keys(e)
          .sort()
          .filter((t) => void 0 !== e[t])
          .map((t) => {
            var n;
            return `${t}_${"root" === t ? (!(n = e.root) ? "0" : (s.has(n) || ((l += 1), s.set(n, l.toString())), s.get(n))) : e[t]}`;
          })
          .toString(),
        n = o.get(t);
      if (!n) {
        let i,
          s = new Map(),
          l = new IntersectionObserver((t) => {
            t.forEach((t) => {
              var n;
              let o =
                t.isIntersecting && i.some((e) => t.intersectionRatio >= e);
              e.trackVisibility && void 0 === t.isVisible && (t.isVisible = o);
              null == (n = s.get(t.target)) ||
                n.forEach((e) => {
                  e(o, t);
                });
            });
          }, e);
        i =
          l.thresholds ||
          (Array.isArray(e.threshold) ? e.threshold : [e.threshold || 0]);
        n = {
          id: t,
          observer: l,
          elements: s,
        };
        o.set(t, n);
      }
      return n;
    })(n),
    p = elements.get(e) || [];
  elements.has(e) || elements.set(e, p);
  p.push(t);
  observer.observe(e);
  return function () {
    p.splice(p.indexOf(t), 1);
    if (0 === p.length) {
      elements.delete(e);
      observer.unobserve(e);
    }
    if (0 === elements.size) {
      observer.disconnect();
      o.delete(u);
    }
  };
}
var InView = class extends React.Component {
  constructor(e) {
    super(e);
    i(this, "node", null);
    i(this, "_unobserveCb", null);
    i(this, "handleNode", (e) => {
      if (this.node) {
        this.unobserve();
        e ||
          this.props.triggerOnce ||
          this.props.skip ||
          this.setState({
            inView: !!this.props.initialInView,
            entry: void 0,
          });
      }
      this.node = e || null;
      this.observeNode();
    });
    i(this, "handleChange", (e, t) => {
      e && this.props.triggerOnce && this.unobserve();
      "function" == typeof this.props.children &&
        this.setState({
          inView: e,
          entry: t,
        });
      this.props.onChange && this.props.onChange(e, t);
    });
    this.state = {
      inView: !!e.initialInView,
      entry: void 0,
    };
  }
  componentDidMount() {
    this.unobserve();
    this.observeNode();
  }
  componentDidUpdate(e) {
    if (
      e.rootMargin !== this.props.rootMargin ||
      e.root !== this.props.root ||
      e.threshold !== this.props.threshold ||
      e.skip !== this.props.skip ||
      e.trackVisibility !== this.props.trackVisibility ||
      e.delay !== this.props.delay
    ) {
      this.unobserve();
      this.observeNode();
    }
  }
  componentWillUnmount() {
    this.unobserve();
  }
  observeNode() {
    if (!this.node || this.props.skip) return;
    let {
      threshold,
      root,
      rootMargin,
      trackVisibility,
      delay,
      fallbackInView,
    } = this.props;
    this._unobserveCb = a(
      this.node,
      this.handleChange,
      {
        threshold,
        root,
        rootMargin,
        trackVisibility,
        delay,
      },
      fallbackInView,
    );
  }
  unobserve() {
    if (this._unobserveCb) {
      this._unobserveCb();
      this._unobserveCb = null;
    }
  }
  render() {
    let { children } = this.props;
    if ("function" == typeof children) {
      let { inView, entry } = this.state;
      return children({
        inView,
        entry,
        ref: this.handleNode,
      });
    }
    let {
      as: n,
      triggerOnce,
      threshold,
      root,
      rootMargin,
      onChange,
      skip,
      trackVisibility,
      delay,
      initialInView,
      fallbackInView,
      ...h
    } = this.props;
    return React.createElement(
      n || "div",
      {
        ref: this.handleNode,
        ...h,
      },
      children,
    );
  }
};
function useInView({
  threshold,
  delay,
  trackVisibility,
  rootMargin,
  root,
  triggerOnce,
  skip,
  initialInView,
  fallbackInView,
  onChange,
} = {}) {
  var p;
  let [h, f] = React.useState(null),
    m = React.useRef(onChange),
    [v, g] = React.useState({
      inView: !!initialInView,
      entry: void 0,
    });
  m.current = onChange;
  React.useEffect(() => {
    let t;
    if (!skip && h) {
      t = a(
        h,
        (e, n) => {
          g({
            inView: e,
            entry: n,
          });
          m.current && m.current(e, n);
          if (n.isIntersecting && triggerOnce && t) {
            t();
            t = void 0;
          }
        },
        {
          root,
          rootMargin,
          threshold,
          trackVisibility,
          delay,
        },
        fallbackInView,
      );
      return () => {
        t && t();
      };
    }
  }, [
    Array.isArray(threshold) ? threshold.toString() : threshold,
    h,
    root,
    rootMargin,
    triggerOnce,
    skip,
    trackVisibility,
    fallbackInView,
    delay,
  ]);
  let b = null == (p = v.entry) ? void 0 : p.target,
    x = React.useRef(void 0);
  if (!(h || !b || triggerOnce || skip || x.current === b)) {
    x.current = b;
    g({
      inView: !!initialInView,
      entry: void 0,
    });
  }
  let O = [f, v.inView, v.entry];
  O.ref = O[0];
  O.inView = O[1];
  O.entry = O[2];
  return O;
}
export { useInView, InView };
