import * as React from "react";
var defineProperty = Object.defineProperty,
  callback = (value, value2, value3) => {
    let text;
    return (text = typeof value2 != "symbol" ? value2 + "" : value2) in value
      ? defineProperty(value, text, {
          enumerable: true,
          configurable: true,
          writable: true,
          value: value3,
        })
      : (value[text] = value3);
  },
  map = new Map(),
  weakMap = new WeakMap(),
  number = 0,
  value4 = undefined;
function callback2(value, callback3, value2 = {}, fallbackInView = value4) {
  if (
    window.IntersectionObserver === undefined &&
    fallbackInView !== undefined
  ) {
    let rect = value.getBoundingClientRect();
    callback3(fallbackInView, {
      isIntersecting: fallbackInView,
      target: value,
      intersectionRatio:
        typeof value2.threshold == "number" ? value2.threshold : 0,
      time: 0,
      boundingClientRect: rect,
      intersectionRect: rect,
      rootBounds: rect,
    });
    return () => {};
  }
  let {
      id: id,
      observer,
      elements,
    } = (function (record) {
      let value3 = Object.keys(record)
          .sort()
          .filter((item) => record[item] !== undefined)
          .map((item) => {
            var root;
            return `${item}_${item === "root" ? (!(root = record.root) ? "0" : (weakMap.has(root) || ((number += 1), weakMap.set(root, number.toString())), weakMap.get(root))) : record[item]}`;
          })
          .toString(),
        value5 = map.get(value3);
      if (!value5) {
        let items,
          map2 = new Map(),
          intersectionObserver = new IntersectionObserver((items2) => {
            items2.forEach((item) => {
              var items3;
              let isIntersecting =
                item.isIntersecting &&
                items.some((item2) => item.intersectionRatio >= item2);
              record.trackVisibility &&
                item.isVisible === undefined &&
                (item.isVisible = isIntersecting);
              (items3 = map2.get(item.target)) == null ||
                items3.forEach((item2) => {
                  item2(isIntersecting, item);
                });
            });
          }, record);
        items =
          intersectionObserver.thresholds ||
          (Array.isArray(record.threshold)
            ? record.threshold
            : [record.threshold || 0]);
        value5 = {
          id: value3,
          observer: intersectionObserver,
          elements: map2,
        };
        map.set(value3, value5);
      }
      return value5;
    })(value2),
    items4 = elements.get(value) || [];
  elements.has(value) || elements.set(value, items4);
  items4.push(callback3);
  observer.observe(value);
  return function () {
    items4.splice(items4.indexOf(callback3), 1);
    if (items4.length === 0) {
      elements.delete(value);
      observer.unobserve(value);
    }
    if (elements.size === 0) {
      observer.disconnect();
      map.delete(id);
    }
  };
}
var InView = class extends React.Component {
  constructor(value) {
    super(value);
    callback(this, "node", null);
    callback(this, "_unobserveCb", null);
    callback(this, "handleNode", (value2) => {
      if (this.node) {
        this.unobserve();
        value2 ||
          this.props.triggerOnce ||
          this.props.skip ||
          this.setState({
            inView: !!this.props.initialInView,
            entry: undefined,
          });
      }
      this.node = value2 || null;
      this.observeNode();
    });
    callback(this, "handleChange", (value2, value3) => {
      value2 && this.props.triggerOnce && this.unobserve();
      typeof this.props.children == "function" &&
        this.setState({
          inView: value2,
          entry: value3,
        });
      this.props.onChange && this.props.onChange(value2, value3);
    });
    this.state = {
      inView: !!value.initialInView,
      entry: undefined,
    };
  }
  componentDidMount() {
    this.unobserve();
    this.observeNode();
  }
  componentDidUpdate(value) {
    if (
      value.rootMargin !== this.props.rootMargin ||
      value.root !== this.props.root ||
      value.threshold !== this.props.threshold ||
      value.skip !== this.props.skip ||
      value.trackVisibility !== this.props.trackVisibility ||
      value.delay !== this.props.delay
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
    this._unobserveCb = callback2(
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
    if (typeof children == "function") {
      let { inView, entry } = this.state;
      return children({
        inView,
        entry,
        ref: this.handleNode,
      });
    }
    let {
      as: as2,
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
      ...value
    } = this.props;
    return React.createElement(
      as2 || "div",
      {
        ref: this.handleNode,
        ...value,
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
  var entry;
  let [state, setState] = React.useState(null),
    ref = React.useRef(onChange),
    [record, setRecord] = React.useState({
      inView: !!initialInView,
      entry: undefined,
    });
  ref.current = onChange;
  React.useEffect(() => {
    let callback3;
    if (!skip && state) {
      callback3 = callback2(
        state,
        (value, value2) => {
          setRecord({
            inView: value,
            entry: value2,
          });
          ref.current && ref.current(value, value2);
          if (value2.isIntersecting && triggerOnce && callback3) {
            callback3();
            callback3 = undefined;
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
        callback3 && callback3();
      };
    }
  }, [
    Array.isArray(threshold) ? threshold.toString() : threshold,
    state,
    root,
    rootMargin,
    triggerOnce,
    skip,
    trackVisibility,
    fallbackInView,
    delay,
  ]);
  let target = (entry = record.entry) == null ? undefined : entry.target,
    ref2 = React.useRef(undefined);
  if (!(state || !target || triggerOnce || skip || ref2.current === target)) {
    ref2.current = target;
    setRecord({
      inView: !!initialInView,
      entry: undefined,
    });
  }
  let items = [setState, record.inView, record.entry];
  items.ref = items[0];
  items.inView = items[1];
  items.entry = items[2];
  return items;
}
export { useInView, InView };
