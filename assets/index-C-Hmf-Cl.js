var Uf = (e) => {
  throw TypeError(e);
};
var zc = (e, t, r) => t.has(e) || Uf("Cannot " + r);
var A = (e, t, r) => (
    zc(e, t, "read from private field"), r ? r.call(e) : t.get(e)
  ),
  he = (e, t, r) =>
    t.has(e)
      ? Uf("Cannot add the same private member more than once")
      : t instanceof WeakSet
      ? t.add(e)
      : t.set(e, r),
  te = (e, t, r, n) => (
    zc(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r
  ),
  Ye = (e, t, r) => (zc(e, t, "access private method"), r);
var va = (e, t, r, n) => ({
  set _(s) {
    te(e, t, s, r);
  },
  get _() {
    return A(e, t, n);
  },
});
function wx(e, t) {
  for (var r = 0; r < t.length; r++) {
    const n = t[r];
    if (typeof n != "string" && !Array.isArray(n)) {
      for (const s in n)
        if (s !== "default" && !(s in e)) {
          const o = Object.getOwnPropertyDescriptor(n, s);
          o &&
            Object.defineProperty(
              e,
              s,
              o.get ? o : { enumerable: !0, get: () => n[s] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) n(s);
  new MutationObserver((s) => {
    for (const o of s)
      if (o.type === "childList")
        for (const i of o.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && n(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(s) {
    const o = {};
    return (
      s.integrity && (o.integrity = s.integrity),
      s.referrerPolicy && (o.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : s.crossOrigin === "anonymous"
        ? (o.credentials = "omit")
        : (o.credentials = "same-origin"),
      o
    );
  }
  function n(s) {
    if (s.ep) return;
    s.ep = !0;
    const o = r(s);
    fetch(s.href, o);
  }
})();
function Pg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Ng = { exports: {} },
  Zl = {},
  Ag = { exports: {} },
  oe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var sa = Symbol.for("react.element"),
  bx = Symbol.for("react.portal"),
  xx = Symbol.for("react.fragment"),
  Sx = Symbol.for("react.strict_mode"),
  _x = Symbol.for("react.profiler"),
  Ex = Symbol.for("react.provider"),
  kx = Symbol.for("react.context"),
  Cx = Symbol.for("react.forward_ref"),
  Tx = Symbol.for("react.suspense"),
  Rx = Symbol.for("react.memo"),
  Px = Symbol.for("react.lazy"),
  Ff = Symbol.iterator;
function Nx(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Ff && e[Ff]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var jg = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Og = Object.assign,
  Ig = {};
function Ro(e, t, r) {
  (this.props = e),
    (this.context = t),
    (this.refs = Ig),
    (this.updater = r || jg);
}
Ro.prototype.isReactComponent = {};
Ro.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Ro.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Lg() {}
Lg.prototype = Ro.prototype;
function uh(e, t, r) {
  (this.props = e),
    (this.context = t),
    (this.refs = Ig),
    (this.updater = r || jg);
}
var dh = (uh.prototype = new Lg());
dh.constructor = uh;
Og(dh, Ro.prototype);
dh.isPureReactComponent = !0;
var Bf = Array.isArray,
  Dg = Object.prototype.hasOwnProperty,
  hh = { current: null },
  $g = { key: !0, ref: !0, __self: !0, __source: !0 };
function Mg(e, t, r) {
  var n,
    s = {},
    o = null,
    i = null;
  if (t != null)
    for (n in (t.ref !== void 0 && (i = t.ref),
    t.key !== void 0 && (o = "" + t.key),
    t))
      Dg.call(t, n) && !$g.hasOwnProperty(n) && (s[n] = t[n]);
  var a = arguments.length - 2;
  if (a === 1) s.children = r;
  else if (1 < a) {
    for (var l = Array(a), c = 0; c < a; c++) l[c] = arguments[c + 2];
    s.children = l;
  }
  if (e && e.defaultProps)
    for (n in ((a = e.defaultProps), a)) s[n] === void 0 && (s[n] = a[n]);
  return {
    $$typeof: sa,
    type: e,
    key: o,
    ref: i,
    props: s,
    _owner: hh.current,
  };
}
function Ax(e, t) {
  return {
    $$typeof: sa,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function fh(e) {
  return typeof e == "object" && e !== null && e.$$typeof === sa;
}
function jx(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (r) {
      return t[r];
    })
  );
}
var zf = /\/+/g;
function Hc(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? jx("" + e.key)
    : t.toString(36);
}
function Ya(e, t, r, n, s) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (o) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case sa:
          case bx:
            i = !0;
        }
    }
  if (i)
    return (
      (i = e),
      (s = s(i)),
      (e = n === "" ? "." + Hc(i, 0) : n),
      Bf(s)
        ? ((r = ""),
          e != null && (r = e.replace(zf, "$&/") + "/"),
          Ya(s, t, r, "", function (c) {
            return c;
          }))
        : s != null &&
          (fh(s) &&
            (s = Ax(
              s,
              r +
                (!s.key || (i && i.key === s.key)
                  ? ""
                  : ("" + s.key).replace(zf, "$&/") + "/") +
                e
            )),
          t.push(s)),
      1
    );
  if (((i = 0), (n = n === "" ? "." : n + ":"), Bf(e)))
    for (var a = 0; a < e.length; a++) {
      o = e[a];
      var l = n + Hc(o, a);
      i += Ya(o, t, r, l, s);
    }
  else if (((l = Nx(e)), typeof l == "function"))
    for (e = l.call(e), a = 0; !(o = e.next()).done; )
      (o = o.value), (l = n + Hc(o, a++)), (i += Ya(o, t, r, l, s));
  else if (o === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return i;
}
function ya(e, t, r) {
  if (e == null) return e;
  var n = [],
    s = 0;
  return (
    Ya(e, n, "", "", function (o) {
      return t.call(r, o, s++);
    }),
    n
  );
}
function Ox(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (r) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = r));
        },
        function (r) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = r));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ht = { current: null },
  Xa = { transition: null },
  Ix = {
    ReactCurrentDispatcher: ht,
    ReactCurrentBatchConfig: Xa,
    ReactCurrentOwner: hh,
  };
function Ug() {
  throw Error("act(...) is not supported in production builds of React.");
}
oe.Children = {
  map: ya,
  forEach: function (e, t, r) {
    ya(
      e,
      function () {
        t.apply(this, arguments);
      },
      r
    );
  },
  count: function (e) {
    var t = 0;
    return (
      ya(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      ya(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!fh(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
oe.Component = Ro;
oe.Fragment = xx;
oe.Profiler = _x;
oe.PureComponent = uh;
oe.StrictMode = Sx;
oe.Suspense = Tx;
oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ix;
oe.act = Ug;
oe.cloneElement = function (e, t, r) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var n = Og({}, e.props),
    s = e.key,
    o = e.ref,
    i = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((o = t.ref), (i = hh.current)),
      t.key !== void 0 && (s = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (l in t)
      Dg.call(t, l) &&
        !$g.hasOwnProperty(l) &&
        (n[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l]);
  }
  var l = arguments.length - 2;
  if (l === 1) n.children = r;
  else if (1 < l) {
    a = Array(l);
    for (var c = 0; c < l; c++) a[c] = arguments[c + 2];
    n.children = a;
  }
  return { $$typeof: sa, type: e.type, key: s, ref: o, props: n, _owner: i };
};
oe.createContext = function (e) {
  return (
    (e = {
      $$typeof: kx,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Ex, _context: e }),
    (e.Consumer = e)
  );
};
oe.createElement = Mg;
oe.createFactory = function (e) {
  var t = Mg.bind(null, e);
  return (t.type = e), t;
};
oe.createRef = function () {
  return { current: null };
};
oe.forwardRef = function (e) {
  return { $$typeof: Cx, render: e };
};
oe.isValidElement = fh;
oe.lazy = function (e) {
  return { $$typeof: Px, _payload: { _status: -1, _result: e }, _init: Ox };
};
oe.memo = function (e, t) {
  return { $$typeof: Rx, type: e, compare: t === void 0 ? null : t };
};
oe.startTransition = function (e) {
  var t = Xa.transition;
  Xa.transition = {};
  try {
    e();
  } finally {
    Xa.transition = t;
  }
};
oe.unstable_act = Ug;
oe.useCallback = function (e, t) {
  return ht.current.useCallback(e, t);
};
oe.useContext = function (e) {
  return ht.current.useContext(e);
};
oe.useDebugValue = function () {};
oe.useDeferredValue = function (e) {
  return ht.current.useDeferredValue(e);
};
oe.useEffect = function (e, t) {
  return ht.current.useEffect(e, t);
};
oe.useId = function () {
  return ht.current.useId();
};
oe.useImperativeHandle = function (e, t, r) {
  return ht.current.useImperativeHandle(e, t, r);
};
oe.useInsertionEffect = function (e, t) {
  return ht.current.useInsertionEffect(e, t);
};
oe.useLayoutEffect = function (e, t) {
  return ht.current.useLayoutEffect(e, t);
};
oe.useMemo = function (e, t) {
  return ht.current.useMemo(e, t);
};
oe.useReducer = function (e, t, r) {
  return ht.current.useReducer(e, t, r);
};
oe.useRef = function (e) {
  return ht.current.useRef(e);
};
oe.useState = function (e) {
  return ht.current.useState(e);
};
oe.useSyncExternalStore = function (e, t, r) {
  return ht.current.useSyncExternalStore(e, t, r);
};
oe.useTransition = function () {
  return ht.current.useTransition();
};
oe.version = "18.3.1";
Ag.exports = oe;
var v = Ag.exports;
const D = Pg(v),
  ph = wx({ __proto__: null, default: D }, [v]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Lx = v,
  Dx = Symbol.for("react.element"),
  $x = Symbol.for("react.fragment"),
  Mx = Object.prototype.hasOwnProperty,
  Ux = Lx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Fx = { key: !0, ref: !0, __self: !0, __source: !0 };
function Fg(e, t, r) {
  var n,
    s = {},
    o = null,
    i = null;
  r !== void 0 && (o = "" + r),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (i = t.ref);
  for (n in t) Mx.call(t, n) && !Fx.hasOwnProperty(n) && (s[n] = t[n]);
  if (e && e.defaultProps)
    for (n in ((t = e.defaultProps), t)) s[n] === void 0 && (s[n] = t[n]);
  return {
    $$typeof: Dx,
    type: e,
    key: o,
    ref: i,
    props: s,
    _owner: Ux.current,
  };
}
Zl.Fragment = $x;
Zl.jsx = Fg;
Zl.jsxs = Fg;
Ng.exports = Zl;
var f = Ng.exports,
  Bg = { exports: {} },
  Dt = {},
  zg = { exports: {} },
  Hg = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(R, P) {
    var M = R.length;
    R.push(P);
    e: for (; 0 < M; ) {
      var G = (M - 1) >>> 1,
        W = R[G];
      if (0 < s(W, P)) (R[G] = P), (R[M] = W), (M = G);
      else break e;
    }
  }
  function r(R) {
    return R.length === 0 ? null : R[0];
  }
  function n(R) {
    if (R.length === 0) return null;
    var P = R[0],
      M = R.pop();
    if (M !== P) {
      R[0] = M;
      e: for (var G = 0, W = R.length, ee = W >>> 1; G < ee; ) {
        var Q = 2 * (G + 1) - 1,
          me = R[Q],
          be = Q + 1,
          F = R[be];
        if (0 > s(me, M))
          be < W && 0 > s(F, me)
            ? ((R[G] = F), (R[be] = M), (G = be))
            : ((R[G] = me), (R[Q] = M), (G = Q));
        else if (be < W && 0 > s(F, M)) (R[G] = F), (R[be] = M), (G = be);
        else break e;
      }
    }
    return P;
  }
  function s(R, P) {
    var M = R.sortIndex - P.sortIndex;
    return M !== 0 ? M : R.id - P.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function () {
      return o.now();
    };
  } else {
    var i = Date,
      a = i.now();
    e.unstable_now = function () {
      return i.now() - a;
    };
  }
  var l = [],
    c = [],
    u = 1,
    d = null,
    p = 3,
    h = !1,
    x = !1,
    m = !1,
    y = typeof setTimeout == "function" ? setTimeout : null,
    w = typeof clearTimeout == "function" ? clearTimeout : null,
    g = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function b(R) {
    for (var P = r(c); P !== null; ) {
      if (P.callback === null) n(c);
      else if (P.startTime <= R)
        n(c), (P.sortIndex = P.expirationTime), t(l, P);
      else break;
      P = r(c);
    }
  }
  function S(R) {
    if (((m = !1), b(R), !x))
      if (r(l) !== null) (x = !0), L(_);
      else {
        var P = r(c);
        P !== null && U(S, P.startTime - R);
      }
  }
  function _(R, P) {
    (x = !1), m && ((m = !1), w(C), (C = -1)), (h = !0);
    var M = p;
    try {
      for (
        b(P), d = r(l);
        d !== null && (!(d.expirationTime > P) || (R && !B()));

      ) {
        var G = d.callback;
        if (typeof G == "function") {
          (d.callback = null), (p = d.priorityLevel);
          var W = G(d.expirationTime <= P);
          (P = e.unstable_now()),
            typeof W == "function" ? (d.callback = W) : d === r(l) && n(l),
            b(P);
        } else n(l);
        d = r(l);
      }
      if (d !== null) var ee = !0;
      else {
        var Q = r(c);
        Q !== null && U(S, Q.startTime - P), (ee = !1);
      }
      return ee;
    } finally {
      (d = null), (p = M), (h = !1);
    }
  }
  var k = !1,
    E = null,
    C = -1,
    N = 5,
    j = -1;
  function B() {
    return !(e.unstable_now() - j < N);
  }
  function $() {
    if (E !== null) {
      var R = e.unstable_now();
      j = R;
      var P = !0;
      try {
        P = E(!0, R);
      } finally {
        P ? K() : ((k = !1), (E = null));
      }
    } else k = !1;
  }
  var K;
  if (typeof g == "function")
    K = function () {
      g($);
    };
  else if (typeof MessageChannel < "u") {
    var I = new MessageChannel(),
      z = I.port2;
    (I.port1.onmessage = $),
      (K = function () {
        z.postMessage(null);
      });
  } else
    K = function () {
      y($, 0);
    };
  function L(R) {
    (E = R), k || ((k = !0), K());
  }
  function U(R, P) {
    C = y(function () {
      R(e.unstable_now());
    }, P);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (R) {
      R.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      x || h || ((x = !0), L(_));
    }),
    (e.unstable_forceFrameRate = function (R) {
      0 > R || 125 < R
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (N = 0 < R ? Math.floor(1e3 / R) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return p;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return r(l);
    }),
    (e.unstable_next = function (R) {
      switch (p) {
        case 1:
        case 2:
        case 3:
          var P = 3;
          break;
        default:
          P = p;
      }
      var M = p;
      p = P;
      try {
        return R();
      } finally {
        p = M;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (R, P) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var M = p;
      p = R;
      try {
        return P();
      } finally {
        p = M;
      }
    }),
    (e.unstable_scheduleCallback = function (R, P, M) {
      var G = e.unstable_now();
      switch (
        (typeof M == "object" && M !== null
          ? ((M = M.delay), (M = typeof M == "number" && 0 < M ? G + M : G))
          : (M = G),
        R)
      ) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return (
        (W = M + W),
        (R = {
          id: u++,
          callback: P,
          priorityLevel: R,
          startTime: M,
          expirationTime: W,
          sortIndex: -1,
        }),
        M > G
          ? ((R.sortIndex = M),
            t(c, R),
            r(l) === null &&
              R === r(c) &&
              (m ? (w(C), (C = -1)) : (m = !0), U(S, M - G)))
          : ((R.sortIndex = W), t(l, R), x || h || ((x = !0), L(_))),
        R
      );
    }),
    (e.unstable_shouldYield = B),
    (e.unstable_wrapCallback = function (R) {
      var P = p;
      return function () {
        var M = p;
        p = P;
        try {
          return R.apply(this, arguments);
        } finally {
          p = M;
        }
      };
    });
})(Hg);
zg.exports = Hg;
var Bx = zg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var zx = v,
  Lt = Bx;
function O(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, r = 1;
    r < arguments.length;
    r++
  )
    t += "&args[]=" + encodeURIComponent(arguments[r]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Wg = new Set(),
  Ei = {};
function ys(e, t) {
  wo(e, t), wo(e + "Capture", t);
}
function wo(e, t) {
  for (Ei[e] = t, e = 0; e < t.length; e++) Wg.add(t[e]);
}
var qr = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Mu = Object.prototype.hasOwnProperty,
  Hx =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Hf = {},
  Wf = {};
function Wx(e) {
  return Mu.call(Wf, e)
    ? !0
    : Mu.call(Hf, e)
    ? !1
    : Hx.test(e)
    ? (Wf[e] = !0)
    : ((Hf[e] = !0), !1);
}
function Vx(e, t, r, n) {
  if (r !== null && r.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return n
        ? !1
        : r !== null
        ? !r.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Kx(e, t, r, n) {
  if (t === null || typeof t > "u" || Vx(e, t, r, n)) return !0;
  if (n) return !1;
  if (r !== null)
    switch (r.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function ft(e, t, r, n, s, o, i) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = n),
    (this.attributeNamespace = s),
    (this.mustUseProperty = r),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = o),
    (this.removeEmptyString = i);
}
var Ge = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Ge[e] = new ft(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Ge[t] = new ft(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Ge[e] = new ft(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Ge[e] = new ft(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Ge[e] = new ft(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Ge[e] = new ft(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Ge[e] = new ft(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Ge[e] = new ft(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Ge[e] = new ft(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var mh = /[\-:]([a-z])/g;
function gh(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(mh, gh);
    Ge[t] = new ft(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(mh, gh);
    Ge[t] = new ft(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(mh, gh);
  Ge[t] = new ft(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Ge[e] = new ft(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ge.xlinkHref = new ft(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Ge[e] = new ft(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function vh(e, t, r, n) {
  var s = Ge.hasOwnProperty(t) ? Ge[t] : null;
  (s !== null
    ? s.type !== 0
    : n ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Kx(t, r, s, n) && (r = null),
    n || s === null
      ? Wx(t) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, "" + r))
      : s.mustUseProperty
      ? (e[s.propertyName] = r === null ? (s.type === 3 ? !1 : "") : r)
      : ((t = s.attributeName),
        (n = s.attributeNamespace),
        r === null
          ? e.removeAttribute(t)
          : ((s = s.type),
            (r = s === 3 || (s === 4 && r === !0) ? "" : "" + r),
            n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r))));
}
var Zr = zx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  wa = Symbol.for("react.element"),
  zs = Symbol.for("react.portal"),
  Hs = Symbol.for("react.fragment"),
  yh = Symbol.for("react.strict_mode"),
  Uu = Symbol.for("react.profiler"),
  Vg = Symbol.for("react.provider"),
  Kg = Symbol.for("react.context"),
  wh = Symbol.for("react.forward_ref"),
  Fu = Symbol.for("react.suspense"),
  Bu = Symbol.for("react.suspense_list"),
  bh = Symbol.for("react.memo"),
  dn = Symbol.for("react.lazy"),
  qg = Symbol.for("react.offscreen"),
  Vf = Symbol.iterator;
function Wo(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Vf && e[Vf]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Pe = Object.assign,
  Wc;
function ri(e) {
  if (Wc === void 0)
    try {
      throw Error();
    } catch (r) {
      var t = r.stack.trim().match(/\n( *(at )?)/);
      Wc = (t && t[1]) || "";
    }
  return (
    `
` +
    Wc +
    e
  );
}
var Vc = !1;
function Kc(e, t) {
  if (!e || Vc) return "";
  Vc = !0;
  var r = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var n = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          n = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        n = c;
      }
      e();
    }
  } catch (c) {
    if (c && n && typeof c.stack == "string") {
      for (
        var s = c.stack.split(`
`),
          o = n.stack.split(`
`),
          i = s.length - 1,
          a = o.length - 1;
        1 <= i && 0 <= a && s[i] !== o[a];

      )
        a--;
      for (; 1 <= i && 0 <= a; i--, a--)
        if (s[i] !== o[a]) {
          if (i !== 1 || a !== 1)
            do
              if ((i--, a--, 0 > a || s[i] !== o[a])) {
                var l =
                  `
` + s[i].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    l.includes("<anonymous>") &&
                    (l = l.replace("<anonymous>", e.displayName)),
                  l
                );
              }
            while (1 <= i && 0 <= a);
          break;
        }
    }
  } finally {
    (Vc = !1), (Error.prepareStackTrace = r);
  }
  return (e = e ? e.displayName || e.name : "") ? ri(e) : "";
}
function qx(e) {
  switch (e.tag) {
    case 5:
      return ri(e.type);
    case 16:
      return ri("Lazy");
    case 13:
      return ri("Suspense");
    case 19:
      return ri("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = Kc(e.type, !1)), e;
    case 11:
      return (e = Kc(e.type.render, !1)), e;
    case 1:
      return (e = Kc(e.type, !0)), e;
    default:
      return "";
  }
}
function zu(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Hs:
      return "Fragment";
    case zs:
      return "Portal";
    case Uu:
      return "Profiler";
    case yh:
      return "StrictMode";
    case Fu:
      return "Suspense";
    case Bu:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Kg:
        return (e.displayName || "Context") + ".Consumer";
      case Vg:
        return (e._context.displayName || "Context") + ".Provider";
      case wh:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case bh:
        return (
          (t = e.displayName || null), t !== null ? t : zu(e.type) || "Memo"
        );
      case dn:
        (t = e._payload), (e = e._init);
        try {
          return zu(e(t));
        } catch {}
    }
  return null;
}
function Gx(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return zu(t);
    case 8:
      return t === yh ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function On(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Gg(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Jx(e) {
  var t = Gg(e) ? "checked" : "value",
    r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    n = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof r < "u" &&
    typeof r.get == "function" &&
    typeof r.set == "function"
  ) {
    var s = r.get,
      o = r.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return s.call(this);
        },
        set: function (i) {
          (n = "" + i), o.call(this, i);
        },
      }),
      Object.defineProperty(e, t, { enumerable: r.enumerable }),
      {
        getValue: function () {
          return n;
        },
        setValue: function (i) {
          n = "" + i;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function ba(e) {
  e._valueTracker || (e._valueTracker = Jx(e));
}
function Jg(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var r = t.getValue(),
    n = "";
  return (
    e && (n = Gg(e) ? (e.checked ? "true" : "false") : e.value),
    (e = n),
    e !== r ? (t.setValue(e), !0) : !1
  );
}
function yl(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Hu(e, t) {
  var r = t.checked;
  return Pe({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: r ?? e._wrapperState.initialChecked,
  });
}
function Kf(e, t) {
  var r = t.defaultValue == null ? "" : t.defaultValue,
    n = t.checked != null ? t.checked : t.defaultChecked;
  (r = On(t.value != null ? t.value : r)),
    (e._wrapperState = {
      initialChecked: n,
      initialValue: r,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function Qg(e, t) {
  (t = t.checked), t != null && vh(e, "checked", t, !1);
}
function Wu(e, t) {
  Qg(e, t);
  var r = On(t.value),
    n = t.type;
  if (r != null)
    n === "number"
      ? ((r === 0 && e.value === "") || e.value != r) && (e.value = "" + r)
      : e.value !== "" + r && (e.value = "" + r);
  else if (n === "submit" || n === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? Vu(e, t.type, r)
    : t.hasOwnProperty("defaultValue") && Vu(e, t.type, On(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function qf(e, t, r) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var n = t.type;
    if (
      !(
        (n !== "submit" && n !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      r || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (r = e.name),
    r !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    r !== "" && (e.name = r);
}
function Vu(e, t, r) {
  (t !== "number" || yl(e.ownerDocument) !== e) &&
    (r == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + r && (e.defaultValue = "" + r));
}
var ni = Array.isArray;
function eo(e, t, r, n) {
  if (((e = e.options), t)) {
    t = {};
    for (var s = 0; s < r.length; s++) t["$" + r[s]] = !0;
    for (r = 0; r < e.length; r++)
      (s = t.hasOwnProperty("$" + e[r].value)),
        e[r].selected !== s && (e[r].selected = s),
        s && n && (e[r].defaultSelected = !0);
  } else {
    for (r = "" + On(r), t = null, s = 0; s < e.length; s++) {
      if (e[s].value === r) {
        (e[s].selected = !0), n && (e[s].defaultSelected = !0);
        return;
      }
      t !== null || e[s].disabled || (t = e[s]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ku(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(O(91));
  return Pe({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Gf(e, t) {
  var r = t.value;
  if (r == null) {
    if (((r = t.children), (t = t.defaultValue), r != null)) {
      if (t != null) throw Error(O(92));
      if (ni(r)) {
        if (1 < r.length) throw Error(O(93));
        r = r[0];
      }
      t = r;
    }
    t == null && (t = ""), (r = t);
  }
  e._wrapperState = { initialValue: On(r) };
}
function Yg(e, t) {
  var r = On(t.value),
    n = On(t.defaultValue);
  r != null &&
    ((r = "" + r),
    r !== e.value && (e.value = r),
    t.defaultValue == null && e.defaultValue !== r && (e.defaultValue = r)),
    n != null && (e.defaultValue = "" + n);
}
function Jf(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Xg(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function qu(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Xg(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var xa,
  Zg = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, r, n, s) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, r, n, s);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        xa = xa || document.createElement("div"),
          xa.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = xa.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function ki(e, t) {
  if (t) {
    var r = e.firstChild;
    if (r && r === e.lastChild && r.nodeType === 3) {
      r.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var ui = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Qx = ["Webkit", "ms", "Moz", "O"];
Object.keys(ui).forEach(function (e) {
  Qx.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (ui[t] = ui[e]);
  });
});
function ev(e, t, r) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : r || typeof t != "number" || t === 0 || (ui.hasOwnProperty(e) && ui[e])
    ? ("" + t).trim()
    : t + "px";
}
function tv(e, t) {
  e = e.style;
  for (var r in t)
    if (t.hasOwnProperty(r)) {
      var n = r.indexOf("--") === 0,
        s = ev(r, t[r], n);
      r === "float" && (r = "cssFloat"), n ? e.setProperty(r, s) : (e[r] = s);
    }
}
var Yx = Pe(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function Gu(e, t) {
  if (t) {
    if (Yx[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(O(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(O(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(O(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(O(62));
  }
}
function Ju(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Qu = null;
function xh(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Yu = null,
  to = null,
  ro = null;
function Qf(e) {
  if ((e = aa(e))) {
    if (typeof Yu != "function") throw Error(O(280));
    var t = e.stateNode;
    t && ((t = sc(t)), Yu(e.stateNode, e.type, t));
  }
}
function rv(e) {
  to ? (ro ? ro.push(e) : (ro = [e])) : (to = e);
}
function nv() {
  if (to) {
    var e = to,
      t = ro;
    if (((ro = to = null), Qf(e), t)) for (e = 0; e < t.length; e++) Qf(t[e]);
  }
}
function sv(e, t) {
  return e(t);
}
function ov() {}
var qc = !1;
function iv(e, t, r) {
  if (qc) return e(t, r);
  qc = !0;
  try {
    return sv(e, t, r);
  } finally {
    (qc = !1), (to !== null || ro !== null) && (ov(), nv());
  }
}
function Ci(e, t) {
  var r = e.stateNode;
  if (r === null) return null;
  var n = sc(r);
  if (n === null) return null;
  r = n[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (n = !n.disabled) ||
        ((e = e.type),
        (n = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !n);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (r && typeof r != "function") throw Error(O(231, t, typeof r));
  return r;
}
var Xu = !1;
if (qr)
  try {
    var Vo = {};
    Object.defineProperty(Vo, "passive", {
      get: function () {
        Xu = !0;
      },
    }),
      window.addEventListener("test", Vo, Vo),
      window.removeEventListener("test", Vo, Vo);
  } catch {
    Xu = !1;
  }
function Xx(e, t, r, n, s, o, i, a, l) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(r, c);
  } catch (u) {
    this.onError(u);
  }
}
var di = !1,
  wl = null,
  bl = !1,
  Zu = null,
  Zx = {
    onError: function (e) {
      (di = !0), (wl = e);
    },
  };
function eS(e, t, r, n, s, o, i, a, l) {
  (di = !1), (wl = null), Xx.apply(Zx, arguments);
}
function tS(e, t, r, n, s, o, i, a, l) {
  if ((eS.apply(this, arguments), di)) {
    if (di) {
      var c = wl;
      (di = !1), (wl = null);
    } else throw Error(O(198));
    bl || ((bl = !0), (Zu = c));
  }
}
function ws(e) {
  var t = e,
    r = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (r = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? r : null;
}
function av(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Yf(e) {
  if (ws(e) !== e) throw Error(O(188));
}
function rS(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = ws(e)), t === null)) throw Error(O(188));
    return t !== e ? null : e;
  }
  for (var r = e, n = t; ; ) {
    var s = r.return;
    if (s === null) break;
    var o = s.alternate;
    if (o === null) {
      if (((n = s.return), n !== null)) {
        r = n;
        continue;
      }
      break;
    }
    if (s.child === o.child) {
      for (o = s.child; o; ) {
        if (o === r) return Yf(s), e;
        if (o === n) return Yf(s), t;
        o = o.sibling;
      }
      throw Error(O(188));
    }
    if (r.return !== n.return) (r = s), (n = o);
    else {
      for (var i = !1, a = s.child; a; ) {
        if (a === r) {
          (i = !0), (r = s), (n = o);
          break;
        }
        if (a === n) {
          (i = !0), (n = s), (r = o);
          break;
        }
        a = a.sibling;
      }
      if (!i) {
        for (a = o.child; a; ) {
          if (a === r) {
            (i = !0), (r = o), (n = s);
            break;
          }
          if (a === n) {
            (i = !0), (n = o), (r = s);
            break;
          }
          a = a.sibling;
        }
        if (!i) throw Error(O(189));
      }
    }
    if (r.alternate !== n) throw Error(O(190));
  }
  if (r.tag !== 3) throw Error(O(188));
  return r.stateNode.current === r ? e : t;
}
function lv(e) {
  return (e = rS(e)), e !== null ? cv(e) : null;
}
function cv(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = cv(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var uv = Lt.unstable_scheduleCallback,
  Xf = Lt.unstable_cancelCallback,
  nS = Lt.unstable_shouldYield,
  sS = Lt.unstable_requestPaint,
  Le = Lt.unstable_now,
  oS = Lt.unstable_getCurrentPriorityLevel,
  Sh = Lt.unstable_ImmediatePriority,
  dv = Lt.unstable_UserBlockingPriority,
  xl = Lt.unstable_NormalPriority,
  iS = Lt.unstable_LowPriority,
  hv = Lt.unstable_IdlePriority,
  ec = null,
  Tr = null;
function aS(e) {
  if (Tr && typeof Tr.onCommitFiberRoot == "function")
    try {
      Tr.onCommitFiberRoot(ec, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var or = Math.clz32 ? Math.clz32 : uS,
  lS = Math.log,
  cS = Math.LN2;
function uS(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((lS(e) / cS) | 0)) | 0;
}
var Sa = 64,
  _a = 4194304;
function si(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Sl(e, t) {
  var r = e.pendingLanes;
  if (r === 0) return 0;
  var n = 0,
    s = e.suspendedLanes,
    o = e.pingedLanes,
    i = r & 268435455;
  if (i !== 0) {
    var a = i & ~s;
    a !== 0 ? (n = si(a)) : ((o &= i), o !== 0 && (n = si(o)));
  } else (i = r & ~s), i !== 0 ? (n = si(i)) : o !== 0 && (n = si(o));
  if (n === 0) return 0;
  if (
    t !== 0 &&
    t !== n &&
    !(t & s) &&
    ((s = n & -n), (o = t & -t), s >= o || (s === 16 && (o & 4194240) !== 0))
  )
    return t;
  if ((n & 4 && (n |= r & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= n; 0 < t; )
      (r = 31 - or(t)), (s = 1 << r), (n |= e[r]), (t &= ~s);
  return n;
}
function dS(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function hS(e, t) {
  for (
    var r = e.suspendedLanes,
      n = e.pingedLanes,
      s = e.expirationTimes,
      o = e.pendingLanes;
    0 < o;

  ) {
    var i = 31 - or(o),
      a = 1 << i,
      l = s[i];
    l === -1
      ? (!(a & r) || a & n) && (s[i] = dS(a, t))
      : l <= t && (e.expiredLanes |= a),
      (o &= ~a);
  }
}
function ed(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function fv() {
  var e = Sa;
  return (Sa <<= 1), !(Sa & 4194240) && (Sa = 64), e;
}
function Gc(e) {
  for (var t = [], r = 0; 31 > r; r++) t.push(e);
  return t;
}
function oa(e, t, r) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - or(t)),
    (e[t] = r);
}
function fS(e, t) {
  var r = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var n = e.eventTimes;
  for (e = e.expirationTimes; 0 < r; ) {
    var s = 31 - or(r),
      o = 1 << s;
    (t[s] = 0), (n[s] = -1), (e[s] = -1), (r &= ~o);
  }
}
function _h(e, t) {
  var r = (e.entangledLanes |= t);
  for (e = e.entanglements; r; ) {
    var n = 31 - or(r),
      s = 1 << n;
    (s & t) | (e[n] & t) && (e[n] |= t), (r &= ~s);
  }
}
var pe = 0;
function pv(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var mv,
  Eh,
  gv,
  vv,
  yv,
  td = !1,
  Ea = [],
  kn = null,
  Cn = null,
  Tn = null,
  Ti = new Map(),
  Ri = new Map(),
  fn = [],
  pS =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function Zf(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      kn = null;
      break;
    case "dragenter":
    case "dragleave":
      Cn = null;
      break;
    case "mouseover":
    case "mouseout":
      Tn = null;
      break;
    case "pointerover":
    case "pointerout":
      Ti.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Ri.delete(t.pointerId);
  }
}
function Ko(e, t, r, n, s, o) {
  return e === null || e.nativeEvent !== o
    ? ((e = {
        blockedOn: t,
        domEventName: r,
        eventSystemFlags: n,
        nativeEvent: o,
        targetContainers: [s],
      }),
      t !== null && ((t = aa(t)), t !== null && Eh(t)),
      e)
    : ((e.eventSystemFlags |= n),
      (t = e.targetContainers),
      s !== null && t.indexOf(s) === -1 && t.push(s),
      e);
}
function mS(e, t, r, n, s) {
  switch (t) {
    case "focusin":
      return (kn = Ko(kn, e, t, r, n, s)), !0;
    case "dragenter":
      return (Cn = Ko(Cn, e, t, r, n, s)), !0;
    case "mouseover":
      return (Tn = Ko(Tn, e, t, r, n, s)), !0;
    case "pointerover":
      var o = s.pointerId;
      return Ti.set(o, Ko(Ti.get(o) || null, e, t, r, n, s)), !0;
    case "gotpointercapture":
      return (
        (o = s.pointerId), Ri.set(o, Ko(Ri.get(o) || null, e, t, r, n, s)), !0
      );
  }
  return !1;
}
function wv(e) {
  var t = Yn(e.target);
  if (t !== null) {
    var r = ws(t);
    if (r !== null) {
      if (((t = r.tag), t === 13)) {
        if (((t = av(r)), t !== null)) {
          (e.blockedOn = t),
            yv(e.priority, function () {
              gv(r);
            });
          return;
        }
      } else if (t === 3 && r.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Za(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var r = rd(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (r === null) {
      r = e.nativeEvent;
      var n = new r.constructor(r.type, r);
      (Qu = n), r.target.dispatchEvent(n), (Qu = null);
    } else return (t = aa(r)), t !== null && Eh(t), (e.blockedOn = r), !1;
    t.shift();
  }
  return !0;
}
function ep(e, t, r) {
  Za(e) && r.delete(t);
}
function gS() {
  (td = !1),
    kn !== null && Za(kn) && (kn = null),
    Cn !== null && Za(Cn) && (Cn = null),
    Tn !== null && Za(Tn) && (Tn = null),
    Ti.forEach(ep),
    Ri.forEach(ep);
}
function qo(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    td ||
      ((td = !0),
      Lt.unstable_scheduleCallback(Lt.unstable_NormalPriority, gS)));
}
function Pi(e) {
  function t(s) {
    return qo(s, e);
  }
  if (0 < Ea.length) {
    qo(Ea[0], e);
    for (var r = 1; r < Ea.length; r++) {
      var n = Ea[r];
      n.blockedOn === e && (n.blockedOn = null);
    }
  }
  for (
    kn !== null && qo(kn, e),
      Cn !== null && qo(Cn, e),
      Tn !== null && qo(Tn, e),
      Ti.forEach(t),
      Ri.forEach(t),
      r = 0;
    r < fn.length;
    r++
  )
    (n = fn[r]), n.blockedOn === e && (n.blockedOn = null);
  for (; 0 < fn.length && ((r = fn[0]), r.blockedOn === null); )
    wv(r), r.blockedOn === null && fn.shift();
}
var no = Zr.ReactCurrentBatchConfig,
  _l = !0;
function vS(e, t, r, n) {
  var s = pe,
    o = no.transition;
  no.transition = null;
  try {
    (pe = 1), kh(e, t, r, n);
  } finally {
    (pe = s), (no.transition = o);
  }
}
function yS(e, t, r, n) {
  var s = pe,
    o = no.transition;
  no.transition = null;
  try {
    (pe = 4), kh(e, t, r, n);
  } finally {
    (pe = s), (no.transition = o);
  }
}
function kh(e, t, r, n) {
  if (_l) {
    var s = rd(e, t, r, n);
    if (s === null) su(e, t, n, El, r), Zf(e, n);
    else if (mS(s, e, t, r, n)) n.stopPropagation();
    else if ((Zf(e, n), t & 4 && -1 < pS.indexOf(e))) {
      for (; s !== null; ) {
        var o = aa(s);
        if (
          (o !== null && mv(o),
          (o = rd(e, t, r, n)),
          o === null && su(e, t, n, El, r),
          o === s)
        )
          break;
        s = o;
      }
      s !== null && n.stopPropagation();
    } else su(e, t, n, null, r);
  }
}
var El = null;
function rd(e, t, r, n) {
  if (((El = null), (e = xh(n)), (e = Yn(e)), e !== null))
    if (((t = ws(e)), t === null)) e = null;
    else if (((r = t.tag), r === 13)) {
      if (((e = av(t)), e !== null)) return e;
      e = null;
    } else if (r === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (El = e), null;
}
function bv(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (oS()) {
        case Sh:
          return 1;
        case dv:
          return 4;
        case xl:
        case iS:
          return 16;
        case hv:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Sn = null,
  Ch = null,
  el = null;
function xv() {
  if (el) return el;
  var e,
    t = Ch,
    r = t.length,
    n,
    s = "value" in Sn ? Sn.value : Sn.textContent,
    o = s.length;
  for (e = 0; e < r && t[e] === s[e]; e++);
  var i = r - e;
  for (n = 1; n <= i && t[r - n] === s[o - n]; n++);
  return (el = s.slice(e, 1 < n ? 1 - n : void 0));
}
function tl(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function ka() {
  return !0;
}
function tp() {
  return !1;
}
function $t(e) {
  function t(r, n, s, o, i) {
    (this._reactName = r),
      (this._targetInst = s),
      (this.type = n),
      (this.nativeEvent = o),
      (this.target = i),
      (this.currentTarget = null);
    for (var a in e)
      e.hasOwnProperty(a) && ((r = e[a]), (this[a] = r ? r(o) : o[a]));
    return (
      (this.isDefaultPrevented = (
        o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
      )
        ? ka
        : tp),
      (this.isPropagationStopped = tp),
      this
    );
  }
  return (
    Pe(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var r = this.nativeEvent;
        r &&
          (r.preventDefault
            ? r.preventDefault()
            : typeof r.returnValue != "unknown" && (r.returnValue = !1),
          (this.isDefaultPrevented = ka));
      },
      stopPropagation: function () {
        var r = this.nativeEvent;
        r &&
          (r.stopPropagation
            ? r.stopPropagation()
            : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0),
          (this.isPropagationStopped = ka));
      },
      persist: function () {},
      isPersistent: ka,
    }),
    t
  );
}
var Po = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Th = $t(Po),
  ia = Pe({}, Po, { view: 0, detail: 0 }),
  wS = $t(ia),
  Jc,
  Qc,
  Go,
  tc = Pe({}, ia, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Rh,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Go &&
            (Go && e.type === "mousemove"
              ? ((Jc = e.screenX - Go.screenX), (Qc = e.screenY - Go.screenY))
              : (Qc = Jc = 0),
            (Go = e)),
          Jc);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Qc;
    },
  }),
  rp = $t(tc),
  bS = Pe({}, tc, { dataTransfer: 0 }),
  xS = $t(bS),
  SS = Pe({}, ia, { relatedTarget: 0 }),
  Yc = $t(SS),
  _S = Pe({}, Po, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  ES = $t(_S),
  kS = Pe({}, Po, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  CS = $t(kS),
  TS = Pe({}, Po, { data: 0 }),
  np = $t(TS),
  RS = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  PS = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  NS = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function AS(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = NS[e]) ? !!t[e] : !1;
}
function Rh() {
  return AS;
}
var jS = Pe({}, ia, {
    key: function (e) {
      if (e.key) {
        var t = RS[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = tl(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? PS[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rh,
    charCode: function (e) {
      return e.type === "keypress" ? tl(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? tl(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  OS = $t(jS),
  IS = Pe({}, tc, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  sp = $t(IS),
  LS = Pe({}, ia, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rh,
  }),
  DS = $t(LS),
  $S = Pe({}, Po, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  MS = $t($S),
  US = Pe({}, tc, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  FS = $t(US),
  BS = [9, 13, 27, 32],
  Ph = qr && "CompositionEvent" in window,
  hi = null;
qr && "documentMode" in document && (hi = document.documentMode);
var zS = qr && "TextEvent" in window && !hi,
  Sv = qr && (!Ph || (hi && 8 < hi && 11 >= hi)),
  op = " ",
  ip = !1;
function _v(e, t) {
  switch (e) {
    case "keyup":
      return BS.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Ev(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var Ws = !1;
function HS(e, t) {
  switch (e) {
    case "compositionend":
      return Ev(t);
    case "keypress":
      return t.which !== 32 ? null : ((ip = !0), op);
    case "textInput":
      return (e = t.data), e === op && ip ? null : e;
    default:
      return null;
  }
}
function WS(e, t) {
  if (Ws)
    return e === "compositionend" || (!Ph && _v(e, t))
      ? ((e = xv()), (el = Ch = Sn = null), (Ws = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Sv && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var VS = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function ap(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!VS[e.type] : t === "textarea";
}
function kv(e, t, r, n) {
  rv(n),
    (t = kl(t, "onChange")),
    0 < t.length &&
      ((r = new Th("onChange", "change", null, r, n)),
      e.push({ event: r, listeners: t }));
}
var fi = null,
  Ni = null;
function KS(e) {
  Dv(e, 0);
}
function rc(e) {
  var t = qs(e);
  if (Jg(t)) return e;
}
function qS(e, t) {
  if (e === "change") return t;
}
var Cv = !1;
if (qr) {
  var Xc;
  if (qr) {
    var Zc = "oninput" in document;
    if (!Zc) {
      var lp = document.createElement("div");
      lp.setAttribute("oninput", "return;"),
        (Zc = typeof lp.oninput == "function");
    }
    Xc = Zc;
  } else Xc = !1;
  Cv = Xc && (!document.documentMode || 9 < document.documentMode);
}
function cp() {
  fi && (fi.detachEvent("onpropertychange", Tv), (Ni = fi = null));
}
function Tv(e) {
  if (e.propertyName === "value" && rc(Ni)) {
    var t = [];
    kv(t, Ni, e, xh(e)), iv(KS, t);
  }
}
function GS(e, t, r) {
  e === "focusin"
    ? (cp(), (fi = t), (Ni = r), fi.attachEvent("onpropertychange", Tv))
    : e === "focusout" && cp();
}
function JS(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return rc(Ni);
}
function QS(e, t) {
  if (e === "click") return rc(t);
}
function YS(e, t) {
  if (e === "input" || e === "change") return rc(t);
}
function XS(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var ar = typeof Object.is == "function" ? Object.is : XS;
function Ai(e, t) {
  if (ar(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var r = Object.keys(e),
    n = Object.keys(t);
  if (r.length !== n.length) return !1;
  for (n = 0; n < r.length; n++) {
    var s = r[n];
    if (!Mu.call(t, s) || !ar(e[s], t[s])) return !1;
  }
  return !0;
}
function up(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function dp(e, t) {
  var r = up(e);
  e = 0;
  for (var n; r; ) {
    if (r.nodeType === 3) {
      if (((n = e + r.textContent.length), e <= t && n >= t))
        return { node: r, offset: t - e };
      e = n;
    }
    e: {
      for (; r; ) {
        if (r.nextSibling) {
          r = r.nextSibling;
          break e;
        }
        r = r.parentNode;
      }
      r = void 0;
    }
    r = up(r);
  }
}
function Rv(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? Rv(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function Pv() {
  for (var e = window, t = yl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var r = typeof t.contentWindow.location.href == "string";
    } catch {
      r = !1;
    }
    if (r) e = t.contentWindow;
    else break;
    t = yl(e.document);
  }
  return t;
}
function Nh(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function ZS(e) {
  var t = Pv(),
    r = e.focusedElem,
    n = e.selectionRange;
  if (
    t !== r &&
    r &&
    r.ownerDocument &&
    Rv(r.ownerDocument.documentElement, r)
  ) {
    if (n !== null && Nh(r)) {
      if (
        ((t = n.start),
        (e = n.end),
        e === void 0 && (e = t),
        "selectionStart" in r)
      )
        (r.selectionStart = t), (r.selectionEnd = Math.min(e, r.value.length));
      else if (
        ((e = ((t = r.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var s = r.textContent.length,
          o = Math.min(n.start, s);
        (n = n.end === void 0 ? o : Math.min(n.end, s)),
          !e.extend && o > n && ((s = n), (n = o), (o = s)),
          (s = dp(r, o));
        var i = dp(r, n);
        s &&
          i &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== s.node ||
            e.anchorOffset !== s.offset ||
            e.focusNode !== i.node ||
            e.focusOffset !== i.offset) &&
          ((t = t.createRange()),
          t.setStart(s.node, s.offset),
          e.removeAllRanges(),
          o > n
            ? (e.addRange(t), e.extend(i.node, i.offset))
            : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = r; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof r.focus == "function" && r.focus(), r = 0; r < t.length; r++)
      (e = t[r]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var e_ = qr && "documentMode" in document && 11 >= document.documentMode,
  Vs = null,
  nd = null,
  pi = null,
  sd = !1;
function hp(e, t, r) {
  var n = r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
  sd ||
    Vs == null ||
    Vs !== yl(n) ||
    ((n = Vs),
    "selectionStart" in n && Nh(n)
      ? (n = { start: n.selectionStart, end: n.selectionEnd })
      : ((n = (
          (n.ownerDocument && n.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (n = {
          anchorNode: n.anchorNode,
          anchorOffset: n.anchorOffset,
          focusNode: n.focusNode,
          focusOffset: n.focusOffset,
        })),
    (pi && Ai(pi, n)) ||
      ((pi = n),
      (n = kl(nd, "onSelect")),
      0 < n.length &&
        ((t = new Th("onSelect", "select", null, t, r)),
        e.push({ event: t, listeners: n }),
        (t.target = Vs))));
}
function Ca(e, t) {
  var r = {};
  return (
    (r[e.toLowerCase()] = t.toLowerCase()),
    (r["Webkit" + e] = "webkit" + t),
    (r["Moz" + e] = "moz" + t),
    r
  );
}
var Ks = {
    animationend: Ca("Animation", "AnimationEnd"),
    animationiteration: Ca("Animation", "AnimationIteration"),
    animationstart: Ca("Animation", "AnimationStart"),
    transitionend: Ca("Transition", "TransitionEnd"),
  },
  eu = {},
  Nv = {};
qr &&
  ((Nv = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete Ks.animationend.animation,
    delete Ks.animationiteration.animation,
    delete Ks.animationstart.animation),
  "TransitionEvent" in window || delete Ks.transitionend.transition);
function nc(e) {
  if (eu[e]) return eu[e];
  if (!Ks[e]) return e;
  var t = Ks[e],
    r;
  for (r in t) if (t.hasOwnProperty(r) && r in Nv) return (eu[e] = t[r]);
  return e;
}
var Av = nc("animationend"),
  jv = nc("animationiteration"),
  Ov = nc("animationstart"),
  Iv = nc("transitionend"),
  Lv = new Map(),
  fp =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function $n(e, t) {
  Lv.set(e, t), ys(t, [e]);
}
for (var tu = 0; tu < fp.length; tu++) {
  var ru = fp[tu],
    t_ = ru.toLowerCase(),
    r_ = ru[0].toUpperCase() + ru.slice(1);
  $n(t_, "on" + r_);
}
$n(Av, "onAnimationEnd");
$n(jv, "onAnimationIteration");
$n(Ov, "onAnimationStart");
$n("dblclick", "onDoubleClick");
$n("focusin", "onFocus");
$n("focusout", "onBlur");
$n(Iv, "onTransitionEnd");
wo("onMouseEnter", ["mouseout", "mouseover"]);
wo("onMouseLeave", ["mouseout", "mouseover"]);
wo("onPointerEnter", ["pointerout", "pointerover"]);
wo("onPointerLeave", ["pointerout", "pointerover"]);
ys(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
ys(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
ys("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ys(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
ys(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
ys(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var oi =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  n_ = new Set("cancel close invalid load scroll toggle".split(" ").concat(oi));
function pp(e, t, r) {
  var n = e.type || "unknown-event";
  (e.currentTarget = r), tS(n, t, void 0, e), (e.currentTarget = null);
}
function Dv(e, t) {
  t = (t & 4) !== 0;
  for (var r = 0; r < e.length; r++) {
    var n = e[r],
      s = n.event;
    n = n.listeners;
    e: {
      var o = void 0;
      if (t)
        for (var i = n.length - 1; 0 <= i; i--) {
          var a = n[i],
            l = a.instance,
            c = a.currentTarget;
          if (((a = a.listener), l !== o && s.isPropagationStopped())) break e;
          pp(s, a, c), (o = l);
        }
      else
        for (i = 0; i < n.length; i++) {
          if (
            ((a = n[i]),
            (l = a.instance),
            (c = a.currentTarget),
            (a = a.listener),
            l !== o && s.isPropagationStopped())
          )
            break e;
          pp(s, a, c), (o = l);
        }
    }
  }
  if (bl) throw ((e = Zu), (bl = !1), (Zu = null), e);
}
function _e(e, t) {
  var r = t[cd];
  r === void 0 && (r = t[cd] = new Set());
  var n = e + "__bubble";
  r.has(n) || ($v(t, e, 2, !1), r.add(n));
}
function nu(e, t, r) {
  var n = 0;
  t && (n |= 4), $v(r, e, n, t);
}
var Ta = "_reactListening" + Math.random().toString(36).slice(2);
function ji(e) {
  if (!e[Ta]) {
    (e[Ta] = !0),
      Wg.forEach(function (r) {
        r !== "selectionchange" && (n_.has(r) || nu(r, !1, e), nu(r, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Ta] || ((t[Ta] = !0), nu("selectionchange", !1, t));
  }
}
function $v(e, t, r, n) {
  switch (bv(t)) {
    case 1:
      var s = vS;
      break;
    case 4:
      s = yS;
      break;
    default:
      s = kh;
  }
  (r = s.bind(null, t, r, e)),
    (s = void 0),
    !Xu ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (s = !0),
    n
      ? s !== void 0
        ? e.addEventListener(t, r, { capture: !0, passive: s })
        : e.addEventListener(t, r, !0)
      : s !== void 0
      ? e.addEventListener(t, r, { passive: s })
      : e.addEventListener(t, r, !1);
}
function su(e, t, r, n, s) {
  var o = n;
  if (!(t & 1) && !(t & 2) && n !== null)
    e: for (;;) {
      if (n === null) return;
      var i = n.tag;
      if (i === 3 || i === 4) {
        var a = n.stateNode.containerInfo;
        if (a === s || (a.nodeType === 8 && a.parentNode === s)) break;
        if (i === 4)
          for (i = n.return; i !== null; ) {
            var l = i.tag;
            if (
              (l === 3 || l === 4) &&
              ((l = i.stateNode.containerInfo),
              l === s || (l.nodeType === 8 && l.parentNode === s))
            )
              return;
            i = i.return;
          }
        for (; a !== null; ) {
          if (((i = Yn(a)), i === null)) return;
          if (((l = i.tag), l === 5 || l === 6)) {
            n = o = i;
            continue e;
          }
          a = a.parentNode;
        }
      }
      n = n.return;
    }
  iv(function () {
    var c = o,
      u = xh(r),
      d = [];
    e: {
      var p = Lv.get(e);
      if (p !== void 0) {
        var h = Th,
          x = e;
        switch (e) {
          case "keypress":
            if (tl(r) === 0) break e;
          case "keydown":
          case "keyup":
            h = OS;
            break;
          case "focusin":
            (x = "focus"), (h = Yc);
            break;
          case "focusout":
            (x = "blur"), (h = Yc);
            break;
          case "beforeblur":
          case "afterblur":
            h = Yc;
            break;
          case "click":
            if (r.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            h = rp;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            h = xS;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            h = DS;
            break;
          case Av:
          case jv:
          case Ov:
            h = ES;
            break;
          case Iv:
            h = MS;
            break;
          case "scroll":
            h = wS;
            break;
          case "wheel":
            h = FS;
            break;
          case "copy":
          case "cut":
          case "paste":
            h = CS;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            h = sp;
        }
        var m = (t & 4) !== 0,
          y = !m && e === "scroll",
          w = m ? (p !== null ? p + "Capture" : null) : p;
        m = [];
        for (var g = c, b; g !== null; ) {
          b = g;
          var S = b.stateNode;
          if (
            (b.tag === 5 &&
              S !== null &&
              ((b = S),
              w !== null && ((S = Ci(g, w)), S != null && m.push(Oi(g, S, b)))),
            y)
          )
            break;
          g = g.return;
        }
        0 < m.length &&
          ((p = new h(p, x, null, r, u)), d.push({ event: p, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((p = e === "mouseover" || e === "pointerover"),
          (h = e === "mouseout" || e === "pointerout"),
          p &&
            r !== Qu &&
            (x = r.relatedTarget || r.fromElement) &&
            (Yn(x) || x[Gr]))
        )
          break e;
        if (
          (h || p) &&
          ((p =
            u.window === u
              ? u
              : (p = u.ownerDocument)
              ? p.defaultView || p.parentWindow
              : window),
          h
            ? ((x = r.relatedTarget || r.toElement),
              (h = c),
              (x = x ? Yn(x) : null),
              x !== null &&
                ((y = ws(x)), x !== y || (x.tag !== 5 && x.tag !== 6)) &&
                (x = null))
            : ((h = null), (x = c)),
          h !== x)
        ) {
          if (
            ((m = rp),
            (S = "onMouseLeave"),
            (w = "onMouseEnter"),
            (g = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((m = sp),
              (S = "onPointerLeave"),
              (w = "onPointerEnter"),
              (g = "pointer")),
            (y = h == null ? p : qs(h)),
            (b = x == null ? p : qs(x)),
            (p = new m(S, g + "leave", h, r, u)),
            (p.target = y),
            (p.relatedTarget = b),
            (S = null),
            Yn(u) === c &&
              ((m = new m(w, g + "enter", x, r, u)),
              (m.target = b),
              (m.relatedTarget = y),
              (S = m)),
            (y = S),
            h && x)
          )
            t: {
              for (m = h, w = x, g = 0, b = m; b; b = Ts(b)) g++;
              for (b = 0, S = w; S; S = Ts(S)) b++;
              for (; 0 < g - b; ) (m = Ts(m)), g--;
              for (; 0 < b - g; ) (w = Ts(w)), b--;
              for (; g--; ) {
                if (m === w || (w !== null && m === w.alternate)) break t;
                (m = Ts(m)), (w = Ts(w));
              }
              m = null;
            }
          else m = null;
          h !== null && mp(d, p, h, m, !1),
            x !== null && y !== null && mp(d, y, x, m, !0);
        }
      }
      e: {
        if (
          ((p = c ? qs(c) : window),
          (h = p.nodeName && p.nodeName.toLowerCase()),
          h === "select" || (h === "input" && p.type === "file"))
        )
          var _ = qS;
        else if (ap(p))
          if (Cv) _ = YS;
          else {
            _ = JS;
            var k = GS;
          }
        else
          (h = p.nodeName) &&
            h.toLowerCase() === "input" &&
            (p.type === "checkbox" || p.type === "radio") &&
            (_ = QS);
        if (_ && (_ = _(e, c))) {
          kv(d, _, r, u);
          break e;
        }
        k && k(e, p, c),
          e === "focusout" &&
            (k = p._wrapperState) &&
            k.controlled &&
            p.type === "number" &&
            Vu(p, "number", p.value);
      }
      switch (((k = c ? qs(c) : window), e)) {
        case "focusin":
          (ap(k) || k.contentEditable === "true") &&
            ((Vs = k), (nd = c), (pi = null));
          break;
        case "focusout":
          pi = nd = Vs = null;
          break;
        case "mousedown":
          sd = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (sd = !1), hp(d, r, u);
          break;
        case "selectionchange":
          if (e_) break;
        case "keydown":
        case "keyup":
          hp(d, r, u);
      }
      var E;
      if (Ph)
        e: {
          switch (e) {
            case "compositionstart":
              var C = "onCompositionStart";
              break e;
            case "compositionend":
              C = "onCompositionEnd";
              break e;
            case "compositionupdate":
              C = "onCompositionUpdate";
              break e;
          }
          C = void 0;
        }
      else
        Ws
          ? _v(e, r) && (C = "onCompositionEnd")
          : e === "keydown" && r.keyCode === 229 && (C = "onCompositionStart");
      C &&
        (Sv &&
          r.locale !== "ko" &&
          (Ws || C !== "onCompositionStart"
            ? C === "onCompositionEnd" && Ws && (E = xv())
            : ((Sn = u),
              (Ch = "value" in Sn ? Sn.value : Sn.textContent),
              (Ws = !0))),
        (k = kl(c, C)),
        0 < k.length &&
          ((C = new np(C, e, null, r, u)),
          d.push({ event: C, listeners: k }),
          E ? (C.data = E) : ((E = Ev(r)), E !== null && (C.data = E)))),
        (E = zS ? HS(e, r) : WS(e, r)) &&
          ((c = kl(c, "onBeforeInput")),
          0 < c.length &&
            ((u = new np("onBeforeInput", "beforeinput", null, r, u)),
            d.push({ event: u, listeners: c }),
            (u.data = E)));
    }
    Dv(d, t);
  });
}
function Oi(e, t, r) {
  return { instance: e, listener: t, currentTarget: r };
}
function kl(e, t) {
  for (var r = t + "Capture", n = []; e !== null; ) {
    var s = e,
      o = s.stateNode;
    s.tag === 5 &&
      o !== null &&
      ((s = o),
      (o = Ci(e, r)),
      o != null && n.unshift(Oi(e, o, s)),
      (o = Ci(e, t)),
      o != null && n.push(Oi(e, o, s))),
      (e = e.return);
  }
  return n;
}
function Ts(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function mp(e, t, r, n, s) {
  for (var o = t._reactName, i = []; r !== null && r !== n; ) {
    var a = r,
      l = a.alternate,
      c = a.stateNode;
    if (l !== null && l === n) break;
    a.tag === 5 &&
      c !== null &&
      ((a = c),
      s
        ? ((l = Ci(r, o)), l != null && i.unshift(Oi(r, l, a)))
        : s || ((l = Ci(r, o)), l != null && i.push(Oi(r, l, a)))),
      (r = r.return);
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var s_ = /\r\n?/g,
  o_ = /\u0000|\uFFFD/g;
function gp(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      s_,
      `
`
    )
    .replace(o_, "");
}
function Ra(e, t, r) {
  if (((t = gp(t)), gp(e) !== t && r)) throw Error(O(425));
}
function Cl() {}
var od = null,
  id = null;
function ad(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var ld = typeof setTimeout == "function" ? setTimeout : void 0,
  i_ = typeof clearTimeout == "function" ? clearTimeout : void 0,
  vp = typeof Promise == "function" ? Promise : void 0,
  a_ =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof vp < "u"
      ? function (e) {
          return vp.resolve(null).then(e).catch(l_);
        }
      : ld;
function l_(e) {
  setTimeout(function () {
    throw e;
  });
}
function ou(e, t) {
  var r = t,
    n = 0;
  do {
    var s = r.nextSibling;
    if ((e.removeChild(r), s && s.nodeType === 8))
      if (((r = s.data), r === "/$")) {
        if (n === 0) {
          e.removeChild(s), Pi(t);
          return;
        }
        n--;
      } else (r !== "$" && r !== "$?" && r !== "$!") || n++;
    r = s;
  } while (r);
  Pi(t);
}
function Rn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function yp(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var r = e.data;
      if (r === "$" || r === "$!" || r === "$?") {
        if (t === 0) return e;
        t--;
      } else r === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var No = Math.random().toString(36).slice(2),
  Er = "__reactFiber$" + No,
  Ii = "__reactProps$" + No,
  Gr = "__reactContainer$" + No,
  cd = "__reactEvents$" + No,
  c_ = "__reactListeners$" + No,
  u_ = "__reactHandles$" + No;
function Yn(e) {
  var t = e[Er];
  if (t) return t;
  for (var r = e.parentNode; r; ) {
    if ((t = r[Gr] || r[Er])) {
      if (
        ((r = t.alternate),
        t.child !== null || (r !== null && r.child !== null))
      )
        for (e = yp(e); e !== null; ) {
          if ((r = e[Er])) return r;
          e = yp(e);
        }
      return t;
    }
    (e = r), (r = e.parentNode);
  }
  return null;
}
function aa(e) {
  return (
    (e = e[Er] || e[Gr]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function qs(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(O(33));
}
function sc(e) {
  return e[Ii] || null;
}
var ud = [],
  Gs = -1;
function Mn(e) {
  return { current: e };
}
function Ee(e) {
  0 > Gs || ((e.current = ud[Gs]), (ud[Gs] = null), Gs--);
}
function we(e, t) {
  Gs++, (ud[Gs] = e.current), (e.current = t);
}
var In = {},
  rt = Mn(In),
  yt = Mn(!1),
  us = In;
function bo(e, t) {
  var r = e.type.contextTypes;
  if (!r) return In;
  var n = e.stateNode;
  if (n && n.__reactInternalMemoizedUnmaskedChildContext === t)
    return n.__reactInternalMemoizedMaskedChildContext;
  var s = {},
    o;
  for (o in r) s[o] = t[o];
  return (
    n &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    s
  );
}
function wt(e) {
  return (e = e.childContextTypes), e != null;
}
function Tl() {
  Ee(yt), Ee(rt);
}
function wp(e, t, r) {
  if (rt.current !== In) throw Error(O(168));
  we(rt, t), we(yt, r);
}
function Mv(e, t, r) {
  var n = e.stateNode;
  if (((t = t.childContextTypes), typeof n.getChildContext != "function"))
    return r;
  n = n.getChildContext();
  for (var s in n) if (!(s in t)) throw Error(O(108, Gx(e) || "Unknown", s));
  return Pe({}, r, n);
}
function Rl(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || In),
    (us = rt.current),
    we(rt, e),
    we(yt, yt.current),
    !0
  );
}
function bp(e, t, r) {
  var n = e.stateNode;
  if (!n) throw Error(O(169));
  r
    ? ((e = Mv(e, t, us)),
      (n.__reactInternalMemoizedMergedChildContext = e),
      Ee(yt),
      Ee(rt),
      we(rt, e))
    : Ee(yt),
    we(yt, r);
}
var zr = null,
  oc = !1,
  iu = !1;
function Uv(e) {
  zr === null ? (zr = [e]) : zr.push(e);
}
function d_(e) {
  (oc = !0), Uv(e);
}
function Un() {
  if (!iu && zr !== null) {
    iu = !0;
    var e = 0,
      t = pe;
    try {
      var r = zr;
      for (pe = 1; e < r.length; e++) {
        var n = r[e];
        do n = n(!0);
        while (n !== null);
      }
      (zr = null), (oc = !1);
    } catch (s) {
      throw (zr !== null && (zr = zr.slice(e + 1)), uv(Sh, Un), s);
    } finally {
      (pe = t), (iu = !1);
    }
  }
  return null;
}
var Js = [],
  Qs = 0,
  Pl = null,
  Nl = 0,
  Ut = [],
  Ft = 0,
  ds = null,
  Wr = 1,
  Vr = "";
function qn(e, t) {
  (Js[Qs++] = Nl), (Js[Qs++] = Pl), (Pl = e), (Nl = t);
}
function Fv(e, t, r) {
  (Ut[Ft++] = Wr), (Ut[Ft++] = Vr), (Ut[Ft++] = ds), (ds = e);
  var n = Wr;
  e = Vr;
  var s = 32 - or(n) - 1;
  (n &= ~(1 << s)), (r += 1);
  var o = 32 - or(t) + s;
  if (30 < o) {
    var i = s - (s % 5);
    (o = (n & ((1 << i) - 1)).toString(32)),
      (n >>= i),
      (s -= i),
      (Wr = (1 << (32 - or(t) + s)) | (r << s) | n),
      (Vr = o + e);
  } else (Wr = (1 << o) | (r << s) | n), (Vr = e);
}
function Ah(e) {
  e.return !== null && (qn(e, 1), Fv(e, 1, 0));
}
function jh(e) {
  for (; e === Pl; )
    (Pl = Js[--Qs]), (Js[Qs] = null), (Nl = Js[--Qs]), (Js[Qs] = null);
  for (; e === ds; )
    (ds = Ut[--Ft]),
      (Ut[Ft] = null),
      (Vr = Ut[--Ft]),
      (Ut[Ft] = null),
      (Wr = Ut[--Ft]),
      (Ut[Ft] = null);
}
var Ot = null,
  jt = null,
  ke = !1,
  sr = null;
function Bv(e, t) {
  var r = Bt(5, null, null, 0);
  (r.elementType = "DELETED"),
    (r.stateNode = t),
    (r.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [r]), (e.flags |= 16)) : t.push(r);
}
function xp(e, t) {
  switch (e.tag) {
    case 5:
      var r = e.type;
      return (
        (t =
          t.nodeType !== 1 || r.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Ot = e), (jt = Rn(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Ot = e), (jt = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((r = ds !== null ? { id: Wr, overflow: Vr } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: r,
              retryLane: 1073741824,
            }),
            (r = Bt(18, null, null, 0)),
            (r.stateNode = t),
            (r.return = e),
            (e.child = r),
            (Ot = e),
            (jt = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function dd(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function hd(e) {
  if (ke) {
    var t = jt;
    if (t) {
      var r = t;
      if (!xp(e, t)) {
        if (dd(e)) throw Error(O(418));
        t = Rn(r.nextSibling);
        var n = Ot;
        t && xp(e, t)
          ? Bv(n, r)
          : ((e.flags = (e.flags & -4097) | 2), (ke = !1), (Ot = e));
      }
    } else {
      if (dd(e)) throw Error(O(418));
      (e.flags = (e.flags & -4097) | 2), (ke = !1), (Ot = e);
    }
  }
}
function Sp(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Ot = e;
}
function Pa(e) {
  if (e !== Ot) return !1;
  if (!ke) return Sp(e), (ke = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !ad(e.type, e.memoizedProps))),
    t && (t = jt))
  ) {
    if (dd(e)) throw (zv(), Error(O(418)));
    for (; t; ) Bv(e, t), (t = Rn(t.nextSibling));
  }
  if ((Sp(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(O(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var r = e.data;
          if (r === "/$") {
            if (t === 0) {
              jt = Rn(e.nextSibling);
              break e;
            }
            t--;
          } else (r !== "$" && r !== "$!" && r !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      jt = null;
    }
  } else jt = Ot ? Rn(e.stateNode.nextSibling) : null;
  return !0;
}
function zv() {
  for (var e = jt; e; ) e = Rn(e.nextSibling);
}
function xo() {
  (jt = Ot = null), (ke = !1);
}
function Oh(e) {
  sr === null ? (sr = [e]) : sr.push(e);
}
var h_ = Zr.ReactCurrentBatchConfig;
function Jo(e, t, r) {
  if (
    ((e = r.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (r._owner) {
      if (((r = r._owner), r)) {
        if (r.tag !== 1) throw Error(O(309));
        var n = r.stateNode;
      }
      if (!n) throw Error(O(147, e));
      var s = n,
        o = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === o
        ? t.ref
        : ((t = function (i) {
            var a = s.refs;
            i === null ? delete a[o] : (a[o] = i);
          }),
          (t._stringRef = o),
          t);
    }
    if (typeof e != "string") throw Error(O(284));
    if (!r._owner) throw Error(O(290, e));
  }
  return e;
}
function Na(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      O(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function _p(e) {
  var t = e._init;
  return t(e._payload);
}
function Hv(e) {
  function t(w, g) {
    if (e) {
      var b = w.deletions;
      b === null ? ((w.deletions = [g]), (w.flags |= 16)) : b.push(g);
    }
  }
  function r(w, g) {
    if (!e) return null;
    for (; g !== null; ) t(w, g), (g = g.sibling);
    return null;
  }
  function n(w, g) {
    for (w = new Map(); g !== null; )
      g.key !== null ? w.set(g.key, g) : w.set(g.index, g), (g = g.sibling);
    return w;
  }
  function s(w, g) {
    return (w = jn(w, g)), (w.index = 0), (w.sibling = null), w;
  }
  function o(w, g, b) {
    return (
      (w.index = b),
      e
        ? ((b = w.alternate),
          b !== null
            ? ((b = b.index), b < g ? ((w.flags |= 2), g) : b)
            : ((w.flags |= 2), g))
        : ((w.flags |= 1048576), g)
    );
  }
  function i(w) {
    return e && w.alternate === null && (w.flags |= 2), w;
  }
  function a(w, g, b, S) {
    return g === null || g.tag !== 6
      ? ((g = fu(b, w.mode, S)), (g.return = w), g)
      : ((g = s(g, b)), (g.return = w), g);
  }
  function l(w, g, b, S) {
    var _ = b.type;
    return _ === Hs
      ? u(w, g, b.props.children, S, b.key)
      : g !== null &&
        (g.elementType === _ ||
          (typeof _ == "object" &&
            _ !== null &&
            _.$$typeof === dn &&
            _p(_) === g.type))
      ? ((S = s(g, b.props)), (S.ref = Jo(w, g, b)), (S.return = w), S)
      : ((S = ll(b.type, b.key, b.props, null, w.mode, S)),
        (S.ref = Jo(w, g, b)),
        (S.return = w),
        S);
  }
  function c(w, g, b, S) {
    return g === null ||
      g.tag !== 4 ||
      g.stateNode.containerInfo !== b.containerInfo ||
      g.stateNode.implementation !== b.implementation
      ? ((g = pu(b, w.mode, S)), (g.return = w), g)
      : ((g = s(g, b.children || [])), (g.return = w), g);
  }
  function u(w, g, b, S, _) {
    return g === null || g.tag !== 7
      ? ((g = ls(b, w.mode, S, _)), (g.return = w), g)
      : ((g = s(g, b)), (g.return = w), g);
  }
  function d(w, g, b) {
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return (g = fu("" + g, w.mode, b)), (g.return = w), g;
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case wa:
          return (
            (b = ll(g.type, g.key, g.props, null, w.mode, b)),
            (b.ref = Jo(w, null, g)),
            (b.return = w),
            b
          );
        case zs:
          return (g = pu(g, w.mode, b)), (g.return = w), g;
        case dn:
          var S = g._init;
          return d(w, S(g._payload), b);
      }
      if (ni(g) || Wo(g))
        return (g = ls(g, w.mode, b, null)), (g.return = w), g;
      Na(w, g);
    }
    return null;
  }
  function p(w, g, b, S) {
    var _ = g !== null ? g.key : null;
    if ((typeof b == "string" && b !== "") || typeof b == "number")
      return _ !== null ? null : a(w, g, "" + b, S);
    if (typeof b == "object" && b !== null) {
      switch (b.$$typeof) {
        case wa:
          return b.key === _ ? l(w, g, b, S) : null;
        case zs:
          return b.key === _ ? c(w, g, b, S) : null;
        case dn:
          return (_ = b._init), p(w, g, _(b._payload), S);
      }
      if (ni(b) || Wo(b)) return _ !== null ? null : u(w, g, b, S, null);
      Na(w, b);
    }
    return null;
  }
  function h(w, g, b, S, _) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return (w = w.get(b) || null), a(g, w, "" + S, _);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case wa:
          return (w = w.get(S.key === null ? b : S.key) || null), l(g, w, S, _);
        case zs:
          return (w = w.get(S.key === null ? b : S.key) || null), c(g, w, S, _);
        case dn:
          var k = S._init;
          return h(w, g, b, k(S._payload), _);
      }
      if (ni(S) || Wo(S)) return (w = w.get(b) || null), u(g, w, S, _, null);
      Na(g, S);
    }
    return null;
  }
  function x(w, g, b, S) {
    for (
      var _ = null, k = null, E = g, C = (g = 0), N = null;
      E !== null && C < b.length;
      C++
    ) {
      E.index > C ? ((N = E), (E = null)) : (N = E.sibling);
      var j = p(w, E, b[C], S);
      if (j === null) {
        E === null && (E = N);
        break;
      }
      e && E && j.alternate === null && t(w, E),
        (g = o(j, g, C)),
        k === null ? (_ = j) : (k.sibling = j),
        (k = j),
        (E = N);
    }
    if (C === b.length) return r(w, E), ke && qn(w, C), _;
    if (E === null) {
      for (; C < b.length; C++)
        (E = d(w, b[C], S)),
          E !== null &&
            ((g = o(E, g, C)), k === null ? (_ = E) : (k.sibling = E), (k = E));
      return ke && qn(w, C), _;
    }
    for (E = n(w, E); C < b.length; C++)
      (N = h(E, w, C, b[C], S)),
        N !== null &&
          (e && N.alternate !== null && E.delete(N.key === null ? C : N.key),
          (g = o(N, g, C)),
          k === null ? (_ = N) : (k.sibling = N),
          (k = N));
    return (
      e &&
        E.forEach(function (B) {
          return t(w, B);
        }),
      ke && qn(w, C),
      _
    );
  }
  function m(w, g, b, S) {
    var _ = Wo(b);
    if (typeof _ != "function") throw Error(O(150));
    if (((b = _.call(b)), b == null)) throw Error(O(151));
    for (
      var k = (_ = null), E = g, C = (g = 0), N = null, j = b.next();
      E !== null && !j.done;
      C++, j = b.next()
    ) {
      E.index > C ? ((N = E), (E = null)) : (N = E.sibling);
      var B = p(w, E, j.value, S);
      if (B === null) {
        E === null && (E = N);
        break;
      }
      e && E && B.alternate === null && t(w, E),
        (g = o(B, g, C)),
        k === null ? (_ = B) : (k.sibling = B),
        (k = B),
        (E = N);
    }
    if (j.done) return r(w, E), ke && qn(w, C), _;
    if (E === null) {
      for (; !j.done; C++, j = b.next())
        (j = d(w, j.value, S)),
          j !== null &&
            ((g = o(j, g, C)), k === null ? (_ = j) : (k.sibling = j), (k = j));
      return ke && qn(w, C), _;
    }
    for (E = n(w, E); !j.done; C++, j = b.next())
      (j = h(E, w, C, j.value, S)),
        j !== null &&
          (e && j.alternate !== null && E.delete(j.key === null ? C : j.key),
          (g = o(j, g, C)),
          k === null ? (_ = j) : (k.sibling = j),
          (k = j));
    return (
      e &&
        E.forEach(function ($) {
          return t(w, $);
        }),
      ke && qn(w, C),
      _
    );
  }
  function y(w, g, b, S) {
    if (
      (typeof b == "object" &&
        b !== null &&
        b.type === Hs &&
        b.key === null &&
        (b = b.props.children),
      typeof b == "object" && b !== null)
    ) {
      switch (b.$$typeof) {
        case wa:
          e: {
            for (var _ = b.key, k = g; k !== null; ) {
              if (k.key === _) {
                if (((_ = b.type), _ === Hs)) {
                  if (k.tag === 7) {
                    r(w, k.sibling),
                      (g = s(k, b.props.children)),
                      (g.return = w),
                      (w = g);
                    break e;
                  }
                } else if (
                  k.elementType === _ ||
                  (typeof _ == "object" &&
                    _ !== null &&
                    _.$$typeof === dn &&
                    _p(_) === k.type)
                ) {
                  r(w, k.sibling),
                    (g = s(k, b.props)),
                    (g.ref = Jo(w, k, b)),
                    (g.return = w),
                    (w = g);
                  break e;
                }
                r(w, k);
                break;
              } else t(w, k);
              k = k.sibling;
            }
            b.type === Hs
              ? ((g = ls(b.props.children, w.mode, S, b.key)),
                (g.return = w),
                (w = g))
              : ((S = ll(b.type, b.key, b.props, null, w.mode, S)),
                (S.ref = Jo(w, g, b)),
                (S.return = w),
                (w = S));
          }
          return i(w);
        case zs:
          e: {
            for (k = b.key; g !== null; ) {
              if (g.key === k)
                if (
                  g.tag === 4 &&
                  g.stateNode.containerInfo === b.containerInfo &&
                  g.stateNode.implementation === b.implementation
                ) {
                  r(w, g.sibling),
                    (g = s(g, b.children || [])),
                    (g.return = w),
                    (w = g);
                  break e;
                } else {
                  r(w, g);
                  break;
                }
              else t(w, g);
              g = g.sibling;
            }
            (g = pu(b, w.mode, S)), (g.return = w), (w = g);
          }
          return i(w);
        case dn:
          return (k = b._init), y(w, g, k(b._payload), S);
      }
      if (ni(b)) return x(w, g, b, S);
      if (Wo(b)) return m(w, g, b, S);
      Na(w, b);
    }
    return (typeof b == "string" && b !== "") || typeof b == "number"
      ? ((b = "" + b),
        g !== null && g.tag === 6
          ? (r(w, g.sibling), (g = s(g, b)), (g.return = w), (w = g))
          : (r(w, g), (g = fu(b, w.mode, S)), (g.return = w), (w = g)),
        i(w))
      : r(w, g);
  }
  return y;
}
var So = Hv(!0),
  Wv = Hv(!1),
  Al = Mn(null),
  jl = null,
  Ys = null,
  Ih = null;
function Lh() {
  Ih = Ys = jl = null;
}
function Dh(e) {
  var t = Al.current;
  Ee(Al), (e._currentValue = t);
}
function fd(e, t, r) {
  for (; e !== null; ) {
    var n = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
        : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
      e === r)
    )
      break;
    e = e.return;
  }
}
function so(e, t) {
  (jl = e),
    (Ih = Ys = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (vt = !0), (e.firstContext = null));
}
function Ht(e) {
  var t = e._currentValue;
  if (Ih !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), Ys === null)) {
      if (jl === null) throw Error(O(308));
      (Ys = e), (jl.dependencies = { lanes: 0, firstContext: e });
    } else Ys = Ys.next = e;
  return t;
}
var Xn = null;
function $h(e) {
  Xn === null ? (Xn = [e]) : Xn.push(e);
}
function Vv(e, t, r, n) {
  var s = t.interleaved;
  return (
    s === null ? ((r.next = r), $h(t)) : ((r.next = s.next), (s.next = r)),
    (t.interleaved = r),
    Jr(e, n)
  );
}
function Jr(e, t) {
  e.lanes |= t;
  var r = e.alternate;
  for (r !== null && (r.lanes |= t), r = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (r = e.alternate),
      r !== null && (r.childLanes |= t),
      (r = e),
      (e = e.return);
  return r.tag === 3 ? r.stateNode : null;
}
var hn = !1;
function Mh(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Kv(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function Kr(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Pn(e, t, r) {
  var n = e.updateQueue;
  if (n === null) return null;
  if (((n = n.shared), de & 2)) {
    var s = n.pending;
    return (
      s === null ? (t.next = t) : ((t.next = s.next), (s.next = t)),
      (n.pending = t),
      Jr(e, r)
    );
  }
  return (
    (s = n.interleaved),
    s === null ? ((t.next = t), $h(n)) : ((t.next = s.next), (s.next = t)),
    (n.interleaved = t),
    Jr(e, r)
  );
}
function rl(e, t, r) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (r & 4194240) !== 0))
  ) {
    var n = t.lanes;
    (n &= e.pendingLanes), (r |= n), (t.lanes = r), _h(e, r);
  }
}
function Ep(e, t) {
  var r = e.updateQueue,
    n = e.alternate;
  if (n !== null && ((n = n.updateQueue), r === n)) {
    var s = null,
      o = null;
    if (((r = r.firstBaseUpdate), r !== null)) {
      do {
        var i = {
          eventTime: r.eventTime,
          lane: r.lane,
          tag: r.tag,
          payload: r.payload,
          callback: r.callback,
          next: null,
        };
        o === null ? (s = o = i) : (o = o.next = i), (r = r.next);
      } while (r !== null);
      o === null ? (s = o = t) : (o = o.next = t);
    } else s = o = t;
    (r = {
      baseState: n.baseState,
      firstBaseUpdate: s,
      lastBaseUpdate: o,
      shared: n.shared,
      effects: n.effects,
    }),
      (e.updateQueue = r);
    return;
  }
  (e = r.lastBaseUpdate),
    e === null ? (r.firstBaseUpdate = t) : (e.next = t),
    (r.lastBaseUpdate = t);
}
function Ol(e, t, r, n) {
  var s = e.updateQueue;
  hn = !1;
  var o = s.firstBaseUpdate,
    i = s.lastBaseUpdate,
    a = s.shared.pending;
  if (a !== null) {
    s.shared.pending = null;
    var l = a,
      c = l.next;
    (l.next = null), i === null ? (o = c) : (i.next = c), (i = l);
    var u = e.alternate;
    u !== null &&
      ((u = u.updateQueue),
      (a = u.lastBaseUpdate),
      a !== i &&
        (a === null ? (u.firstBaseUpdate = c) : (a.next = c),
        (u.lastBaseUpdate = l)));
  }
  if (o !== null) {
    var d = s.baseState;
    (i = 0), (u = c = l = null), (a = o);
    do {
      var p = a.lane,
        h = a.eventTime;
      if ((n & p) === p) {
        u !== null &&
          (u = u.next =
            {
              eventTime: h,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var x = e,
            m = a;
          switch (((p = t), (h = r), m.tag)) {
            case 1:
              if (((x = m.payload), typeof x == "function")) {
                d = x.call(h, d, p);
                break e;
              }
              d = x;
              break e;
            case 3:
              x.flags = (x.flags & -65537) | 128;
            case 0:
              if (
                ((x = m.payload),
                (p = typeof x == "function" ? x.call(h, d, p) : x),
                p == null)
              )
                break e;
              d = Pe({}, d, p);
              break e;
            case 2:
              hn = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (p = s.effects),
          p === null ? (s.effects = [a]) : p.push(a));
      } else
        (h = {
          eventTime: h,
          lane: p,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          u === null ? ((c = u = h), (l = d)) : (u = u.next = h),
          (i |= p);
      if (((a = a.next), a === null)) {
        if (((a = s.shared.pending), a === null)) break;
        (p = a),
          (a = p.next),
          (p.next = null),
          (s.lastBaseUpdate = p),
          (s.shared.pending = null);
      }
    } while (!0);
    if (
      (u === null && (l = d),
      (s.baseState = l),
      (s.firstBaseUpdate = c),
      (s.lastBaseUpdate = u),
      (t = s.shared.interleaved),
      t !== null)
    ) {
      s = t;
      do (i |= s.lane), (s = s.next);
      while (s !== t);
    } else o === null && (s.shared.lanes = 0);
    (fs |= i), (e.lanes = i), (e.memoizedState = d);
  }
}
function kp(e, t, r) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var n = e[t],
        s = n.callback;
      if (s !== null) {
        if (((n.callback = null), (n = r), typeof s != "function"))
          throw Error(O(191, s));
        s.call(n);
      }
    }
}
var la = {},
  Rr = Mn(la),
  Li = Mn(la),
  Di = Mn(la);
function Zn(e) {
  if (e === la) throw Error(O(174));
  return e;
}
function Uh(e, t) {
  switch ((we(Di, t), we(Li, e), we(Rr, la), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : qu(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = qu(t, e));
  }
  Ee(Rr), we(Rr, t);
}
function _o() {
  Ee(Rr), Ee(Li), Ee(Di);
}
function qv(e) {
  Zn(Di.current);
  var t = Zn(Rr.current),
    r = qu(t, e.type);
  t !== r && (we(Li, e), we(Rr, r));
}
function Fh(e) {
  Li.current === e && (Ee(Rr), Ee(Li));
}
var Te = Mn(0);
function Il(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var r = t.memoizedState;
      if (
        r !== null &&
        ((r = r.dehydrated), r === null || r.data === "$?" || r.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var au = [];
function Bh() {
  for (var e = 0; e < au.length; e++)
    au[e]._workInProgressVersionPrimary = null;
  au.length = 0;
}
var nl = Zr.ReactCurrentDispatcher,
  lu = Zr.ReactCurrentBatchConfig,
  hs = 0,
  Re = null,
  Me = null,
  ze = null,
  Ll = !1,
  mi = !1,
  $i = 0,
  f_ = 0;
function Xe() {
  throw Error(O(321));
}
function zh(e, t) {
  if (t === null) return !1;
  for (var r = 0; r < t.length && r < e.length; r++)
    if (!ar(e[r], t[r])) return !1;
  return !0;
}
function Hh(e, t, r, n, s, o) {
  if (
    ((hs = o),
    (Re = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (nl.current = e === null || e.memoizedState === null ? v_ : y_),
    (e = r(n, s)),
    mi)
  ) {
    o = 0;
    do {
      if (((mi = !1), ($i = 0), 25 <= o)) throw Error(O(301));
      (o += 1),
        (ze = Me = null),
        (t.updateQueue = null),
        (nl.current = w_),
        (e = r(n, s));
    } while (mi);
  }
  if (
    ((nl.current = Dl),
    (t = Me !== null && Me.next !== null),
    (hs = 0),
    (ze = Me = Re = null),
    (Ll = !1),
    t)
  )
    throw Error(O(300));
  return e;
}
function Wh() {
  var e = $i !== 0;
  return ($i = 0), e;
}
function yr() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return ze === null ? (Re.memoizedState = ze = e) : (ze = ze.next = e), ze;
}
function Wt() {
  if (Me === null) {
    var e = Re.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Me.next;
  var t = ze === null ? Re.memoizedState : ze.next;
  if (t !== null) (ze = t), (Me = e);
  else {
    if (e === null) throw Error(O(310));
    (Me = e),
      (e = {
        memoizedState: Me.memoizedState,
        baseState: Me.baseState,
        baseQueue: Me.baseQueue,
        queue: Me.queue,
        next: null,
      }),
      ze === null ? (Re.memoizedState = ze = e) : (ze = ze.next = e);
  }
  return ze;
}
function Mi(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function cu(e) {
  var t = Wt(),
    r = t.queue;
  if (r === null) throw Error(O(311));
  r.lastRenderedReducer = e;
  var n = Me,
    s = n.baseQueue,
    o = r.pending;
  if (o !== null) {
    if (s !== null) {
      var i = s.next;
      (s.next = o.next), (o.next = i);
    }
    (n.baseQueue = s = o), (r.pending = null);
  }
  if (s !== null) {
    (o = s.next), (n = n.baseState);
    var a = (i = null),
      l = null,
      c = o;
    do {
      var u = c.lane;
      if ((hs & u) === u)
        l !== null &&
          (l = l.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (n = c.hasEagerState ? c.eagerState : e(n, c.action));
      else {
        var d = {
          lane: u,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        l === null ? ((a = l = d), (i = n)) : (l = l.next = d),
          (Re.lanes |= u),
          (fs |= u);
      }
      c = c.next;
    } while (c !== null && c !== o);
    l === null ? (i = n) : (l.next = a),
      ar(n, t.memoizedState) || (vt = !0),
      (t.memoizedState = n),
      (t.baseState = i),
      (t.baseQueue = l),
      (r.lastRenderedState = n);
  }
  if (((e = r.interleaved), e !== null)) {
    s = e;
    do (o = s.lane), (Re.lanes |= o), (fs |= o), (s = s.next);
    while (s !== e);
  } else s === null && (r.lanes = 0);
  return [t.memoizedState, r.dispatch];
}
function uu(e) {
  var t = Wt(),
    r = t.queue;
  if (r === null) throw Error(O(311));
  r.lastRenderedReducer = e;
  var n = r.dispatch,
    s = r.pending,
    o = t.memoizedState;
  if (s !== null) {
    r.pending = null;
    var i = (s = s.next);
    do (o = e(o, i.action)), (i = i.next);
    while (i !== s);
    ar(o, t.memoizedState) || (vt = !0),
      (t.memoizedState = o),
      t.baseQueue === null && (t.baseState = o),
      (r.lastRenderedState = o);
  }
  return [o, n];
}
function Gv() {}
function Jv(e, t) {
  var r = Re,
    n = Wt(),
    s = t(),
    o = !ar(n.memoizedState, s);
  if (
    (o && ((n.memoizedState = s), (vt = !0)),
    (n = n.queue),
    Vh(Xv.bind(null, r, n, e), [e]),
    n.getSnapshot !== t || o || (ze !== null && ze.memoizedState.tag & 1))
  ) {
    if (
      ((r.flags |= 2048),
      Ui(9, Yv.bind(null, r, n, s, t), void 0, null),
      He === null)
    )
      throw Error(O(349));
    hs & 30 || Qv(r, t, s);
  }
  return s;
}
function Qv(e, t, r) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: r }),
    (t = Re.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Re.updateQueue = t),
        (t.stores = [e]))
      : ((r = t.stores), r === null ? (t.stores = [e]) : r.push(e));
}
function Yv(e, t, r, n) {
  (t.value = r), (t.getSnapshot = n), Zv(t) && ey(e);
}
function Xv(e, t, r) {
  return r(function () {
    Zv(t) && ey(e);
  });
}
function Zv(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var r = t();
    return !ar(e, r);
  } catch {
    return !0;
  }
}
function ey(e) {
  var t = Jr(e, 1);
  t !== null && ir(t, e, 1, -1);
}
function Cp(e) {
  var t = yr();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Mi,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = g_.bind(null, Re, e)),
    [t.memoizedState, e]
  );
}
function Ui(e, t, r, n) {
  return (
    (e = { tag: e, create: t, destroy: r, deps: n, next: null }),
    (t = Re.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (Re.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((r = t.lastEffect),
        r === null
          ? (t.lastEffect = e.next = e)
          : ((n = r.next), (r.next = e), (e.next = n), (t.lastEffect = e))),
    e
  );
}
function ty() {
  return Wt().memoizedState;
}
function sl(e, t, r, n) {
  var s = yr();
  (Re.flags |= e),
    (s.memoizedState = Ui(1 | t, r, void 0, n === void 0 ? null : n));
}
function ic(e, t, r, n) {
  var s = Wt();
  n = n === void 0 ? null : n;
  var o = void 0;
  if (Me !== null) {
    var i = Me.memoizedState;
    if (((o = i.destroy), n !== null && zh(n, i.deps))) {
      s.memoizedState = Ui(t, r, o, n);
      return;
    }
  }
  (Re.flags |= e), (s.memoizedState = Ui(1 | t, r, o, n));
}
function Tp(e, t) {
  return sl(8390656, 8, e, t);
}
function Vh(e, t) {
  return ic(2048, 8, e, t);
}
function ry(e, t) {
  return ic(4, 2, e, t);
}
function ny(e, t) {
  return ic(4, 4, e, t);
}
function sy(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function oy(e, t, r) {
  return (
    (r = r != null ? r.concat([e]) : null), ic(4, 4, sy.bind(null, t, e), r)
  );
}
function Kh() {}
function iy(e, t) {
  var r = Wt();
  t = t === void 0 ? null : t;
  var n = r.memoizedState;
  return n !== null && t !== null && zh(t, n[1])
    ? n[0]
    : ((r.memoizedState = [e, t]), e);
}
function ay(e, t) {
  var r = Wt();
  t = t === void 0 ? null : t;
  var n = r.memoizedState;
  return n !== null && t !== null && zh(t, n[1])
    ? n[0]
    : ((e = e()), (r.memoizedState = [e, t]), e);
}
function ly(e, t, r) {
  return hs & 21
    ? (ar(r, t) || ((r = fv()), (Re.lanes |= r), (fs |= r), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (vt = !0)), (e.memoizedState = r));
}
function p_(e, t) {
  var r = pe;
  (pe = r !== 0 && 4 > r ? r : 4), e(!0);
  var n = lu.transition;
  lu.transition = {};
  try {
    e(!1), t();
  } finally {
    (pe = r), (lu.transition = n);
  }
}
function cy() {
  return Wt().memoizedState;
}
function m_(e, t, r) {
  var n = An(e);
  if (
    ((r = {
      lane: n,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    uy(e))
  )
    dy(t, r);
  else if (((r = Vv(e, t, r, n)), r !== null)) {
    var s = dt();
    ir(r, e, n, s), hy(r, t, n);
  }
}
function g_(e, t, r) {
  var n = An(e),
    s = { lane: n, action: r, hasEagerState: !1, eagerState: null, next: null };
  if (uy(e)) dy(t, s);
  else {
    var o = e.alternate;
    if (
      e.lanes === 0 &&
      (o === null || o.lanes === 0) &&
      ((o = t.lastRenderedReducer), o !== null)
    )
      try {
        var i = t.lastRenderedState,
          a = o(i, r);
        if (((s.hasEagerState = !0), (s.eagerState = a), ar(a, i))) {
          var l = t.interleaved;
          l === null
            ? ((s.next = s), $h(t))
            : ((s.next = l.next), (l.next = s)),
            (t.interleaved = s);
          return;
        }
      } catch {
      } finally {
      }
    (r = Vv(e, t, s, n)),
      r !== null && ((s = dt()), ir(r, e, n, s), hy(r, t, n));
  }
}
function uy(e) {
  var t = e.alternate;
  return e === Re || (t !== null && t === Re);
}
function dy(e, t) {
  mi = Ll = !0;
  var r = e.pending;
  r === null ? (t.next = t) : ((t.next = r.next), (r.next = t)),
    (e.pending = t);
}
function hy(e, t, r) {
  if (r & 4194240) {
    var n = t.lanes;
    (n &= e.pendingLanes), (r |= n), (t.lanes = r), _h(e, r);
  }
}
var Dl = {
    readContext: Ht,
    useCallback: Xe,
    useContext: Xe,
    useEffect: Xe,
    useImperativeHandle: Xe,
    useInsertionEffect: Xe,
    useLayoutEffect: Xe,
    useMemo: Xe,
    useReducer: Xe,
    useRef: Xe,
    useState: Xe,
    useDebugValue: Xe,
    useDeferredValue: Xe,
    useTransition: Xe,
    useMutableSource: Xe,
    useSyncExternalStore: Xe,
    useId: Xe,
    unstable_isNewReconciler: !1,
  },
  v_ = {
    readContext: Ht,
    useCallback: function (e, t) {
      return (yr().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: Ht,
    useEffect: Tp,
    useImperativeHandle: function (e, t, r) {
      return (
        (r = r != null ? r.concat([e]) : null),
        sl(4194308, 4, sy.bind(null, t, e), r)
      );
    },
    useLayoutEffect: function (e, t) {
      return sl(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return sl(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var r = yr();
      return (
        (t = t === void 0 ? null : t), (e = e()), (r.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, r) {
      var n = yr();
      return (
        (t = r !== void 0 ? r(t) : t),
        (n.memoizedState = n.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (n.queue = e),
        (e = e.dispatch = m_.bind(null, Re, e)),
        [n.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = yr();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: Cp,
    useDebugValue: Kh,
    useDeferredValue: function (e) {
      return (yr().memoizedState = e);
    },
    useTransition: function () {
      var e = Cp(!1),
        t = e[0];
      return (e = p_.bind(null, e[1])), (yr().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, r) {
      var n = Re,
        s = yr();
      if (ke) {
        if (r === void 0) throw Error(O(407));
        r = r();
      } else {
        if (((r = t()), He === null)) throw Error(O(349));
        hs & 30 || Qv(n, t, r);
      }
      s.memoizedState = r;
      var o = { value: r, getSnapshot: t };
      return (
        (s.queue = o),
        Tp(Xv.bind(null, n, o, e), [e]),
        (n.flags |= 2048),
        Ui(9, Yv.bind(null, n, o, r, t), void 0, null),
        r
      );
    },
    useId: function () {
      var e = yr(),
        t = He.identifierPrefix;
      if (ke) {
        var r = Vr,
          n = Wr;
        (r = (n & ~(1 << (32 - or(n) - 1))).toString(32) + r),
          (t = ":" + t + "R" + r),
          (r = $i++),
          0 < r && (t += "H" + r.toString(32)),
          (t += ":");
      } else (r = f_++), (t = ":" + t + "r" + r.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  y_ = {
    readContext: Ht,
    useCallback: iy,
    useContext: Ht,
    useEffect: Vh,
    useImperativeHandle: oy,
    useInsertionEffect: ry,
    useLayoutEffect: ny,
    useMemo: ay,
    useReducer: cu,
    useRef: ty,
    useState: function () {
      return cu(Mi);
    },
    useDebugValue: Kh,
    useDeferredValue: function (e) {
      var t = Wt();
      return ly(t, Me.memoizedState, e);
    },
    useTransition: function () {
      var e = cu(Mi)[0],
        t = Wt().memoizedState;
      return [e, t];
    },
    useMutableSource: Gv,
    useSyncExternalStore: Jv,
    useId: cy,
    unstable_isNewReconciler: !1,
  },
  w_ = {
    readContext: Ht,
    useCallback: iy,
    useContext: Ht,
    useEffect: Vh,
    useImperativeHandle: oy,
    useInsertionEffect: ry,
    useLayoutEffect: ny,
    useMemo: ay,
    useReducer: uu,
    useRef: ty,
    useState: function () {
      return uu(Mi);
    },
    useDebugValue: Kh,
    useDeferredValue: function (e) {
      var t = Wt();
      return Me === null ? (t.memoizedState = e) : ly(t, Me.memoizedState, e);
    },
    useTransition: function () {
      var e = uu(Mi)[0],
        t = Wt().memoizedState;
      return [e, t];
    },
    useMutableSource: Gv,
    useSyncExternalStore: Jv,
    useId: cy,
    unstable_isNewReconciler: !1,
  };
function Xt(e, t) {
  if (e && e.defaultProps) {
    (t = Pe({}, t)), (e = e.defaultProps);
    for (var r in e) t[r] === void 0 && (t[r] = e[r]);
    return t;
  }
  return t;
}
function pd(e, t, r, n) {
  (t = e.memoizedState),
    (r = r(n, t)),
    (r = r == null ? t : Pe({}, t, r)),
    (e.memoizedState = r),
    e.lanes === 0 && (e.updateQueue.baseState = r);
}
var ac = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? ws(e) === e : !1;
  },
  enqueueSetState: function (e, t, r) {
    e = e._reactInternals;
    var n = dt(),
      s = An(e),
      o = Kr(n, s);
    (o.payload = t),
      r != null && (o.callback = r),
      (t = Pn(e, o, s)),
      t !== null && (ir(t, e, s, n), rl(t, e, s));
  },
  enqueueReplaceState: function (e, t, r) {
    e = e._reactInternals;
    var n = dt(),
      s = An(e),
      o = Kr(n, s);
    (o.tag = 1),
      (o.payload = t),
      r != null && (o.callback = r),
      (t = Pn(e, o, s)),
      t !== null && (ir(t, e, s, n), rl(t, e, s));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var r = dt(),
      n = An(e),
      s = Kr(r, n);
    (s.tag = 2),
      t != null && (s.callback = t),
      (t = Pn(e, s, n)),
      t !== null && (ir(t, e, n, r), rl(t, e, n));
  },
};
function Rp(e, t, r, n, s, o, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(n, o, i)
      : t.prototype && t.prototype.isPureReactComponent
      ? !Ai(r, n) || !Ai(s, o)
      : !0
  );
}
function fy(e, t, r) {
  var n = !1,
    s = In,
    o = t.contextType;
  return (
    typeof o == "object" && o !== null
      ? (o = Ht(o))
      : ((s = wt(t) ? us : rt.current),
        (n = t.contextTypes),
        (o = (n = n != null) ? bo(e, s) : In)),
    (t = new t(r, o)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = ac),
    (e.stateNode = t),
    (t._reactInternals = e),
    n &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = s),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    t
  );
}
function Pp(e, t, r, n) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(r, n),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(r, n),
    t.state !== e && ac.enqueueReplaceState(t, t.state, null);
}
function md(e, t, r, n) {
  var s = e.stateNode;
  (s.props = r), (s.state = e.memoizedState), (s.refs = {}), Mh(e);
  var o = t.contextType;
  typeof o == "object" && o !== null
    ? (s.context = Ht(o))
    : ((o = wt(t) ? us : rt.current), (s.context = bo(e, o))),
    (s.state = e.memoizedState),
    (o = t.getDerivedStateFromProps),
    typeof o == "function" && (pd(e, t, o, r), (s.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function" ||
      (typeof s.UNSAFE_componentWillMount != "function" &&
        typeof s.componentWillMount != "function") ||
      ((t = s.state),
      typeof s.componentWillMount == "function" && s.componentWillMount(),
      typeof s.UNSAFE_componentWillMount == "function" &&
        s.UNSAFE_componentWillMount(),
      t !== s.state && ac.enqueueReplaceState(s, s.state, null),
      Ol(e, r, s, n),
      (s.state = e.memoizedState)),
    typeof s.componentDidMount == "function" && (e.flags |= 4194308);
}
function Eo(e, t) {
  try {
    var r = "",
      n = t;
    do (r += qx(n)), (n = n.return);
    while (n);
    var s = r;
  } catch (o) {
    s =
      `
Error generating stack: ` +
      o.message +
      `
` +
      o.stack;
  }
  return { value: e, source: t, stack: s, digest: null };
}
function du(e, t, r) {
  return { value: e, source: null, stack: r ?? null, digest: t ?? null };
}
function gd(e, t) {
  try {
    console.error(t.value);
  } catch (r) {
    setTimeout(function () {
      throw r;
    });
  }
}
var b_ = typeof WeakMap == "function" ? WeakMap : Map;
function py(e, t, r) {
  (r = Kr(-1, r)), (r.tag = 3), (r.payload = { element: null });
  var n = t.value;
  return (
    (r.callback = function () {
      Ml || ((Ml = !0), (Cd = n)), gd(e, t);
    }),
    r
  );
}
function my(e, t, r) {
  (r = Kr(-1, r)), (r.tag = 3);
  var n = e.type.getDerivedStateFromError;
  if (typeof n == "function") {
    var s = t.value;
    (r.payload = function () {
      return n(s);
    }),
      (r.callback = function () {
        gd(e, t);
      });
  }
  var o = e.stateNode;
  return (
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (r.callback = function () {
        gd(e, t),
          typeof n != "function" &&
            (Nn === null ? (Nn = new Set([this])) : Nn.add(this));
        var i = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: i !== null ? i : "",
        });
      }),
    r
  );
}
function Np(e, t, r) {
  var n = e.pingCache;
  if (n === null) {
    n = e.pingCache = new b_();
    var s = new Set();
    n.set(t, s);
  } else (s = n.get(t)), s === void 0 && ((s = new Set()), n.set(t, s));
  s.has(r) || (s.add(r), (e = I_.bind(null, e, t, r)), t.then(e, e));
}
function Ap(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function jp(e, t, r, n, s) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = s), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (r.flags |= 131072),
          (r.flags &= -52805),
          r.tag === 1 &&
            (r.alternate === null
              ? (r.tag = 17)
              : ((t = Kr(-1, 1)), (t.tag = 2), Pn(r, t, 1))),
          (r.lanes |= 1)),
      e);
}
var x_ = Zr.ReactCurrentOwner,
  vt = !1;
function ct(e, t, r, n) {
  t.child = e === null ? Wv(t, null, r, n) : So(t, e.child, r, n);
}
function Op(e, t, r, n, s) {
  r = r.render;
  var o = t.ref;
  return (
    so(t, s),
    (n = Hh(e, t, r, n, o, s)),
    (r = Wh()),
    e !== null && !vt
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~s),
        Qr(e, t, s))
      : (ke && r && Ah(t), (t.flags |= 1), ct(e, t, n, s), t.child)
  );
}
function Ip(e, t, r, n, s) {
  if (e === null) {
    var o = r.type;
    return typeof o == "function" &&
      !ef(o) &&
      o.defaultProps === void 0 &&
      r.compare === null &&
      r.defaultProps === void 0
      ? ((t.tag = 15), (t.type = o), gy(e, t, o, n, s))
      : ((e = ll(r.type, null, n, t, t.mode, s)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((o = e.child), !(e.lanes & s))) {
    var i = o.memoizedProps;
    if (
      ((r = r.compare), (r = r !== null ? r : Ai), r(i, n) && e.ref === t.ref)
    )
      return Qr(e, t, s);
  }
  return (
    (t.flags |= 1),
    (e = jn(o, n)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function gy(e, t, r, n, s) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Ai(o, n) && e.ref === t.ref)
      if (((vt = !1), (t.pendingProps = n = o), (e.lanes & s) !== 0))
        e.flags & 131072 && (vt = !0);
      else return (t.lanes = e.lanes), Qr(e, t, s);
  }
  return vd(e, t, r, n, s);
}
function vy(e, t, r) {
  var n = t.pendingProps,
    s = n.children,
    o = e !== null ? e.memoizedState : null;
  if (n.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        we(Zs, Pt),
        (Pt |= r);
    else {
      if (!(r & 1073741824))
        return (
          (e = o !== null ? o.baseLanes | r : r),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          we(Zs, Pt),
          (Pt |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (n = o !== null ? o.baseLanes : r),
        we(Zs, Pt),
        (Pt |= n);
    }
  else
    o !== null ? ((n = o.baseLanes | r), (t.memoizedState = null)) : (n = r),
      we(Zs, Pt),
      (Pt |= n);
  return ct(e, t, s, r), t.child;
}
function yy(e, t) {
  var r = t.ref;
  ((e === null && r !== null) || (e !== null && e.ref !== r)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function vd(e, t, r, n, s) {
  var o = wt(r) ? us : rt.current;
  return (
    (o = bo(t, o)),
    so(t, s),
    (r = Hh(e, t, r, n, o, s)),
    (n = Wh()),
    e !== null && !vt
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~s),
        Qr(e, t, s))
      : (ke && n && Ah(t), (t.flags |= 1), ct(e, t, r, s), t.child)
  );
}
function Lp(e, t, r, n, s) {
  if (wt(r)) {
    var o = !0;
    Rl(t);
  } else o = !1;
  if ((so(t, s), t.stateNode === null))
    ol(e, t), fy(t, r, n), md(t, r, n, s), (n = !0);
  else if (e === null) {
    var i = t.stateNode,
      a = t.memoizedProps;
    i.props = a;
    var l = i.context,
      c = r.contextType;
    typeof c == "object" && c !== null
      ? (c = Ht(c))
      : ((c = wt(r) ? us : rt.current), (c = bo(t, c)));
    var u = r.getDerivedStateFromProps,
      d =
        typeof u == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function";
    d ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((a !== n || l !== c) && Pp(t, i, n, c)),
      (hn = !1);
    var p = t.memoizedState;
    (i.state = p),
      Ol(t, n, i, s),
      (l = t.memoizedState),
      a !== n || p !== l || yt.current || hn
        ? (typeof u == "function" && (pd(t, r, u, n), (l = t.memoizedState)),
          (a = hn || Rp(t, r, a, n, p, l, c))
            ? (d ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
              typeof i.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = n),
              (t.memoizedState = l)),
          (i.props = n),
          (i.state = l),
          (i.context = c),
          (n = a))
        : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
          (n = !1));
  } else {
    (i = t.stateNode),
      Kv(e, t),
      (a = t.memoizedProps),
      (c = t.type === t.elementType ? a : Xt(t.type, a)),
      (i.props = c),
      (d = t.pendingProps),
      (p = i.context),
      (l = r.contextType),
      typeof l == "object" && l !== null
        ? (l = Ht(l))
        : ((l = wt(r) ? us : rt.current), (l = bo(t, l)));
    var h = r.getDerivedStateFromProps;
    (u =
      typeof h == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function") ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((a !== d || p !== l) && Pp(t, i, n, l)),
      (hn = !1),
      (p = t.memoizedState),
      (i.state = p),
      Ol(t, n, i, s);
    var x = t.memoizedState;
    a !== d || p !== x || yt.current || hn
      ? (typeof h == "function" && (pd(t, r, h, n), (x = t.memoizedState)),
        (c = hn || Rp(t, r, c, n, p, x, l) || !1)
          ? (u ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(n, x, l),
              typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(n, x, l)),
            typeof i.componentDidUpdate == "function" && (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof i.componentDidUpdate != "function" ||
              (a === e.memoizedProps && p === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && p === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = n),
            (t.memoizedState = x)),
        (i.props = n),
        (i.state = x),
        (i.context = l),
        (n = c))
      : (typeof i.componentDidUpdate != "function" ||
          (a === e.memoizedProps && p === e.memoizedState) ||
          (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && p === e.memoizedState) ||
          (t.flags |= 1024),
        (n = !1));
  }
  return yd(e, t, r, n, o, s);
}
function yd(e, t, r, n, s, o) {
  yy(e, t);
  var i = (t.flags & 128) !== 0;
  if (!n && !i) return s && bp(t, r, !1), Qr(e, t, o);
  (n = t.stateNode), (x_.current = t);
  var a =
    i && typeof r.getDerivedStateFromError != "function" ? null : n.render();
  return (
    (t.flags |= 1),
    e !== null && i
      ? ((t.child = So(t, e.child, null, o)), (t.child = So(t, null, a, o)))
      : ct(e, t, a, o),
    (t.memoizedState = n.state),
    s && bp(t, r, !0),
    t.child
  );
}
function wy(e) {
  var t = e.stateNode;
  t.pendingContext
    ? wp(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && wp(e, t.context, !1),
    Uh(e, t.containerInfo);
}
function Dp(e, t, r, n, s) {
  return xo(), Oh(s), (t.flags |= 256), ct(e, t, r, n), t.child;
}
var wd = { dehydrated: null, treeContext: null, retryLane: 0 };
function bd(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function by(e, t, r) {
  var n = t.pendingProps,
    s = Te.current,
    o = !1,
    i = (t.flags & 128) !== 0,
    a;
  if (
    ((a = i) ||
      (a = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0),
    a
      ? ((o = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (s |= 1),
    we(Te, s & 1),
    e === null)
  )
    return (
      hd(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((i = n.children),
          (e = n.fallback),
          o
            ? ((n = t.mode),
              (o = t.child),
              (i = { mode: "hidden", children: i }),
              !(n & 1) && o !== null
                ? ((o.childLanes = 0), (o.pendingProps = i))
                : (o = uc(i, n, 0, null)),
              (e = ls(e, n, r, null)),
              (o.return = t),
              (e.return = t),
              (o.sibling = e),
              (t.child = o),
              (t.child.memoizedState = bd(r)),
              (t.memoizedState = wd),
              e)
            : qh(t, i))
    );
  if (((s = e.memoizedState), s !== null && ((a = s.dehydrated), a !== null)))
    return S_(e, t, i, n, a, s, r);
  if (o) {
    (o = n.fallback), (i = t.mode), (s = e.child), (a = s.sibling);
    var l = { mode: "hidden", children: n.children };
    return (
      !(i & 1) && t.child !== s
        ? ((n = t.child),
          (n.childLanes = 0),
          (n.pendingProps = l),
          (t.deletions = null))
        : ((n = jn(s, l)), (n.subtreeFlags = s.subtreeFlags & 14680064)),
      a !== null ? (o = jn(a, o)) : ((o = ls(o, i, r, null)), (o.flags |= 2)),
      (o.return = t),
      (n.return = t),
      (n.sibling = o),
      (t.child = n),
      (n = o),
      (o = t.child),
      (i = e.child.memoizedState),
      (i =
        i === null
          ? bd(r)
          : {
              baseLanes: i.baseLanes | r,
              cachePool: null,
              transitions: i.transitions,
            }),
      (o.memoizedState = i),
      (o.childLanes = e.childLanes & ~r),
      (t.memoizedState = wd),
      n
    );
  }
  return (
    (o = e.child),
    (e = o.sibling),
    (n = jn(o, { mode: "visible", children: n.children })),
    !(t.mode & 1) && (n.lanes = r),
    (n.return = t),
    (n.sibling = null),
    e !== null &&
      ((r = t.deletions),
      r === null ? ((t.deletions = [e]), (t.flags |= 16)) : r.push(e)),
    (t.child = n),
    (t.memoizedState = null),
    n
  );
}
function qh(e, t) {
  return (
    (t = uc({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Aa(e, t, r, n) {
  return (
    n !== null && Oh(n),
    So(t, e.child, null, r),
    (e = qh(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function S_(e, t, r, n, s, o, i) {
  if (r)
    return t.flags & 256
      ? ((t.flags &= -257), (n = du(Error(O(422)))), Aa(e, t, i, n))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((o = n.fallback),
        (s = t.mode),
        (n = uc({ mode: "visible", children: n.children }, s, 0, null)),
        (o = ls(o, s, i, null)),
        (o.flags |= 2),
        (n.return = t),
        (o.return = t),
        (n.sibling = o),
        (t.child = n),
        t.mode & 1 && So(t, e.child, null, i),
        (t.child.memoizedState = bd(i)),
        (t.memoizedState = wd),
        o);
  if (!(t.mode & 1)) return Aa(e, t, i, null);
  if (s.data === "$!") {
    if (((n = s.nextSibling && s.nextSibling.dataset), n)) var a = n.dgst;
    return (n = a), (o = Error(O(419))), (n = du(o, n, void 0)), Aa(e, t, i, n);
  }
  if (((a = (i & e.childLanes) !== 0), vt || a)) {
    if (((n = He), n !== null)) {
      switch (i & -i) {
        case 4:
          s = 2;
          break;
        case 16:
          s = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          s = 32;
          break;
        case 536870912:
          s = 268435456;
          break;
        default:
          s = 0;
      }
      (s = s & (n.suspendedLanes | i) ? 0 : s),
        s !== 0 &&
          s !== o.retryLane &&
          ((o.retryLane = s), Jr(e, s), ir(n, e, s, -1));
    }
    return Zh(), (n = du(Error(O(421)))), Aa(e, t, i, n);
  }
  return s.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = L_.bind(null, e)),
      (s._reactRetry = t),
      null)
    : ((e = o.treeContext),
      (jt = Rn(s.nextSibling)),
      (Ot = t),
      (ke = !0),
      (sr = null),
      e !== null &&
        ((Ut[Ft++] = Wr),
        (Ut[Ft++] = Vr),
        (Ut[Ft++] = ds),
        (Wr = e.id),
        (Vr = e.overflow),
        (ds = t)),
      (t = qh(t, n.children)),
      (t.flags |= 4096),
      t);
}
function $p(e, t, r) {
  e.lanes |= t;
  var n = e.alternate;
  n !== null && (n.lanes |= t), fd(e.return, t, r);
}
function hu(e, t, r, n, s) {
  var o = e.memoizedState;
  o === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: n,
        tail: r,
        tailMode: s,
      })
    : ((o.isBackwards = t),
      (o.rendering = null),
      (o.renderingStartTime = 0),
      (o.last = n),
      (o.tail = r),
      (o.tailMode = s));
}
function xy(e, t, r) {
  var n = t.pendingProps,
    s = n.revealOrder,
    o = n.tail;
  if ((ct(e, t, n.children, r), (n = Te.current), n & 2))
    (n = (n & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && $p(e, r, t);
        else if (e.tag === 19) $p(e, r, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    n &= 1;
  }
  if ((we(Te, n), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (s) {
      case "forwards":
        for (r = t.child, s = null; r !== null; )
          (e = r.alternate),
            e !== null && Il(e) === null && (s = r),
            (r = r.sibling);
        (r = s),
          r === null
            ? ((s = t.child), (t.child = null))
            : ((s = r.sibling), (r.sibling = null)),
          hu(t, !1, s, r, o);
        break;
      case "backwards":
        for (r = null, s = t.child, t.child = null; s !== null; ) {
          if (((e = s.alternate), e !== null && Il(e) === null)) {
            t.child = s;
            break;
          }
          (e = s.sibling), (s.sibling = r), (r = s), (s = e);
        }
        hu(t, !0, r, null, o);
        break;
      case "together":
        hu(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function ol(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Qr(e, t, r) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (fs |= t.lanes),
    !(r & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(O(153));
  if (t.child !== null) {
    for (
      e = t.child, r = jn(e, e.pendingProps), t.child = r, r.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (r = r.sibling = jn(e, e.pendingProps)), (r.return = t);
    r.sibling = null;
  }
  return t.child;
}
function __(e, t, r) {
  switch (t.tag) {
    case 3:
      wy(t), xo();
      break;
    case 5:
      qv(t);
      break;
    case 1:
      wt(t.type) && Rl(t);
      break;
    case 4:
      Uh(t, t.stateNode.containerInfo);
      break;
    case 10:
      var n = t.type._context,
        s = t.memoizedProps.value;
      we(Al, n._currentValue), (n._currentValue = s);
      break;
    case 13:
      if (((n = t.memoizedState), n !== null))
        return n.dehydrated !== null
          ? (we(Te, Te.current & 1), (t.flags |= 128), null)
          : r & t.child.childLanes
          ? by(e, t, r)
          : (we(Te, Te.current & 1),
            (e = Qr(e, t, r)),
            e !== null ? e.sibling : null);
      we(Te, Te.current & 1);
      break;
    case 19:
      if (((n = (r & t.childLanes) !== 0), e.flags & 128)) {
        if (n) return xy(e, t, r);
        t.flags |= 128;
      }
      if (
        ((s = t.memoizedState),
        s !== null &&
          ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
        we(Te, Te.current),
        n)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), vy(e, t, r);
  }
  return Qr(e, t, r);
}
var Sy, xd, _y, Ey;
Sy = function (e, t) {
  for (var r = t.child; r !== null; ) {
    if (r.tag === 5 || r.tag === 6) e.appendChild(r.stateNode);
    else if (r.tag !== 4 && r.child !== null) {
      (r.child.return = r), (r = r.child);
      continue;
    }
    if (r === t) break;
    for (; r.sibling === null; ) {
      if (r.return === null || r.return === t) return;
      r = r.return;
    }
    (r.sibling.return = r.return), (r = r.sibling);
  }
};
xd = function () {};
_y = function (e, t, r, n) {
  var s = e.memoizedProps;
  if (s !== n) {
    (e = t.stateNode), Zn(Rr.current);
    var o = null;
    switch (r) {
      case "input":
        (s = Hu(e, s)), (n = Hu(e, n)), (o = []);
        break;
      case "select":
        (s = Pe({}, s, { value: void 0 })),
          (n = Pe({}, n, { value: void 0 })),
          (o = []);
        break;
      case "textarea":
        (s = Ku(e, s)), (n = Ku(e, n)), (o = []);
        break;
      default:
        typeof s.onClick != "function" &&
          typeof n.onClick == "function" &&
          (e.onclick = Cl);
    }
    Gu(r, n);
    var i;
    r = null;
    for (c in s)
      if (!n.hasOwnProperty(c) && s.hasOwnProperty(c) && s[c] != null)
        if (c === "style") {
          var a = s[c];
          for (i in a) a.hasOwnProperty(i) && (r || (r = {}), (r[i] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (Ei.hasOwnProperty(c)
              ? o || (o = [])
              : (o = o || []).push(c, null));
    for (c in n) {
      var l = n[c];
      if (
        ((a = s != null ? s[c] : void 0),
        n.hasOwnProperty(c) && l !== a && (l != null || a != null))
      )
        if (c === "style")
          if (a) {
            for (i in a)
              !a.hasOwnProperty(i) ||
                (l && l.hasOwnProperty(i)) ||
                (r || (r = {}), (r[i] = ""));
            for (i in l)
              l.hasOwnProperty(i) &&
                a[i] !== l[i] &&
                (r || (r = {}), (r[i] = l[i]));
          } else r || (o || (o = []), o.push(c, r)), (r = l);
        else
          c === "dangerouslySetInnerHTML"
            ? ((l = l ? l.__html : void 0),
              (a = a ? a.__html : void 0),
              l != null && a !== l && (o = o || []).push(c, l))
            : c === "children"
            ? (typeof l != "string" && typeof l != "number") ||
              (o = o || []).push(c, "" + l)
            : c !== "suppressContentEditableWarning" &&
              c !== "suppressHydrationWarning" &&
              (Ei.hasOwnProperty(c)
                ? (l != null && c === "onScroll" && _e("scroll", e),
                  o || a === l || (o = []))
                : (o = o || []).push(c, l));
    }
    r && (o = o || []).push("style", r);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Ey = function (e, t, r, n) {
  r !== n && (t.flags |= 4);
};
function Qo(e, t) {
  if (!ke)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var r = null; t !== null; )
          t.alternate !== null && (r = t), (t = t.sibling);
        r === null ? (e.tail = null) : (r.sibling = null);
        break;
      case "collapsed":
        r = e.tail;
        for (var n = null; r !== null; )
          r.alternate !== null && (n = r), (r = r.sibling);
        n === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (n.sibling = null);
    }
}
function Ze(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    r = 0,
    n = 0;
  if (t)
    for (var s = e.child; s !== null; )
      (r |= s.lanes | s.childLanes),
        (n |= s.subtreeFlags & 14680064),
        (n |= s.flags & 14680064),
        (s.return = e),
        (s = s.sibling);
  else
    for (s = e.child; s !== null; )
      (r |= s.lanes | s.childLanes),
        (n |= s.subtreeFlags),
        (n |= s.flags),
        (s.return = e),
        (s = s.sibling);
  return (e.subtreeFlags |= n), (e.childLanes = r), t;
}
function E_(e, t, r) {
  var n = t.pendingProps;
  switch ((jh(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Ze(t), null;
    case 1:
      return wt(t.type) && Tl(), Ze(t), null;
    case 3:
      return (
        (n = t.stateNode),
        _o(),
        Ee(yt),
        Ee(rt),
        Bh(),
        n.pendingContext &&
          ((n.context = n.pendingContext), (n.pendingContext = null)),
        (e === null || e.child === null) &&
          (Pa(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), sr !== null && (Pd(sr), (sr = null)))),
        xd(e, t),
        Ze(t),
        null
      );
    case 5:
      Fh(t);
      var s = Zn(Di.current);
      if (((r = t.type), e !== null && t.stateNode != null))
        _y(e, t, r, n, s),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!n) {
          if (t.stateNode === null) throw Error(O(166));
          return Ze(t), null;
        }
        if (((e = Zn(Rr.current)), Pa(t))) {
          (n = t.stateNode), (r = t.type);
          var o = t.memoizedProps;
          switch (((n[Er] = t), (n[Ii] = o), (e = (t.mode & 1) !== 0), r)) {
            case "dialog":
              _e("cancel", n), _e("close", n);
              break;
            case "iframe":
            case "object":
            case "embed":
              _e("load", n);
              break;
            case "video":
            case "audio":
              for (s = 0; s < oi.length; s++) _e(oi[s], n);
              break;
            case "source":
              _e("error", n);
              break;
            case "img":
            case "image":
            case "link":
              _e("error", n), _e("load", n);
              break;
            case "details":
              _e("toggle", n);
              break;
            case "input":
              Kf(n, o), _e("invalid", n);
              break;
            case "select":
              (n._wrapperState = { wasMultiple: !!o.multiple }),
                _e("invalid", n);
              break;
            case "textarea":
              Gf(n, o), _e("invalid", n);
          }
          Gu(r, o), (s = null);
          for (var i in o)
            if (o.hasOwnProperty(i)) {
              var a = o[i];
              i === "children"
                ? typeof a == "string"
                  ? n.textContent !== a &&
                    (o.suppressHydrationWarning !== !0 &&
                      Ra(n.textContent, a, e),
                    (s = ["children", a]))
                  : typeof a == "number" &&
                    n.textContent !== "" + a &&
                    (o.suppressHydrationWarning !== !0 &&
                      Ra(n.textContent, a, e),
                    (s = ["children", "" + a]))
                : Ei.hasOwnProperty(i) &&
                  a != null &&
                  i === "onScroll" &&
                  _e("scroll", n);
            }
          switch (r) {
            case "input":
              ba(n), qf(n, o, !0);
              break;
            case "textarea":
              ba(n), Jf(n);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (n.onclick = Cl);
          }
          (n = s), (t.updateQueue = n), n !== null && (t.flags |= 4);
        } else {
          (i = s.nodeType === 9 ? s : s.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Xg(r)),
            e === "http://www.w3.org/1999/xhtml"
              ? r === "script"
                ? ((e = i.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof n.is == "string"
                ? (e = i.createElement(r, { is: n.is }))
                : ((e = i.createElement(r)),
                  r === "select" &&
                    ((i = e),
                    n.multiple
                      ? (i.multiple = !0)
                      : n.size && (i.size = n.size)))
              : (e = i.createElementNS(e, r)),
            (e[Er] = t),
            (e[Ii] = n),
            Sy(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((i = Ju(r, n)), r)) {
              case "dialog":
                _e("cancel", e), _e("close", e), (s = n);
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", e), (s = n);
                break;
              case "video":
              case "audio":
                for (s = 0; s < oi.length; s++) _e(oi[s], e);
                s = n;
                break;
              case "source":
                _e("error", e), (s = n);
                break;
              case "img":
              case "image":
              case "link":
                _e("error", e), _e("load", e), (s = n);
                break;
              case "details":
                _e("toggle", e), (s = n);
                break;
              case "input":
                Kf(e, n), (s = Hu(e, n)), _e("invalid", e);
                break;
              case "option":
                s = n;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!n.multiple }),
                  (s = Pe({}, n, { value: void 0 })),
                  _e("invalid", e);
                break;
              case "textarea":
                Gf(e, n), (s = Ku(e, n)), _e("invalid", e);
                break;
              default:
                s = n;
            }
            Gu(r, s), (a = s);
            for (o in a)
              if (a.hasOwnProperty(o)) {
                var l = a[o];
                o === "style"
                  ? tv(e, l)
                  : o === "dangerouslySetInnerHTML"
                  ? ((l = l ? l.__html : void 0), l != null && Zg(e, l))
                  : o === "children"
                  ? typeof l == "string"
                    ? (r !== "textarea" || l !== "") && ki(e, l)
                    : typeof l == "number" && ki(e, "" + l)
                  : o !== "suppressContentEditableWarning" &&
                    o !== "suppressHydrationWarning" &&
                    o !== "autoFocus" &&
                    (Ei.hasOwnProperty(o)
                      ? l != null && o === "onScroll" && _e("scroll", e)
                      : l != null && vh(e, o, l, i));
              }
            switch (r) {
              case "input":
                ba(e), qf(e, n, !1);
                break;
              case "textarea":
                ba(e), Jf(e);
                break;
              case "option":
                n.value != null && e.setAttribute("value", "" + On(n.value));
                break;
              case "select":
                (e.multiple = !!n.multiple),
                  (o = n.value),
                  o != null
                    ? eo(e, !!n.multiple, o, !1)
                    : n.defaultValue != null &&
                      eo(e, !!n.multiple, n.defaultValue, !0);
                break;
              default:
                typeof s.onClick == "function" && (e.onclick = Cl);
            }
            switch (r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
          }
          n && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return Ze(t), null;
    case 6:
      if (e && t.stateNode != null) Ey(e, t, e.memoizedProps, n);
      else {
        if (typeof n != "string" && t.stateNode === null) throw Error(O(166));
        if (((r = Zn(Di.current)), Zn(Rr.current), Pa(t))) {
          if (
            ((n = t.stateNode),
            (r = t.memoizedProps),
            (n[Er] = t),
            (o = n.nodeValue !== r) && ((e = Ot), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ra(n.nodeValue, r, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Ra(n.nodeValue, r, (e.mode & 1) !== 0);
            }
          o && (t.flags |= 4);
        } else
          (n = (r.nodeType === 9 ? r : r.ownerDocument).createTextNode(n)),
            (n[Er] = t),
            (t.stateNode = n);
      }
      return Ze(t), null;
    case 13:
      if (
        (Ee(Te),
        (n = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (ke && jt !== null && t.mode & 1 && !(t.flags & 128))
          zv(), xo(), (t.flags |= 98560), (o = !1);
        else if (((o = Pa(t)), n !== null && n.dehydrated !== null)) {
          if (e === null) {
            if (!o) throw Error(O(318));
            if (
              ((o = t.memoizedState),
              (o = o !== null ? o.dehydrated : null),
              !o)
            )
              throw Error(O(317));
            o[Er] = t;
          } else
            xo(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          Ze(t), (o = !1);
        } else sr !== null && (Pd(sr), (sr = null)), (o = !0);
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = r), t)
        : ((n = n !== null),
          n !== (e !== null && e.memoizedState !== null) &&
            n &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || Te.current & 1 ? Ue === 0 && (Ue = 3) : Zh())),
          t.updateQueue !== null && (t.flags |= 4),
          Ze(t),
          null);
    case 4:
      return (
        _o(), xd(e, t), e === null && ji(t.stateNode.containerInfo), Ze(t), null
      );
    case 10:
      return Dh(t.type._context), Ze(t), null;
    case 17:
      return wt(t.type) && Tl(), Ze(t), null;
    case 19:
      if ((Ee(Te), (o = t.memoizedState), o === null)) return Ze(t), null;
      if (((n = (t.flags & 128) !== 0), (i = o.rendering), i === null))
        if (n) Qo(o, !1);
        else {
          if (Ue !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((i = Il(e)), i !== null)) {
                for (
                  t.flags |= 128,
                    Qo(o, !1),
                    n = i.updateQueue,
                    n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    n = r,
                    r = t.child;
                  r !== null;

                )
                  (o = r),
                    (e = n),
                    (o.flags &= 14680066),
                    (i = o.alternate),
                    i === null
                      ? ((o.childLanes = 0),
                        (o.lanes = e),
                        (o.child = null),
                        (o.subtreeFlags = 0),
                        (o.memoizedProps = null),
                        (o.memoizedState = null),
                        (o.updateQueue = null),
                        (o.dependencies = null),
                        (o.stateNode = null))
                      : ((o.childLanes = i.childLanes),
                        (o.lanes = i.lanes),
                        (o.child = i.child),
                        (o.subtreeFlags = 0),
                        (o.deletions = null),
                        (o.memoizedProps = i.memoizedProps),
                        (o.memoizedState = i.memoizedState),
                        (o.updateQueue = i.updateQueue),
                        (o.type = i.type),
                        (e = i.dependencies),
                        (o.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (r = r.sibling);
                return we(Te, (Te.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          o.tail !== null &&
            Le() > ko &&
            ((t.flags |= 128), (n = !0), Qo(o, !1), (t.lanes = 4194304));
        }
      else {
        if (!n)
          if (((e = Il(i)), e !== null)) {
            if (
              ((t.flags |= 128),
              (n = !0),
              (r = e.updateQueue),
              r !== null && ((t.updateQueue = r), (t.flags |= 4)),
              Qo(o, !0),
              o.tail === null && o.tailMode === "hidden" && !i.alternate && !ke)
            )
              return Ze(t), null;
          } else
            2 * Le() - o.renderingStartTime > ko &&
              r !== 1073741824 &&
              ((t.flags |= 128), (n = !0), Qo(o, !1), (t.lanes = 4194304));
        o.isBackwards
          ? ((i.sibling = t.child), (t.child = i))
          : ((r = o.last),
            r !== null ? (r.sibling = i) : (t.child = i),
            (o.last = i));
      }
      return o.tail !== null
        ? ((t = o.tail),
          (o.rendering = t),
          (o.tail = t.sibling),
          (o.renderingStartTime = Le()),
          (t.sibling = null),
          (r = Te.current),
          we(Te, n ? (r & 1) | 2 : r & 1),
          t)
        : (Ze(t), null);
    case 22:
    case 23:
      return (
        Xh(),
        (n = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== n && (t.flags |= 8192),
        n && t.mode & 1
          ? Pt & 1073741824 && (Ze(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Ze(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(O(156, t.tag));
}
function k_(e, t) {
  switch ((jh(t), t.tag)) {
    case 1:
      return (
        wt(t.type) && Tl(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        _o(),
        Ee(yt),
        Ee(rt),
        Bh(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return Fh(t), null;
    case 13:
      if (
        (Ee(Te), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(O(340));
        xo();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return Ee(Te), null;
    case 4:
      return _o(), null;
    case 10:
      return Dh(t.type._context), null;
    case 22:
    case 23:
      return Xh(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ja = !1,
  tt = !1,
  C_ = typeof WeakSet == "function" ? WeakSet : Set,
  H = null;
function Xs(e, t) {
  var r = e.ref;
  if (r !== null)
    if (typeof r == "function")
      try {
        r(null);
      } catch (n) {
        Ie(e, t, n);
      }
    else r.current = null;
}
function Sd(e, t, r) {
  try {
    r();
  } catch (n) {
    Ie(e, t, n);
  }
}
var Mp = !1;
function T_(e, t) {
  if (((od = _l), (e = Pv()), Nh(e))) {
    if ("selectionStart" in e)
      var r = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        r = ((r = e.ownerDocument) && r.defaultView) || window;
        var n = r.getSelection && r.getSelection();
        if (n && n.rangeCount !== 0) {
          r = n.anchorNode;
          var s = n.anchorOffset,
            o = n.focusNode;
          n = n.focusOffset;
          try {
            r.nodeType, o.nodeType;
          } catch {
            r = null;
            break e;
          }
          var i = 0,
            a = -1,
            l = -1,
            c = 0,
            u = 0,
            d = e,
            p = null;
          t: for (;;) {
            for (
              var h;
              d !== r || (s !== 0 && d.nodeType !== 3) || (a = i + s),
                d !== o || (n !== 0 && d.nodeType !== 3) || (l = i + n),
                d.nodeType === 3 && (i += d.nodeValue.length),
                (h = d.firstChild) !== null;

            )
              (p = d), (d = h);
            for (;;) {
              if (d === e) break t;
              if (
                (p === r && ++c === s && (a = i),
                p === o && ++u === n && (l = i),
                (h = d.nextSibling) !== null)
              )
                break;
              (d = p), (p = d.parentNode);
            }
            d = h;
          }
          r = a === -1 || l === -1 ? null : { start: a, end: l };
        } else r = null;
      }
    r = r || { start: 0, end: 0 };
  } else r = null;
  for (id = { focusedElem: e, selectionRange: r }, _l = !1, H = t; H !== null; )
    if (((t = H), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (H = e);
    else
      for (; H !== null; ) {
        t = H;
        try {
          var x = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (x !== null) {
                  var m = x.memoizedProps,
                    y = x.memoizedState,
                    w = t.stateNode,
                    g = w.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? m : Xt(t.type, m),
                      y
                    );
                  w.__reactInternalSnapshotBeforeUpdate = g;
                }
                break;
              case 3:
                var b = t.stateNode.containerInfo;
                b.nodeType === 1
                  ? (b.textContent = "")
                  : b.nodeType === 9 &&
                    b.documentElement &&
                    b.removeChild(b.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(O(163));
            }
        } catch (S) {
          Ie(t, t.return, S);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (H = e);
          break;
        }
        H = t.return;
      }
  return (x = Mp), (Mp = !1), x;
}
function gi(e, t, r) {
  var n = t.updateQueue;
  if (((n = n !== null ? n.lastEffect : null), n !== null)) {
    var s = (n = n.next);
    do {
      if ((s.tag & e) === e) {
        var o = s.destroy;
        (s.destroy = void 0), o !== void 0 && Sd(t, r, o);
      }
      s = s.next;
    } while (s !== n);
  }
}
function lc(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var r = (t = t.next);
    do {
      if ((r.tag & e) === e) {
        var n = r.create;
        r.destroy = n();
      }
      r = r.next;
    } while (r !== t);
  }
}
function _d(e) {
  var t = e.ref;
  if (t !== null) {
    var r = e.stateNode;
    switch (e.tag) {
      case 5:
        e = r;
        break;
      default:
        e = r;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function ky(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), ky(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Er], delete t[Ii], delete t[cd], delete t[c_], delete t[u_])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function Cy(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Up(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Cy(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ed(e, t, r) {
  var n = e.tag;
  if (n === 5 || n === 6)
    (e = e.stateNode),
      t
        ? r.nodeType === 8
          ? r.parentNode.insertBefore(e, t)
          : r.insertBefore(e, t)
        : (r.nodeType === 8
            ? ((t = r.parentNode), t.insertBefore(e, r))
            : ((t = r), t.appendChild(e)),
          (r = r._reactRootContainer),
          r != null || t.onclick !== null || (t.onclick = Cl));
  else if (n !== 4 && ((e = e.child), e !== null))
    for (Ed(e, t, r), e = e.sibling; e !== null; ) Ed(e, t, r), (e = e.sibling);
}
function kd(e, t, r) {
  var n = e.tag;
  if (n === 5 || n === 6)
    (e = e.stateNode), t ? r.insertBefore(e, t) : r.appendChild(e);
  else if (n !== 4 && ((e = e.child), e !== null))
    for (kd(e, t, r), e = e.sibling; e !== null; ) kd(e, t, r), (e = e.sibling);
}
var Ke = null,
  nr = !1;
function sn(e, t, r) {
  for (r = r.child; r !== null; ) Ty(e, t, r), (r = r.sibling);
}
function Ty(e, t, r) {
  if (Tr && typeof Tr.onCommitFiberUnmount == "function")
    try {
      Tr.onCommitFiberUnmount(ec, r);
    } catch {}
  switch (r.tag) {
    case 5:
      tt || Xs(r, t);
    case 6:
      var n = Ke,
        s = nr;
      (Ke = null),
        sn(e, t, r),
        (Ke = n),
        (nr = s),
        Ke !== null &&
          (nr
            ? ((e = Ke),
              (r = r.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(r) : e.removeChild(r))
            : Ke.removeChild(r.stateNode));
      break;
    case 18:
      Ke !== null &&
        (nr
          ? ((e = Ke),
            (r = r.stateNode),
            e.nodeType === 8
              ? ou(e.parentNode, r)
              : e.nodeType === 1 && ou(e, r),
            Pi(e))
          : ou(Ke, r.stateNode));
      break;
    case 4:
      (n = Ke),
        (s = nr),
        (Ke = r.stateNode.containerInfo),
        (nr = !0),
        sn(e, t, r),
        (Ke = n),
        (nr = s);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !tt &&
        ((n = r.updateQueue), n !== null && ((n = n.lastEffect), n !== null))
      ) {
        s = n = n.next;
        do {
          var o = s,
            i = o.destroy;
          (o = o.tag),
            i !== void 0 && (o & 2 || o & 4) && Sd(r, t, i),
            (s = s.next);
        } while (s !== n);
      }
      sn(e, t, r);
      break;
    case 1:
      if (
        !tt &&
        (Xs(r, t),
        (n = r.stateNode),
        typeof n.componentWillUnmount == "function")
      )
        try {
          (n.props = r.memoizedProps),
            (n.state = r.memoizedState),
            n.componentWillUnmount();
        } catch (a) {
          Ie(r, t, a);
        }
      sn(e, t, r);
      break;
    case 21:
      sn(e, t, r);
      break;
    case 22:
      r.mode & 1
        ? ((tt = (n = tt) || r.memoizedState !== null), sn(e, t, r), (tt = n))
        : sn(e, t, r);
      break;
    default:
      sn(e, t, r);
  }
}
function Fp(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var r = e.stateNode;
    r === null && (r = e.stateNode = new C_()),
      t.forEach(function (n) {
        var s = D_.bind(null, e, n);
        r.has(n) || (r.add(n), n.then(s, s));
      });
  }
}
function Gt(e, t) {
  var r = t.deletions;
  if (r !== null)
    for (var n = 0; n < r.length; n++) {
      var s = r[n];
      try {
        var o = e,
          i = t,
          a = i;
        e: for (; a !== null; ) {
          switch (a.tag) {
            case 5:
              (Ke = a.stateNode), (nr = !1);
              break e;
            case 3:
              (Ke = a.stateNode.containerInfo), (nr = !0);
              break e;
            case 4:
              (Ke = a.stateNode.containerInfo), (nr = !0);
              break e;
          }
          a = a.return;
        }
        if (Ke === null) throw Error(O(160));
        Ty(o, i, s), (Ke = null), (nr = !1);
        var l = s.alternate;
        l !== null && (l.return = null), (s.return = null);
      } catch (c) {
        Ie(s, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) Ry(t, e), (t = t.sibling);
}
function Ry(e, t) {
  var r = e.alternate,
    n = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Gt(t, e), gr(e), n & 4)) {
        try {
          gi(3, e, e.return), lc(3, e);
        } catch (m) {
          Ie(e, e.return, m);
        }
        try {
          gi(5, e, e.return);
        } catch (m) {
          Ie(e, e.return, m);
        }
      }
      break;
    case 1:
      Gt(t, e), gr(e), n & 512 && r !== null && Xs(r, r.return);
      break;
    case 5:
      if (
        (Gt(t, e),
        gr(e),
        n & 512 && r !== null && Xs(r, r.return),
        e.flags & 32)
      ) {
        var s = e.stateNode;
        try {
          ki(s, "");
        } catch (m) {
          Ie(e, e.return, m);
        }
      }
      if (n & 4 && ((s = e.stateNode), s != null)) {
        var o = e.memoizedProps,
          i = r !== null ? r.memoizedProps : o,
          a = e.type,
          l = e.updateQueue;
        if (((e.updateQueue = null), l !== null))
          try {
            a === "input" && o.type === "radio" && o.name != null && Qg(s, o),
              Ju(a, i);
            var c = Ju(a, o);
            for (i = 0; i < l.length; i += 2) {
              var u = l[i],
                d = l[i + 1];
              u === "style"
                ? tv(s, d)
                : u === "dangerouslySetInnerHTML"
                ? Zg(s, d)
                : u === "children"
                ? ki(s, d)
                : vh(s, u, d, c);
            }
            switch (a) {
              case "input":
                Wu(s, o);
                break;
              case "textarea":
                Yg(s, o);
                break;
              case "select":
                var p = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!o.multiple;
                var h = o.value;
                h != null
                  ? eo(s, !!o.multiple, h, !1)
                  : p !== !!o.multiple &&
                    (o.defaultValue != null
                      ? eo(s, !!o.multiple, o.defaultValue, !0)
                      : eo(s, !!o.multiple, o.multiple ? [] : "", !1));
            }
            s[Ii] = o;
          } catch (m) {
            Ie(e, e.return, m);
          }
      }
      break;
    case 6:
      if ((Gt(t, e), gr(e), n & 4)) {
        if (e.stateNode === null) throw Error(O(162));
        (s = e.stateNode), (o = e.memoizedProps);
        try {
          s.nodeValue = o;
        } catch (m) {
          Ie(e, e.return, m);
        }
      }
      break;
    case 3:
      if (
        (Gt(t, e), gr(e), n & 4 && r !== null && r.memoizedState.isDehydrated)
      )
        try {
          Pi(t.containerInfo);
        } catch (m) {
          Ie(e, e.return, m);
        }
      break;
    case 4:
      Gt(t, e), gr(e);
      break;
    case 13:
      Gt(t, e),
        gr(e),
        (s = e.child),
        s.flags & 8192 &&
          ((o = s.memoizedState !== null),
          (s.stateNode.isHidden = o),
          !o ||
            (s.alternate !== null && s.alternate.memoizedState !== null) ||
            (Qh = Le())),
        n & 4 && Fp(e);
      break;
    case 22:
      if (
        ((u = r !== null && r.memoizedState !== null),
        e.mode & 1 ? ((tt = (c = tt) || u), Gt(t, e), (tt = c)) : Gt(t, e),
        gr(e),
        n & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !u && e.mode & 1)
        )
          for (H = e, u = e.child; u !== null; ) {
            for (d = H = u; H !== null; ) {
              switch (((p = H), (h = p.child), p.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  gi(4, p, p.return);
                  break;
                case 1:
                  Xs(p, p.return);
                  var x = p.stateNode;
                  if (typeof x.componentWillUnmount == "function") {
                    (n = p), (r = p.return);
                    try {
                      (t = n),
                        (x.props = t.memoizedProps),
                        (x.state = t.memoizedState),
                        x.componentWillUnmount();
                    } catch (m) {
                      Ie(n, r, m);
                    }
                  }
                  break;
                case 5:
                  Xs(p, p.return);
                  break;
                case 22:
                  if (p.memoizedState !== null) {
                    zp(d);
                    continue;
                  }
              }
              h !== null ? ((h.return = p), (H = h)) : zp(d);
            }
            u = u.sibling;
          }
        e: for (u = null, d = e; ; ) {
          if (d.tag === 5) {
            if (u === null) {
              u = d;
              try {
                (s = d.stateNode),
                  c
                    ? ((o = s.style),
                      typeof o.setProperty == "function"
                        ? o.setProperty("display", "none", "important")
                        : (o.display = "none"))
                    : ((a = d.stateNode),
                      (l = d.memoizedProps.style),
                      (i =
                        l != null && l.hasOwnProperty("display")
                          ? l.display
                          : null),
                      (a.style.display = ev("display", i)));
              } catch (m) {
                Ie(e, e.return, m);
              }
            }
          } else if (d.tag === 6) {
            if (u === null)
              try {
                d.stateNode.nodeValue = c ? "" : d.memoizedProps;
              } catch (m) {
                Ie(e, e.return, m);
              }
          } else if (
            ((d.tag !== 22 && d.tag !== 23) ||
              d.memoizedState === null ||
              d === e) &&
            d.child !== null
          ) {
            (d.child.return = d), (d = d.child);
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            u === d && (u = null), (d = d.return);
          }
          u === d && (u = null), (d.sibling.return = d.return), (d = d.sibling);
        }
      }
      break;
    case 19:
      Gt(t, e), gr(e), n & 4 && Fp(e);
      break;
    case 21:
      break;
    default:
      Gt(t, e), gr(e);
  }
}
function gr(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var r = e.return; r !== null; ) {
          if (Cy(r)) {
            var n = r;
            break e;
          }
          r = r.return;
        }
        throw Error(O(160));
      }
      switch (n.tag) {
        case 5:
          var s = n.stateNode;
          n.flags & 32 && (ki(s, ""), (n.flags &= -33));
          var o = Up(e);
          kd(e, o, s);
          break;
        case 3:
        case 4:
          var i = n.stateNode.containerInfo,
            a = Up(e);
          Ed(e, a, i);
          break;
        default:
          throw Error(O(161));
      }
    } catch (l) {
      Ie(e, e.return, l);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function R_(e, t, r) {
  (H = e), Py(e);
}
function Py(e, t, r) {
  for (var n = (e.mode & 1) !== 0; H !== null; ) {
    var s = H,
      o = s.child;
    if (s.tag === 22 && n) {
      var i = s.memoizedState !== null || ja;
      if (!i) {
        var a = s.alternate,
          l = (a !== null && a.memoizedState !== null) || tt;
        a = ja;
        var c = tt;
        if (((ja = i), (tt = l) && !c))
          for (H = s; H !== null; )
            (i = H),
              (l = i.child),
              i.tag === 22 && i.memoizedState !== null
                ? Hp(s)
                : l !== null
                ? ((l.return = i), (H = l))
                : Hp(s);
        for (; o !== null; ) (H = o), Py(o), (o = o.sibling);
        (H = s), (ja = a), (tt = c);
      }
      Bp(e);
    } else
      s.subtreeFlags & 8772 && o !== null ? ((o.return = s), (H = o)) : Bp(e);
  }
}
function Bp(e) {
  for (; H !== null; ) {
    var t = H;
    if (t.flags & 8772) {
      var r = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              tt || lc(5, t);
              break;
            case 1:
              var n = t.stateNode;
              if (t.flags & 4 && !tt)
                if (r === null) n.componentDidMount();
                else {
                  var s =
                    t.elementType === t.type
                      ? r.memoizedProps
                      : Xt(t.type, r.memoizedProps);
                  n.componentDidUpdate(
                    s,
                    r.memoizedState,
                    n.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var o = t.updateQueue;
              o !== null && kp(t, o, n);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (((r = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      r = t.child.stateNode;
                      break;
                    case 1:
                      r = t.child.stateNode;
                  }
                kp(t, i, r);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (r === null && t.flags & 4) {
                r = a;
                var l = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    l.autoFocus && r.focus();
                    break;
                  case "img":
                    l.src && (r.src = l.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var c = t.alternate;
                if (c !== null) {
                  var u = c.memoizedState;
                  if (u !== null) {
                    var d = u.dehydrated;
                    d !== null && Pi(d);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(O(163));
          }
        tt || (t.flags & 512 && _d(t));
      } catch (p) {
        Ie(t, t.return, p);
      }
    }
    if (t === e) {
      H = null;
      break;
    }
    if (((r = t.sibling), r !== null)) {
      (r.return = t.return), (H = r);
      break;
    }
    H = t.return;
  }
}
function zp(e) {
  for (; H !== null; ) {
    var t = H;
    if (t === e) {
      H = null;
      break;
    }
    var r = t.sibling;
    if (r !== null) {
      (r.return = t.return), (H = r);
      break;
    }
    H = t.return;
  }
}
function Hp(e) {
  for (; H !== null; ) {
    var t = H;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var r = t.return;
          try {
            lc(4, t);
          } catch (l) {
            Ie(t, r, l);
          }
          break;
        case 1:
          var n = t.stateNode;
          if (typeof n.componentDidMount == "function") {
            var s = t.return;
            try {
              n.componentDidMount();
            } catch (l) {
              Ie(t, s, l);
            }
          }
          var o = t.return;
          try {
            _d(t);
          } catch (l) {
            Ie(t, o, l);
          }
          break;
        case 5:
          var i = t.return;
          try {
            _d(t);
          } catch (l) {
            Ie(t, i, l);
          }
      }
    } catch (l) {
      Ie(t, t.return, l);
    }
    if (t === e) {
      H = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      (a.return = t.return), (H = a);
      break;
    }
    H = t.return;
  }
}
var P_ = Math.ceil,
  $l = Zr.ReactCurrentDispatcher,
  Gh = Zr.ReactCurrentOwner,
  zt = Zr.ReactCurrentBatchConfig,
  de = 0,
  He = null,
  $e = null,
  qe = 0,
  Pt = 0,
  Zs = Mn(0),
  Ue = 0,
  Fi = null,
  fs = 0,
  cc = 0,
  Jh = 0,
  vi = null,
  gt = null,
  Qh = 0,
  ko = 1 / 0,
  Ur = null,
  Ml = !1,
  Cd = null,
  Nn = null,
  Oa = !1,
  _n = null,
  Ul = 0,
  yi = 0,
  Td = null,
  il = -1,
  al = 0;
function dt() {
  return de & 6 ? Le() : il !== -1 ? il : (il = Le());
}
function An(e) {
  return e.mode & 1
    ? de & 2 && qe !== 0
      ? qe & -qe
      : h_.transition !== null
      ? (al === 0 && (al = fv()), al)
      : ((e = pe),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : bv(e.type))),
        e)
    : 1;
}
function ir(e, t, r, n) {
  if (50 < yi) throw ((yi = 0), (Td = null), Error(O(185)));
  oa(e, r, n),
    (!(de & 2) || e !== He) &&
      (e === He && (!(de & 2) && (cc |= r), Ue === 4 && pn(e, qe)),
      bt(e, n),
      r === 1 && de === 0 && !(t.mode & 1) && ((ko = Le() + 500), oc && Un()));
}
function bt(e, t) {
  var r = e.callbackNode;
  hS(e, t);
  var n = Sl(e, e === He ? qe : 0);
  if (n === 0)
    r !== null && Xf(r), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = n & -n), e.callbackPriority !== t)) {
    if ((r != null && Xf(r), t === 1))
      e.tag === 0 ? d_(Wp.bind(null, e)) : Uv(Wp.bind(null, e)),
        a_(function () {
          !(de & 6) && Un();
        }),
        (r = null);
    else {
      switch (pv(n)) {
        case 1:
          r = Sh;
          break;
        case 4:
          r = dv;
          break;
        case 16:
          r = xl;
          break;
        case 536870912:
          r = hv;
          break;
        default:
          r = xl;
      }
      r = $y(r, Ny.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = r);
  }
}
function Ny(e, t) {
  if (((il = -1), (al = 0), de & 6)) throw Error(O(327));
  var r = e.callbackNode;
  if (oo() && e.callbackNode !== r) return null;
  var n = Sl(e, e === He ? qe : 0);
  if (n === 0) return null;
  if (n & 30 || n & e.expiredLanes || t) t = Fl(e, n);
  else {
    t = n;
    var s = de;
    de |= 2;
    var o = jy();
    (He !== e || qe !== t) && ((Ur = null), (ko = Le() + 500), as(e, t));
    do
      try {
        j_();
        break;
      } catch (a) {
        Ay(e, a);
      }
    while (!0);
    Lh(),
      ($l.current = o),
      (de = s),
      $e !== null ? (t = 0) : ((He = null), (qe = 0), (t = Ue));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((s = ed(e)), s !== 0 && ((n = s), (t = Rd(e, s)))), t === 1)
    )
      throw ((r = Fi), as(e, 0), pn(e, n), bt(e, Le()), r);
    if (t === 6) pn(e, n);
    else {
      if (
        ((s = e.current.alternate),
        !(n & 30) &&
          !N_(s) &&
          ((t = Fl(e, n)),
          t === 2 && ((o = ed(e)), o !== 0 && ((n = o), (t = Rd(e, o)))),
          t === 1))
      )
        throw ((r = Fi), as(e, 0), pn(e, n), bt(e, Le()), r);
      switch (((e.finishedWork = s), (e.finishedLanes = n), t)) {
        case 0:
        case 1:
          throw Error(O(345));
        case 2:
          Gn(e, gt, Ur);
          break;
        case 3:
          if (
            (pn(e, n), (n & 130023424) === n && ((t = Qh + 500 - Le()), 10 < t))
          ) {
            if (Sl(e, 0) !== 0) break;
            if (((s = e.suspendedLanes), (s & n) !== n)) {
              dt(), (e.pingedLanes |= e.suspendedLanes & s);
              break;
            }
            e.timeoutHandle = ld(Gn.bind(null, e, gt, Ur), t);
            break;
          }
          Gn(e, gt, Ur);
          break;
        case 4:
          if ((pn(e, n), (n & 4194240) === n)) break;
          for (t = e.eventTimes, s = -1; 0 < n; ) {
            var i = 31 - or(n);
            (o = 1 << i), (i = t[i]), i > s && (s = i), (n &= ~o);
          }
          if (
            ((n = s),
            (n = Le() - n),
            (n =
              (120 > n
                ? 120
                : 480 > n
                ? 480
                : 1080 > n
                ? 1080
                : 1920 > n
                ? 1920
                : 3e3 > n
                ? 3e3
                : 4320 > n
                ? 4320
                : 1960 * P_(n / 1960)) - n),
            10 < n)
          ) {
            e.timeoutHandle = ld(Gn.bind(null, e, gt, Ur), n);
            break;
          }
          Gn(e, gt, Ur);
          break;
        case 5:
          Gn(e, gt, Ur);
          break;
        default:
          throw Error(O(329));
      }
    }
  }
  return bt(e, Le()), e.callbackNode === r ? Ny.bind(null, e) : null;
}
function Rd(e, t) {
  var r = vi;
  return (
    e.current.memoizedState.isDehydrated && (as(e, t).flags |= 256),
    (e = Fl(e, t)),
    e !== 2 && ((t = gt), (gt = r), t !== null && Pd(t)),
    e
  );
}
function Pd(e) {
  gt === null ? (gt = e) : gt.push.apply(gt, e);
}
function N_(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var r = t.updateQueue;
      if (r !== null && ((r = r.stores), r !== null))
        for (var n = 0; n < r.length; n++) {
          var s = r[n],
            o = s.getSnapshot;
          s = s.value;
          try {
            if (!ar(o(), s)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((r = t.child), t.subtreeFlags & 16384 && r !== null))
      (r.return = t), (t = r);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function pn(e, t) {
  for (
    t &= ~Jh,
      t &= ~cc,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var r = 31 - or(t),
      n = 1 << r;
    (e[r] = -1), (t &= ~n);
  }
}
function Wp(e) {
  if (de & 6) throw Error(O(327));
  oo();
  var t = Sl(e, 0);
  if (!(t & 1)) return bt(e, Le()), null;
  var r = Fl(e, t);
  if (e.tag !== 0 && r === 2) {
    var n = ed(e);
    n !== 0 && ((t = n), (r = Rd(e, n)));
  }
  if (r === 1) throw ((r = Fi), as(e, 0), pn(e, t), bt(e, Le()), r);
  if (r === 6) throw Error(O(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Gn(e, gt, Ur),
    bt(e, Le()),
    null
  );
}
function Yh(e, t) {
  var r = de;
  de |= 1;
  try {
    return e(t);
  } finally {
    (de = r), de === 0 && ((ko = Le() + 500), oc && Un());
  }
}
function ps(e) {
  _n !== null && _n.tag === 0 && !(de & 6) && oo();
  var t = de;
  de |= 1;
  var r = zt.transition,
    n = pe;
  try {
    if (((zt.transition = null), (pe = 1), e)) return e();
  } finally {
    (pe = n), (zt.transition = r), (de = t), !(de & 6) && Un();
  }
}
function Xh() {
  (Pt = Zs.current), Ee(Zs);
}
function as(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var r = e.timeoutHandle;
  if ((r !== -1 && ((e.timeoutHandle = -1), i_(r)), $e !== null))
    for (r = $e.return; r !== null; ) {
      var n = r;
      switch ((jh(n), n.tag)) {
        case 1:
          (n = n.type.childContextTypes), n != null && Tl();
          break;
        case 3:
          _o(), Ee(yt), Ee(rt), Bh();
          break;
        case 5:
          Fh(n);
          break;
        case 4:
          _o();
          break;
        case 13:
          Ee(Te);
          break;
        case 19:
          Ee(Te);
          break;
        case 10:
          Dh(n.type._context);
          break;
        case 22:
        case 23:
          Xh();
      }
      r = r.return;
    }
  if (
    ((He = e),
    ($e = e = jn(e.current, null)),
    (qe = Pt = t),
    (Ue = 0),
    (Fi = null),
    (Jh = cc = fs = 0),
    (gt = vi = null),
    Xn !== null)
  ) {
    for (t = 0; t < Xn.length; t++)
      if (((r = Xn[t]), (n = r.interleaved), n !== null)) {
        r.interleaved = null;
        var s = n.next,
          o = r.pending;
        if (o !== null) {
          var i = o.next;
          (o.next = s), (n.next = i);
        }
        r.pending = n;
      }
    Xn = null;
  }
  return e;
}
function Ay(e, t) {
  do {
    var r = $e;
    try {
      if ((Lh(), (nl.current = Dl), Ll)) {
        for (var n = Re.memoizedState; n !== null; ) {
          var s = n.queue;
          s !== null && (s.pending = null), (n = n.next);
        }
        Ll = !1;
      }
      if (
        ((hs = 0),
        (ze = Me = Re = null),
        (mi = !1),
        ($i = 0),
        (Gh.current = null),
        r === null || r.return === null)
      ) {
        (Ue = 1), (Fi = t), ($e = null);
        break;
      }
      e: {
        var o = e,
          i = r.return,
          a = r,
          l = t;
        if (
          ((t = qe),
          (a.flags |= 32768),
          l !== null && typeof l == "object" && typeof l.then == "function")
        ) {
          var c = l,
            u = a,
            d = u.tag;
          if (!(u.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var p = u.alternate;
            p
              ? ((u.updateQueue = p.updateQueue),
                (u.memoizedState = p.memoizedState),
                (u.lanes = p.lanes))
              : ((u.updateQueue = null), (u.memoizedState = null));
          }
          var h = Ap(i);
          if (h !== null) {
            (h.flags &= -257),
              jp(h, i, a, o, t),
              h.mode & 1 && Np(o, c, t),
              (t = h),
              (l = c);
            var x = t.updateQueue;
            if (x === null) {
              var m = new Set();
              m.add(l), (t.updateQueue = m);
            } else x.add(l);
            break e;
          } else {
            if (!(t & 1)) {
              Np(o, c, t), Zh();
              break e;
            }
            l = Error(O(426));
          }
        } else if (ke && a.mode & 1) {
          var y = Ap(i);
          if (y !== null) {
            !(y.flags & 65536) && (y.flags |= 256),
              jp(y, i, a, o, t),
              Oh(Eo(l, a));
            break e;
          }
        }
        (o = l = Eo(l, a)),
          Ue !== 4 && (Ue = 2),
          vi === null ? (vi = [o]) : vi.push(o),
          (o = i);
        do {
          switch (o.tag) {
            case 3:
              (o.flags |= 65536), (t &= -t), (o.lanes |= t);
              var w = py(o, l, t);
              Ep(o, w);
              break e;
            case 1:
              a = l;
              var g = o.type,
                b = o.stateNode;
              if (
                !(o.flags & 128) &&
                (typeof g.getDerivedStateFromError == "function" ||
                  (b !== null &&
                    typeof b.componentDidCatch == "function" &&
                    (Nn === null || !Nn.has(b))))
              ) {
                (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                var S = my(o, a, t);
                Ep(o, S);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Iy(r);
    } catch (_) {
      (t = _), $e === r && r !== null && ($e = r = r.return);
      continue;
    }
    break;
  } while (!0);
}
function jy() {
  var e = $l.current;
  return ($l.current = Dl), e === null ? Dl : e;
}
function Zh() {
  (Ue === 0 || Ue === 3 || Ue === 2) && (Ue = 4),
    He === null || (!(fs & 268435455) && !(cc & 268435455)) || pn(He, qe);
}
function Fl(e, t) {
  var r = de;
  de |= 2;
  var n = jy();
  (He !== e || qe !== t) && ((Ur = null), as(e, t));
  do
    try {
      A_();
      break;
    } catch (s) {
      Ay(e, s);
    }
  while (!0);
  if ((Lh(), (de = r), ($l.current = n), $e !== null)) throw Error(O(261));
  return (He = null), (qe = 0), Ue;
}
function A_() {
  for (; $e !== null; ) Oy($e);
}
function j_() {
  for (; $e !== null && !nS(); ) Oy($e);
}
function Oy(e) {
  var t = Dy(e.alternate, e, Pt);
  (e.memoizedProps = e.pendingProps),
    t === null ? Iy(e) : ($e = t),
    (Gh.current = null);
}
function Iy(e) {
  var t = e;
  do {
    var r = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((r = k_(r, t)), r !== null)) {
        (r.flags &= 32767), ($e = r);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (Ue = 6), ($e = null);
        return;
      }
    } else if (((r = E_(r, t, Pt)), r !== null)) {
      $e = r;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      $e = t;
      return;
    }
    $e = t = e;
  } while (t !== null);
  Ue === 0 && (Ue = 5);
}
function Gn(e, t, r) {
  var n = pe,
    s = zt.transition;
  try {
    (zt.transition = null), (pe = 1), O_(e, t, r, n);
  } finally {
    (zt.transition = s), (pe = n);
  }
  return null;
}
function O_(e, t, r, n) {
  do oo();
  while (_n !== null);
  if (de & 6) throw Error(O(327));
  r = e.finishedWork;
  var s = e.finishedLanes;
  if (r === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), r === e.current))
    throw Error(O(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var o = r.lanes | r.childLanes;
  if (
    (fS(e, o),
    e === He && (($e = He = null), (qe = 0)),
    (!(r.subtreeFlags & 2064) && !(r.flags & 2064)) ||
      Oa ||
      ((Oa = !0),
      $y(xl, function () {
        return oo(), null;
      })),
    (o = (r.flags & 15990) !== 0),
    r.subtreeFlags & 15990 || o)
  ) {
    (o = zt.transition), (zt.transition = null);
    var i = pe;
    pe = 1;
    var a = de;
    (de |= 4),
      (Gh.current = null),
      T_(e, r),
      Ry(r, e),
      ZS(id),
      (_l = !!od),
      (id = od = null),
      (e.current = r),
      R_(r),
      sS(),
      (de = a),
      (pe = i),
      (zt.transition = o);
  } else e.current = r;
  if (
    (Oa && ((Oa = !1), (_n = e), (Ul = s)),
    (o = e.pendingLanes),
    o === 0 && (Nn = null),
    aS(r.stateNode),
    bt(e, Le()),
    t !== null)
  )
    for (n = e.onRecoverableError, r = 0; r < t.length; r++)
      (s = t[r]), n(s.value, { componentStack: s.stack, digest: s.digest });
  if (Ml) throw ((Ml = !1), (e = Cd), (Cd = null), e);
  return (
    Ul & 1 && e.tag !== 0 && oo(),
    (o = e.pendingLanes),
    o & 1 ? (e === Td ? yi++ : ((yi = 0), (Td = e))) : (yi = 0),
    Un(),
    null
  );
}
function oo() {
  if (_n !== null) {
    var e = pv(Ul),
      t = zt.transition,
      r = pe;
    try {
      if (((zt.transition = null), (pe = 16 > e ? 16 : e), _n === null))
        var n = !1;
      else {
        if (((e = _n), (_n = null), (Ul = 0), de & 6)) throw Error(O(331));
        var s = de;
        for (de |= 4, H = e.current; H !== null; ) {
          var o = H,
            i = o.child;
          if (H.flags & 16) {
            var a = o.deletions;
            if (a !== null) {
              for (var l = 0; l < a.length; l++) {
                var c = a[l];
                for (H = c; H !== null; ) {
                  var u = H;
                  switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                      gi(8, u, o);
                  }
                  var d = u.child;
                  if (d !== null) (d.return = u), (H = d);
                  else
                    for (; H !== null; ) {
                      u = H;
                      var p = u.sibling,
                        h = u.return;
                      if ((ky(u), u === c)) {
                        H = null;
                        break;
                      }
                      if (p !== null) {
                        (p.return = h), (H = p);
                        break;
                      }
                      H = h;
                    }
                }
              }
              var x = o.alternate;
              if (x !== null) {
                var m = x.child;
                if (m !== null) {
                  x.child = null;
                  do {
                    var y = m.sibling;
                    (m.sibling = null), (m = y);
                  } while (m !== null);
                }
              }
              H = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) (i.return = o), (H = i);
          else
            e: for (; H !== null; ) {
              if (((o = H), o.flags & 2048))
                switch (o.tag) {
                  case 0:
                  case 11:
                  case 15:
                    gi(9, o, o.return);
                }
              var w = o.sibling;
              if (w !== null) {
                (w.return = o.return), (H = w);
                break e;
              }
              H = o.return;
            }
        }
        var g = e.current;
        for (H = g; H !== null; ) {
          i = H;
          var b = i.child;
          if (i.subtreeFlags & 2064 && b !== null) (b.return = i), (H = b);
          else
            e: for (i = g; H !== null; ) {
              if (((a = H), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      lc(9, a);
                  }
                } catch (_) {
                  Ie(a, a.return, _);
                }
              if (a === i) {
                H = null;
                break e;
              }
              var S = a.sibling;
              if (S !== null) {
                (S.return = a.return), (H = S);
                break e;
              }
              H = a.return;
            }
        }
        if (
          ((de = s), Un(), Tr && typeof Tr.onPostCommitFiberRoot == "function")
        )
          try {
            Tr.onPostCommitFiberRoot(ec, e);
          } catch {}
        n = !0;
      }
      return n;
    } finally {
      (pe = r), (zt.transition = t);
    }
  }
  return !1;
}
function Vp(e, t, r) {
  (t = Eo(r, t)),
    (t = py(e, t, 1)),
    (e = Pn(e, t, 1)),
    (t = dt()),
    e !== null && (oa(e, 1, t), bt(e, t));
}
function Ie(e, t, r) {
  if (e.tag === 3) Vp(e, e, r);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Vp(t, e, r);
        break;
      } else if (t.tag === 1) {
        var n = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof n.componentDidCatch == "function" &&
            (Nn === null || !Nn.has(n)))
        ) {
          (e = Eo(r, e)),
            (e = my(t, e, 1)),
            (t = Pn(t, e, 1)),
            (e = dt()),
            t !== null && (oa(t, 1, e), bt(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function I_(e, t, r) {
  var n = e.pingCache;
  n !== null && n.delete(t),
    (t = dt()),
    (e.pingedLanes |= e.suspendedLanes & r),
    He === e &&
      (qe & r) === r &&
      (Ue === 4 || (Ue === 3 && (qe & 130023424) === qe && 500 > Le() - Qh)
        ? as(e, 0)
        : (Jh |= r)),
    bt(e, t);
}
function Ly(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = _a), (_a <<= 1), !(_a & 130023424) && (_a = 4194304))
      : (t = 1));
  var r = dt();
  (e = Jr(e, t)), e !== null && (oa(e, t, r), bt(e, r));
}
function L_(e) {
  var t = e.memoizedState,
    r = 0;
  t !== null && (r = t.retryLane), Ly(e, r);
}
function D_(e, t) {
  var r = 0;
  switch (e.tag) {
    case 13:
      var n = e.stateNode,
        s = e.memoizedState;
      s !== null && (r = s.retryLane);
      break;
    case 19:
      n = e.stateNode;
      break;
    default:
      throw Error(O(314));
  }
  n !== null && n.delete(t), Ly(e, r);
}
var Dy;
Dy = function (e, t, r) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || yt.current) vt = !0;
    else {
      if (!(e.lanes & r) && !(t.flags & 128)) return (vt = !1), __(e, t, r);
      vt = !!(e.flags & 131072);
    }
  else (vt = !1), ke && t.flags & 1048576 && Fv(t, Nl, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var n = t.type;
      ol(e, t), (e = t.pendingProps);
      var s = bo(t, rt.current);
      so(t, r), (s = Hh(null, t, n, e, s, r));
      var o = Wh();
      return (
        (t.flags |= 1),
        typeof s == "object" &&
        s !== null &&
        typeof s.render == "function" &&
        s.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            wt(n) ? ((o = !0), Rl(t)) : (o = !1),
            (t.memoizedState =
              s.state !== null && s.state !== void 0 ? s.state : null),
            Mh(t),
            (s.updater = ac),
            (t.stateNode = s),
            (s._reactInternals = t),
            md(t, n, e, r),
            (t = yd(null, t, n, !0, o, r)))
          : ((t.tag = 0), ke && o && Ah(t), ct(null, t, s, r), (t = t.child)),
        t
      );
    case 16:
      n = t.elementType;
      e: {
        switch (
          (ol(e, t),
          (e = t.pendingProps),
          (s = n._init),
          (n = s(n._payload)),
          (t.type = n),
          (s = t.tag = M_(n)),
          (e = Xt(n, e)),
          s)
        ) {
          case 0:
            t = vd(null, t, n, e, r);
            break e;
          case 1:
            t = Lp(null, t, n, e, r);
            break e;
          case 11:
            t = Op(null, t, n, e, r);
            break e;
          case 14:
            t = Ip(null, t, n, Xt(n.type, e), r);
            break e;
        }
        throw Error(O(306, n, ""));
      }
      return t;
    case 0:
      return (
        (n = t.type),
        (s = t.pendingProps),
        (s = t.elementType === n ? s : Xt(n, s)),
        vd(e, t, n, s, r)
      );
    case 1:
      return (
        (n = t.type),
        (s = t.pendingProps),
        (s = t.elementType === n ? s : Xt(n, s)),
        Lp(e, t, n, s, r)
      );
    case 3:
      e: {
        if ((wy(t), e === null)) throw Error(O(387));
        (n = t.pendingProps),
          (o = t.memoizedState),
          (s = o.element),
          Kv(e, t),
          Ol(t, n, null, r);
        var i = t.memoizedState;
        if (((n = i.element), o.isDehydrated))
          if (
            ((o = {
              element: n,
              isDehydrated: !1,
              cache: i.cache,
              pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
              transitions: i.transitions,
            }),
            (t.updateQueue.baseState = o),
            (t.memoizedState = o),
            t.flags & 256)
          ) {
            (s = Eo(Error(O(423)), t)), (t = Dp(e, t, n, r, s));
            break e;
          } else if (n !== s) {
            (s = Eo(Error(O(424)), t)), (t = Dp(e, t, n, r, s));
            break e;
          } else
            for (
              jt = Rn(t.stateNode.containerInfo.firstChild),
                Ot = t,
                ke = !0,
                sr = null,
                r = Wv(t, null, n, r),
                t.child = r;
              r;

            )
              (r.flags = (r.flags & -3) | 4096), (r = r.sibling);
        else {
          if ((xo(), n === s)) {
            t = Qr(e, t, r);
            break e;
          }
          ct(e, t, n, r);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        qv(t),
        e === null && hd(t),
        (n = t.type),
        (s = t.pendingProps),
        (o = e !== null ? e.memoizedProps : null),
        (i = s.children),
        ad(n, s) ? (i = null) : o !== null && ad(n, o) && (t.flags |= 32),
        yy(e, t),
        ct(e, t, i, r),
        t.child
      );
    case 6:
      return e === null && hd(t), null;
    case 13:
      return by(e, t, r);
    case 4:
      return (
        Uh(t, t.stateNode.containerInfo),
        (n = t.pendingProps),
        e === null ? (t.child = So(t, null, n, r)) : ct(e, t, n, r),
        t.child
      );
    case 11:
      return (
        (n = t.type),
        (s = t.pendingProps),
        (s = t.elementType === n ? s : Xt(n, s)),
        Op(e, t, n, s, r)
      );
    case 7:
      return ct(e, t, t.pendingProps, r), t.child;
    case 8:
      return ct(e, t, t.pendingProps.children, r), t.child;
    case 12:
      return ct(e, t, t.pendingProps.children, r), t.child;
    case 10:
      e: {
        if (
          ((n = t.type._context),
          (s = t.pendingProps),
          (o = t.memoizedProps),
          (i = s.value),
          we(Al, n._currentValue),
          (n._currentValue = i),
          o !== null)
        )
          if (ar(o.value, i)) {
            if (o.children === s.children && !yt.current) {
              t = Qr(e, t, r);
              break e;
            }
          } else
            for (o = t.child, o !== null && (o.return = t); o !== null; ) {
              var a = o.dependencies;
              if (a !== null) {
                i = o.child;
                for (var l = a.firstContext; l !== null; ) {
                  if (l.context === n) {
                    if (o.tag === 1) {
                      (l = Kr(-1, r & -r)), (l.tag = 2);
                      var c = o.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var u = c.pending;
                        u === null
                          ? (l.next = l)
                          : ((l.next = u.next), (u.next = l)),
                          (c.pending = l);
                      }
                    }
                    (o.lanes |= r),
                      (l = o.alternate),
                      l !== null && (l.lanes |= r),
                      fd(o.return, r, t),
                      (a.lanes |= r);
                    break;
                  }
                  l = l.next;
                }
              } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
              else if (o.tag === 18) {
                if (((i = o.return), i === null)) throw Error(O(341));
                (i.lanes |= r),
                  (a = i.alternate),
                  a !== null && (a.lanes |= r),
                  fd(i, r, t),
                  (i = o.sibling);
              } else i = o.child;
              if (i !== null) i.return = o;
              else
                for (i = o; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (((o = i.sibling), o !== null)) {
                    (o.return = i.return), (i = o);
                    break;
                  }
                  i = i.return;
                }
              o = i;
            }
        ct(e, t, s.children, r), (t = t.child);
      }
      return t;
    case 9:
      return (
        (s = t.type),
        (n = t.pendingProps.children),
        so(t, r),
        (s = Ht(s)),
        (n = n(s)),
        (t.flags |= 1),
        ct(e, t, n, r),
        t.child
      );
    case 14:
      return (
        (n = t.type),
        (s = Xt(n, t.pendingProps)),
        (s = Xt(n.type, s)),
        Ip(e, t, n, s, r)
      );
    case 15:
      return gy(e, t, t.type, t.pendingProps, r);
    case 17:
      return (
        (n = t.type),
        (s = t.pendingProps),
        (s = t.elementType === n ? s : Xt(n, s)),
        ol(e, t),
        (t.tag = 1),
        wt(n) ? ((e = !0), Rl(t)) : (e = !1),
        so(t, r),
        fy(t, n, s),
        md(t, n, s, r),
        yd(null, t, n, !0, e, r)
      );
    case 19:
      return xy(e, t, r);
    case 22:
      return vy(e, t, r);
  }
  throw Error(O(156, t.tag));
};
function $y(e, t) {
  return uv(e, t);
}
function $_(e, t, r, n) {
  (this.tag = e),
    (this.key = r),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = n),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function Bt(e, t, r, n) {
  return new $_(e, t, r, n);
}
function ef(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function M_(e) {
  if (typeof e == "function") return ef(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === wh)) return 11;
    if (e === bh) return 14;
  }
  return 2;
}
function jn(e, t) {
  var r = e.alternate;
  return (
    r === null
      ? ((r = Bt(e.tag, t, e.key, e.mode)),
        (r.elementType = e.elementType),
        (r.type = e.type),
        (r.stateNode = e.stateNode),
        (r.alternate = e),
        (e.alternate = r))
      : ((r.pendingProps = t),
        (r.type = e.type),
        (r.flags = 0),
        (r.subtreeFlags = 0),
        (r.deletions = null)),
    (r.flags = e.flags & 14680064),
    (r.childLanes = e.childLanes),
    (r.lanes = e.lanes),
    (r.child = e.child),
    (r.memoizedProps = e.memoizedProps),
    (r.memoizedState = e.memoizedState),
    (r.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (r.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (r.sibling = e.sibling),
    (r.index = e.index),
    (r.ref = e.ref),
    r
  );
}
function ll(e, t, r, n, s, o) {
  var i = 2;
  if (((n = e), typeof e == "function")) ef(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else
    e: switch (e) {
      case Hs:
        return ls(r.children, s, o, t);
      case yh:
        (i = 8), (s |= 8);
        break;
      case Uu:
        return (
          (e = Bt(12, r, t, s | 2)), (e.elementType = Uu), (e.lanes = o), e
        );
      case Fu:
        return (e = Bt(13, r, t, s)), (e.elementType = Fu), (e.lanes = o), e;
      case Bu:
        return (e = Bt(19, r, t, s)), (e.elementType = Bu), (e.lanes = o), e;
      case qg:
        return uc(r, s, o, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Vg:
              i = 10;
              break e;
            case Kg:
              i = 9;
              break e;
            case wh:
              i = 11;
              break e;
            case bh:
              i = 14;
              break e;
            case dn:
              (i = 16), (n = null);
              break e;
          }
        throw Error(O(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Bt(i, r, t, s)), (t.elementType = e), (t.type = n), (t.lanes = o), t
  );
}
function ls(e, t, r, n) {
  return (e = Bt(7, e, n, t)), (e.lanes = r), e;
}
function uc(e, t, r, n) {
  return (
    (e = Bt(22, e, n, t)),
    (e.elementType = qg),
    (e.lanes = r),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function fu(e, t, r) {
  return (e = Bt(6, e, null, t)), (e.lanes = r), e;
}
function pu(e, t, r) {
  return (
    (t = Bt(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = r),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function U_(e, t, r, n, s) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Gc(0)),
    (this.expirationTimes = Gc(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Gc(0)),
    (this.identifierPrefix = n),
    (this.onRecoverableError = s),
    (this.mutableSourceEagerHydrationData = null);
}
function tf(e, t, r, n, s, o, i, a, l) {
  return (
    (e = new U_(e, t, r, a, l)),
    t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
    (o = Bt(3, null, null, t)),
    (e.current = o),
    (o.stateNode = e),
    (o.memoizedState = {
      element: n,
      isDehydrated: r,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Mh(o),
    e
  );
}
function F_(e, t, r) {
  var n = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: zs,
    key: n == null ? null : "" + n,
    children: e,
    containerInfo: t,
    implementation: r,
  };
}
function My(e) {
  if (!e) return In;
  e = e._reactInternals;
  e: {
    if (ws(e) !== e || e.tag !== 1) throw Error(O(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (wt(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(O(171));
  }
  if (e.tag === 1) {
    var r = e.type;
    if (wt(r)) return Mv(e, r, t);
  }
  return t;
}
function Uy(e, t, r, n, s, o, i, a, l) {
  return (
    (e = tf(r, n, !0, e, s, o, i, a, l)),
    (e.context = My(null)),
    (r = e.current),
    (n = dt()),
    (s = An(r)),
    (o = Kr(n, s)),
    (o.callback = t ?? null),
    Pn(r, o, s),
    (e.current.lanes = s),
    oa(e, s, n),
    bt(e, n),
    e
  );
}
function dc(e, t, r, n) {
  var s = t.current,
    o = dt(),
    i = An(s);
  return (
    (r = My(r)),
    t.context === null ? (t.context = r) : (t.pendingContext = r),
    (t = Kr(o, i)),
    (t.payload = { element: e }),
    (n = n === void 0 ? null : n),
    n !== null && (t.callback = n),
    (e = Pn(s, t, i)),
    e !== null && (ir(e, s, i, o), rl(e, s, i)),
    i
  );
}
function Bl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Kp(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var r = e.retryLane;
    e.retryLane = r !== 0 && r < t ? r : t;
  }
}
function rf(e, t) {
  Kp(e, t), (e = e.alternate) && Kp(e, t);
}
function B_() {
  return null;
}
var Fy =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function nf(e) {
  this._internalRoot = e;
}
hc.prototype.render = nf.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(O(409));
  dc(e, t, null, null);
};
hc.prototype.unmount = nf.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    ps(function () {
      dc(null, e, null, null);
    }),
      (t[Gr] = null);
  }
};
function hc(e) {
  this._internalRoot = e;
}
hc.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = vv();
    e = { blockedOn: null, target: e, priority: t };
    for (var r = 0; r < fn.length && t !== 0 && t < fn[r].priority; r++);
    fn.splice(r, 0, e), r === 0 && wv(e);
  }
};
function sf(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function fc(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function qp() {}
function z_(e, t, r, n, s) {
  if (s) {
    if (typeof n == "function") {
      var o = n;
      n = function () {
        var c = Bl(i);
        o.call(c);
      };
    }
    var i = Uy(t, n, e, 0, null, !1, !1, "", qp);
    return (
      (e._reactRootContainer = i),
      (e[Gr] = i.current),
      ji(e.nodeType === 8 ? e.parentNode : e),
      ps(),
      i
    );
  }
  for (; (s = e.lastChild); ) e.removeChild(s);
  if (typeof n == "function") {
    var a = n;
    n = function () {
      var c = Bl(l);
      a.call(c);
    };
  }
  var l = tf(e, 0, !1, null, null, !1, !1, "", qp);
  return (
    (e._reactRootContainer = l),
    (e[Gr] = l.current),
    ji(e.nodeType === 8 ? e.parentNode : e),
    ps(function () {
      dc(t, l, r, n);
    }),
    l
  );
}
function pc(e, t, r, n, s) {
  var o = r._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof s == "function") {
      var a = s;
      s = function () {
        var l = Bl(i);
        a.call(l);
      };
    }
    dc(t, i, e, s);
  } else i = z_(r, t, e, s, n);
  return Bl(i);
}
mv = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var r = si(t.pendingLanes);
        r !== 0 &&
          (_h(t, r | 1), bt(t, Le()), !(de & 6) && ((ko = Le() + 500), Un()));
      }
      break;
    case 13:
      ps(function () {
        var n = Jr(e, 1);
        if (n !== null) {
          var s = dt();
          ir(n, e, 1, s);
        }
      }),
        rf(e, 1);
  }
};
Eh = function (e) {
  if (e.tag === 13) {
    var t = Jr(e, 134217728);
    if (t !== null) {
      var r = dt();
      ir(t, e, 134217728, r);
    }
    rf(e, 134217728);
  }
};
gv = function (e) {
  if (e.tag === 13) {
    var t = An(e),
      r = Jr(e, t);
    if (r !== null) {
      var n = dt();
      ir(r, e, t, n);
    }
    rf(e, t);
  }
};
vv = function () {
  return pe;
};
yv = function (e, t) {
  var r = pe;
  try {
    return (pe = e), t();
  } finally {
    pe = r;
  }
};
Yu = function (e, t, r) {
  switch (t) {
    case "input":
      if ((Wu(e, r), (t = r.name), r.type === "radio" && t != null)) {
        for (r = e; r.parentNode; ) r = r.parentNode;
        for (
          r = r.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < r.length;
          t++
        ) {
          var n = r[t];
          if (n !== e && n.form === e.form) {
            var s = sc(n);
            if (!s) throw Error(O(90));
            Jg(n), Wu(n, s);
          }
        }
      }
      break;
    case "textarea":
      Yg(e, r);
      break;
    case "select":
      (t = r.value), t != null && eo(e, !!r.multiple, t, !1);
  }
};
sv = Yh;
ov = ps;
var H_ = { usingClientEntryPoint: !1, Events: [aa, qs, sc, rv, nv, Yh] },
  Yo = {
    findFiberByHostInstance: Yn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  W_ = {
    bundleType: Yo.bundleType,
    version: Yo.version,
    rendererPackageName: Yo.rendererPackageName,
    rendererConfig: Yo.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Zr.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = lv(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: Yo.findFiberByHostInstance || B_,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ia = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ia.isDisabled && Ia.supportsFiber)
    try {
      (ec = Ia.inject(W_)), (Tr = Ia);
    } catch {}
}
Dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = H_;
Dt.createPortal = function (e, t) {
  var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!sf(t)) throw Error(O(200));
  return F_(e, t, null, r);
};
Dt.createRoot = function (e, t) {
  if (!sf(e)) throw Error(O(299));
  var r = !1,
    n = "",
    s = Fy;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (r = !0),
      t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
    (t = tf(e, 1, !1, null, null, r, !1, n, s)),
    (e[Gr] = t.current),
    ji(e.nodeType === 8 ? e.parentNode : e),
    new nf(t)
  );
};
Dt.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(O(188))
      : ((e = Object.keys(e).join(",")), Error(O(268, e)));
  return (e = lv(t)), (e = e === null ? null : e.stateNode), e;
};
Dt.flushSync = function (e) {
  return ps(e);
};
Dt.hydrate = function (e, t, r) {
  if (!fc(t)) throw Error(O(200));
  return pc(null, e, t, !0, r);
};
Dt.hydrateRoot = function (e, t, r) {
  if (!sf(e)) throw Error(O(405));
  var n = (r != null && r.hydratedSources) || null,
    s = !1,
    o = "",
    i = Fy;
  if (
    (r != null &&
      (r.unstable_strictMode === !0 && (s = !0),
      r.identifierPrefix !== void 0 && (o = r.identifierPrefix),
      r.onRecoverableError !== void 0 && (i = r.onRecoverableError)),
    (t = Uy(t, null, e, 1, r ?? null, s, !1, o, i)),
    (e[Gr] = t.current),
    ji(e),
    n)
  )
    for (e = 0; e < n.length; e++)
      (r = n[e]),
        (s = r._getVersion),
        (s = s(r._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [r, s])
          : t.mutableSourceEagerHydrationData.push(r, s);
  return new hc(t);
};
Dt.render = function (e, t, r) {
  if (!fc(t)) throw Error(O(200));
  return pc(null, e, t, !1, r);
};
Dt.unmountComponentAtNode = function (e) {
  if (!fc(e)) throw Error(O(40));
  return e._reactRootContainer
    ? (ps(function () {
        pc(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[Gr] = null);
        });
      }),
      !0)
    : !1;
};
Dt.unstable_batchedUpdates = Yh;
Dt.unstable_renderSubtreeIntoContainer = function (e, t, r, n) {
  if (!fc(r)) throw Error(O(200));
  if (e == null || e._reactInternals === void 0) throw Error(O(38));
  return pc(e, t, r, !1, n);
};
Dt.version = "18.3.1-next-f1338f8080-20240426";
function By() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(By);
    } catch (e) {
      console.error(e);
    }
}
By(), (Bg.exports = Dt);
var bs = Bg.exports;
const zy = Pg(bs);
var Hy,
  Gp = bs;
(Hy = Gp.createRoot), Gp.hydrateRoot;
const V_ = 1,
  K_ = 1e6;
let mu = 0;
function q_() {
  return (mu = (mu + 1) % Number.MAX_SAFE_INTEGER), mu.toString();
}
const gu = new Map(),
  Jp = (e) => {
    if (gu.has(e)) return;
    const t = setTimeout(() => {
      gu.delete(e), wi({ type: "REMOVE_TOAST", toastId: e });
    }, K_);
    gu.set(e, t);
  },
  G_ = (e, t) => {
    switch (t.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [t.toast, ...e.toasts].slice(0, V_) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((r) =>
            r.id === t.toast.id ? { ...r, ...t.toast } : r
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: r } = t;
        return (
          r
            ? Jp(r)
            : e.toasts.forEach((n) => {
                Jp(n.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((n) =>
              n.id === r || r === void 0 ? { ...n, open: !1 } : n
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return t.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((r) => r.id !== t.toastId) };
    }
  },
  cl = [];
let ul = { toasts: [] };
function wi(e) {
  (ul = G_(ul, e)),
    cl.forEach((t) => {
      t(ul);
    });
}
function ii({ ...e }) {
  const t = q_(),
    r = (s) => wi({ type: "UPDATE_TOAST", toast: { ...s, id: t } }),
    n = () => wi({ type: "DISMISS_TOAST", toastId: t });
  return (
    wi({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: t,
        open: !0,
        onOpenChange: (s) => {
          s || n();
        },
      },
    }),
    { id: t, dismiss: n, update: r }
  );
}
function J_() {
  const [e, t] = v.useState(ul);
  return (
    v.useEffect(
      () => (
        cl.push(t),
        () => {
          const r = cl.indexOf(t);
          r > -1 && cl.splice(r, 1);
        }
      ),
      [e]
    ),
    {
      ...e,
      toast: ii,
      dismiss: (r) => wi({ type: "DISMISS_TOAST", toastId: r }),
    }
  );
}
function Z(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return function (s) {
    if ((e == null || e(s), r === !1 || !s.defaultPrevented))
      return t == null ? void 0 : t(s);
  };
}
function Qp(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function Wy(...e) {
  return (t) => {
    let r = !1;
    const n = e.map((s) => {
      const o = Qp(s, t);
      return !r && typeof o == "function" && (r = !0), o;
    });
    if (r)
      return () => {
        for (let s = 0; s < n.length; s++) {
          const o = n[s];
          typeof o == "function" ? o() : Qp(e[s], null);
        }
      };
  };
}
function Ne(...e) {
  return v.useCallback(Wy(...e), e);
}
function xs(e, t = []) {
  let r = [];
  function n(o, i) {
    const a = v.createContext(i),
      l = r.length;
    r = [...r, i];
    const c = (d) => {
      var w;
      const { scope: p, children: h, ...x } = d,
        m = ((w = p == null ? void 0 : p[e]) == null ? void 0 : w[l]) || a,
        y = v.useMemo(() => x, Object.values(x));
      return f.jsx(m.Provider, { value: y, children: h });
    };
    c.displayName = o + "Provider";
    function u(d, p) {
      var m;
      const h = ((m = p == null ? void 0 : p[e]) == null ? void 0 : m[l]) || a,
        x = v.useContext(h);
      if (x) return x;
      if (i !== void 0) return i;
      throw new Error(`\`${d}\` must be used within \`${o}\``);
    }
    return [c, u];
  }
  const s = () => {
    const o = r.map((i) => v.createContext(i));
    return function (a) {
      const l = (a == null ? void 0 : a[e]) || o;
      return v.useMemo(() => ({ [`__scope${e}`]: { ...a, [e]: l } }), [a, l]);
    };
  };
  return (s.scopeName = e), [n, Q_(s, ...t)];
}
function Q_(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = () => {
    const n = e.map((s) => ({ useScope: s(), scopeName: s.scopeName }));
    return function (o) {
      const i = n.reduce((a, { useScope: l, scopeName: c }) => {
        const d = l(o)[`__scope${c}`];
        return { ...a, ...d };
      }, {});
      return v.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return (r.scopeName = t.scopeName), r;
}
function Bi(e) {
  const t = X_(e),
    r = v.forwardRef((n, s) => {
      const { children: o, ...i } = n,
        a = v.Children.toArray(o),
        l = a.find(e1);
      if (l) {
        const c = l.props.children,
          u = a.map((d) =>
            d === l
              ? v.Children.count(c) > 1
                ? v.Children.only(null)
                : v.isValidElement(c)
                ? c.props.children
                : null
              : d
          );
        return f.jsx(t, {
          ...i,
          ref: s,
          children: v.isValidElement(c) ? v.cloneElement(c, void 0, u) : null,
        });
      }
      return f.jsx(t, { ...i, ref: s, children: o });
    });
  return (r.displayName = `${e}.Slot`), r;
}
var Y_ = Bi("Slot");
function X_(e) {
  const t = v.forwardRef((r, n) => {
    const { children: s, ...o } = r;
    if (v.isValidElement(s)) {
      const i = r1(s),
        a = t1(o, s.props);
      return (
        s.type !== v.Fragment && (a.ref = n ? Wy(n, i) : i),
        v.cloneElement(s, a)
      );
    }
    return v.Children.count(s) > 1 ? v.Children.only(null) : null;
  });
  return (t.displayName = `${e}.SlotClone`), t;
}
var Vy = Symbol("radix.slottable");
function Z_(e) {
  const t = ({ children: r }) => f.jsx(f.Fragment, { children: r });
  return (t.displayName = `${e}.Slottable`), (t.__radixId = Vy), t;
}
function e1(e) {
  return (
    v.isValidElement(e) &&
    typeof e.type == "function" &&
    "__radixId" in e.type &&
    e.type.__radixId === Vy
  );
}
function t1(e, t) {
  const r = { ...t };
  for (const n in t) {
    const s = e[n],
      o = t[n];
    /^on[A-Z]/.test(n)
      ? s && o
        ? (r[n] = (...a) => {
            const l = o(...a);
            return s(...a), l;
          })
        : s && (r[n] = s)
      : n === "style"
      ? (r[n] = { ...s, ...o })
      : n === "className" && (r[n] = [s, o].filter(Boolean).join(" "));
  }
  return { ...e, ...r };
}
function r1(e) {
  var n, s;
  let t =
      (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : n.get,
    r = t && "isReactWarning" in t && t.isReactWarning;
  return r
    ? e.ref
    : ((t =
        (s = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : s.get),
      (r = t && "isReactWarning" in t && t.isReactWarning),
      r ? e.props.ref : e.props.ref || e.ref);
}
function of(e) {
  const t = e + "CollectionProvider",
    [r, n] = xs(t),
    [s, o] = r(t, { collectionRef: { current: null }, itemMap: new Map() }),
    i = (m) => {
      const { scope: y, children: w } = m,
        g = D.useRef(null),
        b = D.useRef(new Map()).current;
      return f.jsx(s, { scope: y, itemMap: b, collectionRef: g, children: w });
    };
  i.displayName = t;
  const a = e + "CollectionSlot",
    l = Bi(a),
    c = D.forwardRef((m, y) => {
      const { scope: w, children: g } = m,
        b = o(a, w),
        S = Ne(y, b.collectionRef);
      return f.jsx(l, { ref: S, children: g });
    });
  c.displayName = a;
  const u = e + "CollectionItemSlot",
    d = "data-radix-collection-item",
    p = Bi(u),
    h = D.forwardRef((m, y) => {
      const { scope: w, children: g, ...b } = m,
        S = D.useRef(null),
        _ = Ne(y, S),
        k = o(u, w);
      return (
        D.useEffect(
          () => (
            k.itemMap.set(S, { ref: S, ...b }), () => void k.itemMap.delete(S)
          )
        ),
        f.jsx(p, { [d]: "", ref: _, children: g })
      );
    });
  h.displayName = u;
  function x(m) {
    const y = o(e + "CollectionConsumer", m);
    return D.useCallback(() => {
      const g = y.collectionRef.current;
      if (!g) return [];
      const b = Array.from(g.querySelectorAll(`[${d}]`));
      return Array.from(y.itemMap.values()).sort(
        (k, E) => b.indexOf(k.ref.current) - b.indexOf(E.ref.current)
      );
    }, [y.collectionRef, y.itemMap]);
  }
  return [{ Provider: i, Slot: c, ItemSlot: h }, x, n];
}
var n1 = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  ue = n1.reduce((e, t) => {
    const r = Bi(`Primitive.${t}`),
      n = v.forwardRef((s, o) => {
        const { asChild: i, ...a } = s,
          l = i ? r : t;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          f.jsx(l, { ...a, ref: o })
        );
      });
    return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
  }, {});
function Ky(e, t) {
  e && bs.flushSync(() => e.dispatchEvent(t));
}
function Vt(e) {
  const t = v.useRef(e);
  return (
    v.useEffect(() => {
      t.current = e;
    }),
    v.useMemo(
      () =>
        (...r) => {
          var n;
          return (n = t.current) == null ? void 0 : n.call(t, ...r);
        },
      []
    )
  );
}
function s1(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Vt(e);
  v.useEffect(() => {
    const n = (s) => {
      s.key === "Escape" && r(s);
    };
    return (
      t.addEventListener("keydown", n, { capture: !0 }),
      () => t.removeEventListener("keydown", n, { capture: !0 })
    );
  }, [r, t]);
}
var o1 = "DismissableLayer",
  Nd = "dismissableLayer.update",
  i1 = "dismissableLayer.pointerDownOutside",
  a1 = "dismissableLayer.focusOutside",
  Yp,
  qy = v.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  mc = v.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: r = !1,
        onEscapeKeyDown: n,
        onPointerDownOutside: s,
        onFocusOutside: o,
        onInteractOutside: i,
        onDismiss: a,
        ...l
      } = e,
      c = v.useContext(qy),
      [u, d] = v.useState(null),
      p =
        (u == null ? void 0 : u.ownerDocument) ??
        (globalThis == null ? void 0 : globalThis.document),
      [, h] = v.useState({}),
      x = Ne(t, (E) => d(E)),
      m = Array.from(c.layers),
      [y] = [...c.layersWithOutsidePointerEventsDisabled].slice(-1),
      w = m.indexOf(y),
      g = u ? m.indexOf(u) : -1,
      b = c.layersWithOutsidePointerEventsDisabled.size > 0,
      S = g >= w,
      _ = c1((E) => {
        const C = E.target,
          N = [...c.branches].some((j) => j.contains(C));
        !S ||
          N ||
          (s == null || s(E),
          i == null || i(E),
          E.defaultPrevented || a == null || a());
      }, p),
      k = u1((E) => {
        const C = E.target;
        [...c.branches].some((j) => j.contains(C)) ||
          (o == null || o(E),
          i == null || i(E),
          E.defaultPrevented || a == null || a());
      }, p);
    return (
      s1((E) => {
        g === c.layers.size - 1 &&
          (n == null || n(E),
          !E.defaultPrevented && a && (E.preventDefault(), a()));
      }, p),
      v.useEffect(() => {
        if (u)
          return (
            r &&
              (c.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Yp = p.body.style.pointerEvents),
                (p.body.style.pointerEvents = "none")),
              c.layersWithOutsidePointerEventsDisabled.add(u)),
            c.layers.add(u),
            Xp(),
            () => {
              r &&
                c.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (p.body.style.pointerEvents = Yp);
            }
          );
      }, [u, p, r, c]),
      v.useEffect(
        () => () => {
          u &&
            (c.layers.delete(u),
            c.layersWithOutsidePointerEventsDisabled.delete(u),
            Xp());
        },
        [u, c]
      ),
      v.useEffect(() => {
        const E = () => h({});
        return (
          document.addEventListener(Nd, E),
          () => document.removeEventListener(Nd, E)
        );
      }, []),
      f.jsx(ue.div, {
        ...l,
        ref: x,
        style: {
          pointerEvents: b ? (S ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: Z(e.onFocusCapture, k.onFocusCapture),
        onBlurCapture: Z(e.onBlurCapture, k.onBlurCapture),
        onPointerDownCapture: Z(e.onPointerDownCapture, _.onPointerDownCapture),
      })
    );
  });
mc.displayName = o1;
var l1 = "DismissableLayerBranch",
  Gy = v.forwardRef((e, t) => {
    const r = v.useContext(qy),
      n = v.useRef(null),
      s = Ne(t, n);
    return (
      v.useEffect(() => {
        const o = n.current;
        if (o)
          return (
            r.branches.add(o),
            () => {
              r.branches.delete(o);
            }
          );
      }, [r.branches]),
      f.jsx(ue.div, { ...e, ref: s })
    );
  });
Gy.displayName = l1;
function c1(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Vt(e),
    n = v.useRef(!1),
    s = v.useRef(() => {});
  return (
    v.useEffect(() => {
      const o = (a) => {
          if (a.target && !n.current) {
            let l = function () {
              Jy(i1, r, c, { discrete: !0 });
            };
            const c = { originalEvent: a };
            a.pointerType === "touch"
              ? (t.removeEventListener("click", s.current),
                (s.current = l),
                t.addEventListener("click", s.current, { once: !0 }))
              : l();
          } else t.removeEventListener("click", s.current);
          n.current = !1;
        },
        i = window.setTimeout(() => {
          t.addEventListener("pointerdown", o);
        }, 0);
      return () => {
        window.clearTimeout(i),
          t.removeEventListener("pointerdown", o),
          t.removeEventListener("click", s.current);
      };
    }, [t, r]),
    { onPointerDownCapture: () => (n.current = !0) }
  );
}
function u1(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Vt(e),
    n = v.useRef(!1);
  return (
    v.useEffect(() => {
      const s = (o) => {
        o.target &&
          !n.current &&
          Jy(a1, r, { originalEvent: o }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", s),
        () => t.removeEventListener("focusin", s)
      );
    }, [t, r]),
    {
      onFocusCapture: () => (n.current = !0),
      onBlurCapture: () => (n.current = !1),
    }
  );
}
function Xp() {
  const e = new CustomEvent(Nd);
  document.dispatchEvent(e);
}
function Jy(e, t, r, { discrete: n }) {
  const s = r.originalEvent.target,
    o = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }),
    n ? Ky(s, o) : s.dispatchEvent(o);
}
var d1 = mc,
  h1 = Gy,
  Je = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {},
  f1 = "Portal",
  af = v.forwardRef((e, t) => {
    var a;
    const { container: r, ...n } = e,
      [s, o] = v.useState(!1);
    Je(() => o(!0), []);
    const i =
      r ||
      (s &&
        ((a = globalThis == null ? void 0 : globalThis.document) == null
          ? void 0
          : a.body));
    return i ? zy.createPortal(f.jsx(ue.div, { ...n, ref: t }), i) : null;
  });
af.displayName = f1;
function p1(e, t) {
  return v.useReducer((r, n) => t[r][n] ?? r, e);
}
var gc = (e) => {
  const { present: t, children: r } = e,
    n = m1(t),
    s =
      typeof r == "function" ? r({ present: n.isPresent }) : v.Children.only(r),
    o = Ne(n.ref, g1(s));
  return typeof r == "function" || n.isPresent
    ? v.cloneElement(s, { ref: o })
    : null;
};
gc.displayName = "Presence";
function m1(e) {
  const [t, r] = v.useState(),
    n = v.useRef(null),
    s = v.useRef(e),
    o = v.useRef("none"),
    i = e ? "mounted" : "unmounted",
    [a, l] = p1(i, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    v.useEffect(() => {
      const c = La(n.current);
      o.current = a === "mounted" ? c : "none";
    }, [a]),
    Je(() => {
      const c = n.current,
        u = s.current;
      if (u !== e) {
        const p = o.current,
          h = La(c);
        e
          ? l("MOUNT")
          : h === "none" || (c == null ? void 0 : c.display) === "none"
          ? l("UNMOUNT")
          : l(u && p !== h ? "ANIMATION_OUT" : "UNMOUNT"),
          (s.current = e);
      }
    }, [e, l]),
    Je(() => {
      if (t) {
        let c;
        const u = t.ownerDocument.defaultView ?? window,
          d = (h) => {
            const m = La(n.current).includes(h.animationName);
            if (h.target === t && m && (l("ANIMATION_END"), !s.current)) {
              const y = t.style.animationFillMode;
              (t.style.animationFillMode = "forwards"),
                (c = u.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = y);
                }));
            }
          },
          p = (h) => {
            h.target === t && (o.current = La(n.current));
          };
        return (
          t.addEventListener("animationstart", p),
          t.addEventListener("animationcancel", d),
          t.addEventListener("animationend", d),
          () => {
            u.clearTimeout(c),
              t.removeEventListener("animationstart", p),
              t.removeEventListener("animationcancel", d),
              t.removeEventListener("animationend", d);
          }
        );
      } else l("ANIMATION_END");
    }, [t, l]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(a),
      ref: v.useCallback((c) => {
        (n.current = c ? getComputedStyle(c) : null), r(c);
      }, []),
    }
  );
}
function La(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function g1(e) {
  var n, s;
  let t =
      (n = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : n.get,
    r = t && "isReactWarning" in t && t.isReactWarning;
  return r
    ? e.ref
    : ((t =
        (s = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : s.get),
      (r = t && "isReactWarning" in t && t.isReactWarning),
      r ? e.props.ref : e.props.ref || e.ref);
}
var v1 = ph[" useInsertionEffect ".trim().toString()] || Je;
function zi({ prop: e, defaultProp: t, onChange: r = () => {}, caller: n }) {
  const [s, o, i] = y1({ defaultProp: t, onChange: r }),
    a = e !== void 0,
    l = a ? e : s;
  {
    const u = v.useRef(e !== void 0);
    v.useEffect(() => {
      const d = u.current;
      d !== a &&
        console.warn(
          `${n} is changing from ${d ? "controlled" : "uncontrolled"} to ${
            a ? "controlled" : "uncontrolled"
          }. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        ),
        (u.current = a);
    }, [a, n]);
  }
  const c = v.useCallback(
    (u) => {
      var d;
      if (a) {
        const p = w1(u) ? u(e) : u;
        p !== e && ((d = i.current) == null || d.call(i, p));
      } else o(u);
    },
    [a, e, o, i]
  );
  return [l, c];
}
function y1({ defaultProp: e, onChange: t }) {
  const [r, n] = v.useState(e),
    s = v.useRef(r),
    o = v.useRef(t);
  return (
    v1(() => {
      o.current = t;
    }, [t]),
    v.useEffect(() => {
      var i;
      s.current !== r &&
        ((i = o.current) == null || i.call(o, r), (s.current = r));
    }, [r, s]),
    [r, n, o]
  );
}
function w1(e) {
  return typeof e == "function";
}
var Qy = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }),
  b1 = "VisuallyHidden",
  vc = v.forwardRef((e, t) =>
    f.jsx(ue.span, { ...e, ref: t, style: { ...Qy, ...e.style } })
  );
vc.displayName = b1;
var x1 = vc,
  lf = "ToastProvider",
  [cf, S1, _1] = of("Toast"),
  [Yy, zO] = xs("Toast", [_1]),
  [E1, yc] = Yy(lf),
  Xy = (e) => {
    const {
        __scopeToast: t,
        label: r = "Notification",
        duration: n = 5e3,
        swipeDirection: s = "right",
        swipeThreshold: o = 50,
        children: i,
      } = e,
      [a, l] = v.useState(null),
      [c, u] = v.useState(0),
      d = v.useRef(!1),
      p = v.useRef(!1);
    return (
      r.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${lf}\`. Expected non-empty \`string\`.`
        ),
      f.jsx(cf.Provider, {
        scope: t,
        children: f.jsx(E1, {
          scope: t,
          label: r,
          duration: n,
          swipeDirection: s,
          swipeThreshold: o,
          toastCount: c,
          viewport: a,
          onViewportChange: l,
          onToastAdd: v.useCallback(() => u((h) => h + 1), []),
          onToastRemove: v.useCallback(() => u((h) => h - 1), []),
          isFocusedToastEscapeKeyDownRef: d,
          isClosePausedRef: p,
          children: i,
        }),
      })
    );
  };
Xy.displayName = lf;
var Zy = "ToastViewport",
  k1 = ["F8"],
  Ad = "toast.viewportPause",
  jd = "toast.viewportResume",
  e0 = v.forwardRef((e, t) => {
    const {
        __scopeToast: r,
        hotkey: n = k1,
        label: s = "Notifications ({hotkey})",
        ...o
      } = e,
      i = yc(Zy, r),
      a = S1(r),
      l = v.useRef(null),
      c = v.useRef(null),
      u = v.useRef(null),
      d = v.useRef(null),
      p = Ne(t, d, i.onViewportChange),
      h = n.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      x = i.toastCount > 0;
    v.useEffect(() => {
      const y = (w) => {
        var b;
        n.length !== 0 &&
          n.every((S) => w[S] || w.code === S) &&
          ((b = d.current) == null || b.focus());
      };
      return (
        document.addEventListener("keydown", y),
        () => document.removeEventListener("keydown", y)
      );
    }, [n]),
      v.useEffect(() => {
        const y = l.current,
          w = d.current;
        if (x && y && w) {
          const g = () => {
              if (!i.isClosePausedRef.current) {
                const k = new CustomEvent(Ad);
                w.dispatchEvent(k), (i.isClosePausedRef.current = !0);
              }
            },
            b = () => {
              if (i.isClosePausedRef.current) {
                const k = new CustomEvent(jd);
                w.dispatchEvent(k), (i.isClosePausedRef.current = !1);
              }
            },
            S = (k) => {
              !y.contains(k.relatedTarget) && b();
            },
            _ = () => {
              y.contains(document.activeElement) || b();
            };
          return (
            y.addEventListener("focusin", g),
            y.addEventListener("focusout", S),
            y.addEventListener("pointermove", g),
            y.addEventListener("pointerleave", _),
            window.addEventListener("blur", g),
            window.addEventListener("focus", b),
            () => {
              y.removeEventListener("focusin", g),
                y.removeEventListener("focusout", S),
                y.removeEventListener("pointermove", g),
                y.removeEventListener("pointerleave", _),
                window.removeEventListener("blur", g),
                window.removeEventListener("focus", b);
            }
          );
        }
      }, [x, i.isClosePausedRef]);
    const m = v.useCallback(
      ({ tabbingDirection: y }) => {
        const g = a().map((b) => {
          const S = b.ref.current,
            _ = [S, ...M1(S)];
          return y === "forwards" ? _ : _.reverse();
        });
        return (y === "forwards" ? g.reverse() : g).flat();
      },
      [a]
    );
    return (
      v.useEffect(() => {
        const y = d.current;
        if (y) {
          const w = (g) => {
            var _, k, E;
            const b = g.altKey || g.ctrlKey || g.metaKey;
            if (g.key === "Tab" && !b) {
              const C = document.activeElement,
                N = g.shiftKey;
              if (g.target === y && N) {
                (_ = c.current) == null || _.focus();
                return;
              }
              const $ = m({ tabbingDirection: N ? "backwards" : "forwards" }),
                K = $.findIndex((I) => I === C);
              vu($.slice(K + 1))
                ? g.preventDefault()
                : N
                ? (k = c.current) == null || k.focus()
                : (E = u.current) == null || E.focus();
            }
          };
          return (
            y.addEventListener("keydown", w),
            () => y.removeEventListener("keydown", w)
          );
        }
      }, [a, m]),
      f.jsxs(h1, {
        ref: l,
        role: "region",
        "aria-label": s.replace("{hotkey}", h),
        tabIndex: -1,
        style: { pointerEvents: x ? void 0 : "none" },
        children: [
          x &&
            f.jsx(Od, {
              ref: c,
              onFocusFromOutsideViewport: () => {
                const y = m({ tabbingDirection: "forwards" });
                vu(y);
              },
            }),
          f.jsx(cf.Slot, {
            scope: r,
            children: f.jsx(ue.ol, { tabIndex: -1, ...o, ref: p }),
          }),
          x &&
            f.jsx(Od, {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const y = m({ tabbingDirection: "backwards" });
                vu(y);
              },
            }),
        ],
      })
    );
  });
e0.displayName = Zy;
var t0 = "ToastFocusProxy",
  Od = v.forwardRef((e, t) => {
    const { __scopeToast: r, onFocusFromOutsideViewport: n, ...s } = e,
      o = yc(t0, r);
    return f.jsx(vc, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...s,
      ref: t,
      style: { position: "fixed" },
      onFocus: (i) => {
        var c;
        const a = i.relatedTarget;
        !((c = o.viewport) != null && c.contains(a)) && n();
      },
    });
  });
Od.displayName = t0;
var ca = "Toast",
  C1 = "toast.swipeStart",
  T1 = "toast.swipeMove",
  R1 = "toast.swipeCancel",
  P1 = "toast.swipeEnd",
  r0 = v.forwardRef((e, t) => {
    const { forceMount: r, open: n, defaultOpen: s, onOpenChange: o, ...i } = e,
      [a, l] = zi({ prop: n, defaultProp: s ?? !0, onChange: o, caller: ca });
    return f.jsx(gc, {
      present: r || a,
      children: f.jsx(j1, {
        open: a,
        ...i,
        ref: t,
        onClose: () => l(!1),
        onPause: Vt(e.onPause),
        onResume: Vt(e.onResume),
        onSwipeStart: Z(e.onSwipeStart, (c) => {
          c.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: Z(e.onSwipeMove, (c) => {
          const { x: u, y: d } = c.detail.delta;
          c.currentTarget.setAttribute("data-swipe", "move"),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${u}px`
            ),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${d}px`
            );
        }),
        onSwipeCancel: Z(e.onSwipeCancel, (c) => {
          c.currentTarget.setAttribute("data-swipe", "cancel"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: Z(e.onSwipeEnd, (c) => {
          const { x: u, y: d } = c.detail.delta;
          c.currentTarget.setAttribute("data-swipe", "end"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${u}px`
            ),
            c.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${d}px`
            ),
            l(!1);
        }),
      }),
    });
  });
r0.displayName = ca;
var [N1, A1] = Yy(ca, { onClose() {} }),
  j1 = v.forwardRef((e, t) => {
    const {
        __scopeToast: r,
        type: n = "foreground",
        duration: s,
        open: o,
        onClose: i,
        onEscapeKeyDown: a,
        onPause: l,
        onResume: c,
        onSwipeStart: u,
        onSwipeMove: d,
        onSwipeCancel: p,
        onSwipeEnd: h,
        ...x
      } = e,
      m = yc(ca, r),
      [y, w] = v.useState(null),
      g = Ne(t, (I) => w(I)),
      b = v.useRef(null),
      S = v.useRef(null),
      _ = s || m.duration,
      k = v.useRef(0),
      E = v.useRef(_),
      C = v.useRef(0),
      { onToastAdd: N, onToastRemove: j } = m,
      B = Vt(() => {
        var z;
        (y == null ? void 0 : y.contains(document.activeElement)) &&
          ((z = m.viewport) == null || z.focus()),
          i();
      }),
      $ = v.useCallback(
        (I) => {
          !I ||
            I === 1 / 0 ||
            (window.clearTimeout(C.current),
            (k.current = new Date().getTime()),
            (C.current = window.setTimeout(B, I)));
        },
        [B]
      );
    v.useEffect(() => {
      const I = m.viewport;
      if (I) {
        const z = () => {
            $(E.current), c == null || c();
          },
          L = () => {
            const U = new Date().getTime() - k.current;
            (E.current = E.current - U),
              window.clearTimeout(C.current),
              l == null || l();
          };
        return (
          I.addEventListener(Ad, L),
          I.addEventListener(jd, z),
          () => {
            I.removeEventListener(Ad, L), I.removeEventListener(jd, z);
          }
        );
      }
    }, [m.viewport, _, l, c, $]),
      v.useEffect(() => {
        o && !m.isClosePausedRef.current && $(_);
      }, [o, _, m.isClosePausedRef, $]),
      v.useEffect(() => (N(), () => j()), [N, j]);
    const K = v.useMemo(() => (y ? c0(y) : null), [y]);
    return m.viewport
      ? f.jsxs(f.Fragment, {
          children: [
            K &&
              f.jsx(O1, {
                __scopeToast: r,
                role: "status",
                "aria-live": n === "foreground" ? "assertive" : "polite",
                "aria-atomic": !0,
                children: K,
              }),
            f.jsx(N1, {
              scope: r,
              onClose: B,
              children: bs.createPortal(
                f.jsx(cf.ItemSlot, {
                  scope: r,
                  children: f.jsx(d1, {
                    asChild: !0,
                    onEscapeKeyDown: Z(a, () => {
                      m.isFocusedToastEscapeKeyDownRef.current || B(),
                        (m.isFocusedToastEscapeKeyDownRef.current = !1);
                    }),
                    children: f.jsx(ue.li, {
                      role: "status",
                      "aria-live": "off",
                      "aria-atomic": !0,
                      tabIndex: 0,
                      "data-state": o ? "open" : "closed",
                      "data-swipe-direction": m.swipeDirection,
                      ...x,
                      ref: g,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: Z(e.onKeyDown, (I) => {
                        I.key === "Escape" &&
                          (a == null || a(I.nativeEvent),
                          I.nativeEvent.defaultPrevented ||
                            ((m.isFocusedToastEscapeKeyDownRef.current = !0),
                            B()));
                      }),
                      onPointerDown: Z(e.onPointerDown, (I) => {
                        I.button === 0 &&
                          (b.current = { x: I.clientX, y: I.clientY });
                      }),
                      onPointerMove: Z(e.onPointerMove, (I) => {
                        if (!b.current) return;
                        const z = I.clientX - b.current.x,
                          L = I.clientY - b.current.y,
                          U = !!S.current,
                          R = ["left", "right"].includes(m.swipeDirection),
                          P = ["left", "up"].includes(m.swipeDirection)
                            ? Math.min
                            : Math.max,
                          M = R ? P(0, z) : 0,
                          G = R ? 0 : P(0, L),
                          W = I.pointerType === "touch" ? 10 : 2,
                          ee = { x: M, y: G },
                          Q = { originalEvent: I, delta: ee };
                        U
                          ? ((S.current = ee), Da(T1, d, Q, { discrete: !1 }))
                          : Zp(ee, m.swipeDirection, W)
                          ? ((S.current = ee),
                            Da(C1, u, Q, { discrete: !1 }),
                            I.target.setPointerCapture(I.pointerId))
                          : (Math.abs(z) > W || Math.abs(L) > W) &&
                            (b.current = null);
                      }),
                      onPointerUp: Z(e.onPointerUp, (I) => {
                        const z = S.current,
                          L = I.target;
                        if (
                          (L.hasPointerCapture(I.pointerId) &&
                            L.releasePointerCapture(I.pointerId),
                          (S.current = null),
                          (b.current = null),
                          z)
                        ) {
                          const U = I.currentTarget,
                            R = { originalEvent: I, delta: z };
                          Zp(z, m.swipeDirection, m.swipeThreshold)
                            ? Da(P1, h, R, { discrete: !0 })
                            : Da(R1, p, R, { discrete: !0 }),
                            U.addEventListener(
                              "click",
                              (P) => P.preventDefault(),
                              { once: !0 }
                            );
                        }
                      }),
                    }),
                  }),
                }),
                m.viewport
              ),
            }),
          ],
        })
      : null;
  }),
  O1 = (e) => {
    const { __scopeToast: t, children: r, ...n } = e,
      s = yc(ca, t),
      [o, i] = v.useState(!1),
      [a, l] = v.useState(!1);
    return (
      D1(() => i(!0)),
      v.useEffect(() => {
        const c = window.setTimeout(() => l(!0), 1e3);
        return () => window.clearTimeout(c);
      }, []),
      a
        ? null
        : f.jsx(af, {
            asChild: !0,
            children: f.jsx(vc, {
              ...n,
              children:
                o && f.jsxs(f.Fragment, { children: [s.label, " ", r] }),
            }),
          })
    );
  },
  I1 = "ToastTitle",
  n0 = v.forwardRef((e, t) => {
    const { __scopeToast: r, ...n } = e;
    return f.jsx(ue.div, { ...n, ref: t });
  });
n0.displayName = I1;
var L1 = "ToastDescription",
  s0 = v.forwardRef((e, t) => {
    const { __scopeToast: r, ...n } = e;
    return f.jsx(ue.div, { ...n, ref: t });
  });
s0.displayName = L1;
var o0 = "ToastAction",
  i0 = v.forwardRef((e, t) => {
    const { altText: r, ...n } = e;
    return r.trim()
      ? f.jsx(l0, {
          altText: r,
          asChild: !0,
          children: f.jsx(uf, { ...n, ref: t }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${o0}\`. Expected non-empty \`string\`.`
        ),
        null);
  });
i0.displayName = o0;
var a0 = "ToastClose",
  uf = v.forwardRef((e, t) => {
    const { __scopeToast: r, ...n } = e,
      s = A1(a0, r);
    return f.jsx(l0, {
      asChild: !0,
      children: f.jsx(ue.button, {
        type: "button",
        ...n,
        ref: t,
        onClick: Z(e.onClick, s.onClose),
      }),
    });
  });
uf.displayName = a0;
var l0 = v.forwardRef((e, t) => {
  const { __scopeToast: r, altText: n, ...s } = e;
  return f.jsx(ue.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": n || void 0,
    ...s,
    ref: t,
  });
});
function c0(e) {
  const t = [];
  return (
    Array.from(e.childNodes).forEach((n) => {
      if (
        (n.nodeType === n.TEXT_NODE && n.textContent && t.push(n.textContent),
        $1(n))
      ) {
        const s = n.ariaHidden || n.hidden || n.style.display === "none",
          o = n.dataset.radixToastAnnounceExclude === "";
        if (!s)
          if (o) {
            const i = n.dataset.radixToastAnnounceAlt;
            i && t.push(i);
          } else t.push(...c0(n));
      }
    }),
    t
  );
}
function Da(e, t, r, { discrete: n }) {
  const s = r.originalEvent.currentTarget,
    o = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }),
    n ? Ky(s, o) : s.dispatchEvent(o);
}
var Zp = (e, t, r = 0) => {
  const n = Math.abs(e.x),
    s = Math.abs(e.y),
    o = n > s;
  return t === "left" || t === "right" ? o && n > r : !o && s > r;
};
function D1(e = () => {}) {
  const t = Vt(e);
  Je(() => {
    let r = 0,
      n = 0;
    return (
      (r = window.requestAnimationFrame(
        () => (n = window.requestAnimationFrame(t))
      )),
      () => {
        window.cancelAnimationFrame(r), window.cancelAnimationFrame(n);
      }
    );
  }, [t]);
}
function $1(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function M1(e) {
  const t = [],
    r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => {
        const s = n.tagName === "INPUT" && n.type === "hidden";
        return n.disabled || n.hidden || s
          ? NodeFilter.FILTER_SKIP
          : n.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; r.nextNode(); ) t.push(r.currentNode);
  return t;
}
function vu(e) {
  const t = document.activeElement;
  return e.some((r) =>
    r === t ? !0 : (r.focus(), document.activeElement !== t)
  );
}
var U1 = Xy,
  u0 = e0,
  d0 = r0,
  h0 = n0,
  f0 = s0,
  p0 = i0,
  m0 = uf;
function g0(e) {
  var t,
    r,
    n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var s = e.length;
      for (t = 0; t < s; t++)
        e[t] && (r = g0(e[t])) && (n && (n += " "), (n += r));
    } else for (r in e) e[r] && (n && (n += " "), (n += r));
  return n;
}
function v0() {
  for (var e, t, r = 0, n = "", s = arguments.length; r < s; r++)
    (e = arguments[r]) && (t = g0(e)) && (n && (n += " "), (n += t));
  return n;
}
const em = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  tm = v0,
  y0 = (e, t) => (r) => {
    var n;
    if ((t == null ? void 0 : t.variants) == null)
      return tm(
        e,
        r == null ? void 0 : r.class,
        r == null ? void 0 : r.className
      );
    const { variants: s, defaultVariants: o } = t,
      i = Object.keys(s).map((c) => {
        const u = r == null ? void 0 : r[c],
          d = o == null ? void 0 : o[c];
        if (u === null) return null;
        const p = em(u) || em(d);
        return s[c][p];
      }),
      a =
        r &&
        Object.entries(r).reduce((c, u) => {
          let [d, p] = u;
          return p === void 0 || (c[d] = p), c;
        }, {}),
      l =
        t == null || (n = t.compoundVariants) === null || n === void 0
          ? void 0
          : n.reduce((c, u) => {
              let { class: d, className: p, ...h } = u;
              return Object.entries(h).every((x) => {
                let [m, y] = x;
                return Array.isArray(y)
                  ? y.includes({ ...o, ...a }[m])
                  : { ...o, ...a }[m] === y;
              })
                ? [...c, d, p]
                : c;
            }, []);
    return tm(
      e,
      i,
      l,
      r == null ? void 0 : r.class,
      r == null ? void 0 : r.className
    );
  };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const F1 = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  w0 = (...e) =>
    e
      .filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var B1 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const z1 = v.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: r = 2,
      absoluteStrokeWidth: n,
      className: s = "",
      children: o,
      iconNode: i,
      ...a
    },
    l
  ) =>
    v.createElement(
      "svg",
      {
        ref: l,
        ...B1,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: n ? (Number(r) * 24) / Number(t) : r,
        className: w0("lucide", s),
        ...a,
      },
      [
        ...i.map(([c, u]) => v.createElement(c, u)),
        ...(Array.isArray(o) ? o : [o]),
      ]
    )
);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nt = (e, t) => {
  const r = v.forwardRef(({ className: n, ...s }, o) =>
    v.createElement(z1, {
      ref: o,
      iconNode: t,
      className: w0(`lucide-${F1(e)}`, n),
      ...s,
    })
  );
  return (r.displayName = `${e}`), r;
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const H1 = nt("Activity", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const W1 = nt("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const V1 = nt("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const b0 = nt("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const K1 = nt("ChevronUp", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const q1 = nt("Cpu", [
  [
    "rect",
    { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" },
  ],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const on = nt("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const G1 = nt("Lock", [
  [
    "rect",
    {
      width: "18",
      height: "11",
      x: "3",
      y: "11",
      rx: "2",
      ry: "2",
      key: "1w4ew1",
    },
  ],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const J1 = nt("Medal", [
  [
    "path",
    {
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza",
    },
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rm = nt("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Q1 = nt("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nm = nt("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Y1 = nt("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xo = nt("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sm = nt("Trophy", [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  [
    "path",
    {
      d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
      key: "1nw9bq",
    },
  ],
  [
    "path",
    {
      d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
      key: "1np0yb",
    },
  ],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const x0 = nt("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  df = "-",
  X1 = (e) => {
    const t = eE(e),
      { conflictingClassGroups: r, conflictingClassGroupModifiers: n } = e;
    return {
      getClassGroupId: (i) => {
        const a = i.split(df);
        return a[0] === "" && a.length !== 1 && a.shift(), S0(a, t) || Z1(i);
      },
      getConflictingClassGroupIds: (i, a) => {
        const l = r[i] || [];
        return a && n[i] ? [...l, ...n[i]] : l;
      },
    };
  },
  S0 = (e, t) => {
    var i;
    if (e.length === 0) return t.classGroupId;
    const r = e[0],
      n = t.nextPart.get(r),
      s = n ? S0(e.slice(1), n) : void 0;
    if (s) return s;
    if (t.validators.length === 0) return;
    const o = e.join(df);
    return (i = t.validators.find(({ validator: a }) => a(o))) == null
      ? void 0
      : i.classGroupId;
  },
  om = /^\[(.+)\]$/,
  Z1 = (e) => {
    if (om.test(e)) {
      const t = om.exec(e)[1],
        r = t == null ? void 0 : t.substring(0, t.indexOf(":"));
      if (r) return "arbitrary.." + r;
    }
  },
  eE = (e) => {
    const { theme: t, prefix: r } = e,
      n = { nextPart: new Map(), validators: [] };
    return (
      rE(Object.entries(e.classGroups), r).forEach(([o, i]) => {
        Id(i, n, o, t);
      }),
      n
    );
  },
  Id = (e, t, r, n) => {
    e.forEach((s) => {
      if (typeof s == "string") {
        const o = s === "" ? t : im(t, s);
        o.classGroupId = r;
        return;
      }
      if (typeof s == "function") {
        if (tE(s)) {
          Id(s(n), t, r, n);
          return;
        }
        t.validators.push({ validator: s, classGroupId: r });
        return;
      }
      Object.entries(s).forEach(([o, i]) => {
        Id(i, im(t, o), r, n);
      });
    });
  },
  im = (e, t) => {
    let r = e;
    return (
      t.split(df).forEach((n) => {
        r.nextPart.has(n) ||
          r.nextPart.set(n, { nextPart: new Map(), validators: [] }),
          (r = r.nextPart.get(n));
      }),
      r
    );
  },
  tE = (e) => e.isThemeGetter,
  rE = (e, t) =>
    t
      ? e.map(([r, n]) => {
          const s = n.map((o) =>
            typeof o == "string"
              ? t + o
              : typeof o == "object"
              ? Object.fromEntries(
                  Object.entries(o).map(([i, a]) => [t + i, a])
                )
              : o
          );
          return [r, s];
        })
      : e,
  nE = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      r = new Map(),
      n = new Map();
    const s = (o, i) => {
      r.set(o, i), t++, t > e && ((t = 0), (n = r), (r = new Map()));
    };
    return {
      get(o) {
        let i = r.get(o);
        if (i !== void 0) return i;
        if ((i = n.get(o)) !== void 0) return s(o, i), i;
      },
      set(o, i) {
        r.has(o) ? r.set(o, i) : s(o, i);
      },
    };
  },
  _0 = "!",
  sE = (e) => {
    const { separator: t, experimentalParseClassName: r } = e,
      n = t.length === 1,
      s = t[0],
      o = t.length,
      i = (a) => {
        const l = [];
        let c = 0,
          u = 0,
          d;
        for (let y = 0; y < a.length; y++) {
          let w = a[y];
          if (c === 0) {
            if (w === s && (n || a.slice(y, y + o) === t)) {
              l.push(a.slice(u, y)), (u = y + o);
              continue;
            }
            if (w === "/") {
              d = y;
              continue;
            }
          }
          w === "[" ? c++ : w === "]" && c--;
        }
        const p = l.length === 0 ? a : a.substring(u),
          h = p.startsWith(_0),
          x = h ? p.substring(1) : p,
          m = d && d > u ? d - u : void 0;
        return {
          modifiers: l,
          hasImportantModifier: h,
          baseClassName: x,
          maybePostfixModifierPosition: m,
        };
      };
    return r ? (a) => r({ className: a, parseClassName: i }) : i;
  },
  oE = (e) => {
    if (e.length <= 1) return e;
    const t = [];
    let r = [];
    return (
      e.forEach((n) => {
        n[0] === "[" ? (t.push(...r.sort(), n), (r = [])) : r.push(n);
      }),
      t.push(...r.sort()),
      t
    );
  },
  iE = (e) => ({ cache: nE(e.cacheSize), parseClassName: sE(e), ...X1(e) }),
  aE = /\s+/,
  lE = (e, t) => {
    const {
        parseClassName: r,
        getClassGroupId: n,
        getConflictingClassGroupIds: s,
      } = t,
      o = [],
      i = e.trim().split(aE);
    let a = "";
    for (let l = i.length - 1; l >= 0; l -= 1) {
      const c = i[l],
        {
          modifiers: u,
          hasImportantModifier: d,
          baseClassName: p,
          maybePostfixModifierPosition: h,
        } = r(c);
      let x = !!h,
        m = n(x ? p.substring(0, h) : p);
      if (!m) {
        if (!x) {
          a = c + (a.length > 0 ? " " + a : a);
          continue;
        }
        if (((m = n(p)), !m)) {
          a = c + (a.length > 0 ? " " + a : a);
          continue;
        }
        x = !1;
      }
      const y = oE(u).join(":"),
        w = d ? y + _0 : y,
        g = w + m;
      if (o.includes(g)) continue;
      o.push(g);
      const b = s(m, x);
      for (let S = 0; S < b.length; ++S) {
        const _ = b[S];
        o.push(w + _);
      }
      a = c + (a.length > 0 ? " " + a : a);
    }
    return a;
  };
function cE() {
  let e = 0,
    t,
    r,
    n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = E0(t)) && (n && (n += " "), (n += r));
  return n;
}
const E0 = (e) => {
  if (typeof e == "string") return e;
  let t,
    r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = E0(e[n])) && (r && (r += " "), (r += t));
  return r;
};
function uE(e, ...t) {
  let r,
    n,
    s,
    o = i;
  function i(l) {
    const c = t.reduce((u, d) => d(u), e());
    return (r = iE(c)), (n = r.cache.get), (s = r.cache.set), (o = a), a(l);
  }
  function a(l) {
    const c = n(l);
    if (c) return c;
    const u = lE(l, r);
    return s(l, u), u;
  }
  return function () {
    return o(cE.apply(null, arguments));
  };
}
const Se = (e) => {
    const t = (r) => r[e] || [];
    return (t.isThemeGetter = !0), t;
  },
  k0 = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  dE = /^\d+\/\d+$/,
  hE = new Set(["px", "full", "screen"]),
  fE = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  pE =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  mE = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
  gE = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  vE =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  $r = (e) => io(e) || hE.has(e) || dE.test(e),
  an = (e) => Ao(e, "length", kE),
  io = (e) => !!e && !Number.isNaN(Number(e)),
  yu = (e) => Ao(e, "number", io),
  Zo = (e) => !!e && Number.isInteger(Number(e)),
  yE = (e) => e.endsWith("%") && io(e.slice(0, -1)),
  ne = (e) => k0.test(e),
  ln = (e) => fE.test(e),
  wE = new Set(["length", "size", "percentage"]),
  bE = (e) => Ao(e, wE, C0),
  xE = (e) => Ao(e, "position", C0),
  SE = new Set(["image", "url"]),
  _E = (e) => Ao(e, SE, TE),
  EE = (e) => Ao(e, "", CE),
  ei = () => !0,
  Ao = (e, t, r) => {
    const n = k0.exec(e);
    return n
      ? n[1]
        ? typeof t == "string"
          ? n[1] === t
          : t.has(n[1])
        : r(n[2])
      : !1;
  },
  kE = (e) => pE.test(e) && !mE.test(e),
  C0 = () => !1,
  CE = (e) => gE.test(e),
  TE = (e) => vE.test(e),
  RE = () => {
    const e = Se("colors"),
      t = Se("spacing"),
      r = Se("blur"),
      n = Se("brightness"),
      s = Se("borderColor"),
      o = Se("borderRadius"),
      i = Se("borderSpacing"),
      a = Se("borderWidth"),
      l = Se("contrast"),
      c = Se("grayscale"),
      u = Se("hueRotate"),
      d = Se("invert"),
      p = Se("gap"),
      h = Se("gradientColorStops"),
      x = Se("gradientColorStopPositions"),
      m = Se("inset"),
      y = Se("margin"),
      w = Se("opacity"),
      g = Se("padding"),
      b = Se("saturate"),
      S = Se("scale"),
      _ = Se("sepia"),
      k = Se("skew"),
      E = Se("space"),
      C = Se("translate"),
      N = () => ["auto", "contain", "none"],
      j = () => ["auto", "hidden", "clip", "visible", "scroll"],
      B = () => ["auto", ne, t],
      $ = () => [ne, t],
      K = () => ["", $r, an],
      I = () => ["auto", io, ne],
      z = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      L = () => ["solid", "dashed", "dotted", "double", "none"],
      U = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      R = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      P = () => ["", "0", ne],
      M = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      G = () => [io, ne];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [ei],
        spacing: [$r, an],
        blur: ["none", "", ln, ne],
        brightness: G(),
        borderColor: [e],
        borderRadius: ["none", "", "full", ln, ne],
        borderSpacing: $(),
        borderWidth: K(),
        contrast: G(),
        grayscale: P(),
        hueRotate: G(),
        invert: P(),
        gap: $(),
        gradientColorStops: [e],
        gradientColorStopPositions: [yE, an],
        inset: B(),
        margin: B(),
        opacity: G(),
        padding: $(),
        saturate: G(),
        scale: G(),
        sepia: P(),
        skew: G(),
        space: $(),
        translate: $(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", ne] }],
        container: ["container"],
        columns: [{ columns: [ln] }],
        "break-after": [{ "break-after": M() }],
        "break-before": [{ "break-before": M() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...z(), ne] }],
        overflow: [{ overflow: j() }],
        "overflow-x": [{ "overflow-x": j() }],
        "overflow-y": [{ "overflow-y": j() }],
        overscroll: [{ overscroll: N() }],
        "overscroll-x": [{ "overscroll-x": N() }],
        "overscroll-y": [{ "overscroll-y": N() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [m] }],
        "inset-x": [{ "inset-x": [m] }],
        "inset-y": [{ "inset-y": [m] }],
        start: [{ start: [m] }],
        end: [{ end: [m] }],
        top: [{ top: [m] }],
        right: [{ right: [m] }],
        bottom: [{ bottom: [m] }],
        left: [{ left: [m] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", Zo, ne] }],
        basis: [{ basis: B() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", ne] }],
        grow: [{ grow: P() }],
        shrink: [{ shrink: P() }],
        order: [{ order: ["first", "last", "none", Zo, ne] }],
        "grid-cols": [{ "grid-cols": [ei] }],
        "col-start-end": [{ col: ["auto", { span: ["full", Zo, ne] }, ne] }],
        "col-start": [{ "col-start": I() }],
        "col-end": [{ "col-end": I() }],
        "grid-rows": [{ "grid-rows": [ei] }],
        "row-start-end": [{ row: ["auto", { span: [Zo, ne] }, ne] }],
        "row-start": [{ "row-start": I() }],
        "row-end": [{ "row-end": I() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", ne] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", ne] }],
        gap: [{ gap: [p] }],
        "gap-x": [{ "gap-x": [p] }],
        "gap-y": [{ "gap-y": [p] }],
        "justify-content": [{ justify: ["normal", ...R()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...R(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...R(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [g] }],
        px: [{ px: [g] }],
        py: [{ py: [g] }],
        ps: [{ ps: [g] }],
        pe: [{ pe: [g] }],
        pt: [{ pt: [g] }],
        pr: [{ pr: [g] }],
        pb: [{ pb: [g] }],
        pl: [{ pl: [g] }],
        m: [{ m: [y] }],
        mx: [{ mx: [y] }],
        my: [{ my: [y] }],
        ms: [{ ms: [y] }],
        me: [{ me: [y] }],
        mt: [{ mt: [y] }],
        mr: [{ mr: [y] }],
        mb: [{ mb: [y] }],
        ml: [{ ml: [y] }],
        "space-x": [{ "space-x": [E] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [E] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", ne, t] }],
        "min-w": [{ "min-w": [ne, t, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              ne,
              t,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [ln] },
              ln,
            ],
          },
        ],
        h: [{ h: [ne, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [ne, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [ne, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [ne, t, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", ln, an] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              yu,
            ],
          },
        ],
        "font-family": [{ font: [ei] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              ne,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", io, yu] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              $r,
              ne,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", ne] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", ne] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [w] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [w] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...L(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", $r, an] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", $r, ne] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: $() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              ne,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", ne] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [w] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...z(), xE] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", bE] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              _E,
            ],
          },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [x] }],
        "gradient-via-pos": [{ via: [x] }],
        "gradient-to-pos": [{ to: [x] }],
        "gradient-from": [{ from: [h] }],
        "gradient-via": [{ via: [h] }],
        "gradient-to": [{ to: [h] }],
        rounded: [{ rounded: [o] }],
        "rounded-s": [{ "rounded-s": [o] }],
        "rounded-e": [{ "rounded-e": [o] }],
        "rounded-t": [{ "rounded-t": [o] }],
        "rounded-r": [{ "rounded-r": [o] }],
        "rounded-b": [{ "rounded-b": [o] }],
        "rounded-l": [{ "rounded-l": [o] }],
        "rounded-ss": [{ "rounded-ss": [o] }],
        "rounded-se": [{ "rounded-se": [o] }],
        "rounded-ee": [{ "rounded-ee": [o] }],
        "rounded-es": [{ "rounded-es": [o] }],
        "rounded-tl": [{ "rounded-tl": [o] }],
        "rounded-tr": [{ "rounded-tr": [o] }],
        "rounded-br": [{ "rounded-br": [o] }],
        "rounded-bl": [{ "rounded-bl": [o] }],
        "border-w": [{ border: [a] }],
        "border-w-x": [{ "border-x": [a] }],
        "border-w-y": [{ "border-y": [a] }],
        "border-w-s": [{ "border-s": [a] }],
        "border-w-e": [{ "border-e": [a] }],
        "border-w-t": [{ "border-t": [a] }],
        "border-w-r": [{ "border-r": [a] }],
        "border-w-b": [{ "border-b": [a] }],
        "border-w-l": [{ "border-l": [a] }],
        "border-opacity": [{ "border-opacity": [w] }],
        "border-style": [{ border: [...L(), "hidden"] }],
        "divide-x": [{ "divide-x": [a] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [a] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [w] }],
        "divide-style": [{ divide: L() }],
        "border-color": [{ border: [s] }],
        "border-color-x": [{ "border-x": [s] }],
        "border-color-y": [{ "border-y": [s] }],
        "border-color-s": [{ "border-s": [s] }],
        "border-color-e": [{ "border-e": [s] }],
        "border-color-t": [{ "border-t": [s] }],
        "border-color-r": [{ "border-r": [s] }],
        "border-color-b": [{ "border-b": [s] }],
        "border-color-l": [{ "border-l": [s] }],
        "divide-color": [{ divide: [s] }],
        "outline-style": [{ outline: ["", ...L()] }],
        "outline-offset": [{ "outline-offset": [$r, ne] }],
        "outline-w": [{ outline: [$r, an] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: K() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [w] }],
        "ring-offset-w": [{ "ring-offset": [$r, an] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", ln, EE] }],
        "shadow-color": [{ shadow: [ei] }],
        opacity: [{ opacity: [w] }],
        "mix-blend": [{ "mix-blend": [...U(), "plus-lighter", "plus-darker"] }],
        "bg-blend": [{ "bg-blend": U() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [r] }],
        brightness: [{ brightness: [n] }],
        contrast: [{ contrast: [l] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", ln, ne] }],
        grayscale: [{ grayscale: [c] }],
        "hue-rotate": [{ "hue-rotate": [u] }],
        invert: [{ invert: [d] }],
        saturate: [{ saturate: [b] }],
        sepia: [{ sepia: [_] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [r] }],
        "backdrop-brightness": [{ "backdrop-brightness": [n] }],
        "backdrop-contrast": [{ "backdrop-contrast": [l] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [c] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [u] }],
        "backdrop-invert": [{ "backdrop-invert": [d] }],
        "backdrop-opacity": [{ "backdrop-opacity": [w] }],
        "backdrop-saturate": [{ "backdrop-saturate": [b] }],
        "backdrop-sepia": [{ "backdrop-sepia": [_] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [i] }],
        "border-spacing-x": [{ "border-spacing-x": [i] }],
        "border-spacing-y": [{ "border-spacing-y": [i] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              ne,
            ],
          },
        ],
        duration: [{ duration: G() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", ne] }],
        delay: [{ delay: G() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", ne] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [S] }],
        "scale-x": [{ "scale-x": [S] }],
        "scale-y": [{ "scale-y": [S] }],
        rotate: [{ rotate: [Zo, ne] }],
        "translate-x": [{ "translate-x": [C] }],
        "translate-y": [{ "translate-y": [C] }],
        "skew-x": [{ "skew-x": [k] }],
        "skew-y": [{ "skew-y": [k] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              ne,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              ne,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": $() }],
        "scroll-mx": [{ "scroll-mx": $() }],
        "scroll-my": [{ "scroll-my": $() }],
        "scroll-ms": [{ "scroll-ms": $() }],
        "scroll-me": [{ "scroll-me": $() }],
        "scroll-mt": [{ "scroll-mt": $() }],
        "scroll-mr": [{ "scroll-mr": $() }],
        "scroll-mb": [{ "scroll-mb": $() }],
        "scroll-ml": [{ "scroll-ml": $() }],
        "scroll-p": [{ "scroll-p": $() }],
        "scroll-px": [{ "scroll-px": $() }],
        "scroll-py": [{ "scroll-py": $() }],
        "scroll-ps": [{ "scroll-ps": $() }],
        "scroll-pe": [{ "scroll-pe": $() }],
        "scroll-pt": [{ "scroll-pt": $() }],
        "scroll-pr": [{ "scroll-pr": $() }],
        "scroll-pb": [{ "scroll-pb": $() }],
        "scroll-pl": [{ "scroll-pl": $() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", ne] },
        ],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [$r, an, yu] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  PE = uE(RE);
function ge(...e) {
  return PE(v0(e));
}
const NE = U1,
  T0 = v.forwardRef(({ className: e, ...t }, r) =>
    f.jsx(u0, {
      ref: r,
      className: ge(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e
      ),
      ...t,
    })
  );
T0.displayName = u0.displayName;
const AE = y0(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    }
  ),
  R0 = v.forwardRef(({ className: e, variant: t, ...r }, n) =>
    f.jsx(d0, { ref: n, className: ge(AE({ variant: t }), e), ...r })
  );
R0.displayName = d0.displayName;
const jE = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(p0, {
    ref: r,
    className: ge(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50",
      e
    ),
    ...t,
  })
);
jE.displayName = p0.displayName;
const P0 = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(m0, {
    ref: r,
    className: ge(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e
    ),
    "toast-close": "",
    ...t,
    children: f.jsx(x0, { className: "h-4 w-4" }),
  })
);
P0.displayName = m0.displayName;
const N0 = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(h0, { ref: r, className: ge("text-sm font-semibold", e), ...t })
);
N0.displayName = h0.displayName;
const A0 = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(f0, { ref: r, className: ge("text-sm opacity-90", e), ...t })
);
A0.displayName = f0.displayName;
function OE() {
  const { toasts: e } = J_();
  return f.jsxs(NE, {
    children: [
      e.map(function ({ id: t, title: r, description: n, action: s, ...o }) {
        return f.jsxs(
          R0,
          {
            ...o,
            children: [
              f.jsxs("div", {
                className: "grid gap-1",
                children: [
                  r && f.jsx(N0, { children: r }),
                  n && f.jsx(A0, { children: n }),
                ],
              }),
              s,
              f.jsx(P0, {}),
            ],
          },
          t
        );
      }),
      f.jsx(T0, {}),
    ],
  });
}
var am = ["light", "dark"],
  IE = "(prefers-color-scheme: dark)",
  LE = v.createContext(void 0),
  DE = { setTheme: (e) => {}, themes: [] },
  $E = () => {
    var e;
    return (e = v.useContext(LE)) != null ? e : DE;
  };
v.memo(
  ({
    forcedTheme: e,
    storageKey: t,
    attribute: r,
    enableSystem: n,
    enableColorScheme: s,
    defaultTheme: o,
    value: i,
    attrs: a,
    nonce: l,
  }) => {
    let c = o === "system",
      u =
        r === "class"
          ? `var d=document.documentElement,c=d.classList;${`c.remove(${a
              .map((x) => `'${x}'`)
              .join(",")})`};`
          : `var d=document.documentElement,n='${r}',s='setAttribute';`,
      d = s
        ? am.includes(o) && o
          ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${o}'`
          : "if(e==='light'||e==='dark')d.style.colorScheme=e"
        : "",
      p = (x, m = !1, y = !0) => {
        let w = i ? i[x] : x,
          g = m ? x + "|| ''" : `'${w}'`,
          b = "";
        return (
          s &&
            y &&
            !m &&
            am.includes(x) &&
            (b += `d.style.colorScheme = '${x}';`),
          r === "class"
            ? m || w
              ? (b += `c.add(${g})`)
              : (b += "null")
            : w && (b += `d[s](n,${g})`),
          b
        );
      },
      h = e
        ? `!function(){${u}${p(e)}}()`
        : n
        ? `!function(){try{${u}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${c})){var t='${IE}',m=window.matchMedia(t);if(m.media!==t||m.matches){${p(
            "dark"
          )}}else{${p("light")}}}else if(e){${
            i ? `var x=${JSON.stringify(i)};` : ""
          }${p(i ? "x[e]" : "e", !0)}}${
            c ? "" : "else{" + p(o, !1, !1) + "}"
          }${d}}catch(e){}}()`
        : `!function(){try{${u}var e=localStorage.getItem('${t}');if(e){${
            i ? `var x=${JSON.stringify(i)};` : ""
          }${p(i ? "x[e]" : "e", !0)}}else{${p(
            o,
            !1,
            !1
          )};}${d}}catch(t){}}();`;
    return v.createElement("script", {
      nonce: l,
      dangerouslySetInnerHTML: { __html: h },
    });
  }
);
var ME = (e) => {
    switch (e) {
      case "success":
        return BE;
      case "info":
        return HE;
      case "warning":
        return zE;
      case "error":
        return WE;
      default:
        return null;
    }
  },
  UE = Array(12).fill(0),
  FE = ({ visible: e, className: t }) =>
    D.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
        "data-visible": e,
      },
      D.createElement(
        "div",
        { className: "sonner-spinner" },
        UE.map((r, n) =>
          D.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${n}`,
          })
        )
      )
    ),
  BE = D.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    D.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    })
  ),
  zE = D.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    D.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    })
  ),
  HE = D.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    D.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    })
  ),
  WE = D.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    D.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    })
  ),
  VE = D.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    D.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    D.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
  ),
  KE = () => {
    let [e, t] = D.useState(document.hidden);
    return (
      D.useEffect(() => {
        let r = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", r),
          () => window.removeEventListener("visibilitychange", r)
        );
      }, []),
      e
    );
  },
  Ld = 1,
  qE = class {
    constructor() {
      (this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          this.publish(e), (this.toasts = [...this.toasts, e]);
        }),
        (this.create = (e) => {
          var t;
          let { message: r, ...n } = e,
            s =
              typeof (e == null ? void 0 : e.id) == "number" ||
              ((t = e.id) == null ? void 0 : t.length) > 0
                ? e.id
                : Ld++,
            o = this.toasts.find((a) => a.id === s),
            i = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            this.dismissedToasts.has(s) && this.dismissedToasts.delete(s),
            o
              ? (this.toasts = this.toasts.map((a) =>
                  a.id === s
                    ? (this.publish({ ...a, ...e, id: s, title: r }),
                      { ...a, ...e, id: s, dismissible: i, title: r })
                    : a
                ))
              : this.addToast({ title: r, ...n, dismissible: i, id: s }),
            s
          );
        }),
        (this.dismiss = (e) => (
          this.dismissedToasts.add(e),
          e ||
            this.toasts.forEach((t) => {
              this.subscribers.forEach((r) => r({ id: t.id, dismiss: !0 }));
            }),
          this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: "error" })),
        (this.success = (e, t) =>
          this.create({ ...t, type: "success", message: e })),
        (this.info = (e, t) => this.create({ ...t, type: "info", message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: "warning", message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: "loading", message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let r;
          t.loading !== void 0 &&
            (r = this.create({
              ...t,
              promise: e,
              type: "loading",
              message: t.loading,
              description:
                typeof t.description != "function" ? t.description : void 0,
            }));
          let n = e instanceof Promise ? e : e(),
            s = r !== void 0,
            o,
            i = n
              .then(async (l) => {
                if (((o = ["resolve", l]), D.isValidElement(l)))
                  (s = !1), this.create({ id: r, type: "default", message: l });
                else if (JE(l) && !l.ok) {
                  s = !1;
                  let c =
                      typeof t.error == "function"
                        ? await t.error(`HTTP error! status: ${l.status}`)
                        : t.error,
                    u =
                      typeof t.description == "function"
                        ? await t.description(`HTTP error! status: ${l.status}`)
                        : t.description;
                  this.create({
                    id: r,
                    type: "error",
                    message: c,
                    description: u,
                  });
                } else if (t.success !== void 0) {
                  s = !1;
                  let c =
                      typeof t.success == "function"
                        ? await t.success(l)
                        : t.success,
                    u =
                      typeof t.description == "function"
                        ? await t.description(l)
                        : t.description;
                  this.create({
                    id: r,
                    type: "success",
                    message: c,
                    description: u,
                  });
                }
              })
              .catch(async (l) => {
                if (((o = ["reject", l]), t.error !== void 0)) {
                  s = !1;
                  let c =
                      typeof t.error == "function" ? await t.error(l) : t.error,
                    u =
                      typeof t.description == "function"
                        ? await t.description(l)
                        : t.description;
                  this.create({
                    id: r,
                    type: "error",
                    message: c,
                    description: u,
                  });
                }
              })
              .finally(() => {
                var l;
                s && (this.dismiss(r), (r = void 0)),
                  (l = t.finally) == null || l.call(t);
              }),
            a = () =>
              new Promise((l, c) =>
                i.then(() => (o[0] === "reject" ? c(o[1]) : l(o[1]))).catch(c)
              );
          return typeof r != "string" && typeof r != "number"
            ? { unwrap: a }
            : Object.assign(r, { unwrap: a });
        }),
        (this.custom = (e, t) => {
          let r = (t == null ? void 0 : t.id) || Ld++;
          return this.create({ jsx: e(r), id: r, ...t }), r;
        }),
        (this.getActiveToasts = () =>
          this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
        (this.subscribers = []),
        (this.toasts = []),
        (this.dismissedToasts = new Set());
    }
  },
  mt = new qE(),
  GE = (e, t) => {
    let r = (t == null ? void 0 : t.id) || Ld++;
    return mt.addToast({ title: e, ...t, id: r }), r;
  },
  JE = (e) =>
    e &&
    typeof e == "object" &&
    "ok" in e &&
    typeof e.ok == "boolean" &&
    "status" in e &&
    typeof e.status == "number",
  QE = GE,
  YE = () => mt.toasts,
  XE = () => mt.getActiveToasts(),
  ce = Object.assign(
    QE,
    {
      success: mt.success,
      info: mt.info,
      warning: mt.warning,
      error: mt.error,
      custom: mt.custom,
      message: mt.message,
      promise: mt.promise,
      dismiss: mt.dismiss,
      loading: mt.loading,
    },
    { getHistory: YE, getToasts: XE }
  );
function ZE(e, { insertAt: t } = {}) {
  if (typeof document > "u") return;
  let r = document.head || document.getElementsByTagName("head")[0],
    n = document.createElement("style");
  (n.type = "text/css"),
    t === "top" && r.firstChild
      ? r.insertBefore(n, r.firstChild)
      : r.appendChild(n),
    n.styleSheet
      ? (n.styleSheet.cssText = e)
      : n.appendChild(document.createTextNode(e));
}
ZE(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function $a(e) {
  return e.label !== void 0;
}
var ek = 3,
  tk = "32px",
  rk = "16px",
  lm = 4e3,
  nk = 356,
  sk = 14,
  ok = 20,
  ik = 200;
function Jt(...e) {
  return e.filter(Boolean).join(" ");
}
function ak(e) {
  let [t, r] = e.split("-"),
    n = [];
  return t && n.push(t), r && n.push(r), n;
}
var lk = (e) => {
  var t, r, n, s, o, i, a, l, c, u, d;
  let {
      invert: p,
      toast: h,
      unstyled: x,
      interacting: m,
      setHeights: y,
      visibleToasts: w,
      heights: g,
      index: b,
      toasts: S,
      expanded: _,
      removeToast: k,
      defaultRichColors: E,
      closeButton: C,
      style: N,
      cancelButtonStyle: j,
      actionButtonStyle: B,
      className: $ = "",
      descriptionClassName: K = "",
      duration: I,
      position: z,
      gap: L,
      loadingIcon: U,
      expandByDefault: R,
      classNames: P,
      icons: M,
      closeButtonAriaLabel: G = "Close toast",
      pauseWhenPageIsHidden: W,
    } = e,
    [ee, Q] = D.useState(null),
    [me, be] = D.useState(null),
    [F, ie] = D.useState(!1),
    [xe, le] = D.useState(!1),
    [se, ae] = D.useState(!1),
    [Be, st] = D.useState(!1),
    [ur, Kt] = D.useState(!1),
    [dr, qt] = D.useState(0),
    [jr, _s] = D.useState(0),
    hr = D.useRef(h.duration || I || lm),
    Mo = D.useRef(null),
    Or = D.useRef(null),
    Ir = b === 0,
    Uc = b + 1 <= w,
    Qe = h.type,
    Lr = h.dismissible !== !1,
    Uo = h.className || "",
    pa = h.descriptionClassName || "",
    zn = D.useMemo(
      () => g.findIndex((X) => X.toastId === h.id) || 0,
      [g, h.id]
    ),
    ma = D.useMemo(() => {
      var X;
      return (X = h.closeButton) != null ? X : C;
    }, [h.closeButton, C]),
    Fo = D.useMemo(() => h.duration || I || lm, [h.duration, I]),
    Es = D.useRef(0),
    tn = D.useRef(0),
    Bo = D.useRef(0),
    rn = D.useRef(null),
    [Fc, zo] = z.split("-"),
    ks = D.useMemo(
      () => g.reduce((X, fe, ve) => (ve >= zn ? X : X + fe.height), 0),
      [g, zn]
    ),
    ga = KE(),
    Ho = h.invert || p,
    Hn = Qe === "loading";
  (tn.current = D.useMemo(() => zn * L + ks, [zn, ks])),
    D.useEffect(() => {
      hr.current = Fo;
    }, [Fo]),
    D.useEffect(() => {
      ie(!0);
    }, []),
    D.useEffect(() => {
      let X = Or.current;
      if (X) {
        let fe = X.getBoundingClientRect().height;
        return (
          _s(fe),
          y((ve) => [
            { toastId: h.id, height: fe, position: h.position },
            ...ve,
          ]),
          () => y((ve) => ve.filter((xt) => xt.toastId !== h.id))
        );
      }
    }, [y, h.id]),
    D.useLayoutEffect(() => {
      if (!F) return;
      let X = Or.current,
        fe = X.style.height;
      X.style.height = "auto";
      let ve = X.getBoundingClientRect().height;
      (X.style.height = fe),
        _s(ve),
        y((xt) =>
          xt.find((St) => St.toastId === h.id)
            ? xt.map((St) => (St.toastId === h.id ? { ...St, height: ve } : St))
            : [{ toastId: h.id, height: ve, position: h.position }, ...xt]
        );
    }, [F, h.title, h.description, y, h.id]);
  let fr = D.useCallback(() => {
    le(!0),
      qt(tn.current),
      y((X) => X.filter((fe) => fe.toastId !== h.id)),
      setTimeout(() => {
        k(h);
      }, ik);
  }, [h, k, y, tn]);
  D.useEffect(() => {
    if (
      (h.promise && Qe === "loading") ||
      h.duration === 1 / 0 ||
      h.type === "loading"
    )
      return;
    let X;
    return (
      _ || m || (W && ga)
        ? (() => {
            if (Bo.current < Es.current) {
              let fe = new Date().getTime() - Es.current;
              hr.current = hr.current - fe;
            }
            Bo.current = new Date().getTime();
          })()
        : hr.current !== 1 / 0 &&
          ((Es.current = new Date().getTime()),
          (X = setTimeout(() => {
            var fe;
            (fe = h.onAutoClose) == null || fe.call(h, h), fr();
          }, hr.current))),
      () => clearTimeout(X)
    );
  }, [_, m, h, Qe, W, ga, fr]),
    D.useEffect(() => {
      h.delete && fr();
    }, [fr, h.delete]);
  function Cs() {
    var X, fe, ve;
    return M != null && M.loading
      ? D.createElement(
          "div",
          {
            className: Jt(
              P == null ? void 0 : P.loader,
              (X = h == null ? void 0 : h.classNames) == null
                ? void 0
                : X.loader,
              "sonner-loader"
            ),
            "data-visible": Qe === "loading",
          },
          M.loading
        )
      : U
      ? D.createElement(
          "div",
          {
            className: Jt(
              P == null ? void 0 : P.loader,
              (fe = h == null ? void 0 : h.classNames) == null
                ? void 0
                : fe.loader,
              "sonner-loader"
            ),
            "data-visible": Qe === "loading",
          },
          U
        )
      : D.createElement(FE, {
          className: Jt(
            P == null ? void 0 : P.loader,
            (ve = h == null ? void 0 : h.classNames) == null
              ? void 0
              : ve.loader
          ),
          visible: Qe === "loading",
        });
  }
  return D.createElement(
    "li",
    {
      tabIndex: 0,
      ref: Or,
      className: Jt(
        $,
        Uo,
        P == null ? void 0 : P.toast,
        (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast,
        P == null ? void 0 : P.default,
        P == null ? void 0 : P[Qe],
        (r = h == null ? void 0 : h.classNames) == null ? void 0 : r[Qe]
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (n = h.richColors) != null ? n : E,
      "data-styled": !(h.jsx || h.unstyled || x),
      "data-mounted": F,
      "data-promise": !!h.promise,
      "data-swiped": ur,
      "data-removed": xe,
      "data-visible": Uc,
      "data-y-position": Fc,
      "data-x-position": zo,
      "data-index": b,
      "data-front": Ir,
      "data-swiping": se,
      "data-dismissible": Lr,
      "data-type": Qe,
      "data-invert": Ho,
      "data-swipe-out": Be,
      "data-swipe-direction": me,
      "data-expanded": !!(_ || (R && F)),
      style: {
        "--index": b,
        "--toasts-before": b,
        "--z-index": S.length - b,
        "--offset": `${xe ? dr : tn.current}px`,
        "--initial-height": R ? "auto" : `${jr}px`,
        ...N,
        ...h.style,
      },
      onDragEnd: () => {
        ae(!1), Q(null), (rn.current = null);
      },
      onPointerDown: (X) => {
        Hn ||
          !Lr ||
          ((Mo.current = new Date()),
          qt(tn.current),
          X.target.setPointerCapture(X.pointerId),
          X.target.tagName !== "BUTTON" &&
            (ae(!0), (rn.current = { x: X.clientX, y: X.clientY })));
      },
      onPointerUp: () => {
        var X, fe, ve, xt;
        if (Be || !Lr) return;
        rn.current = null;
        let St = Number(
            ((X = Or.current) == null
              ? void 0
              : X.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0
          ),
          pr = Number(
            ((fe = Or.current) == null
              ? void 0
              : fe.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0
          ),
          Dr =
            new Date().getTime() -
            ((ve = Mo.current) == null ? void 0 : ve.getTime()),
          _t = ee === "x" ? St : pr,
          mr = Math.abs(_t) / Dr;
        if (Math.abs(_t) >= ok || mr > 0.11) {
          qt(tn.current),
            (xt = h.onDismiss) == null || xt.call(h, h),
            be(
              ee === "x" ? (St > 0 ? "right" : "left") : pr > 0 ? "down" : "up"
            ),
            fr(),
            st(!0),
            Kt(!1);
          return;
        }
        ae(!1), Q(null);
      },
      onPointerMove: (X) => {
        var fe, ve, xt, St;
        if (
          !rn.current ||
          !Lr ||
          ((fe = window.getSelection()) == null
            ? void 0
            : fe.toString().length) > 0
        )
          return;
        let pr = X.clientY - rn.current.y,
          Dr = X.clientX - rn.current.x,
          _t = (ve = e.swipeDirections) != null ? ve : ak(z);
        !ee &&
          (Math.abs(Dr) > 1 || Math.abs(pr) > 1) &&
          Q(Math.abs(Dr) > Math.abs(pr) ? "x" : "y");
        let mr = { x: 0, y: 0 };
        ee === "y"
          ? (_t.includes("top") || _t.includes("bottom")) &&
            ((_t.includes("top") && pr < 0) ||
              (_t.includes("bottom") && pr > 0)) &&
            (mr.y = pr)
          : ee === "x" &&
            (_t.includes("left") || _t.includes("right")) &&
            ((_t.includes("left") && Dr < 0) ||
              (_t.includes("right") && Dr > 0)) &&
            (mr.x = Dr),
          (Math.abs(mr.x) > 0 || Math.abs(mr.y) > 0) && Kt(!0),
          (xt = Or.current) == null ||
            xt.style.setProperty("--swipe-amount-x", `${mr.x}px`),
          (St = Or.current) == null ||
            St.style.setProperty("--swipe-amount-y", `${mr.y}px`);
      },
    },
    ma && !h.jsx
      ? D.createElement(
          "button",
          {
            "aria-label": G,
            "data-disabled": Hn,
            "data-close-button": !0,
            onClick:
              Hn || !Lr
                ? () => {}
                : () => {
                    var X;
                    fr(), (X = h.onDismiss) == null || X.call(h, h);
                  },
            className: Jt(
              P == null ? void 0 : P.closeButton,
              (s = h == null ? void 0 : h.classNames) == null
                ? void 0
                : s.closeButton
            ),
          },
          (o = M == null ? void 0 : M.close) != null ? o : VE
        )
      : null,
    h.jsx || v.isValidElement(h.title)
      ? h.jsx
        ? h.jsx
        : typeof h.title == "function"
        ? h.title()
        : h.title
      : D.createElement(
          D.Fragment,
          null,
          Qe || h.icon || h.promise
            ? D.createElement(
                "div",
                {
                  "data-icon": "",
                  className: Jt(
                    P == null ? void 0 : P.icon,
                    (i = h == null ? void 0 : h.classNames) == null
                      ? void 0
                      : i.icon
                  ),
                },
                h.promise || (h.type === "loading" && !h.icon)
                  ? h.icon || Cs()
                  : null,
                h.type !== "loading"
                  ? h.icon || (M == null ? void 0 : M[Qe]) || ME(Qe)
                  : null
              )
            : null,
          D.createElement(
            "div",
            {
              "data-content": "",
              className: Jt(
                P == null ? void 0 : P.content,
                (a = h == null ? void 0 : h.classNames) == null
                  ? void 0
                  : a.content
              ),
            },
            D.createElement(
              "div",
              {
                "data-title": "",
                className: Jt(
                  P == null ? void 0 : P.title,
                  (l = h == null ? void 0 : h.classNames) == null
                    ? void 0
                    : l.title
                ),
              },
              typeof h.title == "function" ? h.title() : h.title
            ),
            h.description
              ? D.createElement(
                  "div",
                  {
                    "data-description": "",
                    className: Jt(
                      K,
                      pa,
                      P == null ? void 0 : P.description,
                      (c = h == null ? void 0 : h.classNames) == null
                        ? void 0
                        : c.description
                    ),
                  },
                  typeof h.description == "function"
                    ? h.description()
                    : h.description
                )
              : null
          ),
          v.isValidElement(h.cancel)
            ? h.cancel
            : h.cancel && $a(h.cancel)
            ? D.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-cancel": !0,
                  style: h.cancelButtonStyle || j,
                  onClick: (X) => {
                    var fe, ve;
                    $a(h.cancel) &&
                      Lr &&
                      ((ve = (fe = h.cancel).onClick) == null || ve.call(fe, X),
                      fr());
                  },
                  className: Jt(
                    P == null ? void 0 : P.cancelButton,
                    (u = h == null ? void 0 : h.classNames) == null
                      ? void 0
                      : u.cancelButton
                  ),
                },
                h.cancel.label
              )
            : null,
          v.isValidElement(h.action)
            ? h.action
            : h.action && $a(h.action)
            ? D.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-action": !0,
                  style: h.actionButtonStyle || B,
                  onClick: (X) => {
                    var fe, ve;
                    $a(h.action) &&
                      ((ve = (fe = h.action).onClick) == null || ve.call(fe, X),
                      !X.defaultPrevented && fr());
                  },
                  className: Jt(
                    P == null ? void 0 : P.actionButton,
                    (d = h == null ? void 0 : h.classNames) == null
                      ? void 0
                      : d.actionButton
                  ),
                },
                h.action.label
              )
            : null
        )
  );
};
function cm() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  let e = document.documentElement.getAttribute("dir");
  return e === "auto" || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
function ck(e, t) {
  let r = {};
  return (
    [e, t].forEach((n, s) => {
      let o = s === 1,
        i = o ? "--mobile-offset" : "--offset",
        a = o ? rk : tk;
      function l(c) {
        ["top", "right", "bottom", "left"].forEach((u) => {
          r[`${i}-${u}`] = typeof c == "number" ? `${c}px` : c;
        });
      }
      typeof n == "number" || typeof n == "string"
        ? l(n)
        : typeof n == "object"
        ? ["top", "right", "bottom", "left"].forEach((c) => {
            n[c] === void 0
              ? (r[`${i}-${c}`] = a)
              : (r[`${i}-${c}`] = typeof n[c] == "number" ? `${n[c]}px` : n[c]);
          })
        : l(a);
    }),
    r
  );
}
var uk = v.forwardRef(function (e, t) {
  let {
      invert: r,
      position: n = "bottom-right",
      hotkey: s = ["altKey", "KeyT"],
      expand: o,
      closeButton: i,
      className: a,
      offset: l,
      mobileOffset: c,
      theme: u = "light",
      richColors: d,
      duration: p,
      style: h,
      visibleToasts: x = ek,
      toastOptions: m,
      dir: y = cm(),
      gap: w = sk,
      loadingIcon: g,
      icons: b,
      containerAriaLabel: S = "Notifications",
      pauseWhenPageIsHidden: _,
    } = e,
    [k, E] = D.useState([]),
    C = D.useMemo(
      () =>
        Array.from(
          new Set(
            [n].concat(k.filter((W) => W.position).map((W) => W.position))
          )
        ),
      [k, n]
    ),
    [N, j] = D.useState([]),
    [B, $] = D.useState(!1),
    [K, I] = D.useState(!1),
    [z, L] = D.useState(
      u !== "system"
        ? u
        : typeof window < "u" &&
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    ),
    U = D.useRef(null),
    R = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    P = D.useRef(null),
    M = D.useRef(!1),
    G = D.useCallback((W) => {
      E((ee) => {
        var Q;
        return (
          ((Q = ee.find((me) => me.id === W.id)) != null && Q.delete) ||
            mt.dismiss(W.id),
          ee.filter(({ id: me }) => me !== W.id)
        );
      });
    }, []);
  return (
    D.useEffect(
      () =>
        mt.subscribe((W) => {
          if (W.dismiss) {
            E((ee) =>
              ee.map((Q) => (Q.id === W.id ? { ...Q, delete: !0 } : Q))
            );
            return;
          }
          setTimeout(() => {
            zy.flushSync(() => {
              E((ee) => {
                let Q = ee.findIndex((me) => me.id === W.id);
                return Q !== -1
                  ? [...ee.slice(0, Q), { ...ee[Q], ...W }, ...ee.slice(Q + 1)]
                  : [W, ...ee];
              });
            });
          });
        }),
      []
    ),
    D.useEffect(() => {
      if (u !== "system") {
        L(u);
        return;
      }
      if (
        (u === "system" &&
          (window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
            ? L("dark")
            : L("light")),
        typeof window > "u")
      )
        return;
      let W = window.matchMedia("(prefers-color-scheme: dark)");
      try {
        W.addEventListener("change", ({ matches: ee }) => {
          L(ee ? "dark" : "light");
        });
      } catch {
        W.addListener(({ matches: Q }) => {
          try {
            L(Q ? "dark" : "light");
          } catch (me) {
            console.error(me);
          }
        });
      }
    }, [u]),
    D.useEffect(() => {
      k.length <= 1 && $(!1);
    }, [k]),
    D.useEffect(() => {
      let W = (ee) => {
        var Q, me;
        s.every((be) => ee[be] || ee.code === be) &&
          ($(!0), (Q = U.current) == null || Q.focus()),
          ee.code === "Escape" &&
            (document.activeElement === U.current ||
              ((me = U.current) != null &&
                me.contains(document.activeElement))) &&
            $(!1);
      };
      return (
        document.addEventListener("keydown", W),
        () => document.removeEventListener("keydown", W)
      );
    }, [s]),
    D.useEffect(() => {
      if (U.current)
        return () => {
          P.current &&
            (P.current.focus({ preventScroll: !0 }),
            (P.current = null),
            (M.current = !1));
        };
    }, [U.current]),
    D.createElement(
      "section",
      {
        ref: t,
        "aria-label": `${S} ${R}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0,
      },
      C.map((W, ee) => {
        var Q;
        let [me, be] = W.split("-");
        return k.length
          ? D.createElement(
              "ol",
              {
                key: W,
                dir: y === "auto" ? cm() : y,
                tabIndex: -1,
                ref: U,
                className: a,
                "data-sonner-toaster": !0,
                "data-theme": z,
                "data-y-position": me,
                "data-lifted": B && k.length > 1 && !o,
                "data-x-position": be,
                style: {
                  "--front-toast-height": `${
                    ((Q = N[0]) == null ? void 0 : Q.height) || 0
                  }px`,
                  "--width": `${nk}px`,
                  "--gap": `${w}px`,
                  ...h,
                  ...ck(l, c),
                },
                onBlur: (F) => {
                  M.current &&
                    !F.currentTarget.contains(F.relatedTarget) &&
                    ((M.current = !1),
                    P.current &&
                      (P.current.focus({ preventScroll: !0 }),
                      (P.current = null)));
                },
                onFocus: (F) => {
                  (F.target instanceof HTMLElement &&
                    F.target.dataset.dismissible === "false") ||
                    M.current ||
                    ((M.current = !0), (P.current = F.relatedTarget));
                },
                onMouseEnter: () => $(!0),
                onMouseMove: () => $(!0),
                onMouseLeave: () => {
                  K || $(!1);
                },
                onDragEnd: () => $(!1),
                onPointerDown: (F) => {
                  (F.target instanceof HTMLElement &&
                    F.target.dataset.dismissible === "false") ||
                    I(!0);
                },
                onPointerUp: () => I(!1),
              },
              k
                .filter((F) => (!F.position && ee === 0) || F.position === W)
                .map((F, ie) => {
                  var xe, le;
                  return D.createElement(lk, {
                    key: F.id,
                    icons: b,
                    index: ie,
                    toast: F,
                    defaultRichColors: d,
                    duration:
                      (xe = m == null ? void 0 : m.duration) != null ? xe : p,
                    className: m == null ? void 0 : m.className,
                    descriptionClassName:
                      m == null ? void 0 : m.descriptionClassName,
                    invert: r,
                    visibleToasts: x,
                    closeButton:
                      (le = m == null ? void 0 : m.closeButton) != null
                        ? le
                        : i,
                    interacting: K,
                    position: W,
                    style: m == null ? void 0 : m.style,
                    unstyled: m == null ? void 0 : m.unstyled,
                    classNames: m == null ? void 0 : m.classNames,
                    cancelButtonStyle: m == null ? void 0 : m.cancelButtonStyle,
                    actionButtonStyle: m == null ? void 0 : m.actionButtonStyle,
                    removeToast: G,
                    toasts: k.filter((se) => se.position == F.position),
                    heights: N.filter((se) => se.position == F.position),
                    setHeights: j,
                    expandByDefault: o,
                    gap: w,
                    loadingIcon: g,
                    expanded: B,
                    pauseWhenPageIsHidden: _,
                    swipeDirections: e.swipeDirections,
                  });
                })
            )
          : null;
      })
    )
  );
});
const dk = ({ ...e }) => {
  const { theme: t = "system" } = $E();
  return f.jsx(uk, {
    theme: t,
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton:
          "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton:
          "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...e,
  });
};
var hk = ph[" useId ".trim().toString()] || (() => {}),
  fk = 0;
function ua(e) {
  const [t, r] = v.useState(hk());
  return (
    Je(() => {
      r((n) => n ?? String(fk++));
    }, [e]),
    t ? `radix-${t}` : ""
  );
}
const pk = ["top", "right", "bottom", "left"],
  Ln = Math.min,
  Nt = Math.max,
  zl = Math.round,
  Ma = Math.floor,
  Pr = (e) => ({ x: e, y: e }),
  mk = { left: "right", right: "left", bottom: "top", top: "bottom" },
  gk = { start: "end", end: "start" };
function Dd(e, t, r) {
  return Nt(e, Ln(t, r));
}
function Yr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Xr(e) {
  return e.split("-")[0];
}
function jo(e) {
  return e.split("-")[1];
}
function hf(e) {
  return e === "x" ? "y" : "x";
}
function ff(e) {
  return e === "y" ? "height" : "width";
}
const vk = new Set(["top", "bottom"]);
function Cr(e) {
  return vk.has(Xr(e)) ? "y" : "x";
}
function pf(e) {
  return hf(Cr(e));
}
function yk(e, t, r) {
  r === void 0 && (r = !1);
  const n = jo(e),
    s = pf(e),
    o = ff(s);
  let i =
    s === "x"
      ? n === (r ? "end" : "start")
        ? "right"
        : "left"
      : n === "start"
      ? "bottom"
      : "top";
  return t.reference[o] > t.floating[o] && (i = Hl(i)), [i, Hl(i)];
}
function wk(e) {
  const t = Hl(e);
  return [$d(e), t, $d(t)];
}
function $d(e) {
  return e.replace(/start|end/g, (t) => gk[t]);
}
const um = ["left", "right"],
  dm = ["right", "left"],
  bk = ["top", "bottom"],
  xk = ["bottom", "top"];
function Sk(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? (t ? dm : um) : t ? um : dm;
    case "left":
    case "right":
      return t ? bk : xk;
    default:
      return [];
  }
}
function _k(e, t, r, n) {
  const s = jo(e);
  let o = Sk(Xr(e), r === "start", n);
  return (
    s && ((o = o.map((i) => i + "-" + s)), t && (o = o.concat(o.map($d)))), o
  );
}
function Hl(e) {
  return e.replace(/left|right|bottom|top/g, (t) => mk[t]);
}
function Ek(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function j0(e) {
  return typeof e != "number"
    ? Ek(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Wl(e) {
  const { x: t, y: r, width: n, height: s } = e;
  return {
    width: n,
    height: s,
    top: r,
    left: t,
    right: t + n,
    bottom: r + s,
    x: t,
    y: r,
  };
}
function hm(e, t, r) {
  let { reference: n, floating: s } = e;
  const o = Cr(t),
    i = pf(t),
    a = ff(i),
    l = Xr(t),
    c = o === "y",
    u = n.x + n.width / 2 - s.width / 2,
    d = n.y + n.height / 2 - s.height / 2,
    p = n[a] / 2 - s[a] / 2;
  let h;
  switch (l) {
    case "top":
      h = { x: u, y: n.y - s.height };
      break;
    case "bottom":
      h = { x: u, y: n.y + n.height };
      break;
    case "right":
      h = { x: n.x + n.width, y: d };
      break;
    case "left":
      h = { x: n.x - s.width, y: d };
      break;
    default:
      h = { x: n.x, y: n.y };
  }
  switch (jo(t)) {
    case "start":
      h[i] -= p * (r && c ? -1 : 1);
      break;
    case "end":
      h[i] += p * (r && c ? -1 : 1);
      break;
  }
  return h;
}
const kk = async (e, t, r) => {
  const {
      placement: n = "bottom",
      strategy: s = "absolute",
      middleware: o = [],
      platform: i,
    } = r,
    a = o.filter(Boolean),
    l = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let c = await i.getElementRects({ reference: e, floating: t, strategy: s }),
    { x: u, y: d } = hm(c, n, l),
    p = n,
    h = {},
    x = 0;
  for (let m = 0; m < a.length; m++) {
    const { name: y, fn: w } = a[m],
      {
        x: g,
        y: b,
        data: S,
        reset: _,
      } = await w({
        x: u,
        y: d,
        initialPlacement: n,
        placement: p,
        strategy: s,
        middlewareData: h,
        rects: c,
        platform: i,
        elements: { reference: e, floating: t },
      });
    (u = g ?? u),
      (d = b ?? d),
      (h = { ...h, [y]: { ...h[y], ...S } }),
      _ &&
        x <= 50 &&
        (x++,
        typeof _ == "object" &&
          (_.placement && (p = _.placement),
          _.rects &&
            (c =
              _.rects === !0
                ? await i.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: s,
                  })
                : _.rects),
          ({ x: u, y: d } = hm(c, p, l))),
        (m = -1));
  }
  return { x: u, y: d, placement: p, strategy: s, middlewareData: h };
};
async function Hi(e, t) {
  var r;
  t === void 0 && (t = {});
  const { x: n, y: s, platform: o, rects: i, elements: a, strategy: l } = e,
    {
      boundary: c = "clippingAncestors",
      rootBoundary: u = "viewport",
      elementContext: d = "floating",
      altBoundary: p = !1,
      padding: h = 0,
    } = Yr(t, e),
    x = j0(h),
    y = a[p ? (d === "floating" ? "reference" : "floating") : d],
    w = Wl(
      await o.getClippingRect({
        element:
          (r = await (o.isElement == null ? void 0 : o.isElement(y))) == null ||
          r
            ? y
            : y.contextElement ||
              (await (o.getDocumentElement == null
                ? void 0
                : o.getDocumentElement(a.floating))),
        boundary: c,
        rootBoundary: u,
        strategy: l,
      })
    ),
    g =
      d === "floating"
        ? { x: n, y: s, width: i.floating.width, height: i.floating.height }
        : i.reference,
    b = await (o.getOffsetParent == null
      ? void 0
      : o.getOffsetParent(a.floating)),
    S = (await (o.isElement == null ? void 0 : o.isElement(b)))
      ? (await (o.getScale == null ? void 0 : o.getScale(b))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    _ = Wl(
      o.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: a,
            rect: g,
            offsetParent: b,
            strategy: l,
          })
        : g
    );
  return {
    top: (w.top - _.top + x.top) / S.y,
    bottom: (_.bottom - w.bottom + x.bottom) / S.y,
    left: (w.left - _.left + x.left) / S.x,
    right: (_.right - w.right + x.right) / S.x,
  };
}
const Ck = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: r,
          y: n,
          placement: s,
          rects: o,
          platform: i,
          elements: a,
          middlewareData: l,
        } = t,
        { element: c, padding: u = 0 } = Yr(e, t) || {};
      if (c == null) return {};
      const d = j0(u),
        p = { x: r, y: n },
        h = pf(s),
        x = ff(h),
        m = await i.getDimensions(c),
        y = h === "y",
        w = y ? "top" : "left",
        g = y ? "bottom" : "right",
        b = y ? "clientHeight" : "clientWidth",
        S = o.reference[x] + o.reference[h] - p[h] - o.floating[x],
        _ = p[h] - o.reference[h],
        k = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(c));
      let E = k ? k[b] : 0;
      (!E || !(await (i.isElement == null ? void 0 : i.isElement(k)))) &&
        (E = a.floating[b] || o.floating[x]);
      const C = S / 2 - _ / 2,
        N = E / 2 - m[x] / 2 - 1,
        j = Ln(d[w], N),
        B = Ln(d[g], N),
        $ = j,
        K = E - m[x] - B,
        I = E / 2 - m[x] / 2 + C,
        z = Dd($, I, K),
        L =
          !l.arrow &&
          jo(s) != null &&
          I !== z &&
          o.reference[x] / 2 - (I < $ ? j : B) - m[x] / 2 < 0,
        U = L ? (I < $ ? I - $ : I - K) : 0;
      return {
        [h]: p[h] + U,
        data: {
          [h]: z,
          centerOffset: I - z - U,
          ...(L && { alignmentOffset: U }),
        },
        reset: L,
      };
    },
  }),
  Tk = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var r, n;
          const {
              placement: s,
              middlewareData: o,
              rects: i,
              initialPlacement: a,
              platform: l,
              elements: c,
            } = t,
            {
              mainAxis: u = !0,
              crossAxis: d = !0,
              fallbackPlacements: p,
              fallbackStrategy: h = "bestFit",
              fallbackAxisSideDirection: x = "none",
              flipAlignment: m = !0,
              ...y
            } = Yr(e, t);
          if ((r = o.arrow) != null && r.alignmentOffset) return {};
          const w = Xr(s),
            g = Cr(a),
            b = Xr(a) === a,
            S = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)),
            _ = p || (b || !m ? [Hl(a)] : wk(a)),
            k = x !== "none";
          !p && k && _.push(..._k(a, m, x, S));
          const E = [a, ..._],
            C = await Hi(t, y),
            N = [];
          let j = ((n = o.flip) == null ? void 0 : n.overflows) || [];
          if ((u && N.push(C[w]), d)) {
            const I = yk(s, i, S);
            N.push(C[I[0]], C[I[1]]);
          }
          if (
            ((j = [...j, { placement: s, overflows: N }]),
            !N.every((I) => I <= 0))
          ) {
            var B, $;
            const I = (((B = o.flip) == null ? void 0 : B.index) || 0) + 1,
              z = E[I];
            if (
              z &&
              (!(d === "alignment" ? g !== Cr(z) : !1) ||
                j.every((R) => R.overflows[0] > 0 && Cr(R.placement) === g))
            )
              return {
                data: { index: I, overflows: j },
                reset: { placement: z },
              };
            let L =
              ($ = j
                .filter((U) => U.overflows[0] <= 0)
                .sort((U, R) => U.overflows[1] - R.overflows[1])[0]) == null
                ? void 0
                : $.placement;
            if (!L)
              switch (h) {
                case "bestFit": {
                  var K;
                  const U =
                    (K = j
                      .filter((R) => {
                        if (k) {
                          const P = Cr(R.placement);
                          return P === g || P === "y";
                        }
                        return !0;
                      })
                      .map((R) => [
                        R.placement,
                        R.overflows
                          .filter((P) => P > 0)
                          .reduce((P, M) => P + M, 0),
                      ])
                      .sort((R, P) => R[1] - P[1])[0]) == null
                      ? void 0
                      : K[0];
                  U && (L = U);
                  break;
                }
                case "initialPlacement":
                  L = a;
                  break;
              }
            if (s !== L) return { reset: { placement: L } };
          }
          return {};
        },
      }
    );
  };
function fm(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function pm(e) {
  return pk.some((t) => e[t] >= 0);
}
const Rk = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "hide",
        options: e,
        async fn(t) {
          const { rects: r } = t,
            { strategy: n = "referenceHidden", ...s } = Yr(e, t);
          switch (n) {
            case "referenceHidden": {
              const o = await Hi(t, { ...s, elementContext: "reference" }),
                i = fm(o, r.reference);
              return {
                data: { referenceHiddenOffsets: i, referenceHidden: pm(i) },
              };
            }
            case "escaped": {
              const o = await Hi(t, { ...s, altBoundary: !0 }),
                i = fm(o, r.floating);
              return { data: { escapedOffsets: i, escaped: pm(i) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  O0 = new Set(["left", "top"]);
async function Pk(e, t) {
  const { placement: r, platform: n, elements: s } = e,
    o = await (n.isRTL == null ? void 0 : n.isRTL(s.floating)),
    i = Xr(r),
    a = jo(r),
    l = Cr(r) === "y",
    c = O0.has(i) ? -1 : 1,
    u = o && l ? -1 : 1,
    d = Yr(t, e);
  let {
    mainAxis: p,
    crossAxis: h,
    alignmentAxis: x,
  } = typeof d == "number"
    ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis,
      };
  return (
    a && typeof x == "number" && (h = a === "end" ? x * -1 : x),
    l ? { x: h * u, y: p * c } : { x: p * c, y: h * u }
  );
}
const Nk = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var r, n;
          const { x: s, y: o, placement: i, middlewareData: a } = t,
            l = await Pk(t, e);
          return i === ((r = a.offset) == null ? void 0 : r.placement) &&
            (n = a.arrow) != null &&
            n.alignmentOffset
            ? {}
            : { x: s + l.x, y: o + l.y, data: { ...l, placement: i } };
        },
      }
    );
  },
  Ak = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: r, y: n, placement: s } = t,
            {
              mainAxis: o = !0,
              crossAxis: i = !1,
              limiter: a = {
                fn: (y) => {
                  let { x: w, y: g } = y;
                  return { x: w, y: g };
                },
              },
              ...l
            } = Yr(e, t),
            c = { x: r, y: n },
            u = await Hi(t, l),
            d = Cr(Xr(s)),
            p = hf(d);
          let h = c[p],
            x = c[d];
          if (o) {
            const y = p === "y" ? "top" : "left",
              w = p === "y" ? "bottom" : "right",
              g = h + u[y],
              b = h - u[w];
            h = Dd(g, h, b);
          }
          if (i) {
            const y = d === "y" ? "top" : "left",
              w = d === "y" ? "bottom" : "right",
              g = x + u[y],
              b = x - u[w];
            x = Dd(g, x, b);
          }
          const m = a.fn({ ...t, [p]: h, [d]: x });
          return {
            ...m,
            data: { x: m.x - r, y: m.y - n, enabled: { [p]: o, [d]: i } },
          };
        },
      }
    );
  },
  jk = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          const { x: r, y: n, placement: s, rects: o, middlewareData: i } = t,
            { offset: a = 0, mainAxis: l = !0, crossAxis: c = !0 } = Yr(e, t),
            u = { x: r, y: n },
            d = Cr(s),
            p = hf(d);
          let h = u[p],
            x = u[d];
          const m = Yr(a, t),
            y =
              typeof m == "number"
                ? { mainAxis: m, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...m };
          if (l) {
            const b = p === "y" ? "height" : "width",
              S = o.reference[p] - o.floating[b] + y.mainAxis,
              _ = o.reference[p] + o.reference[b] - y.mainAxis;
            h < S ? (h = S) : h > _ && (h = _);
          }
          if (c) {
            var w, g;
            const b = p === "y" ? "width" : "height",
              S = O0.has(Xr(s)),
              _ =
                o.reference[d] -
                o.floating[b] +
                ((S && ((w = i.offset) == null ? void 0 : w[d])) || 0) +
                (S ? 0 : y.crossAxis),
              k =
                o.reference[d] +
                o.reference[b] +
                (S ? 0 : ((g = i.offset) == null ? void 0 : g[d]) || 0) -
                (S ? y.crossAxis : 0);
            x < _ ? (x = _) : x > k && (x = k);
          }
          return { [p]: h, [d]: x };
        },
      }
    );
  },
  Ok = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          var r, n;
          const { placement: s, rects: o, platform: i, elements: a } = t,
            { apply: l = () => {}, ...c } = Yr(e, t),
            u = await Hi(t, c),
            d = Xr(s),
            p = jo(s),
            h = Cr(s) === "y",
            { width: x, height: m } = o.floating;
          let y, w;
          d === "top" || d === "bottom"
            ? ((y = d),
              (w =
                p ===
                ((await (i.isRTL == null ? void 0 : i.isRTL(a.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((w = d), (y = p === "end" ? "top" : "bottom"));
          const g = m - u.top - u.bottom,
            b = x - u.left - u.right,
            S = Ln(m - u[y], g),
            _ = Ln(x - u[w], b),
            k = !t.middlewareData.shift;
          let E = S,
            C = _;
          if (
            ((r = t.middlewareData.shift) != null && r.enabled.x && (C = b),
            (n = t.middlewareData.shift) != null && n.enabled.y && (E = g),
            k && !p)
          ) {
            const j = Nt(u.left, 0),
              B = Nt(u.right, 0),
              $ = Nt(u.top, 0),
              K = Nt(u.bottom, 0);
            h
              ? (C = x - 2 * (j !== 0 || B !== 0 ? j + B : Nt(u.left, u.right)))
              : (E =
                  m - 2 * ($ !== 0 || K !== 0 ? $ + K : Nt(u.top, u.bottom)));
          }
          await l({ ...t, availableWidth: C, availableHeight: E });
          const N = await i.getDimensions(a.floating);
          return x !== N.width || m !== N.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function wc() {
  return typeof window < "u";
}
function Oo(e) {
  return I0(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function It(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function Ar(e) {
  var t;
  return (t = (I0(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function I0(e) {
  return wc() ? e instanceof Node || e instanceof It(e).Node : !1;
}
function lr(e) {
  return wc() ? e instanceof Element || e instanceof It(e).Element : !1;
}
function Nr(e) {
  return wc() ? e instanceof HTMLElement || e instanceof It(e).HTMLElement : !1;
}
function mm(e) {
  return !wc() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof It(e).ShadowRoot;
}
const Ik = new Set(["inline", "contents"]);
function da(e) {
  const { overflow: t, overflowX: r, overflowY: n, display: s } = cr(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + n + r) && !Ik.has(s);
}
const Lk = new Set(["table", "td", "th"]);
function Dk(e) {
  return Lk.has(Oo(e));
}
const $k = [":popover-open", ":modal"];
function bc(e) {
  return $k.some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
const Mk = ["transform", "translate", "scale", "rotate", "perspective"],
  Uk = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
  Fk = ["paint", "layout", "strict", "content"];
function mf(e) {
  const t = gf(),
    r = lr(e) ? cr(e) : e;
  return (
    Mk.some((n) => (r[n] ? r[n] !== "none" : !1)) ||
    (r.containerType ? r.containerType !== "normal" : !1) ||
    (!t && (r.backdropFilter ? r.backdropFilter !== "none" : !1)) ||
    (!t && (r.filter ? r.filter !== "none" : !1)) ||
    Uk.some((n) => (r.willChange || "").includes(n)) ||
    Fk.some((n) => (r.contain || "").includes(n))
  );
}
function Bk(e) {
  let t = Dn(e);
  for (; Nr(t) && !Co(t); ) {
    if (mf(t)) return t;
    if (bc(t)) return null;
    t = Dn(t);
  }
  return null;
}
function gf() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
const zk = new Set(["html", "body", "#document"]);
function Co(e) {
  return zk.has(Oo(e));
}
function cr(e) {
  return It(e).getComputedStyle(e);
}
function xc(e) {
  return lr(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function Dn(e) {
  if (Oo(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (mm(e) && e.host) || Ar(e);
  return mm(t) ? t.host : t;
}
function L0(e) {
  const t = Dn(e);
  return Co(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : Nr(t) && da(t)
    ? t
    : L0(t);
}
function Wi(e, t, r) {
  var n;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = L0(e),
    o = s === ((n = e.ownerDocument) == null ? void 0 : n.body),
    i = It(s);
  if (o) {
    const a = Md(i);
    return t.concat(
      i,
      i.visualViewport || [],
      da(s) ? s : [],
      a && r ? Wi(a) : []
    );
  }
  return t.concat(s, Wi(s, [], r));
}
function Md(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function D0(e) {
  const t = cr(e);
  let r = parseFloat(t.width) || 0,
    n = parseFloat(t.height) || 0;
  const s = Nr(e),
    o = s ? e.offsetWidth : r,
    i = s ? e.offsetHeight : n,
    a = zl(r) !== o || zl(n) !== i;
  return a && ((r = o), (n = i)), { width: r, height: n, $: a };
}
function vf(e) {
  return lr(e) ? e : e.contextElement;
}
function ao(e) {
  const t = vf(e);
  if (!Nr(t)) return Pr(1);
  const r = t.getBoundingClientRect(),
    { width: n, height: s, $: o } = D0(t);
  let i = (o ? zl(r.width) : r.width) / n,
    a = (o ? zl(r.height) : r.height) / s;
  return (
    (!i || !Number.isFinite(i)) && (i = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    { x: i, y: a }
  );
}
const Hk = Pr(0);
function $0(e) {
  const t = It(e);
  return !gf() || !t.visualViewport
    ? Hk
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function Wk(e, t, r) {
  return t === void 0 && (t = !1), !r || (t && r !== It(e)) ? !1 : t;
}
function ms(e, t, r, n) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(),
    o = vf(e);
  let i = Pr(1);
  t && (n ? lr(n) && (i = ao(n)) : (i = ao(e)));
  const a = Wk(o, r, n) ? $0(o) : Pr(0);
  let l = (s.left + a.x) / i.x,
    c = (s.top + a.y) / i.y,
    u = s.width / i.x,
    d = s.height / i.y;
  if (o) {
    const p = It(o),
      h = n && lr(n) ? It(n) : n;
    let x = p,
      m = Md(x);
    for (; m && n && h !== x; ) {
      const y = ao(m),
        w = m.getBoundingClientRect(),
        g = cr(m),
        b = w.left + (m.clientLeft + parseFloat(g.paddingLeft)) * y.x,
        S = w.top + (m.clientTop + parseFloat(g.paddingTop)) * y.y;
      (l *= y.x),
        (c *= y.y),
        (u *= y.x),
        (d *= y.y),
        (l += b),
        (c += S),
        (x = It(m)),
        (m = Md(x));
    }
  }
  return Wl({ width: u, height: d, x: l, y: c });
}
function yf(e, t) {
  const r = xc(e).scrollLeft;
  return t ? t.left + r : ms(Ar(e)).left + r;
}
function M0(e, t, r) {
  r === void 0 && (r = !1);
  const n = e.getBoundingClientRect(),
    s = n.left + t.scrollLeft - (r ? 0 : yf(e, n)),
    o = n.top + t.scrollTop;
  return { x: s, y: o };
}
function Vk(e) {
  let { elements: t, rect: r, offsetParent: n, strategy: s } = e;
  const o = s === "fixed",
    i = Ar(n),
    a = t ? bc(t.floating) : !1;
  if (n === i || (a && o)) return r;
  let l = { scrollLeft: 0, scrollTop: 0 },
    c = Pr(1);
  const u = Pr(0),
    d = Nr(n);
  if (
    (d || (!d && !o)) &&
    ((Oo(n) !== "body" || da(i)) && (l = xc(n)), Nr(n))
  ) {
    const h = ms(n);
    (c = ao(n)), (u.x = h.x + n.clientLeft), (u.y = h.y + n.clientTop);
  }
  const p = i && !d && !o ? M0(i, l, !0) : Pr(0);
  return {
    width: r.width * c.x,
    height: r.height * c.y,
    x: r.x * c.x - l.scrollLeft * c.x + u.x + p.x,
    y: r.y * c.y - l.scrollTop * c.y + u.y + p.y,
  };
}
function Kk(e) {
  return Array.from(e.getClientRects());
}
function qk(e) {
  const t = Ar(e),
    r = xc(e),
    n = e.ownerDocument.body,
    s = Nt(t.scrollWidth, t.clientWidth, n.scrollWidth, n.clientWidth),
    o = Nt(t.scrollHeight, t.clientHeight, n.scrollHeight, n.clientHeight);
  let i = -r.scrollLeft + yf(e);
  const a = -r.scrollTop;
  return (
    cr(n).direction === "rtl" && (i += Nt(t.clientWidth, n.clientWidth) - s),
    { width: s, height: o, x: i, y: a }
  );
}
function Gk(e, t) {
  const r = It(e),
    n = Ar(e),
    s = r.visualViewport;
  let o = n.clientWidth,
    i = n.clientHeight,
    a = 0,
    l = 0;
  if (s) {
    (o = s.width), (i = s.height);
    const c = gf();
    (!c || (c && t === "fixed")) && ((a = s.offsetLeft), (l = s.offsetTop));
  }
  return { width: o, height: i, x: a, y: l };
}
const Jk = new Set(["absolute", "fixed"]);
function Qk(e, t) {
  const r = ms(e, !0, t === "fixed"),
    n = r.top + e.clientTop,
    s = r.left + e.clientLeft,
    o = Nr(e) ? ao(e) : Pr(1),
    i = e.clientWidth * o.x,
    a = e.clientHeight * o.y,
    l = s * o.x,
    c = n * o.y;
  return { width: i, height: a, x: l, y: c };
}
function gm(e, t, r) {
  let n;
  if (t === "viewport") n = Gk(e, r);
  else if (t === "document") n = qk(Ar(e));
  else if (lr(t)) n = Qk(t, r);
  else {
    const s = $0(e);
    n = { x: t.x - s.x, y: t.y - s.y, width: t.width, height: t.height };
  }
  return Wl(n);
}
function U0(e, t) {
  const r = Dn(e);
  return r === t || !lr(r) || Co(r)
    ? !1
    : cr(r).position === "fixed" || U0(r, t);
}
function Yk(e, t) {
  const r = t.get(e);
  if (r) return r;
  let n = Wi(e, [], !1).filter((a) => lr(a) && Oo(a) !== "body"),
    s = null;
  const o = cr(e).position === "fixed";
  let i = o ? Dn(e) : e;
  for (; lr(i) && !Co(i); ) {
    const a = cr(i),
      l = mf(i);
    !l && a.position === "fixed" && (s = null),
      (
        o
          ? !l && !s
          : (!l && a.position === "static" && !!s && Jk.has(s.position)) ||
            (da(i) && !l && U0(e, i))
      )
        ? (n = n.filter((u) => u !== i))
        : (s = a),
      (i = Dn(i));
  }
  return t.set(e, n), n;
}
function Xk(e) {
  let { element: t, boundary: r, rootBoundary: n, strategy: s } = e;
  const i = [
      ...(r === "clippingAncestors"
        ? bc(t)
          ? []
          : Yk(t, this._c)
        : [].concat(r)),
      n,
    ],
    a = i[0],
    l = i.reduce((c, u) => {
      const d = gm(t, u, s);
      return (
        (c.top = Nt(d.top, c.top)),
        (c.right = Ln(d.right, c.right)),
        (c.bottom = Ln(d.bottom, c.bottom)),
        (c.left = Nt(d.left, c.left)),
        c
      );
    }, gm(t, a, s));
  return {
    width: l.right - l.left,
    height: l.bottom - l.top,
    x: l.left,
    y: l.top,
  };
}
function Zk(e) {
  const { width: t, height: r } = D0(e);
  return { width: t, height: r };
}
function eC(e, t, r) {
  const n = Nr(t),
    s = Ar(t),
    o = r === "fixed",
    i = ms(e, !0, o, t);
  let a = { scrollLeft: 0, scrollTop: 0 };
  const l = Pr(0);
  function c() {
    l.x = yf(s);
  }
  if (n || (!n && !o))
    if (((Oo(t) !== "body" || da(s)) && (a = xc(t)), n)) {
      const h = ms(t, !0, o, t);
      (l.x = h.x + t.clientLeft), (l.y = h.y + t.clientTop);
    } else s && c();
  o && !n && s && c();
  const u = s && !n && !o ? M0(s, a) : Pr(0),
    d = i.left + a.scrollLeft - l.x - u.x,
    p = i.top + a.scrollTop - l.y - u.y;
  return { x: d, y: p, width: i.width, height: i.height };
}
function wu(e) {
  return cr(e).position === "static";
}
function vm(e, t) {
  if (!Nr(e) || cr(e).position === "fixed") return null;
  if (t) return t(e);
  let r = e.offsetParent;
  return Ar(e) === r && (r = r.ownerDocument.body), r;
}
function F0(e, t) {
  const r = It(e);
  if (bc(e)) return r;
  if (!Nr(e)) {
    let s = Dn(e);
    for (; s && !Co(s); ) {
      if (lr(s) && !wu(s)) return s;
      s = Dn(s);
    }
    return r;
  }
  let n = vm(e, t);
  for (; n && Dk(n) && wu(n); ) n = vm(n, t);
  return n && Co(n) && wu(n) && !mf(n) ? r : n || Bk(e) || r;
}
const tC = async function (e) {
  const t = this.getOffsetParent || F0,
    r = this.getDimensions,
    n = await r(e.floating);
  return {
    reference: eC(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: n.width, height: n.height },
  };
};
function rC(e) {
  return cr(e).direction === "rtl";
}
const nC = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Vk,
  getDocumentElement: Ar,
  getClippingRect: Xk,
  getOffsetParent: F0,
  getElementRects: tC,
  getClientRects: Kk,
  getDimensions: Zk,
  getScale: ao,
  isElement: lr,
  isRTL: rC,
};
function B0(e, t) {
  return (
    e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
  );
}
function sC(e, t) {
  let r = null,
    n;
  const s = Ar(e);
  function o() {
    var a;
    clearTimeout(n), (a = r) == null || a.disconnect(), (r = null);
  }
  function i(a, l) {
    a === void 0 && (a = !1), l === void 0 && (l = 1), o();
    const c = e.getBoundingClientRect(),
      { left: u, top: d, width: p, height: h } = c;
    if ((a || t(), !p || !h)) return;
    const x = Ma(d),
      m = Ma(s.clientWidth - (u + p)),
      y = Ma(s.clientHeight - (d + h)),
      w = Ma(u),
      b = {
        rootMargin: -x + "px " + -m + "px " + -y + "px " + -w + "px",
        threshold: Nt(0, Ln(1, l)) || 1,
      };
    let S = !0;
    function _(k) {
      const E = k[0].intersectionRatio;
      if (E !== l) {
        if (!S) return i();
        E
          ? i(!1, E)
          : (n = setTimeout(() => {
              i(!1, 1e-7);
            }, 1e3));
      }
      E === 1 && !B0(c, e.getBoundingClientRect()) && i(), (S = !1);
    }
    try {
      r = new IntersectionObserver(_, { ...b, root: s.ownerDocument });
    } catch {
      r = new IntersectionObserver(_, b);
    }
    r.observe(e);
  }
  return i(!0), o;
}
function oC(e, t, r, n) {
  n === void 0 && (n = {});
  const {
      ancestorScroll: s = !0,
      ancestorResize: o = !0,
      elementResize: i = typeof ResizeObserver == "function",
      layoutShift: a = typeof IntersectionObserver == "function",
      animationFrame: l = !1,
    } = n,
    c = vf(e),
    u = s || o ? [...(c ? Wi(c) : []), ...Wi(t)] : [];
  u.forEach((w) => {
    s && w.addEventListener("scroll", r, { passive: !0 }),
      o && w.addEventListener("resize", r);
  });
  const d = c && a ? sC(c, r) : null;
  let p = -1,
    h = null;
  i &&
    ((h = new ResizeObserver((w) => {
      let [g] = w;
      g &&
        g.target === c &&
        h &&
        (h.unobserve(t),
        cancelAnimationFrame(p),
        (p = requestAnimationFrame(() => {
          var b;
          (b = h) == null || b.observe(t);
        }))),
        r();
    })),
    c && !l && h.observe(c),
    h.observe(t));
  let x,
    m = l ? ms(e) : null;
  l && y();
  function y() {
    const w = ms(e);
    m && !B0(m, w) && r(), (m = w), (x = requestAnimationFrame(y));
  }
  return (
    r(),
    () => {
      var w;
      u.forEach((g) => {
        s && g.removeEventListener("scroll", r),
          o && g.removeEventListener("resize", r);
      }),
        d == null || d(),
        (w = h) == null || w.disconnect(),
        (h = null),
        l && cancelAnimationFrame(x);
    }
  );
}
const iC = Nk,
  aC = Ak,
  lC = Tk,
  cC = Ok,
  uC = Rk,
  ym = Ck,
  dC = jk,
  hC = (e, t, r) => {
    const n = new Map(),
      s = { platform: nC, ...r },
      o = { ...s.platform, _c: n };
    return kk(e, t, { ...s, platform: o });
  };
var fC = typeof document < "u",
  pC = function () {},
  dl = fC ? v.useLayoutEffect : pC;
function Vl(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let r, n, s;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((r = e.length), r !== t.length)) return !1;
      for (n = r; n-- !== 0; ) if (!Vl(e[n], t[n])) return !1;
      return !0;
    }
    if (((s = Object.keys(e)), (r = s.length), r !== Object.keys(t).length))
      return !1;
    for (n = r; n-- !== 0; ) if (!{}.hasOwnProperty.call(t, s[n])) return !1;
    for (n = r; n-- !== 0; ) {
      const o = s[n];
      if (!(o === "_owner" && e.$$typeof) && !Vl(e[o], t[o])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function z0(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function wm(e, t) {
  const r = z0(e);
  return Math.round(t * r) / r;
}
function bu(e) {
  const t = v.useRef(e);
  return (
    dl(() => {
      t.current = e;
    }),
    t
  );
}
function mC(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: r = "absolute",
      middleware: n = [],
      platform: s,
      elements: { reference: o, floating: i } = {},
      transform: a = !0,
      whileElementsMounted: l,
      open: c,
    } = e,
    [u, d] = v.useState({
      x: 0,
      y: 0,
      strategy: r,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [p, h] = v.useState(n);
  Vl(p, n) || h(n);
  const [x, m] = v.useState(null),
    [y, w] = v.useState(null),
    g = v.useCallback((R) => {
      R !== k.current && ((k.current = R), m(R));
    }, []),
    b = v.useCallback((R) => {
      R !== E.current && ((E.current = R), w(R));
    }, []),
    S = o || x,
    _ = i || y,
    k = v.useRef(null),
    E = v.useRef(null),
    C = v.useRef(u),
    N = l != null,
    j = bu(l),
    B = bu(s),
    $ = bu(c),
    K = v.useCallback(() => {
      if (!k.current || !E.current) return;
      const R = { placement: t, strategy: r, middleware: p };
      B.current && (R.platform = B.current),
        hC(k.current, E.current, R).then((P) => {
          const M = { ...P, isPositioned: $.current !== !1 };
          I.current &&
            !Vl(C.current, M) &&
            ((C.current = M),
            bs.flushSync(() => {
              d(M);
            }));
        });
    }, [p, t, r, B, $]);
  dl(() => {
    c === !1 &&
      C.current.isPositioned &&
      ((C.current.isPositioned = !1), d((R) => ({ ...R, isPositioned: !1 })));
  }, [c]);
  const I = v.useRef(!1);
  dl(
    () => (
      (I.current = !0),
      () => {
        I.current = !1;
      }
    ),
    []
  ),
    dl(() => {
      if ((S && (k.current = S), _ && (E.current = _), S && _)) {
        if (j.current) return j.current(S, _, K);
        K();
      }
    }, [S, _, K, j, N]);
  const z = v.useMemo(
      () => ({ reference: k, floating: E, setReference: g, setFloating: b }),
      [g, b]
    ),
    L = v.useMemo(() => ({ reference: S, floating: _ }), [S, _]),
    U = v.useMemo(() => {
      const R = { position: r, left: 0, top: 0 };
      if (!L.floating) return R;
      const P = wm(L.floating, u.x),
        M = wm(L.floating, u.y);
      return a
        ? {
            ...R,
            transform: "translate(" + P + "px, " + M + "px)",
            ...(z0(L.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: r, left: P, top: M };
    }, [r, a, L.floating, u.x, u.y]);
  return v.useMemo(
    () => ({ ...u, update: K, refs: z, elements: L, floatingStyles: U }),
    [u, K, z, L, U]
  );
}
const gC = (e) => {
    function t(r) {
      return {}.hasOwnProperty.call(r, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(r) {
        const { element: n, padding: s } = typeof e == "function" ? e(r) : e;
        return n && t(n)
          ? n.current != null
            ? ym({ element: n.current, padding: s }).fn(r)
            : {}
          : n
          ? ym({ element: n, padding: s }).fn(r)
          : {};
      },
    };
  },
  vC = (e, t) => ({ ...iC(e), options: [e, t] }),
  yC = (e, t) => ({ ...aC(e), options: [e, t] }),
  wC = (e, t) => ({ ...dC(e), options: [e, t] }),
  bC = (e, t) => ({ ...lC(e), options: [e, t] }),
  xC = (e, t) => ({ ...cC(e), options: [e, t] }),
  SC = (e, t) => ({ ...uC(e), options: [e, t] }),
  _C = (e, t) => ({ ...gC(e), options: [e, t] });
var EC = "Arrow",
  H0 = v.forwardRef((e, t) => {
    const { children: r, width: n = 10, height: s = 5, ...o } = e;
    return f.jsx(ue.svg, {
      ...o,
      ref: t,
      width: n,
      height: s,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? r : f.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
H0.displayName = EC;
var kC = H0;
function CC(e) {
  const [t, r] = v.useState(void 0);
  return (
    Je(() => {
      if (e) {
        r({ width: e.offsetWidth, height: e.offsetHeight });
        const n = new ResizeObserver((s) => {
          if (!Array.isArray(s) || !s.length) return;
          const o = s[0];
          let i, a;
          if ("borderBoxSize" in o) {
            const l = o.borderBoxSize,
              c = Array.isArray(l) ? l[0] : l;
            (i = c.inlineSize), (a = c.blockSize);
          } else (i = e.offsetWidth), (a = e.offsetHeight);
          r({ width: i, height: a });
        });
        return n.observe(e, { box: "border-box" }), () => n.unobserve(e);
      } else r(void 0);
    }, [e]),
    t
  );
}
var wf = "Popper",
  [W0, Sc] = xs(wf),
  [TC, V0] = W0(wf),
  K0 = (e) => {
    const { __scopePopper: t, children: r } = e,
      [n, s] = v.useState(null);
    return f.jsx(TC, { scope: t, anchor: n, onAnchorChange: s, children: r });
  };
K0.displayName = wf;
var q0 = "PopperAnchor",
  G0 = v.forwardRef((e, t) => {
    const { __scopePopper: r, virtualRef: n, ...s } = e,
      o = V0(q0, r),
      i = v.useRef(null),
      a = Ne(t, i);
    return (
      v.useEffect(() => {
        o.onAnchorChange((n == null ? void 0 : n.current) || i.current);
      }),
      n ? null : f.jsx(ue.div, { ...s, ref: a })
    );
  });
G0.displayName = q0;
var bf = "PopperContent",
  [RC, PC] = W0(bf),
  J0 = v.forwardRef((e, t) => {
    var F, ie, xe, le, se, ae;
    const {
        __scopePopper: r,
        side: n = "bottom",
        sideOffset: s = 0,
        align: o = "center",
        alignOffset: i = 0,
        arrowPadding: a = 0,
        avoidCollisions: l = !0,
        collisionBoundary: c = [],
        collisionPadding: u = 0,
        sticky: d = "partial",
        hideWhenDetached: p = !1,
        updatePositionStrategy: h = "optimized",
        onPlaced: x,
        ...m
      } = e,
      y = V0(bf, r),
      [w, g] = v.useState(null),
      b = Ne(t, (Be) => g(Be)),
      [S, _] = v.useState(null),
      k = CC(S),
      E = (k == null ? void 0 : k.width) ?? 0,
      C = (k == null ? void 0 : k.height) ?? 0,
      N = n + (o !== "center" ? "-" + o : ""),
      j =
        typeof u == "number"
          ? u
          : { top: 0, right: 0, bottom: 0, left: 0, ...u },
      B = Array.isArray(c) ? c : [c],
      $ = B.length > 0,
      K = { padding: j, boundary: B.filter(AC), altBoundary: $ },
      {
        refs: I,
        floatingStyles: z,
        placement: L,
        isPositioned: U,
        middlewareData: R,
      } = mC({
        strategy: "fixed",
        placement: N,
        whileElementsMounted: (...Be) =>
          oC(...Be, { animationFrame: h === "always" }),
        elements: { reference: y.anchor },
        middleware: [
          vC({ mainAxis: s + C, alignmentAxis: i }),
          l &&
            yC({
              mainAxis: !0,
              crossAxis: !1,
              limiter: d === "partial" ? wC() : void 0,
              ...K,
            }),
          l && bC({ ...K }),
          xC({
            ...K,
            apply: ({
              elements: Be,
              rects: st,
              availableWidth: ur,
              availableHeight: Kt,
            }) => {
              const { width: dr, height: qt } = st.reference,
                jr = Be.floating.style;
              jr.setProperty("--radix-popper-available-width", `${ur}px`),
                jr.setProperty("--radix-popper-available-height", `${Kt}px`),
                jr.setProperty("--radix-popper-anchor-width", `${dr}px`),
                jr.setProperty("--radix-popper-anchor-height", `${qt}px`);
            },
          }),
          S && _C({ element: S, padding: a }),
          jC({ arrowWidth: E, arrowHeight: C }),
          p && SC({ strategy: "referenceHidden", ...K }),
        ],
      }),
      [P, M] = X0(L),
      G = Vt(x);
    Je(() => {
      U && (G == null || G());
    }, [U, G]);
    const W = (F = R.arrow) == null ? void 0 : F.x,
      ee = (ie = R.arrow) == null ? void 0 : ie.y,
      Q = ((xe = R.arrow) == null ? void 0 : xe.centerOffset) !== 0,
      [me, be] = v.useState();
    return (
      Je(() => {
        w && be(window.getComputedStyle(w).zIndex);
      }, [w]),
      f.jsx("div", {
        ref: I.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...z,
          transform: U ? z.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: me,
          "--radix-popper-transform-origin": [
            (le = R.transformOrigin) == null ? void 0 : le.x,
            (se = R.transformOrigin) == null ? void 0 : se.y,
          ].join(" "),
          ...(((ae = R.hide) == null ? void 0 : ae.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: f.jsx(RC, {
          scope: r,
          placedSide: P,
          onArrowChange: _,
          arrowX: W,
          arrowY: ee,
          shouldHideArrow: Q,
          children: f.jsx(ue.div, {
            "data-side": P,
            "data-align": M,
            ...m,
            ref: b,
            style: { ...m.style, animation: U ? void 0 : "none" },
          }),
        }),
      })
    );
  });
J0.displayName = bf;
var Q0 = "PopperArrow",
  NC = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Y0 = v.forwardRef(function (t, r) {
    const { __scopePopper: n, ...s } = t,
      o = PC(Q0, n),
      i = NC[o.placedSide];
    return f.jsx("span", {
      ref: o.onArrowChange,
      style: {
        position: "absolute",
        left: o.arrowX,
        top: o.arrowY,
        [i]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[o.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[o.placedSide],
        visibility: o.shouldHideArrow ? "hidden" : void 0,
      },
      children: f.jsx(kC, {
        ...s,
        ref: r,
        style: { ...s.style, display: "block" },
      }),
    });
  });
Y0.displayName = Q0;
function AC(e) {
  return e !== null;
}
var jC = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var y, w, g;
    const { placement: r, rects: n, middlewareData: s } = t,
      i = ((y = s.arrow) == null ? void 0 : y.centerOffset) !== 0,
      a = i ? 0 : e.arrowWidth,
      l = i ? 0 : e.arrowHeight,
      [c, u] = X0(r),
      d = { start: "0%", center: "50%", end: "100%" }[u],
      p = (((w = s.arrow) == null ? void 0 : w.x) ?? 0) + a / 2,
      h = (((g = s.arrow) == null ? void 0 : g.y) ?? 0) + l / 2;
    let x = "",
      m = "";
    return (
      c === "bottom"
        ? ((x = i ? d : `${p}px`), (m = `${-l}px`))
        : c === "top"
        ? ((x = i ? d : `${p}px`), (m = `${n.floating.height + l}px`))
        : c === "right"
        ? ((x = `${-l}px`), (m = i ? d : `${h}px`))
        : c === "left" &&
          ((x = `${n.floating.width + l}px`), (m = i ? d : `${h}px`)),
      { data: { x, y: m } }
    );
  },
});
function X0(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
var OC = K0,
  Z0 = G0,
  ew = J0,
  tw = Y0,
  [_c, HO] = xs("Tooltip", [Sc]),
  xf = Sc(),
  rw = "TooltipProvider",
  IC = 700,
  bm = "tooltip.open",
  [LC, nw] = _c(rw),
  sw = (e) => {
    const {
        __scopeTooltip: t,
        delayDuration: r = IC,
        skipDelayDuration: n = 300,
        disableHoverableContent: s = !1,
        children: o,
      } = e,
      i = v.useRef(!0),
      a = v.useRef(!1),
      l = v.useRef(0);
    return (
      v.useEffect(() => {
        const c = l.current;
        return () => window.clearTimeout(c);
      }, []),
      f.jsx(LC, {
        scope: t,
        isOpenDelayedRef: i,
        delayDuration: r,
        onOpen: v.useCallback(() => {
          window.clearTimeout(l.current), (i.current = !1);
        }, []),
        onClose: v.useCallback(() => {
          window.clearTimeout(l.current),
            (l.current = window.setTimeout(() => (i.current = !0), n));
        }, [n]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: v.useCallback((c) => {
          a.current = c;
        }, []),
        disableHoverableContent: s,
        children: o,
      })
    );
  };
sw.displayName = rw;
var ow = "Tooltip",
  [WO, Ec] = _c(ow),
  Ud = "TooltipTrigger",
  DC = v.forwardRef((e, t) => {
    const { __scopeTooltip: r, ...n } = e,
      s = Ec(Ud, r),
      o = nw(Ud, r),
      i = xf(r),
      a = v.useRef(null),
      l = Ne(t, a, s.onTriggerChange),
      c = v.useRef(!1),
      u = v.useRef(!1),
      d = v.useCallback(() => (c.current = !1), []);
    return (
      v.useEffect(
        () => () => document.removeEventListener("pointerup", d),
        [d]
      ),
      f.jsx(Z0, {
        asChild: !0,
        ...i,
        children: f.jsx(ue.button, {
          "aria-describedby": s.open ? s.contentId : void 0,
          "data-state": s.stateAttribute,
          ...n,
          ref: l,
          onPointerMove: Z(e.onPointerMove, (p) => {
            p.pointerType !== "touch" &&
              !u.current &&
              !o.isPointerInTransitRef.current &&
              (s.onTriggerEnter(), (u.current = !0));
          }),
          onPointerLeave: Z(e.onPointerLeave, () => {
            s.onTriggerLeave(), (u.current = !1);
          }),
          onPointerDown: Z(e.onPointerDown, () => {
            s.open && s.onClose(),
              (c.current = !0),
              document.addEventListener("pointerup", d, { once: !0 });
          }),
          onFocus: Z(e.onFocus, () => {
            c.current || s.onOpen();
          }),
          onBlur: Z(e.onBlur, s.onClose),
          onClick: Z(e.onClick, s.onClose),
        }),
      })
    );
  });
DC.displayName = Ud;
var $C = "TooltipPortal",
  [VO, MC] = _c($C, { forceMount: void 0 }),
  To = "TooltipContent",
  iw = v.forwardRef((e, t) => {
    const r = MC(To, e.__scopeTooltip),
      { forceMount: n = r.forceMount, side: s = "top", ...o } = e,
      i = Ec(To, e.__scopeTooltip);
    return f.jsx(gc, {
      present: n || i.open,
      children: i.disableHoverableContent
        ? f.jsx(aw, { side: s, ...o, ref: t })
        : f.jsx(UC, { side: s, ...o, ref: t }),
    });
  }),
  UC = v.forwardRef((e, t) => {
    const r = Ec(To, e.__scopeTooltip),
      n = nw(To, e.__scopeTooltip),
      s = v.useRef(null),
      o = Ne(t, s),
      [i, a] = v.useState(null),
      { trigger: l, onClose: c } = r,
      u = s.current,
      { onPointerInTransitChange: d } = n,
      p = v.useCallback(() => {
        a(null), d(!1);
      }, [d]),
      h = v.useCallback(
        (x, m) => {
          const y = x.currentTarget,
            w = { x: x.clientX, y: x.clientY },
            g = WC(w, y.getBoundingClientRect()),
            b = VC(w, g),
            S = KC(m.getBoundingClientRect()),
            _ = GC([...b, ...S]);
          a(_), d(!0);
        },
        [d]
      );
    return (
      v.useEffect(() => () => p(), [p]),
      v.useEffect(() => {
        if (l && u) {
          const x = (y) => h(y, u),
            m = (y) => h(y, l);
          return (
            l.addEventListener("pointerleave", x),
            u.addEventListener("pointerleave", m),
            () => {
              l.removeEventListener("pointerleave", x),
                u.removeEventListener("pointerleave", m);
            }
          );
        }
      }, [l, u, h, p]),
      v.useEffect(() => {
        if (i) {
          const x = (m) => {
            const y = m.target,
              w = { x: m.clientX, y: m.clientY },
              g =
                (l == null ? void 0 : l.contains(y)) ||
                (u == null ? void 0 : u.contains(y)),
              b = !qC(w, i);
            g ? p() : b && (p(), c());
          };
          return (
            document.addEventListener("pointermove", x),
            () => document.removeEventListener("pointermove", x)
          );
        }
      }, [l, u, i, c, p]),
      f.jsx(aw, { ...e, ref: o })
    );
  }),
  [FC, BC] = _c(ow, { isInside: !1 }),
  zC = Z_("TooltipContent"),
  aw = v.forwardRef((e, t) => {
    const {
        __scopeTooltip: r,
        children: n,
        "aria-label": s,
        onEscapeKeyDown: o,
        onPointerDownOutside: i,
        ...a
      } = e,
      l = Ec(To, r),
      c = xf(r),
      { onClose: u } = l;
    return (
      v.useEffect(
        () => (
          document.addEventListener(bm, u),
          () => document.removeEventListener(bm, u)
        ),
        [u]
      ),
      v.useEffect(() => {
        if (l.trigger) {
          const d = (p) => {
            const h = p.target;
            h != null && h.contains(l.trigger) && u();
          };
          return (
            window.addEventListener("scroll", d, { capture: !0 }),
            () => window.removeEventListener("scroll", d, { capture: !0 })
          );
        }
      }, [l.trigger, u]),
      f.jsx(mc, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: o,
        onPointerDownOutside: i,
        onFocusOutside: (d) => d.preventDefault(),
        onDismiss: u,
        children: f.jsxs(ew, {
          "data-state": l.stateAttribute,
          ...c,
          ...a,
          ref: t,
          style: {
            ...a.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            f.jsx(zC, { children: n }),
            f.jsx(FC, {
              scope: r,
              isInside: !0,
              children: f.jsx(x1, {
                id: l.contentId,
                role: "tooltip",
                children: s || n,
              }),
            }),
          ],
        }),
      })
    );
  });
iw.displayName = To;
var lw = "TooltipArrow",
  HC = v.forwardRef((e, t) => {
    const { __scopeTooltip: r, ...n } = e,
      s = xf(r);
    return BC(lw, r).isInside ? null : f.jsx(tw, { ...s, ...n, ref: t });
  });
HC.displayName = lw;
function WC(e, t) {
  const r = Math.abs(t.top - e.y),
    n = Math.abs(t.bottom - e.y),
    s = Math.abs(t.right - e.x),
    o = Math.abs(t.left - e.x);
  switch (Math.min(r, n, s, o)) {
    case o:
      return "left";
    case s:
      return "right";
    case r:
      return "top";
    case n:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function VC(e, t, r = 5) {
  const n = [];
  switch (t) {
    case "top":
      n.push({ x: e.x - r, y: e.y + r }, { x: e.x + r, y: e.y + r });
      break;
    case "bottom":
      n.push({ x: e.x - r, y: e.y - r }, { x: e.x + r, y: e.y - r });
      break;
    case "left":
      n.push({ x: e.x + r, y: e.y - r }, { x: e.x + r, y: e.y + r });
      break;
    case "right":
      n.push({ x: e.x - r, y: e.y - r }, { x: e.x - r, y: e.y + r });
      break;
  }
  return n;
}
function KC(e) {
  const { top: t, right: r, bottom: n, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: n },
    { x: s, y: n },
  ];
}
function qC(e, t) {
  const { x: r, y: n } = e;
  let s = !1;
  for (let o = 0, i = t.length - 1; o < t.length; i = o++) {
    const a = t[o],
      l = t[i],
      c = a.x,
      u = a.y,
      d = l.x,
      p = l.y;
    u > n != p > n && r < ((d - c) * (n - u)) / (p - u) + c && (s = !s);
  }
  return s;
}
function GC(e) {
  const t = e.slice();
  return (
    t.sort((r, n) =>
      r.x < n.x ? -1 : r.x > n.x ? 1 : r.y < n.y ? -1 : r.y > n.y ? 1 : 0
    ),
    JC(t)
  );
}
function JC(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (; t.length >= 2; ) {
      const o = t[t.length - 1],
        i = t[t.length - 2];
      if ((o.x - i.x) * (s.y - i.y) >= (o.y - i.y) * (s.x - i.x)) t.pop();
      else break;
    }
    t.push(s);
  }
  t.pop();
  const r = [];
  for (let n = e.length - 1; n >= 0; n--) {
    const s = e[n];
    for (; r.length >= 2; ) {
      const o = r[r.length - 1],
        i = r[r.length - 2];
      if ((o.x - i.x) * (s.y - i.y) >= (o.y - i.y) * (s.x - i.x)) r.pop();
      else break;
    }
    r.push(s);
  }
  return (
    r.pop(),
    t.length === 1 && r.length === 1 && t[0].x === r[0].x && t[0].y === r[0].y
      ? t
      : t.concat(r)
  );
}
var QC = sw,
  cw = iw;
const YC = QC,
  XC = v.forwardRef(({ className: e, sideOffset: t = 4, ...r }, n) =>
    f.jsx(cw, {
      ref: n,
      sideOffset: t,
      className: ge(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        e
      ),
      ...r,
    })
  );
XC.displayName = cw.displayName;
var kc = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  Cc = typeof window > "u" || "Deno" in globalThis;
function Zt() {}
function ZC(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function eT(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function tT(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function Fd(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function rT(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function xm(e, t) {
  const {
    type: r = "all",
    exact: n,
    fetchStatus: s,
    predicate: o,
    queryKey: i,
    stale: a,
  } = e;
  if (i) {
    if (n) {
      if (t.queryHash !== Sf(i, t.options)) return !1;
    } else if (!Ki(t.queryKey, i)) return !1;
  }
  if (r !== "all") {
    const l = t.isActive();
    if ((r === "active" && !l) || (r === "inactive" && l)) return !1;
  }
  return !(
    (typeof a == "boolean" && t.isStale() !== a) ||
    (s && s !== t.state.fetchStatus) ||
    (o && !o(t))
  );
}
function Sm(e, t) {
  const { exact: r, status: n, predicate: s, mutationKey: o } = e;
  if (o) {
    if (!t.options.mutationKey) return !1;
    if (r) {
      if (Vi(t.options.mutationKey) !== Vi(o)) return !1;
    } else if (!Ki(t.options.mutationKey, o)) return !1;
  }
  return !((n && t.state.status !== n) || (s && !s(t)));
}
function Sf(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || Vi)(e);
}
function Vi(e) {
  return JSON.stringify(e, (t, r) =>
    Bd(r)
      ? Object.keys(r)
          .sort()
          .reduce((n, s) => ((n[s] = r[s]), n), {})
      : r
  );
}
function Ki(e, t) {
  return e === t
    ? !0
    : typeof e != typeof t
    ? !1
    : e && t && typeof e == "object" && typeof t == "object"
    ? Object.keys(t).every((r) => Ki(e[r], t[r]))
    : !1;
}
function uw(e, t) {
  if (e === t) return e;
  const r = _m(e) && _m(t);
  if (r || (Bd(e) && Bd(t))) {
    const n = r ? e : Object.keys(e),
      s = n.length,
      o = r ? t : Object.keys(t),
      i = o.length,
      a = r ? [] : {},
      l = new Set(n);
    let c = 0;
    for (let u = 0; u < i; u++) {
      const d = r ? u : o[u];
      ((!r && l.has(d)) || r) && e[d] === void 0 && t[d] === void 0
        ? ((a[d] = void 0), c++)
        : ((a[d] = uw(e[d], t[d])), a[d] === e[d] && e[d] !== void 0 && c++);
    }
    return s === i && c === s ? e : a;
  }
  return t;
}
function _m(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Bd(e) {
  if (!Em(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const r = t.prototype;
  return !(
    !Em(r) ||
    !r.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Em(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function nT(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function sT(e, t, r) {
  return typeof r.structuralSharing == "function"
    ? r.structuralSharing(e, t)
    : r.structuralSharing !== !1
    ? uw(e, t)
    : t;
}
function oT(e, t, r = 0) {
  const n = [...e, t];
  return r && n.length > r ? n.slice(1) : n;
}
function iT(e, t, r = 0) {
  const n = [t, ...e];
  return r && n.length > r ? n.slice(0, -1) : n;
}
var _f = Symbol();
function dw(e, t) {
  return !e.queryFn && t != null && t.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === _f
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
var ts,
  vn,
  uo,
  xg,
  aT =
    ((xg = class extends kc {
      constructor() {
        super();
        he(this, ts);
        he(this, vn);
        he(this, uo);
        te(this, uo, (t) => {
          if (!Cc && window.addEventListener) {
            const r = () => t();
            return (
              window.addEventListener("visibilitychange", r, !1),
              () => {
                window.removeEventListener("visibilitychange", r);
              }
            );
          }
        });
      }
      onSubscribe() {
        A(this, vn) || this.setEventListener(A(this, uo));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = A(this, vn)) == null || t.call(this), te(this, vn, void 0));
      }
      setEventListener(t) {
        var r;
        te(this, uo, t),
          (r = A(this, vn)) == null || r.call(this),
          te(
            this,
            vn,
            t((n) => {
              typeof n == "boolean" ? this.setFocused(n) : this.onFocus();
            })
          );
      }
      setFocused(t) {
        A(this, ts) !== t && (te(this, ts, t), this.onFocus());
      }
      onFocus() {
        const t = this.isFocused();
        this.listeners.forEach((r) => {
          r(t);
        });
      }
      isFocused() {
        var t;
        return typeof A(this, ts) == "boolean"
          ? A(this, ts)
          : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !==
              "hidden";
      }
    }),
    (ts = new WeakMap()),
    (vn = new WeakMap()),
    (uo = new WeakMap()),
    xg),
  hw = new aT(),
  ho,
  yn,
  fo,
  Sg,
  lT =
    ((Sg = class extends kc {
      constructor() {
        super();
        he(this, ho, !0);
        he(this, yn);
        he(this, fo);
        te(this, fo, (t) => {
          if (!Cc && window.addEventListener) {
            const r = () => t(!0),
              n = () => t(!1);
            return (
              window.addEventListener("online", r, !1),
              window.addEventListener("offline", n, !1),
              () => {
                window.removeEventListener("online", r),
                  window.removeEventListener("offline", n);
              }
            );
          }
        });
      }
      onSubscribe() {
        A(this, yn) || this.setEventListener(A(this, fo));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = A(this, yn)) == null || t.call(this), te(this, yn, void 0));
      }
      setEventListener(t) {
        var r;
        te(this, fo, t),
          (r = A(this, yn)) == null || r.call(this),
          te(this, yn, t(this.setOnline.bind(this)));
      }
      setOnline(t) {
        A(this, ho) !== t &&
          (te(this, ho, t),
          this.listeners.forEach((n) => {
            n(t);
          }));
      }
      isOnline() {
        return A(this, ho);
      }
    }),
    (ho = new WeakMap()),
    (yn = new WeakMap()),
    (fo = new WeakMap()),
    Sg),
  Kl = new lT();
function cT() {
  let e, t;
  const r = new Promise((s, o) => {
    (e = s), (t = o);
  });
  (r.status = "pending"), r.catch(() => {});
  function n(s) {
    Object.assign(r, s), delete r.resolve, delete r.reject;
  }
  return (
    (r.resolve = (s) => {
      n({ status: "fulfilled", value: s }), e(s);
    }),
    (r.reject = (s) => {
      n({ status: "rejected", reason: s }), t(s);
    }),
    r
  );
}
function uT(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function fw(e) {
  return (e ?? "online") === "online" ? Kl.isOnline() : !0;
}
var pw = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e == null ? void 0 : e.revert),
      (this.silent = e == null ? void 0 : e.silent);
  }
};
function xu(e) {
  return e instanceof pw;
}
function mw(e) {
  let t = !1,
    r = 0,
    n = !1,
    s;
  const o = cT(),
    i = (m) => {
      var y;
      n || (p(new pw(m)), (y = e.abort) == null || y.call(e));
    },
    a = () => {
      t = !0;
    },
    l = () => {
      t = !1;
    },
    c = () =>
      hw.isFocused() &&
      (e.networkMode === "always" || Kl.isOnline()) &&
      e.canRun(),
    u = () => fw(e.networkMode) && e.canRun(),
    d = (m) => {
      var y;
      n ||
        ((n = !0),
        (y = e.onSuccess) == null || y.call(e, m),
        s == null || s(),
        o.resolve(m));
    },
    p = (m) => {
      var y;
      n ||
        ((n = !0),
        (y = e.onError) == null || y.call(e, m),
        s == null || s(),
        o.reject(m));
    },
    h = () =>
      new Promise((m) => {
        var y;
        (s = (w) => {
          (n || c()) && m(w);
        }),
          (y = e.onPause) == null || y.call(e);
      }).then(() => {
        var m;
        (s = void 0), n || (m = e.onContinue) == null || m.call(e);
      }),
    x = () => {
      if (n) return;
      let m;
      const y = r === 0 ? e.initialPromise : void 0;
      try {
        m = y ?? e.fn();
      } catch (w) {
        m = Promise.reject(w);
      }
      Promise.resolve(m)
        .then(d)
        .catch((w) => {
          var k;
          if (n) return;
          const g = e.retry ?? (Cc ? 0 : 3),
            b = e.retryDelay ?? uT,
            S = typeof b == "function" ? b(r, w) : b,
            _ =
              g === !0 ||
              (typeof g == "number" && r < g) ||
              (typeof g == "function" && g(r, w));
          if (t || !_) {
            p(w);
            return;
          }
          r++,
            (k = e.onFail) == null || k.call(e, r, w),
            nT(S)
              .then(() => (c() ? void 0 : h()))
              .then(() => {
                t ? p(w) : x();
              });
        });
    };
  return {
    promise: o,
    cancel: i,
    continue: () => (s == null || s(), o),
    cancelRetry: a,
    continueRetry: l,
    canStart: u,
    start: () => (u() ? x() : h().then(x), o),
  };
}
var dT = (e) => setTimeout(e, 0);
function hT() {
  let e = [],
    t = 0,
    r = (a) => {
      a();
    },
    n = (a) => {
      a();
    },
    s = dT;
  const o = (a) => {
      t
        ? e.push(a)
        : s(() => {
            r(a);
          });
    },
    i = () => {
      const a = e;
      (e = []),
        a.length &&
          s(() => {
            n(() => {
              a.forEach((l) => {
                r(l);
              });
            });
          });
    };
  return {
    batch: (a) => {
      let l;
      t++;
      try {
        l = a();
      } finally {
        t--, t || i();
      }
      return l;
    },
    batchCalls:
      (a) =>
      (...l) => {
        o(() => {
          a(...l);
        });
      },
    schedule: o,
    setNotifyFunction: (a) => {
      r = a;
    },
    setBatchNotifyFunction: (a) => {
      n = a;
    },
    setScheduler: (a) => {
      s = a;
    },
  };
}
var ut = hT(),
  rs,
  _g,
  gw =
    ((_g = class {
      constructor() {
        he(this, rs);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        this.clearGcTimeout(),
          eT(this.gcTime) &&
            te(
              this,
              rs,
              setTimeout(() => {
                this.optionalRemove();
              }, this.gcTime)
            );
      }
      updateGcTime(e) {
        this.gcTime = Math.max(
          this.gcTime || 0,
          e ?? (Cc ? 1 / 0 : 5 * 60 * 1e3)
        );
      }
      clearGcTimeout() {
        A(this, rs) && (clearTimeout(A(this, rs)), te(this, rs, void 0));
      }
    }),
    (rs = new WeakMap()),
    _g),
  po,
  ns,
  Mt,
  ss,
  et,
  ra,
  os,
  tr,
  Mr,
  Eg,
  fT =
    ((Eg = class extends gw {
      constructor(t) {
        super();
        he(this, tr);
        he(this, po);
        he(this, ns);
        he(this, Mt);
        he(this, ss);
        he(this, et);
        he(this, ra);
        he(this, os);
        te(this, os, !1),
          te(this, ra, t.defaultOptions),
          this.setOptions(t.options),
          (this.observers = []),
          te(this, ss, t.client),
          te(this, Mt, A(this, ss).getQueryCache()),
          (this.queryKey = t.queryKey),
          (this.queryHash = t.queryHash),
          te(this, po, mT(this.options)),
          (this.state = t.state ?? A(this, po)),
          this.scheduleGc();
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var t;
        return (t = A(this, et)) == null ? void 0 : t.promise;
      }
      setOptions(t) {
        (this.options = { ...A(this, ra), ...t }),
          this.updateGcTime(this.options.gcTime);
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          A(this, Mt).remove(this);
      }
      setData(t, r) {
        const n = sT(this.state.data, t, this.options);
        return (
          Ye(this, tr, Mr).call(this, {
            data: n,
            type: "success",
            dataUpdatedAt: r == null ? void 0 : r.updatedAt,
            manual: r == null ? void 0 : r.manual,
          }),
          n
        );
      }
      setState(t, r) {
        Ye(this, tr, Mr).call(this, {
          type: "setState",
          state: t,
          setStateOptions: r,
        });
      }
      cancel(t) {
        var n, s;
        const r = (n = A(this, et)) == null ? void 0 : n.promise;
        return (
          (s = A(this, et)) == null || s.cancel(t),
          r ? r.then(Zt).catch(Zt) : Promise.resolve()
        );
      }
      destroy() {
        super.destroy(), this.cancel({ silent: !0 });
      }
      reset() {
        this.destroy(), this.setState(A(this, po));
      }
      isActive() {
        return this.observers.some((t) => rT(t.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === _f ||
              this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStatic() {
        return this.getObserversCount() > 0
          ? this.observers.some(
              (t) => Fd(t.options.staleTime, this) === "static"
            )
          : !1;
      }
      isStale() {
        return this.getObserversCount() > 0
          ? this.observers.some((t) => t.getCurrentResult().isStale)
          : this.state.data === void 0 || this.state.isInvalidated;
      }
      isStaleByTime(t = 0) {
        return this.state.data === void 0
          ? !0
          : t === "static"
          ? !1
          : this.state.isInvalidated
          ? !0
          : !tT(this.state.dataUpdatedAt, t);
      }
      onFocus() {
        var r;
        const t = this.observers.find((n) => n.shouldFetchOnWindowFocus());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (r = A(this, et)) == null || r.continue();
      }
      onOnline() {
        var r;
        const t = this.observers.find((n) => n.shouldFetchOnReconnect());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (r = A(this, et)) == null || r.continue();
      }
      addObserver(t) {
        this.observers.includes(t) ||
          (this.observers.push(t),
          this.clearGcTimeout(),
          A(this, Mt).notify({
            type: "observerAdded",
            query: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        this.observers.includes(t) &&
          ((this.observers = this.observers.filter((r) => r !== t)),
          this.observers.length ||
            (A(this, et) &&
              (A(this, os)
                ? A(this, et).cancel({ revert: !0 })
                : A(this, et).cancelRetry()),
            this.scheduleGc()),
          A(this, Mt).notify({
            type: "observerRemoved",
            query: this,
            observer: t,
          }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          Ye(this, tr, Mr).call(this, { type: "invalidate" });
      }
      fetch(t, r) {
        var c, u, d;
        if (this.state.fetchStatus !== "idle") {
          if (this.state.data !== void 0 && r != null && r.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (A(this, et))
            return A(this, et).continueRetry(), A(this, et).promise;
        }
        if ((t && this.setOptions(t), !this.options.queryFn)) {
          const p = this.observers.find((h) => h.options.queryFn);
          p && this.setOptions(p.options);
        }
        const n = new AbortController(),
          s = (p) => {
            Object.defineProperty(p, "signal", {
              enumerable: !0,
              get: () => (te(this, os, !0), n.signal),
            });
          },
          o = () => {
            const p = dw(this.options, r),
              x = (() => {
                const m = {
                  client: A(this, ss),
                  queryKey: this.queryKey,
                  meta: this.meta,
                };
                return s(m), m;
              })();
            return (
              te(this, os, !1),
              this.options.persister ? this.options.persister(p, x, this) : p(x)
            );
          },
          a = (() => {
            const p = {
              fetchOptions: r,
              options: this.options,
              queryKey: this.queryKey,
              client: A(this, ss),
              state: this.state,
              fetchFn: o,
            };
            return s(p), p;
          })();
        (c = this.options.behavior) == null || c.onFetch(a, this),
          te(this, ns, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
              ((u = a.fetchOptions) == null ? void 0 : u.meta)) &&
            Ye(this, tr, Mr).call(this, {
              type: "fetch",
              meta: (d = a.fetchOptions) == null ? void 0 : d.meta,
            });
        const l = (p) => {
          var h, x, m, y;
          (xu(p) && p.silent) ||
            Ye(this, tr, Mr).call(this, { type: "error", error: p }),
            xu(p) ||
              ((x = (h = A(this, Mt).config).onError) == null ||
                x.call(h, p, this),
              (y = (m = A(this, Mt).config).onSettled) == null ||
                y.call(m, this.state.data, p, this)),
            this.scheduleGc();
        };
        return (
          te(
            this,
            et,
            mw({
              initialPromise: r == null ? void 0 : r.initialPromise,
              fn: a.fetchFn,
              abort: n.abort.bind(n),
              onSuccess: (p) => {
                var h, x, m, y;
                if (p === void 0) {
                  l(new Error(`${this.queryHash} data is undefined`));
                  return;
                }
                try {
                  this.setData(p);
                } catch (w) {
                  l(w);
                  return;
                }
                (x = (h = A(this, Mt).config).onSuccess) == null ||
                  x.call(h, p, this),
                  (y = (m = A(this, Mt).config).onSettled) == null ||
                    y.call(m, p, this.state.error, this),
                  this.scheduleGc();
              },
              onError: l,
              onFail: (p, h) => {
                Ye(this, tr, Mr).call(this, {
                  type: "failed",
                  failureCount: p,
                  error: h,
                });
              },
              onPause: () => {
                Ye(this, tr, Mr).call(this, { type: "pause" });
              },
              onContinue: () => {
                Ye(this, tr, Mr).call(this, { type: "continue" });
              },
              retry: a.options.retry,
              retryDelay: a.options.retryDelay,
              networkMode: a.options.networkMode,
              canRun: () => !0,
            })
          ),
          A(this, et).start()
        );
      }
    }),
    (po = new WeakMap()),
    (ns = new WeakMap()),
    (Mt = new WeakMap()),
    (ss = new WeakMap()),
    (et = new WeakMap()),
    (ra = new WeakMap()),
    (os = new WeakMap()),
    (tr = new WeakSet()),
    (Mr = function (t) {
      const r = (n) => {
        switch (t.type) {
          case "failed":
            return {
              ...n,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error,
            };
          case "pause":
            return { ...n, fetchStatus: "paused" };
          case "continue":
            return { ...n, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...n,
              ...pT(n.data, this.options),
              fetchMeta: t.meta ?? null,
            };
          case "success":
            return (
              te(this, ns, void 0),
              {
                ...n,
                data: t.data,
                dataUpdateCount: n.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...(!t.manual && {
                  fetchStatus: "idle",
                  fetchFailureCount: 0,
                  fetchFailureReason: null,
                }),
              }
            );
          case "error":
            const s = t.error;
            return xu(s) && s.revert && A(this, ns)
              ? { ...A(this, ns), fetchStatus: "idle" }
              : {
                  ...n,
                  error: s,
                  errorUpdateCount: n.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: n.fetchFailureCount + 1,
                  fetchFailureReason: s,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...n, isInvalidated: !0 };
          case "setState":
            return { ...n, ...t.state };
        }
      };
      (this.state = r(this.state)),
        ut.batch(() => {
          this.observers.forEach((n) => {
            n.onQueryUpdate();
          }),
            A(this, Mt).notify({ query: this, type: "updated", action: t });
        });
    }),
    Eg);
function pT(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: fw(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function mT(e) {
  const t =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    r = t !== void 0,
    n = r
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: r ? n ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: r ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var br,
  kg,
  gT =
    ((kg = class extends kc {
      constructor(t = {}) {
        super();
        he(this, br);
        (this.config = t), te(this, br, new Map());
      }
      build(t, r, n) {
        const s = r.queryKey,
          o = r.queryHash ?? Sf(s, r);
        let i = this.get(o);
        return (
          i ||
            ((i = new fT({
              client: t,
              queryKey: s,
              queryHash: o,
              options: t.defaultQueryOptions(r),
              state: n,
              defaultOptions: t.getQueryDefaults(s),
            })),
            this.add(i)),
          i
        );
      }
      add(t) {
        A(this, br).has(t.queryHash) ||
          (A(this, br).set(t.queryHash, t),
          this.notify({ type: "added", query: t }));
      }
      remove(t) {
        const r = A(this, br).get(t.queryHash);
        r &&
          (t.destroy(),
          r === t && A(this, br).delete(t.queryHash),
          this.notify({ type: "removed", query: t }));
      }
      clear() {
        ut.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      get(t) {
        return A(this, br).get(t);
      }
      getAll() {
        return [...A(this, br).values()];
      }
      find(t) {
        const r = { exact: !0, ...t };
        return this.getAll().find((n) => xm(r, n));
      }
      findAll(t = {}) {
        const r = this.getAll();
        return Object.keys(t).length > 0 ? r.filter((n) => xm(t, n)) : r;
      }
      notify(t) {
        ut.batch(() => {
          this.listeners.forEach((r) => {
            r(t);
          });
        });
      }
      onFocus() {
        ut.batch(() => {
          this.getAll().forEach((t) => {
            t.onFocus();
          });
        });
      }
      onOnline() {
        ut.batch(() => {
          this.getAll().forEach((t) => {
            t.onOnline();
          });
        });
      }
    }),
    (br = new WeakMap()),
    kg),
  xr,
  at,
  is,
  Sr,
  cn,
  Cg,
  vT =
    ((Cg = class extends gw {
      constructor(t) {
        super();
        he(this, Sr);
        he(this, xr);
        he(this, at);
        he(this, is);
        (this.mutationId = t.mutationId),
          te(this, at, t.mutationCache),
          te(this, xr, []),
          (this.state = t.state || yT()),
          this.setOptions(t.options),
          this.scheduleGc();
      }
      setOptions(t) {
        (this.options = t), this.updateGcTime(this.options.gcTime);
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(t) {
        A(this, xr).includes(t) ||
          (A(this, xr).push(t),
          this.clearGcTimeout(),
          A(this, at).notify({
            type: "observerAdded",
            mutation: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        te(
          this,
          xr,
          A(this, xr).filter((r) => r !== t)
        ),
          this.scheduleGc(),
          A(this, at).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t,
          });
      }
      optionalRemove() {
        A(this, xr).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : A(this, at).remove(this));
      }
      continue() {
        var t;
        return (
          ((t = A(this, is)) == null ? void 0 : t.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(t) {
        var o, i, a, l, c, u, d, p, h, x, m, y, w, g, b, S, _, k, E, C;
        const r = () => {
          Ye(this, Sr, cn).call(this, { type: "continue" });
        };
        te(
          this,
          is,
          mw({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(t)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (N, j) => {
              Ye(this, Sr, cn).call(this, {
                type: "failed",
                failureCount: N,
                error: j,
              });
            },
            onPause: () => {
              Ye(this, Sr, cn).call(this, { type: "pause" });
            },
            onContinue: r,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => A(this, at).canRun(this),
          })
        );
        const n = this.state.status === "pending",
          s = !A(this, is).canStart();
        try {
          if (n) r();
          else {
            Ye(this, Sr, cn).call(this, {
              type: "pending",
              variables: t,
              isPaused: s,
            }),
              await ((i = (o = A(this, at).config).onMutate) == null
                ? void 0
                : i.call(o, t, this));
            const j = await ((l = (a = this.options).onMutate) == null
              ? void 0
              : l.call(a, t));
            j !== this.state.context &&
              Ye(this, Sr, cn).call(this, {
                type: "pending",
                context: j,
                variables: t,
                isPaused: s,
              });
          }
          const N = await A(this, is).start();
          return (
            await ((u = (c = A(this, at).config).onSuccess) == null
              ? void 0
              : u.call(c, N, t, this.state.context, this)),
            await ((p = (d = this.options).onSuccess) == null
              ? void 0
              : p.call(d, N, t, this.state.context)),
            await ((x = (h = A(this, at).config).onSettled) == null
              ? void 0
              : x.call(
                  h,
                  N,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                )),
            await ((y = (m = this.options).onSettled) == null
              ? void 0
              : y.call(m, N, null, t, this.state.context)),
            Ye(this, Sr, cn).call(this, { type: "success", data: N }),
            N
          );
        } catch (N) {
          try {
            throw (
              (await ((g = (w = A(this, at).config).onError) == null
                ? void 0
                : g.call(w, N, t, this.state.context, this)),
              await ((S = (b = this.options).onError) == null
                ? void 0
                : S.call(b, N, t, this.state.context)),
              await ((k = (_ = A(this, at).config).onSettled) == null
                ? void 0
                : k.call(
                    _,
                    void 0,
                    N,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
              await ((C = (E = this.options).onSettled) == null
                ? void 0
                : C.call(E, void 0, N, t, this.state.context)),
              N)
            );
          } finally {
            Ye(this, Sr, cn).call(this, { type: "error", error: N });
          }
        } finally {
          A(this, at).runNext(this);
        }
      }
    }),
    (xr = new WeakMap()),
    (at = new WeakMap()),
    (is = new WeakMap()),
    (Sr = new WeakSet()),
    (cn = function (t) {
      const r = (n) => {
        switch (t.type) {
          case "failed":
            return {
              ...n,
              failureCount: t.failureCount,
              failureReason: t.error,
            };
          case "pause":
            return { ...n, isPaused: !0 };
          case "continue":
            return { ...n, isPaused: !1 };
          case "pending":
            return {
              ...n,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...n,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...n,
              data: void 0,
              error: t.error,
              failureCount: n.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      (this.state = r(this.state)),
        ut.batch(() => {
          A(this, xr).forEach((n) => {
            n.onMutationUpdate(t);
          }),
            A(this, at).notify({ mutation: this, type: "updated", action: t });
        });
    }),
    Cg);
function yT() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var Hr,
  rr,
  na,
  Tg,
  wT =
    ((Tg = class extends kc {
      constructor(t = {}) {
        super();
        he(this, Hr);
        he(this, rr);
        he(this, na);
        (this.config = t),
          te(this, Hr, new Set()),
          te(this, rr, new Map()),
          te(this, na, 0);
      }
      build(t, r, n) {
        const s = new vT({
          mutationCache: this,
          mutationId: ++va(this, na)._,
          options: t.defaultMutationOptions(r),
          state: n,
        });
        return this.add(s), s;
      }
      add(t) {
        A(this, Hr).add(t);
        const r = Ua(t);
        if (typeof r == "string") {
          const n = A(this, rr).get(r);
          n ? n.push(t) : A(this, rr).set(r, [t]);
        }
        this.notify({ type: "added", mutation: t });
      }
      remove(t) {
        if (A(this, Hr).delete(t)) {
          const r = Ua(t);
          if (typeof r == "string") {
            const n = A(this, rr).get(r);
            if (n)
              if (n.length > 1) {
                const s = n.indexOf(t);
                s !== -1 && n.splice(s, 1);
              } else n[0] === t && A(this, rr).delete(r);
          }
        }
        this.notify({ type: "removed", mutation: t });
      }
      canRun(t) {
        const r = Ua(t);
        if (typeof r == "string") {
          const n = A(this, rr).get(r),
            s =
              n == null ? void 0 : n.find((o) => o.state.status === "pending");
          return !s || s === t;
        } else return !0;
      }
      runNext(t) {
        var n;
        const r = Ua(t);
        if (typeof r == "string") {
          const s =
            (n = A(this, rr).get(r)) == null
              ? void 0
              : n.find((o) => o !== t && o.state.isPaused);
          return (s == null ? void 0 : s.continue()) ?? Promise.resolve();
        } else return Promise.resolve();
      }
      clear() {
        ut.batch(() => {
          A(this, Hr).forEach((t) => {
            this.notify({ type: "removed", mutation: t });
          }),
            A(this, Hr).clear(),
            A(this, rr).clear();
        });
      }
      getAll() {
        return Array.from(A(this, Hr));
      }
      find(t) {
        const r = { exact: !0, ...t };
        return this.getAll().find((n) => Sm(r, n));
      }
      findAll(t = {}) {
        return this.getAll().filter((r) => Sm(t, r));
      }
      notify(t) {
        ut.batch(() => {
          this.listeners.forEach((r) => {
            r(t);
          });
        });
      }
      resumePausedMutations() {
        const t = this.getAll().filter((r) => r.state.isPaused);
        return ut.batch(() =>
          Promise.all(t.map((r) => r.continue().catch(Zt)))
        );
      }
    }),
    (Hr = new WeakMap()),
    (rr = new WeakMap()),
    (na = new WeakMap()),
    Tg);
function Ua(e) {
  var t;
  return (t = e.options.scope) == null ? void 0 : t.id;
}
function km(e) {
  return {
    onFetch: (t, r) => {
      var u, d, p, h, x;
      const n = t.options,
        s =
          (p =
            (d = (u = t.fetchOptions) == null ? void 0 : u.meta) == null
              ? void 0
              : d.fetchMore) == null
            ? void 0
            : p.direction,
        o = ((h = t.state.data) == null ? void 0 : h.pages) || [],
        i = ((x = t.state.data) == null ? void 0 : x.pageParams) || [];
      let a = { pages: [], pageParams: [] },
        l = 0;
      const c = async () => {
        let m = !1;
        const y = (b) => {
            Object.defineProperty(b, "signal", {
              enumerable: !0,
              get: () => (
                t.signal.aborted
                  ? (m = !0)
                  : t.signal.addEventListener("abort", () => {
                      m = !0;
                    }),
                t.signal
              ),
            });
          },
          w = dw(t.options, t.fetchOptions),
          g = async (b, S, _) => {
            if (m) return Promise.reject();
            if (S == null && b.pages.length) return Promise.resolve(b);
            const E = (() => {
                const B = {
                  client: t.client,
                  queryKey: t.queryKey,
                  pageParam: S,
                  direction: _ ? "backward" : "forward",
                  meta: t.options.meta,
                };
                return y(B), B;
              })(),
              C = await w(E),
              { maxPages: N } = t.options,
              j = _ ? iT : oT;
            return {
              pages: j(b.pages, C, N),
              pageParams: j(b.pageParams, S, N),
            };
          };
        if (s && o.length) {
          const b = s === "backward",
            S = b ? bT : Cm,
            _ = { pages: o, pageParams: i },
            k = S(n, _);
          a = await g(_, k, b);
        } else {
          const b = e ?? o.length;
          do {
            const S = l === 0 ? i[0] ?? n.initialPageParam : Cm(n, a);
            if (l > 0 && S == null) break;
            (a = await g(a, S)), l++;
          } while (l < b);
        }
        return a;
      };
      t.options.persister
        ? (t.fetchFn = () => {
            var m, y;
            return (y = (m = t.options).persister) == null
              ? void 0
              : y.call(
                  m,
                  c,
                  {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal,
                  },
                  r
                );
          })
        : (t.fetchFn = c);
    },
  };
}
function Cm(e, { pages: t, pageParams: r }) {
  const n = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[n], t, r[n], r) : void 0;
}
function bT(e, { pages: t, pageParams: r }) {
  var n;
  return t.length > 0
    ? (n = e.getPreviousPageParam) == null
      ? void 0
      : n.call(e, t[0], t, r[0], r)
    : void 0;
}
var je,
  wn,
  bn,
  mo,
  go,
  xn,
  vo,
  yo,
  Rg,
  xT =
    ((Rg = class {
      constructor(e = {}) {
        he(this, je);
        he(this, wn);
        he(this, bn);
        he(this, mo);
        he(this, go);
        he(this, xn);
        he(this, vo);
        he(this, yo);
        te(this, je, e.queryCache || new gT()),
          te(this, wn, e.mutationCache || new wT()),
          te(this, bn, e.defaultOptions || {}),
          te(this, mo, new Map()),
          te(this, go, new Map()),
          te(this, xn, 0);
      }
      mount() {
        va(this, xn)._++,
          A(this, xn) === 1 &&
            (te(
              this,
              vo,
              hw.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), A(this, je).onFocus());
              })
            ),
            te(
              this,
              yo,
              Kl.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), A(this, je).onOnline());
              })
            ));
      }
      unmount() {
        var e, t;
        va(this, xn)._--,
          A(this, xn) === 0 &&
            ((e = A(this, vo)) == null || e.call(this),
            te(this, vo, void 0),
            (t = A(this, yo)) == null || t.call(this),
            te(this, yo, void 0));
      }
      isFetching(e) {
        return A(this, je).findAll({ ...e, fetchStatus: "fetching" }).length;
      }
      isMutating(e) {
        return A(this, wn).findAll({ ...e, status: "pending" }).length;
      }
      getQueryData(e) {
        var r;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (r = A(this, je).get(t.queryHash)) == null
          ? void 0
          : r.state.data;
      }
      ensureQueryData(e) {
        const t = this.defaultQueryOptions(e),
          r = A(this, je).build(this, t),
          n = r.state.data;
        return n === void 0
          ? this.fetchQuery(e)
          : (e.revalidateIfStale &&
              r.isStaleByTime(Fd(t.staleTime, r)) &&
              this.prefetchQuery(t),
            Promise.resolve(n));
      }
      getQueriesData(e) {
        return A(this, je)
          .findAll(e)
          .map(({ queryKey: t, state: r }) => {
            const n = r.data;
            return [t, n];
          });
      }
      setQueryData(e, t, r) {
        const n = this.defaultQueryOptions({ queryKey: e }),
          s = A(this, je).get(n.queryHash),
          o = s == null ? void 0 : s.state.data,
          i = ZC(t, o);
        if (i !== void 0)
          return A(this, je)
            .build(this, n)
            .setData(i, { ...r, manual: !0 });
      }
      setQueriesData(e, t, r) {
        return ut.batch(() =>
          A(this, je)
            .findAll(e)
            .map(({ queryKey: n }) => [n, this.setQueryData(n, t, r)])
        );
      }
      getQueryState(e) {
        var r;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (r = A(this, je).get(t.queryHash)) == null ? void 0 : r.state;
      }
      removeQueries(e) {
        const t = A(this, je);
        ut.batch(() => {
          t.findAll(e).forEach((r) => {
            t.remove(r);
          });
        });
      }
      resetQueries(e, t) {
        const r = A(this, je);
        return ut.batch(
          () => (
            r.findAll(e).forEach((n) => {
              n.reset();
            }),
            this.refetchQueries({ type: "active", ...e }, t)
          )
        );
      }
      cancelQueries(e, t = {}) {
        const r = { revert: !0, ...t },
          n = ut.batch(() =>
            A(this, je)
              .findAll(e)
              .map((s) => s.cancel(r))
          );
        return Promise.all(n).then(Zt).catch(Zt);
      }
      invalidateQueries(e, t = {}) {
        return ut.batch(
          () => (
            A(this, je)
              .findAll(e)
              .forEach((r) => {
                r.invalidate();
              }),
            (e == null ? void 0 : e.refetchType) === "none"
              ? Promise.resolve()
              : this.refetchQueries(
                  {
                    ...e,
                    type:
                      (e == null ? void 0 : e.refetchType) ??
                      (e == null ? void 0 : e.type) ??
                      "active",
                  },
                  t
                )
          )
        );
      }
      refetchQueries(e, t = {}) {
        const r = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
          n = ut.batch(() =>
            A(this, je)
              .findAll(e)
              .filter((s) => !s.isDisabled() && !s.isStatic())
              .map((s) => {
                let o = s.fetch(void 0, r);
                return (
                  r.throwOnError || (o = o.catch(Zt)),
                  s.state.fetchStatus === "paused" ? Promise.resolve() : o
                );
              })
          );
        return Promise.all(n).then(Zt);
      }
      fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const r = A(this, je).build(this, t);
        return r.isStaleByTime(Fd(t.staleTime, r))
          ? r.fetch(t)
          : Promise.resolve(r.state.data);
      }
      prefetchQuery(e) {
        return this.fetchQuery(e).then(Zt).catch(Zt);
      }
      fetchInfiniteQuery(e) {
        return (e.behavior = km(e.pages)), this.fetchQuery(e);
      }
      prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Zt).catch(Zt);
      }
      ensureInfiniteQueryData(e) {
        return (e.behavior = km(e.pages)), this.ensureQueryData(e);
      }
      resumePausedMutations() {
        return Kl.isOnline()
          ? A(this, wn).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return A(this, je);
      }
      getMutationCache() {
        return A(this, wn);
      }
      getDefaultOptions() {
        return A(this, bn);
      }
      setDefaultOptions(e) {
        te(this, bn, e);
      }
      setQueryDefaults(e, t) {
        A(this, mo).set(Vi(e), { queryKey: e, defaultOptions: t });
      }
      getQueryDefaults(e) {
        const t = [...A(this, mo).values()],
          r = {};
        return (
          t.forEach((n) => {
            Ki(e, n.queryKey) && Object.assign(r, n.defaultOptions);
          }),
          r
        );
      }
      setMutationDefaults(e, t) {
        A(this, go).set(Vi(e), { mutationKey: e, defaultOptions: t });
      }
      getMutationDefaults(e) {
        const t = [...A(this, go).values()],
          r = {};
        return (
          t.forEach((n) => {
            Ki(e, n.mutationKey) && Object.assign(r, n.defaultOptions);
          }),
          r
        );
      }
      defaultQueryOptions(e) {
        if (e._defaulted) return e;
        const t = {
          ...A(this, bn).queries,
          ...this.getQueryDefaults(e.queryKey),
          ...e,
          _defaulted: !0,
        };
        return (
          t.queryHash || (t.queryHash = Sf(t.queryKey, t)),
          t.refetchOnReconnect === void 0 &&
            (t.refetchOnReconnect = t.networkMode !== "always"),
          t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
          !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
          t.queryFn === _f && (t.enabled = !1),
          t
        );
      }
      defaultMutationOptions(e) {
        return e != null && e._defaulted
          ? e
          : {
              ...A(this, bn).mutations,
              ...((e == null ? void 0 : e.mutationKey) &&
                this.getMutationDefaults(e.mutationKey)),
              ...e,
              _defaulted: !0,
            };
      }
      clear() {
        A(this, je).clear(), A(this, wn).clear();
      }
    }),
    (je = new WeakMap()),
    (wn = new WeakMap()),
    (bn = new WeakMap()),
    (mo = new WeakMap()),
    (go = new WeakMap()),
    (xn = new WeakMap()),
    (vo = new WeakMap()),
    (yo = new WeakMap()),
    Rg),
  ST = v.createContext(void 0),
  _T = ({ client: e, children: t }) => (
    v.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    f.jsx(ST.Provider, { value: e, children: t })
  );
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function qi() {
  return (
    (qi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    qi.apply(this, arguments)
  );
}
var En;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(En || (En = {}));
const Tm = "popstate";
function ET(e) {
  e === void 0 && (e = {});
  function t(n, s) {
    let { pathname: o, search: i, hash: a } = n.location;
    return zd(
      "",
      { pathname: o, search: i, hash: a },
      (s.state && s.state.usr) || null,
      (s.state && s.state.key) || "default"
    );
  }
  function r(n, s) {
    return typeof s == "string" ? s : yw(s);
  }
  return CT(t, r, null, e);
}
function Fe(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function vw(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function kT() {
  return Math.random().toString(36).substr(2, 8);
}
function Rm(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function zd(e, t, r, n) {
  return (
    r === void 0 && (r = null),
    qi(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? Io(t) : t,
      { state: r, key: (t && t.key) || n || kT() }
    )
  );
}
function yw(e) {
  let { pathname: t = "/", search: r = "", hash: n = "" } = e;
  return (
    r && r !== "?" && (t += r.charAt(0) === "?" ? r : "?" + r),
    n && n !== "#" && (t += n.charAt(0) === "#" ? n : "#" + n),
    t
  );
}
function Io(e) {
  let t = {};
  if (e) {
    let r = e.indexOf("#");
    r >= 0 && ((t.hash = e.substr(r)), (e = e.substr(0, r)));
    let n = e.indexOf("?");
    n >= 0 && ((t.search = e.substr(n)), (e = e.substr(0, n))),
      e && (t.pathname = e);
  }
  return t;
}
function CT(e, t, r, n) {
  n === void 0 && (n = {});
  let { window: s = document.defaultView, v5Compat: o = !1 } = n,
    i = s.history,
    a = En.Pop,
    l = null,
    c = u();
  c == null && ((c = 0), i.replaceState(qi({}, i.state, { idx: c }), ""));
  function u() {
    return (i.state || { idx: null }).idx;
  }
  function d() {
    a = En.Pop;
    let y = u(),
      w = y == null ? null : y - c;
    (c = y), l && l({ action: a, location: m.location, delta: w });
  }
  function p(y, w) {
    a = En.Push;
    let g = zd(m.location, y, w);
    c = u() + 1;
    let b = Rm(g, c),
      S = m.createHref(g);
    try {
      i.pushState(b, "", S);
    } catch (_) {
      if (_ instanceof DOMException && _.name === "DataCloneError") throw _;
      s.location.assign(S);
    }
    o && l && l({ action: a, location: m.location, delta: 1 });
  }
  function h(y, w) {
    a = En.Replace;
    let g = zd(m.location, y, w);
    c = u();
    let b = Rm(g, c),
      S = m.createHref(g);
    i.replaceState(b, "", S),
      o && l && l({ action: a, location: m.location, delta: 0 });
  }
  function x(y) {
    let w = s.location.origin !== "null" ? s.location.origin : s.location.href,
      g = typeof y == "string" ? y : yw(y);
    return (
      (g = g.replace(/ $/, "%20")),
      Fe(
        w,
        "No window.location.(origin|href) available to create URL for href: " +
          g
      ),
      new URL(g, w)
    );
  }
  let m = {
    get action() {
      return a;
    },
    get location() {
      return e(s, i);
    },
    listen(y) {
      if (l) throw new Error("A history only accepts one active listener");
      return (
        s.addEventListener(Tm, d),
        (l = y),
        () => {
          s.removeEventListener(Tm, d), (l = null);
        }
      );
    },
    createHref(y) {
      return t(s, y);
    },
    createURL: x,
    encodeLocation(y) {
      let w = x(y);
      return { pathname: w.pathname, search: w.search, hash: w.hash };
    },
    push: p,
    replace: h,
    go(y) {
      return i.go(y);
    },
  };
  return m;
}
var Pm;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(Pm || (Pm = {}));
function TT(e, t, r) {
  return r === void 0 && (r = "/"), RT(e, t, r, !1);
}
function RT(e, t, r, n) {
  let s = typeof t == "string" ? Io(t) : t,
    o = xw(s.pathname || "/", r);
  if (o == null) return null;
  let i = ww(e);
  PT(i);
  let a = null;
  for (let l = 0; a == null && l < i.length; ++l) {
    let c = FT(o);
    a = MT(i[l], c, n);
  }
  return a;
}
function ww(e, t, r, n) {
  t === void 0 && (t = []), r === void 0 && (r = []), n === void 0 && (n = "");
  let s = (o, i, a) => {
    let l = {
      relativePath: a === void 0 ? o.path || "" : a,
      caseSensitive: o.caseSensitive === !0,
      childrenIndex: i,
      route: o,
    };
    l.relativePath.startsWith("/") &&
      (Fe(
        l.relativePath.startsWith(n),
        'Absolute route path "' +
          l.relativePath +
          '" nested under path ' +
          ('"' + n + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (l.relativePath = l.relativePath.slice(n.length)));
    let c = cs([n, l.relativePath]),
      u = r.concat(l);
    o.children &&
      o.children.length > 0 &&
      (Fe(
        o.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + c + '".')
      ),
      ww(o.children, t, u, c)),
      !(o.path == null && !o.index) &&
        t.push({ path: c, score: DT(c, o.index), routesMeta: u });
  };
  return (
    e.forEach((o, i) => {
      var a;
      if (o.path === "" || !((a = o.path) != null && a.includes("?"))) s(o, i);
      else for (let l of bw(o.path)) s(o, i, l);
    }),
    t
  );
}
function bw(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [r, ...n] = t,
    s = r.endsWith("?"),
    o = r.replace(/\?$/, "");
  if (n.length === 0) return s ? [o, ""] : [o];
  let i = bw(n.join("/")),
    a = [];
  return (
    a.push(...i.map((l) => (l === "" ? o : [o, l].join("/")))),
    s && a.push(...i),
    a.map((l) => (e.startsWith("/") && l === "" ? "/" : l))
  );
}
function PT(e) {
  e.sort((t, r) =>
    t.score !== r.score
      ? r.score - t.score
      : $T(
          t.routesMeta.map((n) => n.childrenIndex),
          r.routesMeta.map((n) => n.childrenIndex)
        )
  );
}
const NT = /^:[\w-]+$/,
  AT = 3,
  jT = 2,
  OT = 1,
  IT = 10,
  LT = -2,
  Nm = (e) => e === "*";
function DT(e, t) {
  let r = e.split("/"),
    n = r.length;
  return (
    r.some(Nm) && (n += LT),
    t && (n += jT),
    r
      .filter((s) => !Nm(s))
      .reduce((s, o) => s + (NT.test(o) ? AT : o === "" ? OT : IT), n)
  );
}
function $T(e, t) {
  return e.length === t.length && e.slice(0, -1).every((n, s) => n === t[s])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function MT(e, t, r) {
  let { routesMeta: n } = e,
    s = {},
    o = "/",
    i = [];
  for (let a = 0; a < n.length; ++a) {
    let l = n[a],
      c = a === n.length - 1,
      u = o === "/" ? t : t.slice(o.length) || "/",
      d = Am(
        { path: l.relativePath, caseSensitive: l.caseSensitive, end: c },
        u
      ),
      p = l.route;
    if (
      (!d &&
        c &&
        r &&
        !n[n.length - 1].route.index &&
        (d = Am(
          { path: l.relativePath, caseSensitive: l.caseSensitive, end: !1 },
          u
        )),
      !d)
    )
      return null;
    Object.assign(s, d.params),
      i.push({
        params: s,
        pathname: cs([o, d.pathname]),
        pathnameBase: KT(cs([o, d.pathnameBase])),
        route: p,
      }),
      d.pathnameBase !== "/" && (o = cs([o, d.pathnameBase]));
  }
  return i;
}
function Am(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [r, n] = UT(e.path, e.caseSensitive, e.end),
    s = t.match(r);
  if (!s) return null;
  let o = s[0],
    i = o.replace(/(.)\/+$/, "$1"),
    a = s.slice(1);
  return {
    params: n.reduce((c, u, d) => {
      let { paramName: p, isOptional: h } = u;
      if (p === "*") {
        let m = a[d] || "";
        i = o.slice(0, o.length - m.length).replace(/(.)\/+$/, "$1");
      }
      const x = a[d];
      return (
        h && !x ? (c[p] = void 0) : (c[p] = (x || "").replace(/%2F/g, "/")), c
      );
    }, {}),
    pathname: o,
    pathnameBase: i,
    pattern: e,
  };
}
function UT(e, t, r) {
  t === void 0 && (t = !1),
    r === void 0 && (r = !0),
    vw(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let n = [],
    s =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (i, a, l) => (
            n.push({ paramName: a, isOptional: l != null }),
            l ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (n.push({ paramName: "*" }),
        (s += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : r
      ? (s += "\\/*$")
      : e !== "" && e !== "/" && (s += "(?:(?=\\/|$))"),
    [new RegExp(s, t ? void 0 : "i"), n]
  );
}
function FT(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      vw(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function xw(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let r = t.endsWith("/") ? t.length - 1 : t.length,
    n = e.charAt(r);
  return n && n !== "/" ? null : e.slice(r) || "/";
}
function BT(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: r,
    search: n = "",
    hash: s = "",
  } = typeof e == "string" ? Io(e) : e;
  return {
    pathname: r ? (r.startsWith("/") ? r : zT(r, t)) : t,
    search: qT(n),
    hash: GT(s),
  };
}
function zT(e, t) {
  let r = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((s) => {
      s === ".." ? r.length > 1 && r.pop() : s !== "." && r.push(s);
    }),
    r.length > 1 ? r.join("/") : "/"
  );
}
function Su(e, t, r, n) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(n) +
      "].  Please separate it out to the ") +
    ("`to." + r + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function HT(e) {
  return e.filter(
    (t, r) => r === 0 || (t.route.path && t.route.path.length > 0)
  );
}
function WT(e, t) {
  let r = HT(e);
  return t
    ? r.map((n, s) => (s === r.length - 1 ? n.pathname : n.pathnameBase))
    : r.map((n) => n.pathnameBase);
}
function VT(e, t, r, n) {
  n === void 0 && (n = !1);
  let s;
  typeof e == "string"
    ? (s = Io(e))
    : ((s = qi({}, e)),
      Fe(
        !s.pathname || !s.pathname.includes("?"),
        Su("?", "pathname", "search", s)
      ),
      Fe(
        !s.pathname || !s.pathname.includes("#"),
        Su("#", "pathname", "hash", s)
      ),
      Fe(!s.search || !s.search.includes("#"), Su("#", "search", "hash", s)));
  let o = e === "" || s.pathname === "",
    i = o ? "/" : s.pathname,
    a;
  if (i == null) a = r;
  else {
    let d = t.length - 1;
    if (!n && i.startsWith("..")) {
      let p = i.split("/");
      for (; p[0] === ".."; ) p.shift(), (d -= 1);
      s.pathname = p.join("/");
    }
    a = d >= 0 ? t[d] : "/";
  }
  let l = BT(s, a),
    c = i && i !== "/" && i.endsWith("/"),
    u = (o || i === ".") && r.endsWith("/");
  return !l.pathname.endsWith("/") && (c || u) && (l.pathname += "/"), l;
}
const cs = (e) => e.join("/").replace(/\/\/+/g, "/"),
  KT = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  qT = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  GT = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function JT(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Sw = ["post", "put", "patch", "delete"];
new Set(Sw);
const QT = ["get", ...Sw];
new Set(QT);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Gi() {
  return (
    (Gi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Gi.apply(this, arguments)
  );
}
const Ef = v.createContext(null),
  YT = v.createContext(null),
  Tc = v.createContext(null),
  Rc = v.createContext(null),
  Lo = v.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  _w = v.createContext(null);
function Pc() {
  return v.useContext(Rc) != null;
}
function kf() {
  return Pc() || Fe(!1), v.useContext(Rc).location;
}
function Ew(e) {
  v.useContext(Tc).static || v.useLayoutEffect(e);
}
function XT() {
  let { isDataRoute: e } = v.useContext(Lo);
  return e ? dR() : ZT();
}
function ZT() {
  Pc() || Fe(!1);
  let e = v.useContext(Ef),
    { basename: t, future: r, navigator: n } = v.useContext(Tc),
    { matches: s } = v.useContext(Lo),
    { pathname: o } = kf(),
    i = JSON.stringify(WT(s, r.v7_relativeSplatPath)),
    a = v.useRef(!1);
  return (
    Ew(() => {
      a.current = !0;
    }),
    v.useCallback(
      function (c, u) {
        if ((u === void 0 && (u = {}), !a.current)) return;
        if (typeof c == "number") {
          n.go(c);
          return;
        }
        let d = VT(c, JSON.parse(i), o, u.relative === "path");
        e == null &&
          t !== "/" &&
          (d.pathname = d.pathname === "/" ? t : cs([t, d.pathname])),
          (u.replace ? n.replace : n.push)(d, u.state, u);
      },
      [t, n, i, o, e]
    )
  );
}
function eR(e, t) {
  return tR(e, t);
}
function tR(e, t, r, n) {
  Pc() || Fe(!1);
  let { navigator: s } = v.useContext(Tc),
    { matches: o } = v.useContext(Lo),
    i = o[o.length - 1],
    a = i ? i.params : {};
  i && i.pathname;
  let l = i ? i.pathnameBase : "/";
  i && i.route;
  let c = kf(),
    u;
  if (t) {
    var d;
    let y = typeof t == "string" ? Io(t) : t;
    l === "/" || ((d = y.pathname) != null && d.startsWith(l)) || Fe(!1),
      (u = y);
  } else u = c;
  let p = u.pathname || "/",
    h = p;
  if (l !== "/") {
    let y = l.replace(/^\//, "").split("/");
    h = "/" + p.replace(/^\//, "").split("/").slice(y.length).join("/");
  }
  let x = TT(e, { pathname: h }),
    m = iR(
      x &&
        x.map((y) =>
          Object.assign({}, y, {
            params: Object.assign({}, a, y.params),
            pathname: cs([
              l,
              s.encodeLocation
                ? s.encodeLocation(y.pathname).pathname
                : y.pathname,
            ]),
            pathnameBase:
              y.pathnameBase === "/"
                ? l
                : cs([
                    l,
                    s.encodeLocation
                      ? s.encodeLocation(y.pathnameBase).pathname
                      : y.pathnameBase,
                  ]),
          })
        ),
      o,
      r,
      n
    );
  return t && m
    ? v.createElement(
        Rc.Provider,
        {
          value: {
            location: Gi(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              u
            ),
            navigationType: En.Pop,
          },
        },
        m
      )
    : m;
}
function rR() {
  let e = uR(),
    t = JT(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    r = e instanceof Error ? e.stack : null,
    s = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return v.createElement(
    v.Fragment,
    null,
    v.createElement("h2", null, "Unexpected Application Error!"),
    v.createElement("h3", { style: { fontStyle: "italic" } }, t),
    r ? v.createElement("pre", { style: s }, r) : null,
    null
  );
}
const nR = v.createElement(rR, null);
class sR extends v.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, r) {
    return r.location !== t.location ||
      (r.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : r.error,
          location: r.location,
          revalidation: t.revalidation || r.revalidation,
        };
  }
  componentDidCatch(t, r) {
    console.error(
      "React Router caught the following error during render",
      t,
      r
    );
  }
  render() {
    return this.state.error !== void 0
      ? v.createElement(
          Lo.Provider,
          { value: this.props.routeContext },
          v.createElement(_w.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function oR(e) {
  let { routeContext: t, match: r, children: n } = e,
    s = v.useContext(Ef);
  return (
    s &&
      s.static &&
      s.staticContext &&
      (r.route.errorElement || r.route.ErrorBoundary) &&
      (s.staticContext._deepestRenderedBoundaryId = r.route.id),
    v.createElement(Lo.Provider, { value: t }, n)
  );
}
function iR(e, t, r, n) {
  var s;
  if (
    (t === void 0 && (t = []),
    r === void 0 && (r = null),
    n === void 0 && (n = null),
    e == null)
  ) {
    var o;
    if (!r) return null;
    if (r.errors) e = r.matches;
    else if (
      (o = n) != null &&
      o.v7_partialHydration &&
      t.length === 0 &&
      !r.initialized &&
      r.matches.length > 0
    )
      e = r.matches;
    else return null;
  }
  let i = e,
    a = (s = r) == null ? void 0 : s.errors;
  if (a != null) {
    let u = i.findIndex(
      (d) => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0
    );
    u >= 0 || Fe(!1), (i = i.slice(0, Math.min(i.length, u + 1)));
  }
  let l = !1,
    c = -1;
  if (r && n && n.v7_partialHydration)
    for (let u = 0; u < i.length; u++) {
      let d = i[u];
      if (
        ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (c = u),
        d.route.id)
      ) {
        let { loaderData: p, errors: h } = r,
          x =
            d.route.loader &&
            p[d.route.id] === void 0 &&
            (!h || h[d.route.id] === void 0);
        if (d.route.lazy || x) {
          (l = !0), c >= 0 ? (i = i.slice(0, c + 1)) : (i = [i[0]]);
          break;
        }
      }
    }
  return i.reduceRight((u, d, p) => {
    let h,
      x = !1,
      m = null,
      y = null;
    r &&
      ((h = a && d.route.id ? a[d.route.id] : void 0),
      (m = d.route.errorElement || nR),
      l &&
        (c < 0 && p === 0
          ? ((x = !0), (y = null))
          : c === p &&
            ((x = !0), (y = d.route.hydrateFallbackElement || null))));
    let w = t.concat(i.slice(0, p + 1)),
      g = () => {
        let b;
        return (
          h
            ? (b = m)
            : x
            ? (b = y)
            : d.route.Component
            ? (b = v.createElement(d.route.Component, null))
            : d.route.element
            ? (b = d.route.element)
            : (b = u),
          v.createElement(oR, {
            match: d,
            routeContext: { outlet: u, matches: w, isDataRoute: r != null },
            children: b,
          })
        );
      };
    return r && (d.route.ErrorBoundary || d.route.errorElement || p === 0)
      ? v.createElement(sR, {
          location: r.location,
          revalidation: r.revalidation,
          component: m,
          error: h,
          children: g(),
          routeContext: { outlet: null, matches: w, isDataRoute: !0 },
        })
      : g();
  }, null);
}
var kw = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(kw || {}),
  ql = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(ql || {});
function aR(e) {
  let t = v.useContext(Ef);
  return t || Fe(!1), t;
}
function lR(e) {
  let t = v.useContext(YT);
  return t || Fe(!1), t;
}
function cR(e) {
  let t = v.useContext(Lo);
  return t || Fe(!1), t;
}
function Cw(e) {
  let t = cR(),
    r = t.matches[t.matches.length - 1];
  return r.route.id || Fe(!1), r.route.id;
}
function uR() {
  var e;
  let t = v.useContext(_w),
    r = lR(ql.UseRouteError),
    n = Cw(ql.UseRouteError);
  return t !== void 0 ? t : (e = r.errors) == null ? void 0 : e[n];
}
function dR() {
  let { router: e } = aR(kw.UseNavigateStable),
    t = Cw(ql.UseNavigateStable),
    r = v.useRef(!1);
  return (
    Ew(() => {
      r.current = !0;
    }),
    v.useCallback(
      function (s, o) {
        o === void 0 && (o = {}),
          r.current &&
            (typeof s == "number"
              ? e.navigate(s)
              : e.navigate(s, Gi({ fromRouteId: t }, o)));
      },
      [e, t]
    )
  );
}
function hR(e, t) {
  e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath;
}
function $s(e) {
  Fe(!1);
}
function fR(e) {
  let {
    basename: t = "/",
    children: r = null,
    location: n,
    navigationType: s = En.Pop,
    navigator: o,
    static: i = !1,
    future: a,
  } = e;
  Pc() && Fe(!1);
  let l = t.replace(/^\/*/, "/"),
    c = v.useMemo(
      () => ({
        basename: l,
        navigator: o,
        static: i,
        future: Gi({ v7_relativeSplatPath: !1 }, a),
      }),
      [l, a, o, i]
    );
  typeof n == "string" && (n = Io(n));
  let {
      pathname: u = "/",
      search: d = "",
      hash: p = "",
      state: h = null,
      key: x = "default",
    } = n,
    m = v.useMemo(() => {
      let y = xw(u, l);
      return y == null
        ? null
        : {
            location: { pathname: y, search: d, hash: p, state: h, key: x },
            navigationType: s,
          };
    }, [l, u, d, p, h, x, s]);
  return m == null
    ? null
    : v.createElement(
        Tc.Provider,
        { value: c },
        v.createElement(Rc.Provider, { children: r, value: m })
      );
}
function pR(e) {
  let { children: t, location: r } = e;
  return eR(Hd(t), r);
}
new Promise(() => {});
function Hd(e, t) {
  t === void 0 && (t = []);
  let r = [];
  return (
    v.Children.forEach(e, (n, s) => {
      if (!v.isValidElement(n)) return;
      let o = [...t, s];
      if (n.type === v.Fragment) {
        r.push.apply(r, Hd(n.props.children, o));
        return;
      }
      n.type !== $s && Fe(!1), !n.props.index || !n.props.children || Fe(!1);
      let i = {
        id: n.props.id || o.join("-"),
        caseSensitive: n.props.caseSensitive,
        element: n.props.element,
        Component: n.props.Component,
        index: n.props.index,
        path: n.props.path,
        loader: n.props.loader,
        action: n.props.action,
        errorElement: n.props.errorElement,
        ErrorBoundary: n.props.ErrorBoundary,
        hasErrorBoundary:
          n.props.ErrorBoundary != null || n.props.errorElement != null,
        shouldRevalidate: n.props.shouldRevalidate,
        handle: n.props.handle,
        lazy: n.props.lazy,
      };
      n.props.children && (i.children = Hd(n.props.children, o)), r.push(i);
    }),
    r
  );
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ const mR = "6";
try {
  window.__reactRouterVersion = mR;
} catch {}
const gR = "startTransition",
  jm = ph[gR];
function vR(e) {
  let { basename: t, children: r, future: n, window: s } = e,
    o = v.useRef();
  o.current == null && (o.current = ET({ window: s, v5Compat: !0 }));
  let i = o.current,
    [a, l] = v.useState({ action: i.action, location: i.location }),
    { v7_startTransition: c } = n || {},
    u = v.useCallback(
      (d) => {
        c && jm ? jm(() => l(d)) : l(d);
      },
      [l, c]
    );
  return (
    v.useLayoutEffect(() => i.listen(u), [i, u]),
    v.useEffect(() => hR(n), [n]),
    v.createElement(fR, {
      basename: t,
      children: r,
      location: a.location,
      navigationType: a.action,
      navigator: i,
      future: n,
    })
  );
}
var Om;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(Om || (Om = {}));
var Im;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Im || (Im = {}));
const yR = {
    en: {
      heroTagline: "Very Nasdaq. So ETF. Many finance. 🌸",
      aboutTitle: "The Dawn of a New Doge Era: Meet Kimchi",
      aboutP1:
        'When the legendary Kabosu passed, she left a void in the heart of the crypto world. But as Dogecoin steps into its institutional era in 2026 with the historic launch of the Dogecoin ETF, the community needed a new face to carry the torch. Enter Kimchi—the "Golden Dog" and the democratically chosen winner of the #ChooseMyShibe contest.',
      aboutP2:
        "On February 17, 2026, Kimchi made history. Trading the internet trenches for Wall Street, she represented the Dogecoin community at the Nasdaq Exchange to celebrate the ETF launch. This wasn't manufactured corporate hype; it was a wholesome, community-driven milestone marking Doge's shift from pure meme to financial legitimacy.",
      aboutMascotTitle: "More Than Just a Mascot",
      aboutMascotText: `Kimchi's historic rise has ignited peak meme energy across the blockchain. Rallying behind a single, powerful community-backed $KIMCHI charity token on Ethereum, her narrative represents a true upgrade. She is the organic, photogenic symbol bridging Doge's joke origins with its new institutional reality, carrying forward the original "Do Only Good Everyday" spirit.`,
      aboutNasdaqTitle: "From Nasdaq to the Blockchain",
      aboutNasdaqCaption:
        "Kimchi represented the Dogecoin community at the Nasdaq Exchange for the Dogecoin ETF launch — Feb 2026",
      tokenomicsTitle: "Tokenomics",
      buyTax: "Buy Tax",
      sellTax: "Sell Tax",
      liquidity: "Liquidity",
      ownership: "Ownership",
      locked: "Burnt",
      renounced: "Renounced",
      contractAddress: "Contract Address",
      clickToCopy: "Click to copy",
      copied: "Copied!",
      caCopied: "Contract address copied!",
      footerDisclaimer:
        "$KIMCHI is a memecoin with no intrinsic value or financial return expectation.",
      footerCopyright: "© 2025 Kimchi. All rights reserved.",
      galleryTitle: "🎨 Kimchi Meme Gallery",
      gallerySubtitle:
        "All memes generated by our community via the Telegram bot",
      gallerySearchPlaceholder: "Search memes by prompt...",
      galleryEmpty: "No memes generated yet. Use /imagine in the Telegram bot!",
      galleryNoMatch: "No memes match your search.",
    },
    zh: {
      heroTagline: "登上纳斯达克。ETF来了。金融新时代。🌸",
      aboutTitle: "新Doge时代的黎明：认识Kimchi",
      aboutP1:
        "当传奇的Kabosu离世后，她在加密世界的心中留下了空白。但随着狗狗币在2026年迈入机构化时代，历史性地推出狗狗币ETF，社区需要一张新面孔来传承火炬。Kimchi登场了——这只“金毛犬”是#ChooseMyShibe竞赛中民主选出的赢家。",
      aboutP2:
        "2026年2月17日，Kimchi创造了历史。她从互联网走向华尔街，代表狗狗币社区在纳斯达克交易所庆祝ETF的推出。这不是人为制造的企业炒作，而是一个真诚的、社区驱动的里程碑，标志着Doge从纯粹的模因向金融合法性的转变。",
      aboutMascotTitle: "不仅仅是吉祥物",
      aboutMascotText:
        "Kimchi的历史性崛起在整个区块链上点燃了巅峰模因能量。团结在一个强大的、社区支持的以太坊$KIMCHI慈善代币背后，她的叙事代表了一次真正的升级。她是连接Doge玩笑起源与其新机构化现实的有机、上镜符号，传承着最初的“每天只做好事”精神。",
      aboutNasdaqTitle: "从纳斯达克到区块链",
      aboutNasdaqCaption:
        "Kimchi代表狗狗币社区出席纳斯达克交易所的狗狗币ETF发布会 — 2026年2月",
      tokenomicsTitle: "代币经济学",
      buyTax: "买入税",
      sellTax: "卖出税",
      liquidity: "流动性",
      ownership: "所有权",
      locked: "已销毁",
      renounced: "已放弃",
      contractAddress: "合约地址",
      clickToCopy: "点击复制",
      copied: "已复制！",
      caCopied: "合约地址已复制！",
      footerDisclaimer: "$KIMCHI是一种没有内在价值或预期财务回报的模因币。",
      footerCopyright: "© 2025 Kimchi。保留所有权利。",
      galleryTitle: "🎨 Kimchi 模因画廊",
      gallerySubtitle: "社区通过 Telegram 机器人生成的所有模因",
      gallerySearchPlaceholder: "按提示词搜索模因...",
      galleryEmpty: "还没有模因。在 Telegram 机器人中使用 /imagine！",
      galleryNoMatch: "没有匹配的模因。",
    },
  },
  Tw = v.createContext(void 0),
  wR = () => ((navigator.language || "").startsWith("zh") ? "zh" : "en"),
  bR = ({ children: e }) => {
    const [t, r] = v.useState(wR),
      n = () => {
        r((o) => (o === "en" ? "zh" : "en"));
      },
      s = (o) => yR[t][o];
    return f.jsx(Tw.Provider, {
      value: { language: t, toggleLanguage: n, t: s },
      children: e,
    });
  },
  Ss = () => {
    const e = v.useContext(Tw);
    if (!e) throw new Error("useLanguage must be used within LanguageProvider");
    return e;
  },
  Cf = "/assets/dexscreener-logo-Du2ss_Qn.webp",
  Tf = "/assets/telegram-logo-DIMm1aoK.png",
  Rf = "/assets/cherry-wreath-LKW1WzYh.png",
  _u = ({ href: e, label: t, children: r }) =>
    f.jsxs("a", {
      href: e,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "relative group flex items-center justify-center w-12 h-12",
      "aria-label": t,
      children: [
        f.jsx("img", {
          src: Rf,
          alt: "",
          className:
            "absolute inset-0 w-full h-full object-contain pointer-events-none animate-slow-spin",
        }),
        f.jsx("div", {
          className:
            "relative z-10 w-8 h-8 rounded-full bg-background/90 flex items-center justify-center shadow-md",
          children: r,
        }),
      ],
    }),
  Rw = () => {
    const { language: e, toggleLanguage: t } = Ss();
    return f.jsx("header", {
      className:
        "fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border",
      children: f.jsxs("div", {
        className:
          "container mx-auto px-4 h-16 flex items-center justify-between",
        children: [
          f.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              f.jsx("a", {
                href: "#",
                className: "font-display text-2xl text-primary tracking-wider",
                children: "KIMCHI",
              }),
              f.jsx("button", {
                onClick: t,
                className:
                  "px-3 py-1.5 rounded-full text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 transition-colors border border-primary/20",
                children: e === "en" ? "中文" : "EN",
              }),
            ],
          }),
          f.jsxs("nav", {
            className: "flex items-center gap-2",
            children: [
              f.jsx(_u, {
                href: "https://t.me/Kimchi_Community_CTO",
                label: "Telegram",
                children: f.jsx("img", {
                  src: Tf,
                  alt: "Telegram",
                  className: "w-4 h-4",
                }),
              }),
              f.jsx(_u, {
                href: "https://x.com/kimchi_cto",
                label: "X (Twitter)",
                children: f.jsx("svg", {
                  className: "w-4 h-4 text-foreground",
                  viewBox: "0 0 24 24",
                  fill: "currentColor",
                  children: f.jsx("path", {
                    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                  }),
                }),
              }),
              f.jsx(_u, {
                href: "https://dexscreener.com/ethereum/0x2b566950BA2298AcEf3c730CC0129b2f4fBd30a3",
                label: "Dexscreener",
                children: f.jsx("img", {
                  src: Cf,
                  alt: "Dexscreener",
                  className: "w-4 h-4",
                }),
              }),
            ],
          }),
        ],
      }),
    });
  },
  xR = "/assets/kimchi-hero-lOAUcSAz.gif",
  SR = "/assets/kimchi-bg-2sa4GBGW.png",
  _R = () => {
    const { t: e } = Ss();
    return f.jsxs("section", {
      className:
        "relative min-h-screen flex items-center justify-center overflow-hidden pt-16",
      children: [
        f.jsx("div", {
          className: "absolute inset-0 bg-no-repeat bg-center bg-cover",
          style: { backgroundImage: `url(${SR})` },
        }),
        f.jsx("div", {
          className:
            "absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-[75%] to-background",
        }),
        [...Array(6)].map((t, r) =>
          f.jsx(
            "div",
            {
              className: "absolute animate-sparkle text-primary",
              style: {
                left: `${15 + Math.random() * 70}%`,
                top: `${10 + Math.random() * 60}%`,
                animationDelay: `${r * 0.5}s`,
              },
              children: "✦",
            },
            r
          )
        ),
        f.jsxs("div", {
          className:
            "relative z-20 container mx-auto px-4 flex flex-col items-center text-center gap-8",
          children: [
            f.jsx("div", {
              className: "animate-float",
              children: f.jsx("img", {
                src: xR,
                alt: "Kimchi - cute Shiba Inu mascot",
                className:
                  "w-72 md:w-96 lg:w-[28rem] rounded-3xl shadow-2xl border-4 border-primary/30",
              }),
            }),
            f.jsx("h1", {
              className:
                "font-display text-6xl md:text-8xl lg:text-9xl text-background drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] tracking-wider",
              children: "KIMCHI",
            }),
            f.jsx("p", {
              className:
                "text-lg md:text-xl text-background max-w-lg font-semibold drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]",
              children: e("heroTagline"),
            }),
            f.jsx("div", {
              className: "flex justify-center gap-6",
              children: [
                {
                  href: "https://t.me/Kimchi_Community_CTO",
                  label: "Telegram",
                  icon: f.jsx("img", {
                    src: Tf,
                    alt: "Telegram",
                    className: "w-5 h-5 md:w-8 md:h-8",
                  }),
                },
                {
                  href: "https://x.com/kimchi_cto",
                  label: "X (Twitter)",
                  icon: f.jsx("svg", {
                    className: "w-5 h-5 md:w-8 md:h-8 text-foreground",
                    viewBox: "0 0 24 24",
                    fill: "currentColor",
                    children: f.jsx("path", {
                      d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                    }),
                  }),
                },
                {
                  href: "https://dexscreener.com/ethereum/0x2b566950BA2298AcEf3c730CC0129b2f4fBd30a3",
                  label: "Dexscreener",
                  icon: f.jsx("img", {
                    src: Cf,
                    alt: "Dexscreener",
                    className: "w-5 h-5 md:w-8 md:h-8",
                  }),
                },
              ].map((t) =>
                f.jsxs(
                  "a",
                  {
                    href: t.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "relative group flex items-center justify-center w-24 h-24 md:w-36 md:h-36",
                    "aria-label": t.label,
                    children: [
                      f.jsx("img", {
                        src: Rf,
                        alt: "",
                        className:
                          "absolute inset-0 w-full h-full object-contain pointer-events-none animate-slow-spin",
                      }),
                      f.jsx("div", {
                        className:
                          "relative z-10 w-10 h-10 md:w-16 md:h-16 rounded-full bg-background/90 flex items-center justify-center shadow-md",
                        children: t.icon,
                      }),
                    ],
                  },
                  t.label
                )
              ),
            }),
            f.jsxs("div", {
              className: "flex gap-3 mt-2",
              children: [
                f.jsx("a", {
                  href: "/gallery",
                  className:
                    "px-6 py-2.5 rounded-full text-sm font-bold bg-primary/90 text-primary-foreground hover:bg-primary transition-colors shadow-lg",
                  children: "Gallery",
                }),
                f.jsx("a", {
                  href: "/game",
                  className:
                    "px-6 py-2.5 rounded-full text-sm font-bold bg-background/90 text-foreground hover:bg-background transition-colors shadow-lg",
                  children: "🐕 Happy Doge",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  ER = "/assets/kimchi-nasdaq-D2epc_dv.jpeg",
  kR = "/assets/kimchi-doge-highfive-SRGOLeU0.jpeg",
  CR = "/assets/kimchi-nasdaq-bg-B9CxsBTu.jpeg",
  TR = () => {
    const { t: e } = Ss();
    return f.jsxs("section", {
      className: "relative py-20 md:py-32 overflow-hidden",
      children: [
        f.jsx("div", {
          className:
            "absolute inset-0 bg-no-repeat bg-center bg-cover opacity-15",
          style: { backgroundImage: `url(${CR})` },
        }),
        f.jsx("div", {
          className:
            "absolute inset-0 bg-gradient-to-b from-background via-transparent to-background",
        }),
        f.jsxs("div", {
          className: "relative z-10 container mx-auto px-4",
          children: [
            f.jsx("h2", {
              className:
                "font-display text-4xl md:text-6xl text-center text-primary mb-16",
              children: e("aboutTitle"),
            }),
            f.jsx("div", {
              className: "max-w-4xl mx-auto mb-20",
              children: f.jsxs("div", {
                className: "flex flex-col gap-6 text-center",
                children: [
                  f.jsx("p", {
                    className:
                      "text-lg md:text-xl text-foreground leading-relaxed",
                    children: e("aboutP1"),
                  }),
                  f.jsx("p", {
                    className:
                      "text-lg md:text-xl text-foreground leading-relaxed",
                    children: e("aboutP2"),
                  }),
                ],
              }),
            }),
            f.jsxs("div", {
              className: "max-w-4xl mx-auto mb-20 text-center",
              children: [
                f.jsx("h3", {
                  className:
                    "font-display text-2xl md:text-4xl text-foreground mb-8",
                  children: e("aboutMascotTitle"),
                }),
                f.jsx("p", {
                  className:
                    "text-lg md:text-xl text-foreground leading-relaxed mb-8",
                  children: e("aboutMascotText"),
                }),
                f.jsx("div", {
                  className: "max-w-2xl mx-auto",
                  children: f.jsx("img", {
                    src: kR,
                    alt: "Kimchi and Doge high-fiving",
                    className:
                      "w-full rounded-2xl shadow-xl border-2 border-border",
                  }),
                }),
              ],
            }),
            f.jsxs("div", {
              className: "max-w-5xl mx-auto",
              children: [
                f.jsx("h3", {
                  className:
                    "font-display text-2xl md:text-4xl text-center text-foreground mb-10",
                  children: e("aboutNasdaqTitle"),
                }),
                f.jsx("div", {
                  className: "max-w-2xl mx-auto",
                  children: f.jsx("img", {
                    src: ER,
                    alt: "Kimchi featured at Nasdaq for the Dogecoin ETF launch",
                    className:
                      "w-full rounded-2xl shadow-xl border-2 border-border",
                  }),
                }),
                f.jsx("p", {
                  className:
                    "text-center text-muted-foreground mt-6 text-sm font-semibold",
                  children: e("aboutNasdaqCaption"),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  RR = "/assets/kimchi-legacy-B-SQ019n.jpeg",
  Lm = "0x2b566950BA2298AcEf3c730CC0129b2f4fBd30a3",
  PR = () => {
    const [e, t] = v.useState(!1),
      { t: r } = Ss(),
      n = [
        { title: r("buyTax"), value: "0%" },
        { title: r("sellTax"), value: "0%" },
        { title: r("liquidity"), value: r("locked") },
        { title: r("ownership"), value: r("renounced") },
      ],
      s = () => {
        navigator.clipboard.writeText(Lm),
          t(!0),
          ce.success(r("caCopied")),
          setTimeout(() => t(!1), 2e3);
      };
    return f.jsxs("section", {
      className: "relative py-20 md:py-32 overflow-hidden",
      children: [
        f.jsxs("div", {
          className: "absolute inset-0",
          children: [
            f.jsx("img", {
              src: RR,
              alt: "",
              className: "w-full h-full object-cover",
            }),
            f.jsx("div", {
              className:
                "absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background",
            }),
          ],
        }),
        f.jsxs("div", {
          className: "relative z-10 container mx-auto px-4",
          children: [
            f.jsx("h2", {
              className:
                "font-display text-4xl md:text-6xl text-center text-primary mb-16",
              children: r("tokenomicsTitle"),
            }),
            f.jsx("div", {
              className:
                "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mb-16",
              children: n.map((o) =>
                f.jsxs(
                  "div",
                  {
                    className:
                      "bg-card/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-border hover:scale-105 transition-transform duration-200",
                    children: [
                      f.jsx("h3", {
                        className:
                          "font-display text-sm text-muted-foreground mb-2 tracking-wide uppercase",
                        children: o.title,
                      }),
                      f.jsx("p", {
                        className: "font-bold text-xl text-foreground",
                        children: o.value,
                      }),
                    ],
                  },
                  o.title
                )
              ),
            }),
            f.jsxs("div", {
              className: "max-w-2xl mx-auto text-center",
              children: [
                f.jsx("p", {
                  className:
                    "font-display text-sm text-muted-foreground mb-3 tracking-wider uppercase",
                  children: r("contractAddress"),
                }),
                f.jsxs("button", {
                  onClick: s,
                  className:
                    "w-full bg-card/80 backdrop-blur-sm border border-border rounded-2xl px-6 py-4 text-foreground font-mono text-xs md:text-sm break-all hover:bg-secondary transition-colors cursor-pointer shadow-md",
                  children: [
                    Lm,
                    f.jsx("span", {
                      className:
                        "block text-primary text-xs mt-2 font-sans font-semibold",
                      children: r(e ? "copied" : "clickToCopy"),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  Eu = ({ href: e, label: t, children: r }) =>
    f.jsxs("a", {
      href: e,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "relative group flex items-center justify-center w-20 h-20",
      "aria-label": t,
      children: [
        f.jsx("img", {
          src: Rf,
          alt: "",
          className:
            "absolute inset-0 w-full h-full object-contain pointer-events-none animate-slow-spin",
        }),
        f.jsx("div", {
          className:
            "relative z-10 w-10 h-10 rounded-full bg-background/90 flex items-center justify-center shadow-md",
          children: r,
        }),
      ],
    }),
  NR = () => {
    const { t: e } = Ss();
    return f.jsx("footer", {
      className: "relative py-12 border-t border-border",
      children: f.jsxs("div", {
        className: "container mx-auto px-4 text-center",
        children: [
          f.jsx("p", {
            className: "font-display text-3xl text-primary mb-6",
            children: "KIMCHI 🌸",
          }),
          f.jsxs("div", {
            className: "flex justify-center gap-4 mb-8",
            children: [
              f.jsx(Eu, {
                href: "https://t.me/Kimchi_Community_CTO",
                label: "Telegram",
                children: f.jsx("img", {
                  src: Tf,
                  alt: "Telegram",
                  className: "w-5 h-5",
                }),
              }),
              f.jsx(Eu, {
                href: "https://x.com/kimchi_cto",
                label: "X (Twitter)",
                children: f.jsx("svg", {
                  className: "w-5 h-5 text-foreground",
                  viewBox: "0 0 24 24",
                  fill: "currentColor",
                  children: f.jsx("path", {
                    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                  }),
                }),
              }),
              f.jsx(Eu, {
                href: "https://dexscreener.com/ethereum/0x2b566950BA2298AcEf3c730CC0129b2f4fBd30a3",
                label: "Dexscreener",
                children: f.jsx("img", {
                  src: Cf,
                  alt: "Dexscreener",
                  className: "w-5 h-5",
                }),
              }),
            ],
          }),
          f.jsx("p", {
            className: "text-sm text-muted-foreground",
            children: e("footerDisclaimer"),
          }),
          f.jsx("p", {
            className: "text-xs text-muted-foreground mt-2",
            children: e("footerCopyright"),
          }),
        ],
      }),
    });
  },
  AR = Array.from({ length: 12 }, (e, t) => ({
    id: t,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    size: 8 + Math.random() * 12,
    variant: t % 2 === 0 ? "animate-petal-1" : "animate-petal-2",
    opacity: 0.3 + Math.random() * 0.4,
  })),
  jR = () =>
    f.jsx("div", {
      className: "fixed inset-0 pointer-events-none z-10 overflow-hidden",
      children: AR.map((e) =>
        f.jsx(
          "div",
          {
            className: `absolute ${e.variant}`,
            style: {
              left: e.left,
              top: "-20px",
              animationDelay: e.delay,
              opacity: e.opacity,
            },
            children: f.jsxs("svg", {
              width: e.size,
              height: e.size,
              viewBox: "0 0 20 20",
              fill: "none",
              children: [
                f.jsx("ellipse", {
                  cx: "10",
                  cy: "10",
                  rx: "8",
                  ry: "5",
                  transform: "rotate(30 10 10)",
                  fill: "hsl(var(--primary) / 0.6)",
                }),
                f.jsx("ellipse", {
                  cx: "10",
                  cy: "10",
                  rx: "5",
                  ry: "8",
                  transform: "rotate(30 10 10)",
                  fill: "hsl(var(--primary) / 0.4)",
                }),
              ],
            }),
          },
          e.id
        )
      ),
    }),
  OR = () =>
    f.jsxs("div", {
      className: "relative min-h-screen overflow-hidden",
      children: [
        f.jsx(jR, {}),
        f.jsx(Rw, {}),
        f.jsxs("main", {
          children: [f.jsx(_R, {}), f.jsx(TR, {}), f.jsx(PR, {})],
        }),
        f.jsx(NR, {}),
      ],
    }),
  IR = () => {
    const e = kf();
    return (
      v.useEffect(() => {
        console.error(
          "404 Error: User attempted to access non-existent route:",
          e.pathname
        );
      }, [e.pathname]),
      f.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: f.jsxs("div", {
          className: "text-center",
          children: [
            f.jsx("h1", {
              className: "mb-4 text-4xl font-bold",
              children: "404",
            }),
            f.jsx("p", {
              className: "mb-4 text-xl text-muted-foreground",
              children: "Oops! Page not found",
            }),
            f.jsx("a", {
              href: "/",
              className: "text-primary underline hover:text-primary/90",
              children: "Return to Home",
            }),
          ],
        }),
      })
    );
  };
function LR(e, t, r, n) {
  function s(o) {
    return o instanceof r
      ? o
      : new r(function (i) {
          i(o);
        });
  }
  return new (r || (r = Promise))(function (o, i) {
    function a(u) {
      try {
        c(n.next(u));
      } catch (d) {
        i(d);
      }
    }
    function l(u) {
      try {
        c(n.throw(u));
      } catch (d) {
        i(d);
      }
    }
    function c(u) {
      u.done ? o(u.value) : s(u.value).then(a, l);
    }
    c((n = n.apply(e, t || [])).next());
  });
}
const DR = (e) => (e ? (...t) => e(...t) : (...t) => fetch(...t));
class Pf extends Error {
  constructor(t, r = "FunctionsError", n) {
    super(t), (this.name = r), (this.context = n);
  }
}
class $R extends Pf {
  constructor(t) {
    super(
      "Failed to send a request to the Edge Function",
      "FunctionsFetchError",
      t
    );
  }
}
class Dm extends Pf {
  constructor(t) {
    super("Relay Error invoking the Edge Function", "FunctionsRelayError", t);
  }
}
class $m extends Pf {
  constructor(t) {
    super(
      "Edge Function returned a non-2xx status code",
      "FunctionsHttpError",
      t
    );
  }
}
var Wd;
(function (e) {
  (e.Any = "any"),
    (e.ApNortheast1 = "ap-northeast-1"),
    (e.ApNortheast2 = "ap-northeast-2"),
    (e.ApSouth1 = "ap-south-1"),
    (e.ApSoutheast1 = "ap-southeast-1"),
    (e.ApSoutheast2 = "ap-southeast-2"),
    (e.CaCentral1 = "ca-central-1"),
    (e.EuCentral1 = "eu-central-1"),
    (e.EuWest1 = "eu-west-1"),
    (e.EuWest2 = "eu-west-2"),
    (e.EuWest3 = "eu-west-3"),
    (e.SaEast1 = "sa-east-1"),
    (e.UsEast1 = "us-east-1"),
    (e.UsWest1 = "us-west-1"),
    (e.UsWest2 = "us-west-2");
})(Wd || (Wd = {}));
class MR {
  constructor(t, { headers: r = {}, customFetch: n, region: s = Wd.Any } = {}) {
    (this.url = t), (this.headers = r), (this.region = s), (this.fetch = DR(n));
  }
  setAuth(t) {
    this.headers.Authorization = `Bearer ${t}`;
  }
  invoke(t) {
    return LR(this, arguments, void 0, function* (r, n = {}) {
      var s;
      let o, i;
      try {
        const { headers: a, method: l, body: c, signal: u, timeout: d } = n;
        let p = {},
          { region: h } = n;
        h || (h = this.region);
        const x = new URL(`${this.url}/${r}`);
        h &&
          h !== "any" &&
          ((p["x-region"] = h), x.searchParams.set("forceFunctionRegion", h));
        let m;
        c &&
        ((a && !Object.prototype.hasOwnProperty.call(a, "Content-Type")) || !a)
          ? (typeof Blob < "u" && c instanceof Blob) || c instanceof ArrayBuffer
            ? ((p["Content-Type"] = "application/octet-stream"), (m = c))
            : typeof c == "string"
            ? ((p["Content-Type"] = "text/plain"), (m = c))
            : typeof FormData < "u" && c instanceof FormData
            ? (m = c)
            : ((p["Content-Type"] = "application/json"),
              (m = JSON.stringify(c)))
          : c &&
            typeof c != "string" &&
            !(typeof Blob < "u" && c instanceof Blob) &&
            !(c instanceof ArrayBuffer) &&
            !(typeof FormData < "u" && c instanceof FormData)
          ? (m = JSON.stringify(c))
          : (m = c);
        let y = u;
        d &&
          ((i = new AbortController()),
          (o = setTimeout(() => i.abort(), d)),
          u
            ? ((y = i.signal), u.addEventListener("abort", () => i.abort()))
            : (y = i.signal));
        const w = yield this.fetch(x.toString(), {
            method: l || "POST",
            headers: Object.assign(
              Object.assign(Object.assign({}, p), this.headers),
              a
            ),
            body: m,
            signal: y,
          }).catch((_) => {
            throw new $R(_);
          }),
          g = w.headers.get("x-relay-error");
        if (g && g === "true") throw new Dm(w);
        if (!w.ok) throw new $m(w);
        let b = (
            (s = w.headers.get("Content-Type")) !== null && s !== void 0
              ? s
              : "text/plain"
          )
            .split(";")[0]
            .trim(),
          S;
        return (
          b === "application/json"
            ? (S = yield w.json())
            : b === "application/octet-stream" || b === "application/pdf"
            ? (S = yield w.blob())
            : b === "text/event-stream"
            ? (S = w)
            : b === "multipart/form-data"
            ? (S = yield w.formData())
            : (S = yield w.text()),
          { data: S, error: null, response: w }
        );
      } catch (a) {
        return {
          data: null,
          error: a,
          response: a instanceof $m || a instanceof Dm ? a.context : void 0,
        };
      } finally {
        o && clearTimeout(o);
      }
    });
  }
}
var UR = class extends Error {
    constructor(e) {
      super(e.message),
        (this.name = "PostgrestError"),
        (this.details = e.details),
        (this.hint = e.hint),
        (this.code = e.code);
    }
  },
  FR = class {
    constructor(e) {
      var t, r, n;
      (this.shouldThrowOnError = !1),
        (this.method = e.method),
        (this.url = e.url),
        (this.headers = new Headers(e.headers)),
        (this.schema = e.schema),
        (this.body = e.body),
        (this.shouldThrowOnError =
          (t = e.shouldThrowOnError) !== null && t !== void 0 ? t : !1),
        (this.signal = e.signal),
        (this.isMaybeSingle =
          (r = e.isMaybeSingle) !== null && r !== void 0 ? r : !1),
        (this.urlLengthLimit =
          (n = e.urlLengthLimit) !== null && n !== void 0 ? n : 8e3),
        e.fetch ? (this.fetch = e.fetch) : (this.fetch = fetch);
    }
    throwOnError() {
      return (this.shouldThrowOnError = !0), this;
    }
    setHeader(e, t) {
      return (
        (this.headers = new Headers(this.headers)), this.headers.set(e, t), this
      );
    }
    then(e, t) {
      var r = this;
      this.schema === void 0 ||
        (["GET", "HEAD"].includes(this.method)
          ? this.headers.set("Accept-Profile", this.schema)
          : this.headers.set("Content-Profile", this.schema)),
        this.method !== "GET" &&
          this.method !== "HEAD" &&
          this.headers.set("Content-Type", "application/json");
      const n = this.fetch;
      let s = n(this.url.toString(), {
        method: this.method,
        headers: this.headers,
        body: JSON.stringify(this.body),
        signal: this.signal,
      }).then(async (o) => {
        let i = null,
          a = null,
          l = null,
          c = o.status,
          u = o.statusText;
        if (o.ok) {
          var d, p;
          if (r.method !== "HEAD") {
            var h;
            const w = await o.text();
            w === "" ||
              (r.headers.get("Accept") === "text/csv" ||
              (r.headers.get("Accept") &&
                !((h = r.headers.get("Accept")) === null || h === void 0) &&
                h.includes("application/vnd.pgrst.plan+text"))
                ? (a = w)
                : (a = JSON.parse(w)));
          }
          const m =
              (d = r.headers.get("Prefer")) === null || d === void 0
                ? void 0
                : d.match(/count=(exact|planned|estimated)/),
            y =
              (p = o.headers.get("content-range")) === null || p === void 0
                ? void 0
                : p.split("/");
          m && y && y.length > 1 && (l = parseInt(y[1])),
            r.isMaybeSingle &&
              r.method === "GET" &&
              Array.isArray(a) &&
              (a.length > 1
                ? ((i = {
                    code: "PGRST116",
                    details: `Results contain ${a.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                    hint: null,
                    message:
                      "JSON object requested, multiple (or no) rows returned",
                  }),
                  (a = null),
                  (l = null),
                  (c = 406),
                  (u = "Not Acceptable"))
                : a.length === 1
                ? (a = a[0])
                : (a = null));
        } else {
          var x;
          const m = await o.text();
          try {
            (i = JSON.parse(m)),
              Array.isArray(i) &&
                o.status === 404 &&
                ((a = []), (i = null), (c = 200), (u = "OK"));
          } catch {
            o.status === 404 && m === ""
              ? ((c = 204), (u = "No Content"))
              : (i = { message: m });
          }
          if (
            (i &&
              r.isMaybeSingle &&
              !(i == null || (x = i.details) === null || x === void 0) &&
              x.includes("0 rows") &&
              ((i = null), (c = 200), (u = "OK")),
            i && r.shouldThrowOnError)
          )
            throw new UR(i);
        }
        return { error: i, data: a, count: l, status: c, statusText: u };
      });
      return (
        this.shouldThrowOnError ||
          (s = s.catch((o) => {
            var i;
            let a = "",
              l = "",
              c = "";
            const u = o == null ? void 0 : o.cause;
            if (u) {
              var d, p, h, x;
              const w =
                  (d = u == null ? void 0 : u.message) !== null && d !== void 0
                    ? d
                    : "",
                g =
                  (p = u == null ? void 0 : u.code) !== null && p !== void 0
                    ? p
                    : "";
              (a = `${
                (h = o == null ? void 0 : o.name) !== null && h !== void 0
                  ? h
                  : "FetchError"
              }: ${o == null ? void 0 : o.message}`),
                (a += `

Caused by: ${
                  (x = u == null ? void 0 : u.name) !== null && x !== void 0
                    ? x
                    : "Error"
                }: ${w}`),
                g && (a += ` (${g})`),
                u != null &&
                  u.stack &&
                  (a += `
${u.stack}`);
            } else {
              var m;
              a =
                (m = o == null ? void 0 : o.stack) !== null && m !== void 0
                  ? m
                  : "";
            }
            const y = this.url.toString().length;
            return (
              (o == null ? void 0 : o.name) === "AbortError" ||
              (o == null ? void 0 : o.code) === "ABORT_ERR"
                ? ((c = ""),
                  (l = "Request was aborted (timeout or manual cancellation)"),
                  y > this.urlLengthLimit &&
                    (l += `. Note: Your request URL is ${y} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`))
                : ((u == null ? void 0 : u.name) === "HeadersOverflowError" ||
                    (u == null ? void 0 : u.code) ===
                      "UND_ERR_HEADERS_OVERFLOW") &&
                  ((c = ""),
                  (l = "HTTP headers exceeded server limits (typically 16KB)"),
                  y > this.urlLengthLimit &&
                    (l += `. Your request URL is ${y} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),
              {
                error: {
                  message: `${
                    (i = o == null ? void 0 : o.name) !== null && i !== void 0
                      ? i
                      : "FetchError"
                  }: ${o == null ? void 0 : o.message}`,
                  details: a,
                  hint: l,
                  code: c,
                },
                data: null,
                count: null,
                status: 0,
                statusText: "",
              }
            );
          })),
        s.then(e, t)
      );
    }
    returns() {
      return this;
    }
    overrideTypes() {
      return this;
    }
  },
  BR = class extends FR {
    select(e) {
      let t = !1;
      const r = (e ?? "*")
        .split("")
        .map((n) => (/\s/.test(n) && !t ? "" : (n === '"' && (t = !t), n)))
        .join("");
      return (
        this.url.searchParams.set("select", r),
        this.headers.append("Prefer", "return=representation"),
        this
      );
    }
    order(
      e,
      {
        ascending: t = !0,
        nullsFirst: r,
        foreignTable: n,
        referencedTable: s = n,
      } = {}
    ) {
      const o = s ? `${s}.order` : "order",
        i = this.url.searchParams.get(o);
      return (
        this.url.searchParams.set(
          o,
          `${i ? `${i},` : ""}${e}.${t ? "asc" : "desc"}${
            r === void 0 ? "" : r ? ".nullsfirst" : ".nullslast"
          }`
        ),
        this
      );
    }
    limit(e, { foreignTable: t, referencedTable: r = t } = {}) {
      const n = typeof r > "u" ? "limit" : `${r}.limit`;
      return this.url.searchParams.set(n, `${e}`), this;
    }
    range(e, t, { foreignTable: r, referencedTable: n = r } = {}) {
      const s = typeof n > "u" ? "offset" : `${n}.offset`,
        o = typeof n > "u" ? "limit" : `${n}.limit`;
      return (
        this.url.searchParams.set(s, `${e}`),
        this.url.searchParams.set(o, `${t - e + 1}`),
        this
      );
    }
    abortSignal(e) {
      return (this.signal = e), this;
    }
    single() {
      return (
        this.headers.set("Accept", "application/vnd.pgrst.object+json"), this
      );
    }
    maybeSingle() {
      return (
        this.method === "GET"
          ? this.headers.set("Accept", "application/json")
          : this.headers.set("Accept", "application/vnd.pgrst.object+json"),
        (this.isMaybeSingle = !0),
        this
      );
    }
    csv() {
      return this.headers.set("Accept", "text/csv"), this;
    }
    geojson() {
      return this.headers.set("Accept", "application/geo+json"), this;
    }
    explain({
      analyze: e = !1,
      verbose: t = !1,
      settings: r = !1,
      buffers: n = !1,
      wal: s = !1,
      format: o = "text",
    } = {}) {
      var i;
      const a = [
          e ? "analyze" : null,
          t ? "verbose" : null,
          r ? "settings" : null,
          n ? "buffers" : null,
          s ? "wal" : null,
        ]
          .filter(Boolean)
          .join("|"),
        l =
          (i = this.headers.get("Accept")) !== null && i !== void 0
            ? i
            : "application/json";
      return (
        this.headers.set(
          "Accept",
          `application/vnd.pgrst.plan+${o}; for="${l}"; options=${a};`
        ),
        o === "json" ? this : this
      );
    }
    rollback() {
      return this.headers.append("Prefer", "tx=rollback"), this;
    }
    returns() {
      return this;
    }
    maxAffected(e) {
      return (
        this.headers.append("Prefer", "handling=strict"),
        this.headers.append("Prefer", `max-affected=${e}`),
        this
      );
    }
  };
const Mm = new RegExp("[,()]");
var Ms = class extends BR {
    eq(e, t) {
      return this.url.searchParams.append(e, `eq.${t}`), this;
    }
    neq(e, t) {
      return this.url.searchParams.append(e, `neq.${t}`), this;
    }
    gt(e, t) {
      return this.url.searchParams.append(e, `gt.${t}`), this;
    }
    gte(e, t) {
      return this.url.searchParams.append(e, `gte.${t}`), this;
    }
    lt(e, t) {
      return this.url.searchParams.append(e, `lt.${t}`), this;
    }
    lte(e, t) {
      return this.url.searchParams.append(e, `lte.${t}`), this;
    }
    like(e, t) {
      return this.url.searchParams.append(e, `like.${t}`), this;
    }
    likeAllOf(e, t) {
      return (
        this.url.searchParams.append(e, `like(all).{${t.join(",")}}`), this
      );
    }
    likeAnyOf(e, t) {
      return (
        this.url.searchParams.append(e, `like(any).{${t.join(",")}}`), this
      );
    }
    ilike(e, t) {
      return this.url.searchParams.append(e, `ilike.${t}`), this;
    }
    ilikeAllOf(e, t) {
      return (
        this.url.searchParams.append(e, `ilike(all).{${t.join(",")}}`), this
      );
    }
    ilikeAnyOf(e, t) {
      return (
        this.url.searchParams.append(e, `ilike(any).{${t.join(",")}}`), this
      );
    }
    regexMatch(e, t) {
      return this.url.searchParams.append(e, `match.${t}`), this;
    }
    regexIMatch(e, t) {
      return this.url.searchParams.append(e, `imatch.${t}`), this;
    }
    is(e, t) {
      return this.url.searchParams.append(e, `is.${t}`), this;
    }
    isDistinct(e, t) {
      return this.url.searchParams.append(e, `isdistinct.${t}`), this;
    }
    in(e, t) {
      const r = Array.from(new Set(t))
        .map((n) => (typeof n == "string" && Mm.test(n) ? `"${n}"` : `${n}`))
        .join(",");
      return this.url.searchParams.append(e, `in.(${r})`), this;
    }
    notIn(e, t) {
      const r = Array.from(new Set(t))
        .map((n) => (typeof n == "string" && Mm.test(n) ? `"${n}"` : `${n}`))
        .join(",");
      return this.url.searchParams.append(e, `not.in.(${r})`), this;
    }
    contains(e, t) {
      return (
        typeof t == "string"
          ? this.url.searchParams.append(e, `cs.${t}`)
          : Array.isArray(t)
          ? this.url.searchParams.append(e, `cs.{${t.join(",")}}`)
          : this.url.searchParams.append(e, `cs.${JSON.stringify(t)}`),
        this
      );
    }
    containedBy(e, t) {
      return (
        typeof t == "string"
          ? this.url.searchParams.append(e, `cd.${t}`)
          : Array.isArray(t)
          ? this.url.searchParams.append(e, `cd.{${t.join(",")}}`)
          : this.url.searchParams.append(e, `cd.${JSON.stringify(t)}`),
        this
      );
    }
    rangeGt(e, t) {
      return this.url.searchParams.append(e, `sr.${t}`), this;
    }
    rangeGte(e, t) {
      return this.url.searchParams.append(e, `nxl.${t}`), this;
    }
    rangeLt(e, t) {
      return this.url.searchParams.append(e, `sl.${t}`), this;
    }
    rangeLte(e, t) {
      return this.url.searchParams.append(e, `nxr.${t}`), this;
    }
    rangeAdjacent(e, t) {
      return this.url.searchParams.append(e, `adj.${t}`), this;
    }
    overlaps(e, t) {
      return (
        typeof t == "string"
          ? this.url.searchParams.append(e, `ov.${t}`)
          : this.url.searchParams.append(e, `ov.{${t.join(",")}}`),
        this
      );
    }
    textSearch(e, t, { config: r, type: n } = {}) {
      let s = "";
      n === "plain"
        ? (s = "pl")
        : n === "phrase"
        ? (s = "ph")
        : n === "websearch" && (s = "w");
      const o = r === void 0 ? "" : `(${r})`;
      return this.url.searchParams.append(e, `${s}fts${o}.${t}`), this;
    }
    match(e) {
      return (
        Object.entries(e)
          .filter(([t, r]) => r !== void 0)
          .forEach(([t, r]) => {
            this.url.searchParams.append(t, `eq.${r}`);
          }),
        this
      );
    }
    not(e, t, r) {
      return this.url.searchParams.append(e, `not.${t}.${r}`), this;
    }
    or(e, { foreignTable: t, referencedTable: r = t } = {}) {
      const n = r ? `${r}.or` : "or";
      return this.url.searchParams.append(n, `(${e})`), this;
    }
    filter(e, t, r) {
      return this.url.searchParams.append(e, `${t}.${r}`), this;
    }
  },
  zR = class {
    constructor(
      e,
      { headers: t = {}, schema: r, fetch: n, urlLengthLimit: s = 8e3 }
    ) {
      (this.url = e),
        (this.headers = new Headers(t)),
        (this.schema = r),
        (this.fetch = n),
        (this.urlLengthLimit = s);
    }
    cloneRequestState() {
      return {
        url: new URL(this.url.toString()),
        headers: new Headers(this.headers),
      };
    }
    select(e, t) {
      const { head: r = !1, count: n } = t ?? {},
        s = r ? "HEAD" : "GET";
      let o = !1;
      const i = (e ?? "*")
          .split("")
          .map((c) => (/\s/.test(c) && !o ? "" : (c === '"' && (o = !o), c)))
          .join(""),
        { url: a, headers: l } = this.cloneRequestState();
      return (
        a.searchParams.set("select", i),
        n && l.append("Prefer", `count=${n}`),
        new Ms({
          method: s,
          url: a,
          headers: l,
          schema: this.schema,
          fetch: this.fetch,
          urlLengthLimit: this.urlLengthLimit,
        })
      );
    }
    insert(e, { count: t, defaultToNull: r = !0 } = {}) {
      var n;
      const s = "POST",
        { url: o, headers: i } = this.cloneRequestState();
      if (
        (t && i.append("Prefer", `count=${t}`),
        r || i.append("Prefer", "missing=default"),
        Array.isArray(e))
      ) {
        const a = e.reduce((l, c) => l.concat(Object.keys(c)), []);
        if (a.length > 0) {
          const l = [...new Set(a)].map((c) => `"${c}"`);
          o.searchParams.set("columns", l.join(","));
        }
      }
      return new Ms({
        method: s,
        url: o,
        headers: i,
        schema: this.schema,
        body: e,
        fetch: (n = this.fetch) !== null && n !== void 0 ? n : fetch,
        urlLengthLimit: this.urlLengthLimit,
      });
    }
    upsert(
      e,
      {
        onConflict: t,
        ignoreDuplicates: r = !1,
        count: n,
        defaultToNull: s = !0,
      } = {}
    ) {
      var o;
      const i = "POST",
        { url: a, headers: l } = this.cloneRequestState();
      if (
        (l.append("Prefer", `resolution=${r ? "ignore" : "merge"}-duplicates`),
        t !== void 0 && a.searchParams.set("on_conflict", t),
        n && l.append("Prefer", `count=${n}`),
        s || l.append("Prefer", "missing=default"),
        Array.isArray(e))
      ) {
        const c = e.reduce((u, d) => u.concat(Object.keys(d)), []);
        if (c.length > 0) {
          const u = [...new Set(c)].map((d) => `"${d}"`);
          a.searchParams.set("columns", u.join(","));
        }
      }
      return new Ms({
        method: i,
        url: a,
        headers: l,
        schema: this.schema,
        body: e,
        fetch: (o = this.fetch) !== null && o !== void 0 ? o : fetch,
        urlLengthLimit: this.urlLengthLimit,
      });
    }
    update(e, { count: t } = {}) {
      var r;
      const n = "PATCH",
        { url: s, headers: o } = this.cloneRequestState();
      return (
        t && o.append("Prefer", `count=${t}`),
        new Ms({
          method: n,
          url: s,
          headers: o,
          schema: this.schema,
          body: e,
          fetch: (r = this.fetch) !== null && r !== void 0 ? r : fetch,
          urlLengthLimit: this.urlLengthLimit,
        })
      );
    }
    delete({ count: e } = {}) {
      var t;
      const r = "DELETE",
        { url: n, headers: s } = this.cloneRequestState();
      return (
        e && s.append("Prefer", `count=${e}`),
        new Ms({
          method: r,
          url: n,
          headers: s,
          schema: this.schema,
          fetch: (t = this.fetch) !== null && t !== void 0 ? t : fetch,
          urlLengthLimit: this.urlLengthLimit,
        })
      );
    }
  };
function Ji(e) {
  "@babel/helpers - typeof";
  return (
    (Ji =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Ji(e)
  );
}
function HR(e, t) {
  if (Ji(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (Ji(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function WR(e) {
  var t = HR(e, "string");
  return Ji(t) == "symbol" ? t : t + "";
}
function VR(e, t, r) {
  return (
    (t = WR(t)) in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Um(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t &&
      (n = n.filter(function (s) {
        return Object.getOwnPropertyDescriptor(e, s).enumerable;
      })),
      r.push.apply(r, n);
  }
  return r;
}
function Fa(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Um(Object(r), !0).forEach(function (n) {
          VR(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
      : Um(Object(r)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
        });
  }
  return e;
}
var KR = class Pw {
  constructor(
    t,
    {
      headers: r = {},
      schema: n,
      fetch: s,
      timeout: o,
      urlLengthLimit: i = 8e3,
    } = {}
  ) {
    (this.url = t),
      (this.headers = new Headers(r)),
      (this.schemaName = n),
      (this.urlLengthLimit = i);
    const a = s ?? globalThis.fetch;
    o !== void 0 && o > 0
      ? (this.fetch = (l, c) => {
          const u = new AbortController(),
            d = setTimeout(() => u.abort(), o),
            p = c == null ? void 0 : c.signal;
          if (p) {
            if (p.aborted) return clearTimeout(d), a(l, c);
            const h = () => {
              clearTimeout(d), u.abort();
            };
            return (
              p.addEventListener("abort", h, { once: !0 }),
              a(l, Fa(Fa({}, c), {}, { signal: u.signal })).finally(() => {
                clearTimeout(d), p.removeEventListener("abort", h);
              })
            );
          }
          return a(l, Fa(Fa({}, c), {}, { signal: u.signal })).finally(() =>
            clearTimeout(d)
          );
        })
      : (this.fetch = a);
  }
  from(t) {
    if (!t || typeof t != "string" || t.trim() === "")
      throw new Error(
        "Invalid relation name: relation must be a non-empty string."
      );
    return new zR(new URL(`${this.url}/${t}`), {
      headers: new Headers(this.headers),
      schema: this.schemaName,
      fetch: this.fetch,
      urlLengthLimit: this.urlLengthLimit,
    });
  }
  schema(t) {
    return new Pw(this.url, {
      headers: this.headers,
      schema: t,
      fetch: this.fetch,
      urlLengthLimit: this.urlLengthLimit,
    });
  }
  rpc(t, r = {}, { head: n = !1, get: s = !1, count: o } = {}) {
    var i;
    let a;
    const l = new URL(`${this.url}/rpc/${t}`);
    let c;
    const u = (h) =>
        h !== null && typeof h == "object" && (!Array.isArray(h) || h.some(u)),
      d = n && Object.values(r).some(u);
    d
      ? ((a = "POST"), (c = r))
      : n || s
      ? ((a = n ? "HEAD" : "GET"),
        Object.entries(r)
          .filter(([h, x]) => x !== void 0)
          .map(([h, x]) => [h, Array.isArray(x) ? `{${x.join(",")}}` : `${x}`])
          .forEach(([h, x]) => {
            l.searchParams.append(h, x);
          }))
      : ((a = "POST"), (c = r));
    const p = new Headers(this.headers);
    return (
      d
        ? p.set("Prefer", o ? `count=${o},return=minimal` : "return=minimal")
        : o && p.set("Prefer", `count=${o}`),
      new Ms({
        method: a,
        url: l,
        headers: p,
        schema: this.schemaName,
        body: c,
        fetch: (i = this.fetch) !== null && i !== void 0 ? i : fetch,
        urlLengthLimit: this.urlLengthLimit,
      })
    );
  }
};
class qR {
  constructor() {}
  static detectEnvironment() {
    var t;
    if (typeof WebSocket < "u")
      return { type: "native", constructor: WebSocket };
    if (typeof globalThis < "u" && typeof globalThis.WebSocket < "u")
      return { type: "native", constructor: globalThis.WebSocket };
    if (typeof global < "u" && typeof global.WebSocket < "u")
      return { type: "native", constructor: global.WebSocket };
    if (
      typeof globalThis < "u" &&
      typeof globalThis.WebSocketPair < "u" &&
      typeof globalThis.WebSocket > "u"
    )
      return {
        type: "cloudflare",
        error:
          "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
        workaround:
          "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.",
      };
    if (
      (typeof globalThis < "u" && globalThis.EdgeRuntime) ||
      (typeof navigator < "u" &&
        !((t = navigator.userAgent) === null || t === void 0) &&
        t.includes("Vercel-Edge"))
    )
      return {
        type: "unsupported",
        error:
          "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
        workaround:
          "Use serverless functions or a different deployment target for WebSocket functionality.",
      };
    const r = globalThis.process;
    if (r) {
      const n = r.versions;
      if (n && n.node) {
        const s = n.node,
          o = parseInt(s.replace(/^v/, "").split(".")[0]);
        return o >= 22
          ? typeof globalThis.WebSocket < "u"
            ? { type: "native", constructor: globalThis.WebSocket }
            : {
                type: "unsupported",
                error: `Node.js ${o} detected but native WebSocket not found.`,
                workaround:
                  "Provide a WebSocket implementation via the transport option.",
              }
          : {
              type: "unsupported",
              error: `Node.js ${o} detected without native WebSocket support.`,
              workaround: `For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`,
            };
      }
    }
    return {
      type: "unsupported",
      error: "Unknown JavaScript runtime without WebSocket support.",
      workaround:
        "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.",
    };
  }
  static getWebSocketConstructor() {
    const t = this.detectEnvironment();
    if (t.constructor) return t.constructor;
    let r = t.error || "WebSocket not supported in this environment.";
    throw (
      (t.workaround &&
        (r += `

Suggested solution: ${t.workaround}`),
      new Error(r))
    );
  }
  static isWebSocketSupported() {
    try {
      const t = this.detectEnvironment();
      return t.type === "native" || t.type === "ws";
    } catch {
      return !1;
    }
  }
}
const GR = "2.100.0",
  JR = `realtime-js/${GR}`,
  QR = "1.0.0",
  Nw = "2.0.0",
  YR = Nw,
  XR = 1e4,
  ZR = 100,
  mn = {
    closed: "closed",
    errored: "errored",
    joined: "joined",
    joining: "joining",
    leaving: "leaving",
  },
  Aw = {
    close: "phx_close",
    error: "phx_error",
    join: "phx_join",
    reply: "phx_reply",
    leave: "phx_leave",
    access_token: "access_token",
  },
  Vd = {
    connecting: "connecting",
    open: "open",
    closing: "closing",
    closed: "closed",
  };
class eP {
  constructor(t) {
    (this.HEADER_LENGTH = 1),
      (this.USER_BROADCAST_PUSH_META_LENGTH = 6),
      (this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }),
      (this.BINARY_ENCODING = 0),
      (this.JSON_ENCODING = 1),
      (this.BROADCAST_EVENT = "broadcast"),
      (this.allowedMetadataKeys = []),
      (this.allowedMetadataKeys = t ?? []);
  }
  encode(t, r) {
    if (
      t.event === this.BROADCAST_EVENT &&
      !(t.payload instanceof ArrayBuffer) &&
      typeof t.payload.event == "string"
    )
      return r(this._binaryEncodeUserBroadcastPush(t));
    let n = [t.join_ref, t.ref, t.topic, t.event, t.payload];
    return r(JSON.stringify(n));
  }
  _binaryEncodeUserBroadcastPush(t) {
    var r;
    return this._isArrayBuffer(
      (r = t.payload) === null || r === void 0 ? void 0 : r.payload
    )
      ? this._encodeBinaryUserBroadcastPush(t)
      : this._encodeJsonUserBroadcastPush(t);
  }
  _encodeBinaryUserBroadcastPush(t) {
    var r, n;
    const s =
      (n = (r = t.payload) === null || r === void 0 ? void 0 : r.payload) !==
        null && n !== void 0
        ? n
        : new ArrayBuffer(0);
    return this._encodeUserBroadcastPush(t, this.BINARY_ENCODING, s);
  }
  _encodeJsonUserBroadcastPush(t) {
    var r, n;
    const s =
        (n = (r = t.payload) === null || r === void 0 ? void 0 : r.payload) !==
          null && n !== void 0
          ? n
          : {},
      i = new TextEncoder().encode(JSON.stringify(s)).buffer;
    return this._encodeUserBroadcastPush(t, this.JSON_ENCODING, i);
  }
  _encodeUserBroadcastPush(t, r, n) {
    var s, o;
    const i = t.topic,
      a = (s = t.ref) !== null && s !== void 0 ? s : "",
      l = (o = t.join_ref) !== null && o !== void 0 ? o : "",
      c = t.payload.event,
      u = this.allowedMetadataKeys
        ? this._pick(t.payload, this.allowedMetadataKeys)
        : {},
      d = Object.keys(u).length === 0 ? "" : JSON.stringify(u);
    if (l.length > 255)
      throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);
    if (a.length > 255)
      throw new Error(`ref length ${a.length} exceeds maximum of 255`);
    if (i.length > 255)
      throw new Error(`topic length ${i.length} exceeds maximum of 255`);
    if (c.length > 255)
      throw new Error(`userEvent length ${c.length} exceeds maximum of 255`);
    if (d.length > 255)
      throw new Error(`metadata length ${d.length} exceeds maximum of 255`);
    const p =
        this.USER_BROADCAST_PUSH_META_LENGTH +
        l.length +
        a.length +
        i.length +
        c.length +
        d.length,
      h = new ArrayBuffer(this.HEADER_LENGTH + p);
    let x = new DataView(h),
      m = 0;
    x.setUint8(m++, this.KINDS.userBroadcastPush),
      x.setUint8(m++, l.length),
      x.setUint8(m++, a.length),
      x.setUint8(m++, i.length),
      x.setUint8(m++, c.length),
      x.setUint8(m++, d.length),
      x.setUint8(m++, r),
      Array.from(l, (w) => x.setUint8(m++, w.charCodeAt(0))),
      Array.from(a, (w) => x.setUint8(m++, w.charCodeAt(0))),
      Array.from(i, (w) => x.setUint8(m++, w.charCodeAt(0))),
      Array.from(c, (w) => x.setUint8(m++, w.charCodeAt(0))),
      Array.from(d, (w) => x.setUint8(m++, w.charCodeAt(0)));
    var y = new Uint8Array(h.byteLength + n.byteLength);
    return (
      y.set(new Uint8Array(h), 0),
      y.set(new Uint8Array(n), h.byteLength),
      y.buffer
    );
  }
  decode(t, r) {
    if (this._isArrayBuffer(t)) {
      let n = this._binaryDecode(t);
      return r(n);
    }
    if (typeof t == "string") {
      const n = JSON.parse(t),
        [s, o, i, a, l] = n;
      return r({ join_ref: s, ref: o, topic: i, event: a, payload: l });
    }
    return r({});
  }
  _binaryDecode(t) {
    const r = new DataView(t),
      n = r.getUint8(0),
      s = new TextDecoder();
    switch (n) {
      case this.KINDS.userBroadcast:
        return this._decodeUserBroadcast(t, r, s);
    }
  }
  _decodeUserBroadcast(t, r, n) {
    const s = r.getUint8(1),
      o = r.getUint8(2),
      i = r.getUint8(3),
      a = r.getUint8(4);
    let l = this.HEADER_LENGTH + 4;
    const c = n.decode(t.slice(l, l + s));
    l = l + s;
    const u = n.decode(t.slice(l, l + o));
    l = l + o;
    const d = n.decode(t.slice(l, l + i));
    l = l + i;
    const p = t.slice(l, t.byteLength),
      h = a === this.JSON_ENCODING ? JSON.parse(n.decode(p)) : p,
      x = { type: this.BROADCAST_EVENT, event: u, payload: h };
    return (
      i > 0 && (x.meta = JSON.parse(d)),
      {
        join_ref: null,
        ref: null,
        topic: c,
        event: this.BROADCAST_EVENT,
        payload: x,
      }
    );
  }
  _isArrayBuffer(t) {
    var r;
    return (
      t instanceof ArrayBuffer ||
      ((r = t == null ? void 0 : t.constructor) === null || r === void 0
        ? void 0
        : r.name) === "ArrayBuffer"
    );
  }
  _pick(t, r) {
    return !t || typeof t != "object"
      ? {}
      : Object.fromEntries(Object.entries(t).filter(([n]) => r.includes(n)));
  }
}
var ye;
(function (e) {
  (e.abstime = "abstime"),
    (e.bool = "bool"),
    (e.date = "date"),
    (e.daterange = "daterange"),
    (e.float4 = "float4"),
    (e.float8 = "float8"),
    (e.int2 = "int2"),
    (e.int4 = "int4"),
    (e.int4range = "int4range"),
    (e.int8 = "int8"),
    (e.int8range = "int8range"),
    (e.json = "json"),
    (e.jsonb = "jsonb"),
    (e.money = "money"),
    (e.numeric = "numeric"),
    (e.oid = "oid"),
    (e.reltime = "reltime"),
    (e.text = "text"),
    (e.time = "time"),
    (e.timestamp = "timestamp"),
    (e.timestamptz = "timestamptz"),
    (e.timetz = "timetz"),
    (e.tsrange = "tsrange"),
    (e.tstzrange = "tstzrange");
})(ye || (ye = {}));
const Fm = (e, t, r = {}) => {
    var n;
    const s = (n = r.skipTypes) !== null && n !== void 0 ? n : [];
    return t
      ? Object.keys(t).reduce((o, i) => ((o[i] = tP(i, e, t, s)), o), {})
      : {};
  },
  tP = (e, t, r, n) => {
    const s = t.find((a) => a.name === e),
      o = s == null ? void 0 : s.type,
      i = r[e];
    return o && !n.includes(o) ? jw(o, i) : Kd(i);
  },
  jw = (e, t) => {
    if (e.charAt(0) === "_") {
      const r = e.slice(1, e.length);
      return oP(t, r);
    }
    switch (e) {
      case ye.bool:
        return rP(t);
      case ye.float4:
      case ye.float8:
      case ye.int2:
      case ye.int4:
      case ye.int8:
      case ye.numeric:
      case ye.oid:
        return nP(t);
      case ye.json:
      case ye.jsonb:
        return sP(t);
      case ye.timestamp:
        return iP(t);
      case ye.abstime:
      case ye.date:
      case ye.daterange:
      case ye.int4range:
      case ye.int8range:
      case ye.money:
      case ye.reltime:
      case ye.text:
      case ye.time:
      case ye.timestamptz:
      case ye.timetz:
      case ye.tsrange:
      case ye.tstzrange:
        return Kd(t);
      default:
        return Kd(t);
    }
  },
  Kd = (e) => e,
  rP = (e) => {
    switch (e) {
      case "t":
        return !0;
      case "f":
        return !1;
      default:
        return e;
    }
  },
  nP = (e) => {
    if (typeof e == "string") {
      const t = parseFloat(e);
      if (!Number.isNaN(t)) return t;
    }
    return e;
  },
  sP = (e) => {
    if (typeof e == "string")
      try {
        return JSON.parse(e);
      } catch {
        return e;
      }
    return e;
  },
  oP = (e, t) => {
    if (typeof e != "string") return e;
    const r = e.length - 1,
      n = e[r];
    if (e[0] === "{" && n === "}") {
      let o;
      const i = e.slice(1, r);
      try {
        o = JSON.parse("[" + i + "]");
      } catch {
        o = i ? i.split(",") : [];
      }
      return o.map((a) => jw(t, a));
    }
    return e;
  },
  iP = (e) => (typeof e == "string" ? e.replace(" ", "T") : e),
  Ow = (e) => {
    const t = new URL(e);
    return (
      (t.protocol = t.protocol.replace(/^ws/i, "http")),
      (t.pathname = t.pathname
        .replace(/\/+$/, "")
        .replace(/\/socket\/websocket$/i, "")
        .replace(/\/socket$/i, "")
        .replace(/\/websocket$/i, "")),
      t.pathname === "" || t.pathname === "/"
        ? (t.pathname = "/api/broadcast")
        : (t.pathname = t.pathname + "/api/broadcast"),
      t.href
    );
  };
var bi = (e) =>
    typeof e == "function"
      ? e
      : function () {
          return e;
        },
  aP = typeof self < "u" ? self : null,
  Us = typeof window < "u" ? window : null,
  wr = aP || Us || globalThis,
  lP = "2.0.0",
  cP = 1e4,
  uP = 1e3,
  _r = { connecting: 0, open: 1, closing: 2, closed: 3 },
  pt = {
    closed: "closed",
    errored: "errored",
    joined: "joined",
    joining: "joining",
    leaving: "leaving",
  },
  Fr = {
    close: "phx_close",
    error: "phx_error",
    join: "phx_join",
    reply: "phx_reply",
    leave: "phx_leave",
  },
  qd = { longpoll: "longpoll", websocket: "websocket" },
  dP = { complete: 4 },
  Gd = "base64url.bearer.phx.",
  Ba = class {
    constructor(e, t, r, n) {
      (this.channel = e),
        (this.event = t),
        (this.payload =
          r ||
          function () {
            return {};
          }),
        (this.receivedResp = null),
        (this.timeout = n),
        (this.timeoutTimer = null),
        (this.recHooks = []),
        (this.sent = !1),
        (this.ref = void 0);
    }
    resend(e) {
      (this.timeout = e), this.reset(), this.send();
    }
    send() {
      this.hasReceived("timeout") ||
        (this.startTimeout(),
        (this.sent = !0),
        this.channel.socket.push({
          topic: this.channel.topic,
          event: this.event,
          payload: this.payload(),
          ref: this.ref,
          join_ref: this.channel.joinRef(),
        }));
    }
    receive(e, t) {
      return (
        this.hasReceived(e) && t(this.receivedResp.response),
        this.recHooks.push({ status: e, callback: t }),
        this
      );
    }
    reset() {
      this.cancelRefEvent(),
        (this.ref = null),
        (this.refEvent = null),
        (this.receivedResp = null),
        (this.sent = !1);
    }
    destroy() {
      this.cancelRefEvent(), this.cancelTimeout();
    }
    matchReceive({ status: e, response: t, _ref: r }) {
      this.recHooks.filter((n) => n.status === e).forEach((n) => n.callback(t));
    }
    cancelRefEvent() {
      this.refEvent && this.channel.off(this.refEvent);
    }
    cancelTimeout() {
      clearTimeout(this.timeoutTimer), (this.timeoutTimer = null);
    }
    startTimeout() {
      this.timeoutTimer && this.cancelTimeout(),
        (this.ref = this.channel.socket.makeRef()),
        (this.refEvent = this.channel.replyEventName(this.ref)),
        this.channel.on(this.refEvent, (e) => {
          this.cancelRefEvent(),
            this.cancelTimeout(),
            (this.receivedResp = e),
            this.matchReceive(e);
        }),
        (this.timeoutTimer = setTimeout(() => {
          this.trigger("timeout", {});
        }, this.timeout));
    }
    hasReceived(e) {
      return this.receivedResp && this.receivedResp.status === e;
    }
    trigger(e, t) {
      this.channel.trigger(this.refEvent, { status: e, response: t });
    }
  },
  Iw = class {
    constructor(e, t) {
      (this.callback = e),
        (this.timerCalc = t),
        (this.timer = void 0),
        (this.tries = 0);
    }
    reset() {
      (this.tries = 0), clearTimeout(this.timer);
    }
    scheduleTimeout() {
      clearTimeout(this.timer),
        (this.timer = setTimeout(() => {
          (this.tries = this.tries + 1), this.callback();
        }, this.timerCalc(this.tries + 1)));
    }
  },
  hP = class {
    constructor(e, t, r) {
      (this.state = pt.closed),
        (this.topic = e),
        (this.params = bi(t || {})),
        (this.socket = r),
        (this.bindings = []),
        (this.bindingRef = 0),
        (this.timeout = this.socket.timeout),
        (this.joinedOnce = !1),
        (this.joinPush = new Ba(this, Fr.join, this.params, this.timeout)),
        (this.pushBuffer = []),
        (this.stateChangeRefs = []),
        (this.rejoinTimer = new Iw(() => {
          this.socket.isConnected() && this.rejoin();
        }, this.socket.rejoinAfterMs)),
        this.stateChangeRefs.push(
          this.socket.onError(() => this.rejoinTimer.reset())
        ),
        this.stateChangeRefs.push(
          this.socket.onOpen(() => {
            this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
          })
        ),
        this.joinPush.receive("ok", () => {
          (this.state = pt.joined),
            this.rejoinTimer.reset(),
            this.pushBuffer.forEach((n) => n.send()),
            (this.pushBuffer = []);
        }),
        this.joinPush.receive("error", (n) => {
          (this.state = pt.errored),
            this.socket.hasLogger() &&
              this.socket.log("channel", `error ${this.topic}`, n),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
        }),
        this.onClose(() => {
          this.rejoinTimer.reset(),
            this.socket.hasLogger() &&
              this.socket.log("channel", `close ${this.topic}`),
            (this.state = pt.closed),
            this.socket.remove(this);
        }),
        this.onError((n) => {
          this.socket.hasLogger() &&
            this.socket.log("channel", `error ${this.topic}`, n),
            this.isJoining() && this.joinPush.reset(),
            (this.state = pt.errored),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
        }),
        this.joinPush.receive("timeout", () => {
          this.socket.hasLogger() &&
            this.socket.log(
              "channel",
              `timeout ${this.topic}`,
              this.joinPush.timeout
            ),
            new Ba(this, Fr.leave, bi({}), this.timeout).send(),
            (this.state = pt.errored),
            this.joinPush.reset(),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
        }),
        this.on(Fr.reply, (n, s) => {
          this.trigger(this.replyEventName(s), n);
        });
    }
    join(e = this.timeout) {
      if (this.joinedOnce)
        throw new Error(
          "tried to join multiple times. 'join' can only be called a single time per channel instance"
        );
      return (
        (this.timeout = e), (this.joinedOnce = !0), this.rejoin(), this.joinPush
      );
    }
    teardown() {
      this.pushBuffer.forEach((e) => e.destroy()),
        (this.pushBuffer = []),
        this.rejoinTimer.reset(),
        this.joinPush.destroy(),
        (this.state = pt.closed),
        (this.bindings = []);
    }
    onClose(e) {
      this.on(Fr.close, e);
    }
    onError(e) {
      return this.on(Fr.error, (t) => e(t));
    }
    on(e, t) {
      let r = this.bindingRef++;
      return this.bindings.push({ event: e, ref: r, callback: t }), r;
    }
    off(e, t) {
      this.bindings = this.bindings.filter(
        (r) => !(r.event === e && (typeof t > "u" || t === r.ref))
      );
    }
    canPush() {
      return this.socket.isConnected() && this.isJoined();
    }
    push(e, t, r = this.timeout) {
      if (((t = t || {}), !this.joinedOnce))
        throw new Error(
          `tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`
        );
      let n = new Ba(
        this,
        e,
        function () {
          return t;
        },
        r
      );
      return (
        this.canPush() ? n.send() : (n.startTimeout(), this.pushBuffer.push(n)),
        n
      );
    }
    leave(e = this.timeout) {
      this.rejoinTimer.reset(),
        this.joinPush.cancelTimeout(),
        (this.state = pt.leaving);
      let t = () => {
          this.socket.hasLogger() &&
            this.socket.log("channel", `leave ${this.topic}`),
            this.trigger(Fr.close, "leave");
        },
        r = new Ba(this, Fr.leave, bi({}), e);
      return (
        r.receive("ok", () => t()).receive("timeout", () => t()),
        r.send(),
        this.canPush() || r.trigger("ok", {}),
        r
      );
    }
    onMessage(e, t, r) {
      return t;
    }
    filterBindings(e, t, r) {
      return !0;
    }
    isMember(e, t, r, n) {
      return this.topic !== e
        ? !1
        : n && n !== this.joinRef()
        ? (this.socket.hasLogger() &&
            this.socket.log("channel", "dropping outdated message", {
              topic: e,
              event: t,
              payload: r,
              joinRef: n,
            }),
          !1)
        : !0;
    }
    joinRef() {
      return this.joinPush.ref;
    }
    rejoin(e = this.timeout) {
      this.isLeaving() ||
        (this.socket.leaveOpenTopic(this.topic),
        (this.state = pt.joining),
        this.joinPush.resend(e));
    }
    trigger(e, t, r, n) {
      let s = this.onMessage(e, t, r, n);
      if (t && !s)
        throw new Error(
          "channel onMessage callbacks must return the payload, modified or unmodified"
        );
      let o = this.bindings.filter(
        (i) => i.event === e && this.filterBindings(i, t, r)
      );
      for (let i = 0; i < o.length; i++)
        o[i].callback(s, r, n || this.joinRef());
    }
    replyEventName(e) {
      return `chan_reply_${e}`;
    }
    isClosed() {
      return this.state === pt.closed;
    }
    isErrored() {
      return this.state === pt.errored;
    }
    isJoined() {
      return this.state === pt.joined;
    }
    isJoining() {
      return this.state === pt.joining;
    }
    isLeaving() {
      return this.state === pt.leaving;
    }
  },
  Gl = class {
    static request(e, t, r, n, s, o, i) {
      if (wr.XDomainRequest) {
        let a = new wr.XDomainRequest();
        return this.xdomainRequest(a, e, t, n, s, o, i);
      } else if (wr.XMLHttpRequest) {
        let a = new wr.XMLHttpRequest();
        return this.xhrRequest(a, e, t, r, n, s, o, i);
      } else {
        if (wr.fetch && wr.AbortController)
          return this.fetchRequest(e, t, r, n, s, o, i);
        throw new Error("No suitable XMLHttpRequest implementation found");
      }
    }
    static fetchRequest(e, t, r, n, s, o, i) {
      let a = { method: e, headers: r, body: n },
        l = null;
      return (
        s &&
          ((l = new AbortController()),
          setTimeout(() => l.abort(), s),
          (a.signal = l.signal)),
        wr
          .fetch(t, a)
          .then((c) => c.text())
          .then((c) => this.parseJSON(c))
          .then((c) => i && i(c))
          .catch((c) => {
            c.name === "AbortError" && o ? o() : i && i(null);
          }),
        l
      );
    }
    static xdomainRequest(e, t, r, n, s, o, i) {
      return (
        (e.timeout = s),
        e.open(t, r),
        (e.onload = () => {
          let a = this.parseJSON(e.responseText);
          i && i(a);
        }),
        o && (e.ontimeout = o),
        (e.onprogress = () => {}),
        e.send(n),
        e
      );
    }
    static xhrRequest(e, t, r, n, s, o, i, a) {
      e.open(t, r, !0), (e.timeout = o);
      for (let [l, c] of Object.entries(n)) e.setRequestHeader(l, c);
      return (
        (e.onerror = () => a && a(null)),
        (e.onreadystatechange = () => {
          if (e.readyState === dP.complete && a) {
            let l = this.parseJSON(e.responseText);
            a(l);
          }
        }),
        i && (e.ontimeout = i),
        e.send(s),
        e
      );
    }
    static parseJSON(e) {
      if (!e || e === "") return null;
      try {
        return JSON.parse(e);
      } catch {
        return console && console.log("failed to parse JSON response", e), null;
      }
    }
    static serialize(e, t) {
      let r = [];
      for (var n in e) {
        if (!Object.prototype.hasOwnProperty.call(e, n)) continue;
        let s = t ? `${t}[${n}]` : n,
          o = e[n];
        typeof o == "object"
          ? r.push(this.serialize(o, s))
          : r.push(encodeURIComponent(s) + "=" + encodeURIComponent(o));
      }
      return r.join("&");
    }
    static appendParams(e, t) {
      if (Object.keys(t).length === 0) return e;
      let r = e.match(/\?/) ? "&" : "?";
      return `${e}${r}${this.serialize(t)}`;
    }
  },
  fP = (e) => {
    let t = "",
      r = new Uint8Array(e),
      n = r.byteLength;
    for (let s = 0; s < n; s++) t += String.fromCharCode(r[s]);
    return btoa(t);
  },
  Rs = class {
    constructor(e, t) {
      t &&
        t.length === 2 &&
        t[1].startsWith(Gd) &&
        (this.authToken = atob(t[1].slice(Gd.length))),
        (this.endPoint = null),
        (this.token = null),
        (this.skipHeartbeat = !0),
        (this.reqs = new Set()),
        (this.awaitingBatchAck = !1),
        (this.currentBatch = null),
        (this.currentBatchTimer = null),
        (this.batchBuffer = []),
        (this.onopen = function () {}),
        (this.onerror = function () {}),
        (this.onmessage = function () {}),
        (this.onclose = function () {}),
        (this.pollEndpoint = this.normalizeEndpoint(e)),
        (this.readyState = _r.connecting),
        setTimeout(() => this.poll(), 0);
    }
    normalizeEndpoint(e) {
      return e
        .replace("ws://", "http://")
        .replace("wss://", "https://")
        .replace(new RegExp("(.*)/" + qd.websocket), "$1/" + qd.longpoll);
    }
    endpointURL() {
      return Gl.appendParams(this.pollEndpoint, { token: this.token });
    }
    closeAndRetry(e, t, r) {
      this.close(e, t, r), (this.readyState = _r.connecting);
    }
    ontimeout() {
      this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
    }
    isActive() {
      return this.readyState === _r.open || this.readyState === _r.connecting;
    }
    poll() {
      const e = { Accept: "application/json" };
      this.authToken && (e["X-Phoenix-AuthToken"] = this.authToken),
        this.ajax(
          "GET",
          e,
          null,
          () => this.ontimeout(),
          (t) => {
            if (t) {
              var { status: r, token: n, messages: s } = t;
              if (r === 410 && this.token !== null) {
                this.onerror(410), this.closeAndRetry(3410, "session_gone", !1);
                return;
              }
              this.token = n;
            } else r = 0;
            switch (r) {
              case 200:
                s.forEach((o) => {
                  setTimeout(() => this.onmessage({ data: o }), 0);
                }),
                  this.poll();
                break;
              case 204:
                this.poll();
                break;
              case 410:
                (this.readyState = _r.open), this.onopen({}), this.poll();
                break;
              case 403:
                this.onerror(403), this.close(1008, "forbidden", !1);
                break;
              case 0:
              case 500:
                this.onerror(500),
                  this.closeAndRetry(1011, "internal server error", 500);
                break;
              default:
                throw new Error(`unhandled poll status ${r}`);
            }
          }
        );
    }
    send(e) {
      typeof e != "string" && (e = fP(e)),
        this.currentBatch
          ? this.currentBatch.push(e)
          : this.awaitingBatchAck
          ? this.batchBuffer.push(e)
          : ((this.currentBatch = [e]),
            (this.currentBatchTimer = setTimeout(() => {
              this.batchSend(this.currentBatch), (this.currentBatch = null);
            }, 0)));
    }
    batchSend(e) {
      (this.awaitingBatchAck = !0),
        this.ajax(
          "POST",
          { "Content-Type": "application/x-ndjson" },
          e.join(`
`),
          () => this.onerror("timeout"),
          (t) => {
            (this.awaitingBatchAck = !1),
              !t || t.status !== 200
                ? (this.onerror(t && t.status),
                  this.closeAndRetry(1011, "internal server error", !1))
                : this.batchBuffer.length > 0 &&
                  (this.batchSend(this.batchBuffer), (this.batchBuffer = []));
          }
        );
    }
    close(e, t, r) {
      for (let s of this.reqs) s.abort();
      this.readyState = _r.closed;
      let n = Object.assign(
        { code: 1e3, reason: void 0, wasClean: !0 },
        { code: e, reason: t, wasClean: r }
      );
      (this.batchBuffer = []),
        clearTimeout(this.currentBatchTimer),
        (this.currentBatchTimer = null),
        typeof CloseEvent < "u"
          ? this.onclose(new CloseEvent("close", n))
          : this.onclose(n);
    }
    ajax(e, t, r, n, s) {
      let o,
        i = () => {
          this.reqs.delete(o), n();
        };
      (o = Gl.request(e, this.endpointURL(), t, r, this.timeout, i, (a) => {
        this.reqs.delete(o), this.isActive() && s(a);
      })),
        this.reqs.add(o);
    }
  },
  pP = class ai {
    constructor(t, r = {}) {
      let n = r.events || { state: "presence_state", diff: "presence_diff" };
      (this.state = {}),
        (this.pendingDiffs = []),
        (this.channel = t),
        (this.joinRef = null),
        (this.caller = {
          onJoin: function () {},
          onLeave: function () {},
          onSync: function () {},
        }),
        this.channel.on(n.state, (s) => {
          let { onJoin: o, onLeave: i, onSync: a } = this.caller;
          (this.joinRef = this.channel.joinRef()),
            (this.state = ai.syncState(this.state, s, o, i)),
            this.pendingDiffs.forEach((l) => {
              this.state = ai.syncDiff(this.state, l, o, i);
            }),
            (this.pendingDiffs = []),
            a();
        }),
        this.channel.on(n.diff, (s) => {
          let { onJoin: o, onLeave: i, onSync: a } = this.caller;
          this.inPendingSyncState()
            ? this.pendingDiffs.push(s)
            : ((this.state = ai.syncDiff(this.state, s, o, i)), a());
        });
    }
    onJoin(t) {
      this.caller.onJoin = t;
    }
    onLeave(t) {
      this.caller.onLeave = t;
    }
    onSync(t) {
      this.caller.onSync = t;
    }
    list(t) {
      return ai.list(this.state, t);
    }
    inPendingSyncState() {
      return !this.joinRef || this.joinRef !== this.channel.joinRef();
    }
    static syncState(t, r, n, s) {
      let o = this.clone(t),
        i = {},
        a = {};
      return (
        this.map(o, (l, c) => {
          r[l] || (a[l] = c);
        }),
        this.map(r, (l, c) => {
          let u = o[l];
          if (u) {
            let d = c.metas.map((m) => m.phx_ref),
              p = u.metas.map((m) => m.phx_ref),
              h = c.metas.filter((m) => p.indexOf(m.phx_ref) < 0),
              x = u.metas.filter((m) => d.indexOf(m.phx_ref) < 0);
            h.length > 0 && ((i[l] = c), (i[l].metas = h)),
              x.length > 0 && ((a[l] = this.clone(u)), (a[l].metas = x));
          } else i[l] = c;
        }),
        this.syncDiff(o, { joins: i, leaves: a }, n, s)
      );
    }
    static syncDiff(t, r, n, s) {
      let { joins: o, leaves: i } = this.clone(r);
      return (
        n || (n = function () {}),
        s || (s = function () {}),
        this.map(o, (a, l) => {
          let c = t[a];
          if (((t[a] = this.clone(l)), c)) {
            let u = t[a].metas.map((p) => p.phx_ref),
              d = c.metas.filter((p) => u.indexOf(p.phx_ref) < 0);
            t[a].metas.unshift(...d);
          }
          n(a, c, l);
        }),
        this.map(i, (a, l) => {
          let c = t[a];
          if (!c) return;
          let u = l.metas.map((d) => d.phx_ref);
          (c.metas = c.metas.filter((d) => u.indexOf(d.phx_ref) < 0)),
            s(a, c, l),
            c.metas.length === 0 && delete t[a];
        }),
        t
      );
    }
    static list(t, r) {
      return (
        r ||
          (r = function (n, s) {
            return s;
          }),
        this.map(t, (n, s) => r(n, s))
      );
    }
    static map(t, r) {
      return Object.getOwnPropertyNames(t).map((n) => r(n, t[n]));
    }
    static clone(t) {
      return JSON.parse(JSON.stringify(t));
    }
  },
  za = {
    HEADER_LENGTH: 1,
    META_LENGTH: 4,
    KINDS: { push: 0, reply: 1, broadcast: 2 },
    encode(e, t) {
      if (e.payload.constructor === ArrayBuffer) return t(this.binaryEncode(e));
      {
        let r = [e.join_ref, e.ref, e.topic, e.event, e.payload];
        return t(JSON.stringify(r));
      }
    },
    decode(e, t) {
      if (e.constructor === ArrayBuffer) return t(this.binaryDecode(e));
      {
        let [r, n, s, o, i] = JSON.parse(e);
        return t({ join_ref: r, ref: n, topic: s, event: o, payload: i });
      }
    },
    binaryEncode(e) {
      let { join_ref: t, ref: r, event: n, topic: s, payload: o } = e,
        i = this.META_LENGTH + t.length + r.length + s.length + n.length,
        a = new ArrayBuffer(this.HEADER_LENGTH + i),
        l = new DataView(a),
        c = 0;
      l.setUint8(c++, this.KINDS.push),
        l.setUint8(c++, t.length),
        l.setUint8(c++, r.length),
        l.setUint8(c++, s.length),
        l.setUint8(c++, n.length),
        Array.from(t, (d) => l.setUint8(c++, d.charCodeAt(0))),
        Array.from(r, (d) => l.setUint8(c++, d.charCodeAt(0))),
        Array.from(s, (d) => l.setUint8(c++, d.charCodeAt(0))),
        Array.from(n, (d) => l.setUint8(c++, d.charCodeAt(0)));
      var u = new Uint8Array(a.byteLength + o.byteLength);
      return (
        u.set(new Uint8Array(a), 0),
        u.set(new Uint8Array(o), a.byteLength),
        u.buffer
      );
    },
    binaryDecode(e) {
      let t = new DataView(e),
        r = t.getUint8(0),
        n = new TextDecoder();
      switch (r) {
        case this.KINDS.push:
          return this.decodePush(e, t, n);
        case this.KINDS.reply:
          return this.decodeReply(e, t, n);
        case this.KINDS.broadcast:
          return this.decodeBroadcast(e, t, n);
      }
    },
    decodePush(e, t, r) {
      let n = t.getUint8(1),
        s = t.getUint8(2),
        o = t.getUint8(3),
        i = this.HEADER_LENGTH + this.META_LENGTH - 1,
        a = r.decode(e.slice(i, i + n));
      i = i + n;
      let l = r.decode(e.slice(i, i + s));
      i = i + s;
      let c = r.decode(e.slice(i, i + o));
      i = i + o;
      let u = e.slice(i, e.byteLength);
      return { join_ref: a, ref: null, topic: l, event: c, payload: u };
    },
    decodeReply(e, t, r) {
      let n = t.getUint8(1),
        s = t.getUint8(2),
        o = t.getUint8(3),
        i = t.getUint8(4),
        a = this.HEADER_LENGTH + this.META_LENGTH,
        l = r.decode(e.slice(a, a + n));
      a = a + n;
      let c = r.decode(e.slice(a, a + s));
      a = a + s;
      let u = r.decode(e.slice(a, a + o));
      a = a + o;
      let d = r.decode(e.slice(a, a + i));
      a = a + i;
      let p = e.slice(a, e.byteLength),
        h = { status: d, response: p };
      return { join_ref: l, ref: c, topic: u, event: Fr.reply, payload: h };
    },
    decodeBroadcast(e, t, r) {
      let n = t.getUint8(1),
        s = t.getUint8(2),
        o = this.HEADER_LENGTH + 2,
        i = r.decode(e.slice(o, o + n));
      o = o + n;
      let a = r.decode(e.slice(o, o + s));
      o = o + s;
      let l = e.slice(o, e.byteLength);
      return { join_ref: null, ref: null, topic: i, event: a, payload: l };
    },
  },
  mP = class {
    constructor(e, t = {}) {
      (this.stateChangeCallbacks = {
        open: [],
        close: [],
        error: [],
        message: [],
      }),
        (this.channels = []),
        (this.sendBuffer = []),
        (this.ref = 0),
        (this.fallbackRef = null),
        (this.timeout = t.timeout || cP),
        (this.transport = t.transport || wr.WebSocket || Rs),
        (this.conn = void 0),
        (this.primaryPassedHealthCheck = !1),
        (this.longPollFallbackMs = t.longPollFallbackMs),
        (this.fallbackTimer = null),
        (this.sessionStore = t.sessionStorage || (wr && wr.sessionStorage)),
        (this.establishedConnections = 0),
        (this.defaultEncoder = za.encode.bind(za)),
        (this.defaultDecoder = za.decode.bind(za)),
        (this.closeWasClean = !0),
        (this.disconnecting = !1),
        (this.binaryType = t.binaryType || "arraybuffer"),
        (this.connectClock = 1),
        (this.pageHidden = !1),
        (this.encode = void 0),
        (this.decode = void 0),
        this.transport !== Rs
          ? ((this.encode = t.encode || this.defaultEncoder),
            (this.decode = t.decode || this.defaultDecoder))
          : ((this.encode = this.defaultEncoder),
            (this.decode = this.defaultDecoder));
      let r = null;
      Us &&
        Us.addEventListener &&
        (Us.addEventListener("pagehide", (n) => {
          this.conn && (this.disconnect(), (r = this.connectClock));
        }),
        Us.addEventListener("pageshow", (n) => {
          r === this.connectClock && ((r = null), this.connect());
        }),
        Us.addEventListener("visibilitychange", () => {
          document.visibilityState === "hidden"
            ? (this.pageHidden = !0)
            : ((this.pageHidden = !1),
              !this.isConnected() &&
                !this.closeWasClean &&
                this.teardown(() => this.connect()));
        })),
        (this.heartbeatIntervalMs = t.heartbeatIntervalMs || 3e4),
        (this.autoSendHeartbeat = t.autoSendHeartbeat ?? !0),
        (this.heartbeatCallback = t.heartbeatCallback ?? (() => {})),
        (this.rejoinAfterMs = (n) =>
          t.rejoinAfterMs ? t.rejoinAfterMs(n) : [1e3, 2e3, 5e3][n - 1] || 1e4),
        (this.reconnectAfterMs = (n) =>
          t.reconnectAfterMs
            ? t.reconnectAfterMs(n)
            : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][n - 1] || 5e3),
        (this.logger = t.logger || null),
        !this.logger &&
          t.debug &&
          (this.logger = (n, s, o) => {
            console.log(`${n}: ${s}`, o);
          }),
        (this.longpollerTimeout = t.longpollerTimeout || 2e4),
        (this.params = bi(t.params || {})),
        (this.endPoint = `${e}/${qd.websocket}`),
        (this.vsn = t.vsn || lP),
        (this.heartbeatTimeoutTimer = null),
        (this.heartbeatTimer = null),
        (this.heartbeatSentAt = null),
        (this.pendingHeartbeatRef = null),
        (this.reconnectTimer = new Iw(() => {
          if (this.pageHidden) {
            this.log("Not reconnecting as page is hidden!"), this.teardown();
            return;
          }
          this.teardown(async () => {
            t.beforeReconnect && (await t.beforeReconnect()), this.connect();
          });
        }, this.reconnectAfterMs)),
        (this.authToken = t.authToken);
    }
    getLongPollTransport() {
      return Rs;
    }
    replaceTransport(e) {
      this.connectClock++,
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        this.conn && (this.conn.close(), (this.conn = null)),
        (this.transport = e);
    }
    protocol() {
      return location.protocol.match(/^https/) ? "wss" : "ws";
    }
    endPointURL() {
      let e = Gl.appendParams(Gl.appendParams(this.endPoint, this.params()), {
        vsn: this.vsn,
      });
      return e.charAt(0) !== "/"
        ? e
        : e.charAt(1) === "/"
        ? `${this.protocol()}:${e}`
        : `${this.protocol()}://${location.host}${e}`;
    }
    disconnect(e, t, r) {
      this.connectClock++,
        (this.disconnecting = !0),
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        this.teardown(
          () => {
            (this.disconnecting = !1), e && e();
          },
          t,
          r
        );
    }
    connect(e) {
      e &&
        (console &&
          console.log(
            "passing params to connect is deprecated. Instead pass :params to the Socket constructor"
          ),
        (this.params = bi(e))),
        !(this.conn && !this.disconnecting) &&
          (this.longPollFallbackMs && this.transport !== Rs
            ? this.connectWithFallback(Rs, this.longPollFallbackMs)
            : this.transportConnect());
    }
    log(e, t, r) {
      this.logger && this.logger(e, t, r);
    }
    hasLogger() {
      return this.logger !== null;
    }
    onOpen(e) {
      let t = this.makeRef();
      return this.stateChangeCallbacks.open.push([t, e]), t;
    }
    onClose(e) {
      let t = this.makeRef();
      return this.stateChangeCallbacks.close.push([t, e]), t;
    }
    onError(e) {
      let t = this.makeRef();
      return this.stateChangeCallbacks.error.push([t, e]), t;
    }
    onMessage(e) {
      let t = this.makeRef();
      return this.stateChangeCallbacks.message.push([t, e]), t;
    }
    onHeartbeat(e) {
      this.heartbeatCallback = e;
    }
    ping(e) {
      if (!this.isConnected()) return !1;
      let t = this.makeRef(),
        r = Date.now();
      this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: t });
      let n = this.onMessage((s) => {
        s.ref === t && (this.off([n]), e(Date.now() - r));
      });
      return !0;
    }
    transportName(e) {
      switch (e) {
        case Rs:
          return "LongPoll";
        default:
          return e.name;
      }
    }
    transportConnect() {
      this.connectClock++, (this.closeWasClean = !1);
      let e;
      this.authToken &&
        (e = ["phoenix", `${Gd}${btoa(this.authToken).replace(/=/g, "")}`]),
        (this.conn = new this.transport(this.endPointURL(), e)),
        (this.conn.binaryType = this.binaryType),
        (this.conn.timeout = this.longpollerTimeout),
        (this.conn.onopen = () => this.onConnOpen()),
        (this.conn.onerror = (t) => this.onConnError(t)),
        (this.conn.onmessage = (t) => this.onConnMessage(t)),
        (this.conn.onclose = (t) => this.onConnClose(t));
    }
    getSession(e) {
      return this.sessionStore && this.sessionStore.getItem(e);
    }
    storeSession(e, t) {
      this.sessionStore && this.sessionStore.setItem(e, t);
    }
    connectWithFallback(e, t = 2500) {
      clearTimeout(this.fallbackTimer);
      let r = !1,
        n = !0,
        s,
        o,
        i = this.transportName(e),
        a = (l) => {
          this.log("transport", `falling back to ${i}...`, l),
            this.off([s, o]),
            (n = !1),
            this.replaceTransport(e),
            this.transportConnect();
        };
      if (this.getSession(`phx:fallback:${i}`)) return a("memorized");
      (this.fallbackTimer = setTimeout(a, t)),
        (o = this.onError((l) => {
          this.log("transport", "error", l),
            n && !r && (clearTimeout(this.fallbackTimer), a(l));
        })),
        this.fallbackRef && this.off([this.fallbackRef]),
        (this.fallbackRef = this.onOpen(() => {
          if (((r = !0), !n)) {
            let l = this.transportName(e);
            return (
              this.primaryPassedHealthCheck ||
                this.storeSession(`phx:fallback:${l}`, "true"),
              this.log("transport", `established ${l} fallback`)
            );
          }
          clearTimeout(this.fallbackTimer),
            (this.fallbackTimer = setTimeout(a, t)),
            this.ping((l) => {
              this.log("transport", "connected to primary after", l),
                (this.primaryPassedHealthCheck = !0),
                clearTimeout(this.fallbackTimer);
            });
        })),
        this.transportConnect();
    }
    clearHeartbeats() {
      clearTimeout(this.heartbeatTimer),
        clearTimeout(this.heartbeatTimeoutTimer);
    }
    onConnOpen() {
      this.hasLogger() &&
        this.log("transport", `connected to ${this.endPointURL()}`),
        (this.closeWasClean = !1),
        (this.disconnecting = !1),
        this.establishedConnections++,
        this.flushSendBuffer(),
        this.reconnectTimer.reset(),
        this.autoSendHeartbeat && this.resetHeartbeat(),
        this.triggerStateCallbacks("open");
    }
    heartbeatTimeout() {
      if (this.pendingHeartbeatRef) {
        (this.pendingHeartbeatRef = null),
          (this.heartbeatSentAt = null),
          this.hasLogger() &&
            this.log(
              "transport",
              "heartbeat timeout. Attempting to re-establish connection"
            );
        try {
          this.heartbeatCallback("timeout");
        } catch (e) {
          this.log("error", "error in heartbeat callback", e);
        }
        this.triggerChanError(),
          (this.closeWasClean = !1),
          this.teardown(
            () => this.reconnectTimer.scheduleTimeout(),
            uP,
            "heartbeat timeout"
          );
      }
    }
    resetHeartbeat() {
      (this.conn && this.conn.skipHeartbeat) ||
        ((this.pendingHeartbeatRef = null),
        this.clearHeartbeats(),
        (this.heartbeatTimer = setTimeout(
          () => this.sendHeartbeat(),
          this.heartbeatIntervalMs
        )));
    }
    teardown(e, t, r) {
      if (!this.conn) return e && e();
      const n = this.conn;
      this.waitForBufferDone(n, () => {
        t ? n.close(t, r || "") : n.close(),
          this.waitForSocketClosed(n, () => {
            this.conn === n &&
              ((this.conn.onopen = function () {}),
              (this.conn.onerror = function () {}),
              (this.conn.onmessage = function () {}),
              (this.conn.onclose = function () {}),
              (this.conn = null)),
              e && e();
          });
      });
    }
    waitForBufferDone(e, t, r = 1) {
      if (r === 5 || !e.bufferedAmount) {
        t();
        return;
      }
      setTimeout(() => {
        this.waitForBufferDone(e, t, r + 1);
      }, 150 * r);
    }
    waitForSocketClosed(e, t, r = 1) {
      if (r === 5 || e.readyState === _r.closed) {
        t();
        return;
      }
      setTimeout(() => {
        this.waitForSocketClosed(e, t, r + 1);
      }, 150 * r);
    }
    onConnClose(e) {
      this.conn && (this.conn.onclose = () => {}),
        this.hasLogger() && this.log("transport", "close", e),
        this.triggerChanError(),
        this.clearHeartbeats(),
        this.closeWasClean || this.reconnectTimer.scheduleTimeout(),
        this.triggerStateCallbacks("close", e);
    }
    onConnError(e) {
      this.hasLogger() && this.log("transport", e);
      let t = this.transport,
        r = this.establishedConnections;
      this.triggerStateCallbacks("error", e, t, r),
        (t === this.transport || r > 0) && this.triggerChanError();
    }
    triggerChanError() {
      this.channels.forEach((e) => {
        e.isErrored() || e.isLeaving() || e.isClosed() || e.trigger(Fr.error);
      });
    }
    connectionState() {
      switch (this.conn && this.conn.readyState) {
        case _r.connecting:
          return "connecting";
        case _r.open:
          return "open";
        case _r.closing:
          return "closing";
        default:
          return "closed";
      }
    }
    isConnected() {
      return this.connectionState() === "open";
    }
    remove(e) {
      this.off(e.stateChangeRefs),
        (this.channels = this.channels.filter((t) => t !== e));
    }
    off(e) {
      for (let t in this.stateChangeCallbacks)
        this.stateChangeCallbacks[t] = this.stateChangeCallbacks[t].filter(
          ([r]) => e.indexOf(r) === -1
        );
    }
    channel(e, t = {}) {
      let r = new hP(e, t, this);
      return this.channels.push(r), r;
    }
    push(e) {
      if (this.hasLogger()) {
        let { topic: t, event: r, payload: n, ref: s, join_ref: o } = e;
        this.log("push", `${t} ${r} (${o}, ${s})`, n);
      }
      this.isConnected()
        ? this.encode(e, (t) => this.conn.send(t))
        : this.sendBuffer.push(() => this.encode(e, (t) => this.conn.send(t)));
    }
    makeRef() {
      let e = this.ref + 1;
      return (
        e === this.ref ? (this.ref = 0) : (this.ref = e), this.ref.toString()
      );
    }
    sendHeartbeat() {
      if (!this.isConnected()) {
        try {
          this.heartbeatCallback("disconnected");
        } catch (e) {
          this.log("error", "error in heartbeat callback", e);
        }
        return;
      }
      if (this.pendingHeartbeatRef) {
        this.heartbeatTimeout();
        return;
      }
      (this.pendingHeartbeatRef = this.makeRef()),
        (this.heartbeatSentAt = Date.now()),
        this.push({
          topic: "phoenix",
          event: "heartbeat",
          payload: {},
          ref: this.pendingHeartbeatRef,
        });
      try {
        this.heartbeatCallback("sent");
      } catch (e) {
        this.log("error", "error in heartbeat callback", e);
      }
      this.heartbeatTimeoutTimer = setTimeout(
        () => this.heartbeatTimeout(),
        this.heartbeatIntervalMs
      );
    }
    flushSendBuffer() {
      this.isConnected() &&
        this.sendBuffer.length > 0 &&
        (this.sendBuffer.forEach((e) => e()), (this.sendBuffer = []));
    }
    onConnMessage(e) {
      this.decode(e.data, (t) => {
        let { topic: r, event: n, payload: s, ref: o, join_ref: i } = t;
        if (o && o === this.pendingHeartbeatRef) {
          const a = this.heartbeatSentAt
            ? Date.now() - this.heartbeatSentAt
            : void 0;
          this.clearHeartbeats();
          try {
            this.heartbeatCallback(s.status === "ok" ? "ok" : "error", a);
          } catch (l) {
            this.log("error", "error in heartbeat callback", l);
          }
          (this.pendingHeartbeatRef = null),
            (this.heartbeatSentAt = null),
            this.autoSendHeartbeat &&
              (this.heartbeatTimer = setTimeout(
                () => this.sendHeartbeat(),
                this.heartbeatIntervalMs
              ));
        }
        this.hasLogger() &&
          this.log(
            "receive",
            `${s.status || ""} ${r} ${n} ${(o && "(" + o + ")") || ""}`.trim(),
            s
          );
        for (let a = 0; a < this.channels.length; a++) {
          const l = this.channels[a];
          l.isMember(r, n, s, i) && l.trigger(n, s, o, i);
        }
        this.triggerStateCallbacks("message", t);
      });
    }
    triggerStateCallbacks(e, ...t) {
      try {
        this.stateChangeCallbacks[e].forEach(([r, n]) => {
          try {
            n(...t);
          } catch (s) {
            this.log("error", `error in ${e} callback`, s);
          }
        });
      } catch (r) {
        this.log("error", `error triggering ${e} callbacks`, r);
      }
    }
    leaveOpenTopic(e) {
      let t = this.channels.find(
        (r) => r.topic === e && (r.isJoined() || r.isJoining())
      );
      t &&
        (this.hasLogger() &&
          this.log("transport", `leaving duplicate topic "${e}"`),
        t.leave());
    }
  };
class xi {
  constructor(t, r) {
    const n = vP(r);
    (this.presence = new pP(t.getChannel(), n)),
      this.presence.onJoin((s, o, i) => {
        const a = xi.onJoinPayload(s, o, i);
        t.getChannel().trigger("presence", a);
      }),
      this.presence.onLeave((s, o, i) => {
        const a = xi.onLeavePayload(s, o, i);
        t.getChannel().trigger("presence", a);
      }),
      this.presence.onSync(() => {
        t.getChannel().trigger("presence", { event: "sync" });
      });
  }
  get state() {
    return xi.transformState(this.presence.state);
  }
  static transformState(t) {
    return (
      (t = gP(t)),
      Object.getOwnPropertyNames(t).reduce((r, n) => {
        const s = t[n];
        return (r[n] = hl(s)), r;
      }, {})
    );
  }
  static onJoinPayload(t, r, n) {
    const s = Bm(r),
      o = hl(n);
    return { event: "join", key: t, currentPresences: s, newPresences: o };
  }
  static onLeavePayload(t, r, n) {
    const s = Bm(r),
      o = hl(n);
    return { event: "leave", key: t, currentPresences: s, leftPresences: o };
  }
}
function hl(e) {
  return e.metas.map(
    (t) => (
      (t.presence_ref = t.phx_ref), delete t.phx_ref, delete t.phx_ref_prev, t
    )
  );
}
function gP(e) {
  return JSON.parse(JSON.stringify(e));
}
function vP(e) {
  return (e == null ? void 0 : e.events) && { events: e.events };
}
function Bm(e) {
  return e != null && e.metas ? hl(e) : [];
}
var zm;
(function (e) {
  (e.SYNC = "sync"), (e.JOIN = "join"), (e.LEAVE = "leave");
})(zm || (zm = {}));
class yP {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(t, r) {
    (this.channel = t),
      (this.presenceAdapter = new xi(this.channel.channelAdapter, r));
  }
}
class wP {
  constructor(t, r, n) {
    const s = bP(n);
    (this.channel = t.getSocket().channel(r, s)), (this.socket = t);
  }
  get state() {
    return this.channel.state;
  }
  set state(t) {
    this.channel.state = t;
  }
  get joinedOnce() {
    return this.channel.joinedOnce;
  }
  get joinPush() {
    return this.channel.joinPush;
  }
  get rejoinTimer() {
    return this.channel.rejoinTimer;
  }
  on(t, r) {
    return this.channel.on(t, r);
  }
  off(t, r) {
    this.channel.off(t, r);
  }
  subscribe(t) {
    return this.channel.join(t);
  }
  unsubscribe(t) {
    return this.channel.leave(t);
  }
  teardown() {
    this.channel.teardown();
  }
  onClose(t) {
    this.channel.onClose(t);
  }
  onError(t) {
    return this.channel.onError(t);
  }
  push(t, r, n) {
    let s;
    try {
      s = this.channel.push(t, r, n);
    } catch {
      throw `tried to push '${t}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`;
    }
    if (this.channel.pushBuffer.length > ZR) {
      const o = this.channel.pushBuffer.shift();
      o.cancelTimeout(),
        this.socket.log(
          "channel",
          `discarded push due to buffer overflow: ${o.event}`,
          o.payload()
        );
    }
    return s;
  }
  updateJoinPayload(t) {
    const r = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () =>
      Object.assign(Object.assign({}, r), t);
  }
  canPush() {
    return this.socket.isConnected() && this.state === mn.joined;
  }
  isJoined() {
    return this.state === mn.joined;
  }
  isJoining() {
    return this.state === mn.joining;
  }
  isClosed() {
    return this.state === mn.closed;
  }
  isLeaving() {
    return this.state === mn.leaving;
  }
  updateFilterBindings(t) {
    this.channel.filterBindings = t;
  }
  updatePayloadTransform(t) {
    this.channel.onMessage = t;
  }
  getChannel() {
    return this.channel;
  }
}
function bP(e) {
  return {
    config: Object.assign(
      {
        broadcast: { ack: !1, self: !1 },
        presence: { key: "", enabled: !1 },
        private: !1,
      },
      e.config
    ),
  };
}
var Hm;
(function (e) {
  (e.ALL = "*"),
    (e.INSERT = "INSERT"),
    (e.UPDATE = "UPDATE"),
    (e.DELETE = "DELETE");
})(Hm || (Hm = {}));
var Si;
(function (e) {
  (e.BROADCAST = "broadcast"),
    (e.PRESENCE = "presence"),
    (e.POSTGRES_CHANGES = "postgres_changes"),
    (e.SYSTEM = "system");
})(Si || (Si = {}));
var Br;
(function (e) {
  (e.SUBSCRIBED = "SUBSCRIBED"),
    (e.TIMED_OUT = "TIMED_OUT"),
    (e.CLOSED = "CLOSED"),
    (e.CHANNEL_ERROR = "CHANNEL_ERROR");
})(Br || (Br = {}));
class _i {
  get state() {
    return this.channelAdapter.state;
  }
  set state(t) {
    this.channelAdapter.state = t;
  }
  get joinedOnce() {
    return this.channelAdapter.joinedOnce;
  }
  get timeout() {
    return this.socket.timeout;
  }
  get joinPush() {
    return this.channelAdapter.joinPush;
  }
  get rejoinTimer() {
    return this.channelAdapter.rejoinTimer;
  }
  constructor(t, r = { config: {} }, n) {
    var s, o;
    if (
      ((this.topic = t),
      (this.params = r),
      (this.socket = n),
      (this.bindings = {}),
      (this.subTopic = t.replace(/^realtime:/i, "")),
      (this.params.config = Object.assign(
        {
          broadcast: { ack: !1, self: !1 },
          presence: { key: "", enabled: !1 },
          private: !1,
        },
        r.config
      )),
      (this.channelAdapter = new wP(this.socket.socketAdapter, t, this.params)),
      (this.presence = new yP(this)),
      this._onClose(() => {
        this.socket._remove(this);
      }),
      this._updateFilterTransform(),
      (this.broadcastEndpointURL = Ow(this.socket.socketAdapter.endPointURL())),
      (this.private = this.params.config.private || !1),
      !this.private &&
        !(
          (o =
            (s = this.params.config) === null || s === void 0
              ? void 0
              : s.broadcast) === null || o === void 0
        ) &&
        o.replay)
    )
      throw `tried to use replay on public channel '${this.topic}'. It must be a private channel.`;
  }
  subscribe(t, r = this.timeout) {
    var n, s, o;
    if (
      (this.socket.isConnected() || this.socket.connect(),
      this.channelAdapter.isClosed())
    ) {
      const {
          config: { broadcast: i, presence: a, private: l },
        } = this.params,
        c =
          (s =
            (n = this.bindings.postgres_changes) === null || n === void 0
              ? void 0
              : n.map((h) => h.filter)) !== null && s !== void 0
            ? s
            : [],
        u =
          (!!this.bindings[Si.PRESENCE] &&
            this.bindings[Si.PRESENCE].length > 0) ||
          ((o = this.params.config.presence) === null || o === void 0
            ? void 0
            : o.enabled) === !0,
        d = {},
        p = {
          broadcast: i,
          presence: Object.assign(Object.assign({}, a), { enabled: u }),
          postgres_changes: c,
          private: l,
        };
      this.socket.accessTokenValue &&
        (d.access_token = this.socket.accessTokenValue),
        this._onError((h) => {
          t == null || t(Br.CHANNEL_ERROR, h);
        }),
        this._onClose(() => (t == null ? void 0 : t(Br.CLOSED))),
        this.updateJoinPayload(Object.assign({ config: p }, d)),
        this._updateFilterMessage(),
        this.channelAdapter
          .subscribe(r)
          .receive("ok", async ({ postgres_changes: h }) => {
            if (
              (this.socket._isManualToken() || this.socket.setAuth(),
              h === void 0)
            ) {
              t == null || t(Br.SUBSCRIBED);
              return;
            }
            this._updatePostgresBindings(h, t);
          })
          .receive("error", (h) => {
            (this.state = mn.errored),
              t == null ||
                t(
                  Br.CHANNEL_ERROR,
                  new Error(
                    JSON.stringify(Object.values(h).join(", ") || "error")
                  )
                );
          })
          .receive("timeout", () => {
            t == null || t(Br.TIMED_OUT);
          });
    }
    return this;
  }
  _updatePostgresBindings(t, r) {
    var n;
    const s = this.bindings.postgres_changes,
      o = (n = s == null ? void 0 : s.length) !== null && n !== void 0 ? n : 0,
      i = [];
    for (let a = 0; a < o; a++) {
      const l = s[a],
        {
          filter: { event: c, schema: u, table: d, filter: p },
        } = l,
        h = t && t[a];
      if (
        h &&
        h.event === c &&
        _i.isFilterValueEqual(h.schema, u) &&
        _i.isFilterValueEqual(h.table, d) &&
        _i.isFilterValueEqual(h.filter, p)
      )
        i.push(Object.assign(Object.assign({}, l), { id: h.id }));
      else {
        this.unsubscribe(),
          (this.state = mn.errored),
          r == null ||
            r(
              Br.CHANNEL_ERROR,
              new Error(
                "mismatch between server and client bindings for postgres changes"
              )
            );
        return;
      }
    }
    (this.bindings.postgres_changes = i),
      this.state != mn.errored && r && r(Br.SUBSCRIBED);
  }
  presenceState() {
    return this.presence.state;
  }
  async track(t, r = {}) {
    return await this.send(
      { type: "presence", event: "track", payload: t },
      r.timeout || this.timeout
    );
  }
  async untrack(t = {}) {
    return await this.send({ type: "presence", event: "untrack" }, t);
  }
  on(t, r, n) {
    if (this.channelAdapter.isJoined() && t === Si.PRESENCE)
      throw (
        (this.socket.log(
          "channel",
          `cannot add presence callbacks for ${this.topic} after joining.`
        ),
        new Error("cannot add presence callbacks after joining a channel"))
      );
    return this._on(t, r, n);
  }
  async httpSend(t, r, n = {}) {
    var s;
    if (r == null) return Promise.reject("Payload is required for httpSend()");
    const o = {
      apikey: this.socket.apiKey ? this.socket.apiKey : "",
      "Content-Type": "application/json",
    };
    this.socket.accessTokenValue &&
      (o.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const i = {
        method: "POST",
        headers: o,
        body: JSON.stringify({
          messages: [
            {
              topic: this.subTopic,
              event: t,
              payload: r,
              private: this.private,
            },
          ],
        }),
      },
      a = await this._fetchWithTimeout(
        this.broadcastEndpointURL,
        i,
        (s = n.timeout) !== null && s !== void 0 ? s : this.timeout
      );
    if (a.status === 202) return { success: !0 };
    let l = a.statusText;
    try {
      const c = await a.json();
      l = c.error || c.message || l;
    } catch {}
    return Promise.reject(new Error(l));
  }
  async send(t, r = {}) {
    var n, s;
    if (!this.channelAdapter.canPush() && t.type === "broadcast") {
      console.warn(
        "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery."
      );
      const { event: o, payload: i } = t,
        a = {
          apikey: this.socket.apiKey ? this.socket.apiKey : "",
          "Content-Type": "application/json",
        };
      this.socket.accessTokenValue &&
        (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const l = {
        method: "POST",
        headers: a,
        body: JSON.stringify({
          messages: [
            {
              topic: this.subTopic,
              event: o,
              payload: i,
              private: this.private,
            },
          ],
        }),
      };
      try {
        const c = await this._fetchWithTimeout(
          this.broadcastEndpointURL,
          l,
          (n = r.timeout) !== null && n !== void 0 ? n : this.timeout
        );
        return (
          await ((s = c.body) === null || s === void 0 ? void 0 : s.cancel()),
          c.ok ? "ok" : "error"
        );
      } catch (c) {
        return c.name === "AbortError" ? "timed out" : "error";
      }
    } else
      return new Promise((o) => {
        var i, a, l;
        const c = this.channelAdapter.push(
          t.type,
          t,
          r.timeout || this.timeout
        );
        t.type === "broadcast" &&
          !(
            !(
              (l =
                (a =
                  (i = this.params) === null || i === void 0
                    ? void 0
                    : i.config) === null || a === void 0
                  ? void 0
                  : a.broadcast) === null || l === void 0
            ) && l.ack
          ) &&
          o("ok"),
          c.receive("ok", () => o("ok")),
          c.receive("error", () => o("error")),
          c.receive("timeout", () => o("timed out"));
      });
  }
  updateJoinPayload(t) {
    this.channelAdapter.updateJoinPayload(t);
  }
  async unsubscribe(t = this.timeout) {
    return new Promise((r) => {
      this.channelAdapter
        .unsubscribe(t)
        .receive("ok", () => r("ok"))
        .receive("timeout", () => r("timed out"))
        .receive("error", () => r("error"));
    });
  }
  teardown() {
    this.channelAdapter.teardown();
  }
  async _fetchWithTimeout(t, r, n) {
    const s = new AbortController(),
      o = setTimeout(() => s.abort(), n),
      i = await this.socket.fetch(
        t,
        Object.assign(Object.assign({}, r), { signal: s.signal })
      );
    return clearTimeout(o), i;
  }
  _on(t, r, n) {
    const s = t.toLocaleLowerCase(),
      o = this.channelAdapter.on(t, n),
      i = { type: s, filter: r, callback: n, ref: o };
    return (
      this.bindings[s] ? this.bindings[s].push(i) : (this.bindings[s] = [i]),
      this._updateFilterMessage(),
      this
    );
  }
  _onClose(t) {
    this.channelAdapter.onClose(t);
  }
  _onError(t) {
    this.channelAdapter.onError(t);
  }
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((t, r, n) => {
      var s, o, i, a, l, c, u;
      const d = t.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(d, n)) return !1;
      const p =
        (s = this.bindings[d]) === null || s === void 0
          ? void 0
          : s.find((h) => h.ref === t.ref);
      if (!p) return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(d))
        if ("id" in p) {
          const h = p.id,
            x = (o = p.filter) === null || o === void 0 ? void 0 : o.event;
          return (
            h &&
            ((i = r.ids) === null || i === void 0 ? void 0 : i.includes(h)) &&
            (x === "*" ||
              (x == null ? void 0 : x.toLocaleLowerCase()) ===
                ((a = r.data) === null || a === void 0
                  ? void 0
                  : a.type.toLocaleLowerCase()))
          );
        } else {
          const h =
            (c =
              (l = p == null ? void 0 : p.filter) === null || l === void 0
                ? void 0
                : l.event) === null || c === void 0
              ? void 0
              : c.toLocaleLowerCase();
          return (
            h === "*" ||
            h ===
              ((u = r == null ? void 0 : r.event) === null || u === void 0
                ? void 0
                : u.toLocaleLowerCase())
          );
        }
      else return p.type.toLocaleLowerCase() === d;
    });
  }
  _notThisChannelEvent(t, r) {
    const { close: n, error: s, leave: o, join: i } = Aw;
    return r && [n, s, o, i].includes(t) && r !== this.joinPush.ref;
  }
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((t, r, n) => {
      if (typeof r == "object" && "ids" in r) {
        const s = r.data,
          { schema: o, table: i, commit_timestamp: a, type: l, errors: c } = s;
        return Object.assign(
          Object.assign(
            {},
            {
              schema: o,
              table: i,
              commit_timestamp: a,
              eventType: l,
              new: {},
              old: {},
              errors: c,
            }
          ),
          this._getPayloadRecords(s)
        );
      }
      return r;
    });
  }
  static isFilterValueEqual(t, r) {
    return (t ?? void 0) === (r ?? void 0);
  }
  _getPayloadRecords(t) {
    const r = { new: {}, old: {} };
    return (
      (t.type === "INSERT" || t.type === "UPDATE") &&
        (r.new = Fm(t.columns, t.record)),
      (t.type === "UPDATE" || t.type === "DELETE") &&
        (r.old = Fm(t.columns, t.old_record)),
      r
    );
  }
}
class xP {
  constructor(t, r) {
    this.socket = new mP(t, r);
  }
  get timeout() {
    return this.socket.timeout;
  }
  get endPoint() {
    return this.socket.endPoint;
  }
  get transport() {
    return this.socket.transport;
  }
  get heartbeatIntervalMs() {
    return this.socket.heartbeatIntervalMs;
  }
  get heartbeatCallback() {
    return this.socket.heartbeatCallback;
  }
  set heartbeatCallback(t) {
    this.socket.heartbeatCallback = t;
  }
  get heartbeatTimer() {
    return this.socket.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.socket.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socket.reconnectTimer;
  }
  get vsn() {
    return this.socket.vsn;
  }
  get encode() {
    return this.socket.encode;
  }
  get decode() {
    return this.socket.decode;
  }
  get reconnectAfterMs() {
    return this.socket.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socket.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socket.stateChangeCallbacks;
  }
  connect() {
    this.socket.connect();
  }
  disconnect(t, r, n, s = 1e4) {
    return new Promise((o) => {
      setTimeout(() => o("timeout"), s),
        this.socket.disconnect(
          () => {
            t(), o("ok");
          },
          r,
          n
        );
    });
  }
  push(t) {
    this.socket.push(t);
  }
  log(t, r, n) {
    this.socket.log(t, r, n);
  }
  makeRef() {
    return this.socket.makeRef();
  }
  onOpen(t) {
    this.socket.onOpen(t);
  }
  onClose(t) {
    this.socket.onClose(t);
  }
  onError(t) {
    this.socket.onError(t);
  }
  onMessage(t) {
    this.socket.onMessage(t);
  }
  isConnected() {
    return this.socket.isConnected();
  }
  isConnecting() {
    return this.socket.connectionState() == Vd.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == Vd.closing;
  }
  connectionState() {
    return this.socket.connectionState();
  }
  endPointURL() {
    return this.socket.endPointURL();
  }
  sendHeartbeat() {
    this.socket.sendHeartbeat();
  }
  getSocket() {
    return this.socket;
  }
}
const SP = {
    HEARTBEAT_INTERVAL: 25e3,
    RECONNECT_DELAY: 10,
    HEARTBEAT_TIMEOUT_FALLBACK: 100,
  },
  _P = [1e3, 2e3, 5e3, 1e4],
  EP = 1e4,
  kP = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class CP {
  get endPoint() {
    return this.socketAdapter.endPoint;
  }
  get timeout() {
    return this.socketAdapter.timeout;
  }
  get transport() {
    return this.socketAdapter.transport;
  }
  get heartbeatCallback() {
    return this.socketAdapter.heartbeatCallback;
  }
  get heartbeatIntervalMs() {
    return this.socketAdapter.heartbeatIntervalMs;
  }
  get heartbeatTimer() {
    return this.worker
      ? this._workerHeartbeatTimer
      : this.socketAdapter.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.worker
      ? this._pendingWorkerHeartbeatRef
      : this.socketAdapter.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socketAdapter.reconnectTimer;
  }
  get vsn() {
    return this.socketAdapter.vsn;
  }
  get encode() {
    return this.socketAdapter.encode;
  }
  get decode() {
    return this.socketAdapter.decode;
  }
  get reconnectAfterMs() {
    return this.socketAdapter.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socketAdapter.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socketAdapter.stateChangeCallbacks;
  }
  constructor(t, r) {
    var n;
    if (
      ((this.channels = new Array()),
      (this.accessTokenValue = null),
      (this.accessToken = null),
      (this.apiKey = null),
      (this.httpEndpoint = ""),
      (this.headers = {}),
      (this.params = {}),
      (this.ref = 0),
      (this.serializer = new eP()),
      (this._manuallySetToken = !1),
      (this._authPromise = null),
      (this._workerHeartbeatTimer = void 0),
      (this._pendingWorkerHeartbeatRef = null),
      (this._resolveFetch = (o) =>
        o ? (...i) => o(...i) : (...i) => fetch(...i)),
      !(
        !((n = r == null ? void 0 : r.params) === null || n === void 0) &&
        n.apikey
      ))
    )
      throw new Error("API key is required to connect to Realtime");
    this.apiKey = r.params.apikey;
    const s = this._initializeOptions(r);
    (this.socketAdapter = new xP(t, s)),
      (this.httpEndpoint = Ow(t)),
      (this.fetch = this._resolveFetch(r == null ? void 0 : r.fetch));
  }
  connect() {
    if (
      !(this.isConnecting() || this.isDisconnecting() || this.isConnected())
    ) {
      this.accessToken && !this._authPromise && this._setAuthSafely("connect"),
        this._setupConnectionHandlers();
      try {
        this.socketAdapter.connect();
      } catch (t) {
        const r = t.message;
        throw r.includes("Node.js")
          ? new Error(`${r}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`)
          : new Error(`WebSocket not available: ${r}`);
      }
      this._handleNodeJsRaceCondition();
    }
  }
  endpointURL() {
    return this.socketAdapter.endPointURL();
  }
  async disconnect(t, r) {
    return this.isDisconnecting()
      ? "ok"
      : await this.socketAdapter.disconnect(
          () => {
            clearInterval(this._workerHeartbeatTimer), this._terminateWorker();
          },
          t,
          r
        );
  }
  getChannels() {
    return this.channels;
  }
  async removeChannel(t) {
    const r = await t.unsubscribe();
    return (
      r === "ok" && t.teardown(),
      this.channels.length === 0 && this.disconnect(),
      r
    );
  }
  async removeAllChannels() {
    const t = this.channels.map(async (n) => {
        const s = await n.unsubscribe();
        return n.teardown(), s;
      }),
      r = await Promise.all(t);
    return this.disconnect(), r;
  }
  log(t, r, n) {
    this.socketAdapter.log(t, r, n);
  }
  connectionState() {
    return this.socketAdapter.connectionState() || Vd.closed;
  }
  isConnected() {
    return this.socketAdapter.isConnected();
  }
  isConnecting() {
    return this.socketAdapter.isConnecting();
  }
  isDisconnecting() {
    return this.socketAdapter.isDisconnecting();
  }
  channel(t, r = { config: {} }) {
    const n = `realtime:${t}`,
      s = this.getChannels().find((o) => o.topic === n);
    if (s) return s;
    {
      const o = new _i(`realtime:${t}`, r, this);
      return this.channels.push(o), o;
    }
  }
  push(t) {
    this.socketAdapter.push(t);
  }
  async setAuth(t = null) {
    this._authPromise = this._performAuth(t);
    try {
      await this._authPromise;
    } finally {
      this._authPromise = null;
    }
  }
  _isManualToken() {
    return this._manuallySetToken;
  }
  async sendHeartbeat() {
    this.socketAdapter.sendHeartbeat();
  }
  onHeartbeat(t) {
    this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(t);
  }
  _makeRef() {
    return this.socketAdapter.makeRef();
  }
  _remove(t) {
    this.channels = this.channels.filter((r) => r.topic !== t.topic);
  }
  async _performAuth(t = null) {
    let r,
      n = !1;
    if (t) (r = t), (n = !0);
    else if (this.accessToken)
      try {
        r = await this.accessToken();
      } catch (s) {
        this.log("error", "Error fetching access token from callback", s),
          (r = this.accessTokenValue);
      }
    else r = this.accessTokenValue;
    n
      ? (this._manuallySetToken = !0)
      : this.accessToken && (this._manuallySetToken = !1),
      this.accessTokenValue != r &&
        ((this.accessTokenValue = r),
        this.channels.forEach((s) => {
          const o = { access_token: r, version: JR };
          r && s.updateJoinPayload(o),
            s.joinedOnce &&
              s.channelAdapter.isJoined() &&
              s.channelAdapter.push(Aw.access_token, { access_token: r });
        }));
  }
  async _waitForAuthIfNeeded() {
    this._authPromise && (await this._authPromise);
  }
  _setAuthSafely(t = "general") {
    this._isManualToken() ||
      this.setAuth().catch((r) => {
        this.log("error", `Error setting auth in ${t}`, r);
      });
  }
  _setupConnectionHandlers() {
    this.socketAdapter.onOpen(() => {
      (
        this._authPromise ||
        (this.accessToken && !this.accessTokenValue
          ? this.setAuth()
          : Promise.resolve())
      ).catch((r) => {
        this.log("error", "error waiting for auth on connect", r);
      }),
        this.worker && !this.workerRef && this._startWorkerHeartbeat();
    }),
      this.socketAdapter.onClose(() => {
        this.worker && this.workerRef && this._terminateWorker();
      }),
      this.socketAdapter.onMessage((t) => {
        t.ref &&
          t.ref === this._pendingWorkerHeartbeatRef &&
          (this._pendingWorkerHeartbeatRef = null);
      });
  }
  _handleNodeJsRaceCondition() {
    this.socketAdapter.isConnected() &&
      this.socketAdapter.getSocket().onConnOpen();
  }
  _wrapHeartbeatCallback(t) {
    return (r, n) => {
      r == "sent" && this._setAuthSafely(), t && t(r, n);
    };
  }
  _startWorkerHeartbeat() {
    this.workerUrl
      ? this.log("worker", `starting worker for from ${this.workerUrl}`)
      : this.log("worker", "starting default worker");
    const t = this._workerObjectUrl(this.workerUrl);
    (this.workerRef = new Worker(t)),
      (this.workerRef.onerror = (r) => {
        this.log("worker", "worker error", r.message),
          this._terminateWorker(),
          this.disconnect();
      }),
      (this.workerRef.onmessage = (r) => {
        r.data.event === "keepAlive" && this.sendHeartbeat();
      }),
      this.workerRef.postMessage({
        event: "start",
        interval: this.heartbeatIntervalMs,
      });
  }
  _terminateWorker() {
    this.workerRef &&
      (this.log("worker", "terminating worker"),
      this.workerRef.terminate(),
      (this.workerRef = void 0));
  }
  _workerObjectUrl(t) {
    let r;
    if (t) r = t;
    else {
      const n = new Blob([kP], { type: "application/javascript" });
      r = URL.createObjectURL(n);
    }
    return r;
  }
  _initializeOptions(t) {
    var r, n, s, o, i, a, l, c, u;
    (this.worker =
      (r = t == null ? void 0 : t.worker) !== null && r !== void 0 ? r : !1),
      (this.accessToken =
        (n = t == null ? void 0 : t.accessToken) !== null && n !== void 0
          ? n
          : null);
    const d = {};
    (d.timeout =
      (s = t == null ? void 0 : t.timeout) !== null && s !== void 0 ? s : XR),
      (d.heartbeatIntervalMs =
        (o = t == null ? void 0 : t.heartbeatIntervalMs) !== null &&
        o !== void 0
          ? o
          : SP.HEARTBEAT_INTERVAL),
      (d.transport =
        (i = t == null ? void 0 : t.transport) !== null && i !== void 0
          ? i
          : qR.getWebSocketConstructor()),
      (d.params = t == null ? void 0 : t.params),
      (d.logger = t == null ? void 0 : t.logger),
      (d.heartbeatCallback = this._wrapHeartbeatCallback(
        t == null ? void 0 : t.heartbeatCallback
      )),
      (d.reconnectAfterMs =
        (a = t == null ? void 0 : t.reconnectAfterMs) !== null && a !== void 0
          ? a
          : (m) => _P[m - 1] || EP);
    let p, h;
    const x =
      (l = t == null ? void 0 : t.vsn) !== null && l !== void 0 ? l : YR;
    switch (x) {
      case QR:
        (p = (m, y) => y(JSON.stringify(m))), (h = (m, y) => y(JSON.parse(m)));
        break;
      case Nw:
        (p = this.serializer.encode.bind(this.serializer)),
          (h = this.serializer.decode.bind(this.serializer));
        break;
      default:
        throw new Error(`Unsupported serializer version: ${d.vsn}`);
    }
    if (
      ((d.vsn = x),
      (d.encode =
        (c = t == null ? void 0 : t.encode) !== null && c !== void 0 ? c : p),
      (d.decode =
        (u = t == null ? void 0 : t.decode) !== null && u !== void 0 ? u : h),
      (d.beforeReconnect = this._reconnectAuth.bind(this)),
      ((t != null && t.logLevel) || (t != null && t.log_level)) &&
        ((this.logLevel = t.logLevel || t.log_level),
        (d.params = Object.assign(Object.assign({}, d.params), {
          log_level: this.logLevel,
        }))),
      this.worker)
    ) {
      if (typeof window < "u" && !window.Worker)
        throw new Error("Web Worker is not supported");
      (this.workerUrl = t == null ? void 0 : t.workerUrl),
        (d.autoSendHeartbeat = !this.worker);
    }
    return d;
  }
  async _reconnectAuth() {
    await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
  }
}
var Qi = class extends Error {
  constructor(e, t) {
    var r;
    super(e),
      (this.name = "IcebergError"),
      (this.status = t.status),
      (this.icebergType = t.icebergType),
      (this.icebergCode = t.icebergCode),
      (this.details = t.details),
      (this.isCommitStateUnknown =
        t.icebergType === "CommitStateUnknownException" ||
        ([500, 502, 504].includes(t.status) &&
          ((r = t.icebergType) == null ? void 0 : r.includes("CommitState")) ===
            !0));
  }
  isNotFound() {
    return this.status === 404;
  }
  isConflict() {
    return this.status === 409;
  }
  isAuthenticationTimeout() {
    return this.status === 419;
  }
};
function TP(e, t, r) {
  const n = new URL(t, e);
  if (r)
    for (const [s, o] of Object.entries(r))
      o !== void 0 && n.searchParams.set(s, o);
  return n.toString();
}
async function RP(e) {
  return !e || e.type === "none"
    ? {}
    : e.type === "bearer"
    ? { Authorization: `Bearer ${e.token}` }
    : e.type === "header"
    ? { [e.name]: e.value }
    : e.type === "custom"
    ? await e.getHeaders()
    : {};
}
function PP(e) {
  const t = e.fetchImpl ?? globalThis.fetch;
  return {
    async request({ method: r, path: n, query: s, body: o, headers: i }) {
      const a = TP(e.baseUrl, n, s),
        l = await RP(e.auth),
        c = await t(a, {
          method: r,
          headers: {
            ...(o ? { "Content-Type": "application/json" } : {}),
            ...l,
            ...i,
          },
          body: o ? JSON.stringify(o) : void 0,
        }),
        u = await c.text(),
        d = (c.headers.get("content-type") || "").includes("application/json"),
        p = d && u ? JSON.parse(u) : u;
      if (!c.ok) {
        const h = d ? p : void 0,
          x = h == null ? void 0 : h.error;
        throw new Qi(
          (x == null ? void 0 : x.message) ??
            `Request failed with status ${c.status}`,
          {
            status: c.status,
            icebergType: x == null ? void 0 : x.type,
            icebergCode: x == null ? void 0 : x.code,
            details: h,
          }
        );
      }
      return { status: c.status, headers: c.headers, data: p };
    },
  };
}
function Ha(e) {
  return e.join("");
}
var NP = class {
  constructor(e, t = "") {
    (this.client = e), (this.prefix = t);
  }
  async listNamespaces(e) {
    const t = e ? { parent: Ha(e.namespace) } : void 0;
    return (
      await this.client.request({
        method: "GET",
        path: `${this.prefix}/namespaces`,
        query: t,
      })
    ).data.namespaces.map((n) => ({ namespace: n }));
  }
  async createNamespace(e, t) {
    const r = {
      namespace: e.namespace,
      properties: t == null ? void 0 : t.properties,
    };
    return (
      await this.client.request({
        method: "POST",
        path: `${this.prefix}/namespaces`,
        body: r,
      })
    ).data;
  }
  async dropNamespace(e) {
    await this.client.request({
      method: "DELETE",
      path: `${this.prefix}/namespaces/${Ha(e.namespace)}`,
    });
  }
  async loadNamespaceMetadata(e) {
    return {
      properties: (
        await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${Ha(e.namespace)}`,
        })
      ).data.properties,
    };
  }
  async namespaceExists(e) {
    try {
      return (
        await this.client.request({
          method: "HEAD",
          path: `${this.prefix}/namespaces/${Ha(e.namespace)}`,
        }),
        !0
      );
    } catch (t) {
      if (t instanceof Qi && t.status === 404) return !1;
      throw t;
    }
  }
  async createNamespaceIfNotExists(e, t) {
    try {
      return await this.createNamespace(e, t);
    } catch (r) {
      if (r instanceof Qi && r.status === 409) return;
      throw r;
    }
  }
};
function Ps(e) {
  return e.join("");
}
var AP = class {
    constructor(e, t = "", r) {
      (this.client = e), (this.prefix = t), (this.accessDelegation = r);
    }
    async listTables(e) {
      return (
        await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${Ps(e.namespace)}/tables`,
        })
      ).data.identifiers;
    }
    async createTable(e, t) {
      const r = {};
      return (
        this.accessDelegation &&
          (r["X-Iceberg-Access-Delegation"] = this.accessDelegation),
        (
          await this.client.request({
            method: "POST",
            path: `${this.prefix}/namespaces/${Ps(e.namespace)}/tables`,
            body: t,
            headers: r,
          })
        ).data.metadata
      );
    }
    async updateTable(e, t) {
      const r = await this.client.request({
        method: "POST",
        path: `${this.prefix}/namespaces/${Ps(e.namespace)}/tables/${e.name}`,
        body: t,
      });
      return {
        "metadata-location": r.data["metadata-location"],
        metadata: r.data.metadata,
      };
    }
    async dropTable(e, t) {
      await this.client.request({
        method: "DELETE",
        path: `${this.prefix}/namespaces/${Ps(e.namespace)}/tables/${e.name}`,
        query: { purgeRequested: String((t == null ? void 0 : t.purge) ?? !1) },
      });
    }
    async loadTable(e) {
      const t = {};
      return (
        this.accessDelegation &&
          (t["X-Iceberg-Access-Delegation"] = this.accessDelegation),
        (
          await this.client.request({
            method: "GET",
            path: `${this.prefix}/namespaces/${Ps(e.namespace)}/tables/${
              e.name
            }`,
            headers: t,
          })
        ).data.metadata
      );
    }
    async tableExists(e) {
      const t = {};
      this.accessDelegation &&
        (t["X-Iceberg-Access-Delegation"] = this.accessDelegation);
      try {
        return (
          await this.client.request({
            method: "HEAD",
            path: `${this.prefix}/namespaces/${Ps(e.namespace)}/tables/${
              e.name
            }`,
            headers: t,
          }),
          !0
        );
      } catch (r) {
        if (r instanceof Qi && r.status === 404) return !1;
        throw r;
      }
    }
    async createTableIfNotExists(e, t) {
      try {
        return await this.createTable(e, t);
      } catch (r) {
        if (r instanceof Qi && r.status === 409)
          return await this.loadTable({ namespace: e.namespace, name: t.name });
        throw r;
      }
    }
  },
  jP = class {
    constructor(e) {
      var n;
      let t = "v1";
      e.catalogName && (t += `/${e.catalogName}`);
      const r = e.baseUrl.endsWith("/") ? e.baseUrl : `${e.baseUrl}/`;
      (this.client = PP({ baseUrl: r, auth: e.auth, fetchImpl: e.fetch })),
        (this.accessDelegation =
          (n = e.accessDelegation) == null ? void 0 : n.join(",")),
        (this.namespaceOps = new NP(this.client, t)),
        (this.tableOps = new AP(this.client, t, this.accessDelegation));
    }
    async listNamespaces(e) {
      return this.namespaceOps.listNamespaces(e);
    }
    async createNamespace(e, t) {
      return this.namespaceOps.createNamespace(e, t);
    }
    async dropNamespace(e) {
      await this.namespaceOps.dropNamespace(e);
    }
    async loadNamespaceMetadata(e) {
      return this.namespaceOps.loadNamespaceMetadata(e);
    }
    async listTables(e) {
      return this.tableOps.listTables(e);
    }
    async createTable(e, t) {
      return this.tableOps.createTable(e, t);
    }
    async updateTable(e, t) {
      return this.tableOps.updateTable(e, t);
    }
    async dropTable(e, t) {
      await this.tableOps.dropTable(e, t);
    }
    async loadTable(e) {
      return this.tableOps.loadTable(e);
    }
    async namespaceExists(e) {
      return this.namespaceOps.namespaceExists(e);
    }
    async tableExists(e) {
      return this.tableOps.tableExists(e);
    }
    async createNamespaceIfNotExists(e, t) {
      return this.namespaceOps.createNamespaceIfNotExists(e, t);
    }
    async createTableIfNotExists(e, t) {
      return this.tableOps.createTableIfNotExists(e, t);
    }
  },
  Nc = class extends Error {
    constructor(e, t = "storage", r, n) {
      super(e),
        (this.__isStorageError = !0),
        (this.namespace = t),
        (this.name = t === "vectors" ? "StorageVectorsError" : "StorageError"),
        (this.status = r),
        (this.statusCode = n);
    }
  };
function Ac(e) {
  return typeof e == "object" && e !== null && "__isStorageError" in e;
}
var Jd = class extends Nc {
    constructor(e, t, r, n = "storage") {
      super(e, n, t, r),
        (this.name =
          n === "vectors" ? "StorageVectorsApiError" : "StorageApiError"),
        (this.status = t),
        (this.statusCode = r);
    }
    toJSON() {
      return {
        name: this.name,
        message: this.message,
        status: this.status,
        statusCode: this.statusCode,
      };
    }
  },
  Lw = class extends Nc {
    constructor(e, t, r = "storage") {
      super(e, r),
        (this.name =
          r === "vectors"
            ? "StorageVectorsUnknownError"
            : "StorageUnknownError"),
        (this.originalError = t);
    }
  };
const OP = (e) => (e ? (...t) => e(...t) : (...t) => fetch(...t)),
  IP = (e) => {
    if (typeof e != "object" || e === null) return !1;
    const t = Object.getPrototypeOf(e);
    return (
      (t === null ||
        t === Object.prototype ||
        Object.getPrototypeOf(t) === null) &&
      !(Symbol.toStringTag in e) &&
      !(Symbol.iterator in e)
    );
  },
  Qd = (e) => {
    if (Array.isArray(e)) return e.map((r) => Qd(r));
    if (typeof e == "function" || e !== Object(e)) return e;
    const t = {};
    return (
      Object.entries(e).forEach(([r, n]) => {
        const s = r.replace(/([-_][a-z])/gi, (o) =>
          o.toUpperCase().replace(/[-_]/g, "")
        );
        t[s] = Qd(n);
      }),
      t
    );
  },
  LP = (e) =>
    !e ||
    typeof e != "string" ||
    e.length === 0 ||
    e.length > 100 ||
    e.trim() !== e ||
    e.includes("/") ||
    e.includes("\\")
      ? !1
      : /^[\w!.\*'() &$@=;:+,?-]+$/.test(e);
function Yi(e) {
  "@babel/helpers - typeof";
  return (
    (Yi =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Yi(e)
  );
}
function DP(e, t) {
  if (Yi(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (Yi(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function $P(e) {
  var t = DP(e, "string");
  return Yi(t) == "symbol" ? t : t + "";
}
function MP(e, t, r) {
  return (
    (t = $P(t)) in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Wm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t &&
      (n = n.filter(function (s) {
        return Object.getOwnPropertyDescriptor(e, s).enumerable;
      })),
      r.push.apply(r, n);
  }
  return r;
}
function J(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? Wm(Object(r), !0).forEach(function (n) {
          MP(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
      : Wm(Object(r)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
        });
  }
  return e;
}
const Vm = (e) => {
    var t;
    return (
      e.msg ||
      e.message ||
      e.error_description ||
      (typeof e.error == "string"
        ? e.error
        : (t = e.error) === null || t === void 0
        ? void 0
        : t.message) ||
      JSON.stringify(e)
    );
  },
  UP = async (e, t, r, n) => {
    if (e !== null && typeof e == "object" && typeof e.json == "function") {
      const s = e;
      let o = parseInt(s.status, 10);
      Number.isFinite(o) || (o = 500),
        s
          .json()
          .then((i) => {
            const a =
              (i == null ? void 0 : i.statusCode) ||
              (i == null ? void 0 : i.code) ||
              o + "";
            t(new Jd(Vm(i), o, a, n));
          })
          .catch(() => {
            const i = o + "";
            t(new Jd(s.statusText || `HTTP ${o} error`, o, i, n));
          });
    } else t(new Lw(Vm(e), e, n));
  },
  FP = (e, t, r, n) => {
    const s = { method: e, headers: (t == null ? void 0 : t.headers) || {} };
    return e === "GET" || e === "HEAD" || !n
      ? J(J({}, s), r)
      : (IP(n)
          ? ((s.headers = J(
              { "Content-Type": "application/json" },
              t == null ? void 0 : t.headers
            )),
            (s.body = JSON.stringify(n)))
          : (s.body = n),
        t != null && t.duplex && (s.duplex = t.duplex),
        J(J({}, s), r));
  };
async function ti(e, t, r, n, s, o, i) {
  return new Promise((a, l) => {
    e(r, FP(t, n, s, o))
      .then((c) => {
        if (!c.ok) throw c;
        if (n != null && n.noResolveJson) return c;
        if (i === "vectors") {
          const u = c.headers.get("content-type");
          if (c.headers.get("content-length") === "0" || c.status === 204)
            return {};
          if (!u || !u.includes("application/json")) return {};
        }
        return c.json();
      })
      .then((c) => a(c))
      .catch((c) => UP(c, l, n, i));
  });
}
function Dw(e = "storage") {
  return {
    get: async (t, r, n, s) => ti(t, "GET", r, n, s, void 0, e),
    post: async (t, r, n, s, o) => ti(t, "POST", r, s, o, n, e),
    put: async (t, r, n, s, o) => ti(t, "PUT", r, s, o, n, e),
    head: async (t, r, n, s) =>
      ti(t, "HEAD", r, J(J({}, n), {}, { noResolveJson: !0 }), s, void 0, e),
    remove: async (t, r, n, s, o) => ti(t, "DELETE", r, s, o, n, e),
  };
}
const BP = Dw("storage"),
  { get: Xi, post: er, put: Yd, head: zP, remove: Nf } = BP,
  At = Dw("vectors");
var Do = class {
    constructor(e, t = {}, r, n = "storage") {
      (this.shouldThrowOnError = !1),
        (this.url = e),
        (this.headers = t),
        (this.fetch = OP(r)),
        (this.namespace = n);
    }
    throwOnError() {
      return (this.shouldThrowOnError = !0), this;
    }
    setHeader(e, t) {
      return (this.headers = J(J({}, this.headers), {}, { [e]: t })), this;
    }
    async handleOperation(e) {
      var t = this;
      try {
        return { data: await e(), error: null };
      } catch (r) {
        if (t.shouldThrowOnError) throw r;
        if (Ac(r)) return { data: null, error: r };
        throw r;
      }
    }
  },
  HP = class {
    constructor(e, t) {
      (this.downloadFn = e), (this.shouldThrowOnError = t);
    }
    then(e, t) {
      return this.execute().then(e, t);
    }
    async execute() {
      var e = this;
      try {
        return { data: (await e.downloadFn()).body, error: null };
      } catch (t) {
        if (e.shouldThrowOnError) throw t;
        if (Ac(t)) return { data: null, error: t };
        throw t;
      }
    }
  };
let $w;
$w = Symbol.toStringTag;
var WP = class {
  constructor(e, t) {
    (this.downloadFn = e),
      (this.shouldThrowOnError = t),
      (this[$w] = "BlobDownloadBuilder"),
      (this.promise = null);
  }
  asStream() {
    return new HP(this.downloadFn, this.shouldThrowOnError);
  }
  then(e, t) {
    return this.getPromise().then(e, t);
  }
  catch(e) {
    return this.getPromise().catch(e);
  }
  finally(e) {
    return this.getPromise().finally(e);
  }
  getPromise() {
    return this.promise || (this.promise = this.execute()), this.promise;
  }
  async execute() {
    var e = this;
    try {
      return { data: await (await e.downloadFn()).blob(), error: null };
    } catch (t) {
      if (e.shouldThrowOnError) throw t;
      if (Ac(t)) return { data: null, error: t };
      throw t;
    }
  }
};
const VP = { limit: 100, offset: 0, sortBy: { column: "name", order: "asc" } },
  Km = {
    cacheControl: "3600",
    contentType: "text/plain;charset=UTF-8",
    upsert: !1,
  };
var KP = class extends Do {
  constructor(e, t = {}, r, n) {
    super(e, t, n, "storage"), (this.bucketId = r);
  }
  async uploadOrUpdate(e, t, r, n) {
    var s = this;
    return s.handleOperation(async () => {
      let o;
      const i = J(J({}, Km), n);
      let a = J(
        J({}, s.headers),
        e === "POST" && { "x-upsert": String(i.upsert) }
      );
      const l = i.metadata;
      typeof Blob < "u" && r instanceof Blob
        ? ((o = new FormData()),
          o.append("cacheControl", i.cacheControl),
          l && o.append("metadata", s.encodeMetadata(l)),
          o.append("", r))
        : typeof FormData < "u" && r instanceof FormData
        ? ((o = r),
          o.has("cacheControl") || o.append("cacheControl", i.cacheControl),
          l && !o.has("metadata") && o.append("metadata", s.encodeMetadata(l)))
        : ((o = r),
          (a["cache-control"] = `max-age=${i.cacheControl}`),
          (a["content-type"] = i.contentType),
          l && (a["x-metadata"] = s.toBase64(s.encodeMetadata(l))),
          ((typeof ReadableStream < "u" && o instanceof ReadableStream) ||
            (o &&
              typeof o == "object" &&
              "pipe" in o &&
              typeof o.pipe == "function")) &&
            !i.duplex &&
            (i.duplex = "half")),
        n != null && n.headers && (a = J(J({}, a), n.headers));
      const c = s._removeEmptyFolders(t),
        u = s._getFinalPath(c),
        d = await (e == "PUT" ? Yd : er)(
          s.fetch,
          `${s.url}/object/${u}`,
          o,
          J({ headers: a }, i != null && i.duplex ? { duplex: i.duplex } : {})
        );
      return { path: c, id: d.Id, fullPath: d.Key };
    });
  }
  async upload(e, t, r) {
    return this.uploadOrUpdate("POST", e, t, r);
  }
  async uploadToSignedUrl(e, t, r, n) {
    var s = this;
    const o = s._removeEmptyFolders(e),
      i = s._getFinalPath(o),
      a = new URL(s.url + `/object/upload/sign/${i}`);
    return (
      a.searchParams.set("token", t),
      s.handleOperation(async () => {
        let l;
        const c = J({ upsert: Km.upsert }, n),
          u = J(J({}, s.headers), { "x-upsert": String(c.upsert) });
        return (
          typeof Blob < "u" && r instanceof Blob
            ? ((l = new FormData()),
              l.append("cacheControl", c.cacheControl),
              l.append("", r))
            : typeof FormData < "u" && r instanceof FormData
            ? ((l = r), l.append("cacheControl", c.cacheControl))
            : ((l = r),
              (u["cache-control"] = `max-age=${c.cacheControl}`),
              (u["content-type"] = c.contentType)),
          {
            path: o,
            fullPath: (await Yd(s.fetch, a.toString(), l, { headers: u })).Key,
          }
        );
      })
    );
  }
  async createSignedUploadUrl(e, t) {
    var r = this;
    return r.handleOperation(async () => {
      let n = r._getFinalPath(e);
      const s = J({}, r.headers);
      t != null && t.upsert && (s["x-upsert"] = "true");
      const o = await er(
          r.fetch,
          `${r.url}/object/upload/sign/${n}`,
          {},
          { headers: s }
        ),
        i = new URL(r.url + o.url),
        a = i.searchParams.get("token");
      if (!a) throw new Nc("No token returned by API");
      return { signedUrl: i.toString(), path: e, token: a };
    });
  }
  async update(e, t, r) {
    return this.uploadOrUpdate("PUT", e, t, r);
  }
  async move(e, t, r) {
    var n = this;
    return n.handleOperation(
      async () =>
        await er(
          n.fetch,
          `${n.url}/object/move`,
          {
            bucketId: n.bucketId,
            sourceKey: e,
            destinationKey: t,
            destinationBucket: r == null ? void 0 : r.destinationBucket,
          },
          { headers: n.headers }
        )
    );
  }
  async copy(e, t, r) {
    var n = this;
    return n.handleOperation(async () => ({
      path: (
        await er(
          n.fetch,
          `${n.url}/object/copy`,
          {
            bucketId: n.bucketId,
            sourceKey: e,
            destinationKey: t,
            destinationBucket: r == null ? void 0 : r.destinationBucket,
          },
          { headers: n.headers }
        )
      ).Key,
    }));
  }
  async createSignedUrl(e, t, r) {
    var n = this;
    return n.handleOperation(async () => {
      let s = n._getFinalPath(e);
      const o =
        typeof (r == null ? void 0 : r.transform) == "object" &&
        r.transform !== null &&
        Object.keys(r.transform).length > 0;
      let i = await er(
        n.fetch,
        `${n.url}/object/sign/${s}`,
        J({ expiresIn: t }, o ? { transform: r.transform } : {}),
        { headers: n.headers }
      );
      const a =
          r != null && r.download
            ? `&download=${r.download === !0 ? "" : r.download}`
            : "",
        l =
          o && i.signedURL.includes("/object/sign/")
            ? i.signedURL.replace("/object/sign/", "/render/image/sign/")
            : i.signedURL;
      return { signedUrl: encodeURI(`${n.url}${l}${a}`) };
    });
  }
  async createSignedUrls(e, t, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = await er(
          n.fetch,
          `${n.url}/object/sign/${n.bucketId}`,
          { expiresIn: t, paths: e },
          { headers: n.headers }
        ),
        o =
          r != null && r.download
            ? `&download=${r.download === !0 ? "" : r.download}`
            : "";
      return s.map((i) =>
        J(
          J({}, i),
          {},
          {
            signedUrl: i.signedURL
              ? encodeURI(`${n.url}${i.signedURL}${o}`)
              : null,
          }
        )
      );
    });
  }
  download(e, t, r) {
    const n =
        typeof (t == null ? void 0 : t.transform) < "u"
          ? "render/image/authenticated"
          : "object",
      s = this.transformOptsToQueryString(
        (t == null ? void 0 : t.transform) || {}
      ),
      o = s ? `?${s}` : "",
      i = this._getFinalPath(e),
      a = () =>
        Xi(
          this.fetch,
          `${this.url}/${n}/${i}${o}`,
          { headers: this.headers, noResolveJson: !0 },
          r
        );
    return new WP(a, this.shouldThrowOnError);
  }
  async info(e) {
    var t = this;
    const r = t._getFinalPath(e);
    return t.handleOperation(async () =>
      Qd(await Xi(t.fetch, `${t.url}/object/info/${r}`, { headers: t.headers }))
    );
  }
  async exists(e) {
    var t = this;
    const r = t._getFinalPath(e);
    try {
      return (
        await zP(t.fetch, `${t.url}/object/${r}`, { headers: t.headers }),
        { data: !0, error: null }
      );
    } catch (s) {
      if (t.shouldThrowOnError) throw s;
      if (Ac(s)) {
        var n;
        const o =
          s instanceof Jd
            ? s.status
            : s instanceof Lw
            ? (n = s.originalError) === null || n === void 0
              ? void 0
              : n.status
            : void 0;
        if (o !== void 0 && [400, 404].includes(o))
          return { data: !1, error: s };
      }
      throw s;
    }
  }
  getPublicUrl(e, t) {
    const r = this._getFinalPath(e),
      n = [],
      s =
        t != null && t.download
          ? `download=${t.download === !0 ? "" : t.download}`
          : "";
    s !== "" && n.push(s);
    const o =
        typeof (t == null ? void 0 : t.transform) < "u"
          ? "render/image"
          : "object",
      i = this.transformOptsToQueryString(
        (t == null ? void 0 : t.transform) || {}
      );
    i !== "" && n.push(i);
    let a = n.join("&");
    return (
      a !== "" && (a = `?${a}`),
      { data: { publicUrl: encodeURI(`${this.url}/${o}/public/${r}${a}`) } }
    );
  }
  async remove(e) {
    var t = this;
    return t.handleOperation(
      async () =>
        await Nf(
          t.fetch,
          `${t.url}/object/${t.bucketId}`,
          { prefixes: e },
          { headers: t.headers }
        )
    );
  }
  async list(e, t, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = J(J(J({}, VP), t), {}, { prefix: e || "" });
      return await er(
        n.fetch,
        `${n.url}/object/list/${n.bucketId}`,
        s,
        { headers: n.headers },
        r
      );
    });
  }
  async listV2(e, t) {
    var r = this;
    return r.handleOperation(async () => {
      const n = J({}, e);
      return await er(
        r.fetch,
        `${r.url}/object/list-v2/${r.bucketId}`,
        n,
        { headers: r.headers },
        t
      );
    });
  }
  encodeMetadata(e) {
    return JSON.stringify(e);
  }
  toBase64(e) {
    return typeof Buffer < "u" ? Buffer.from(e).toString("base64") : btoa(e);
  }
  _getFinalPath(e) {
    return `${this.bucketId}/${e.replace(/^\/+/, "")}`;
  }
  _removeEmptyFolders(e) {
    return e.replace(/^\/|\/$/g, "").replace(/\/+/g, "/");
  }
  transformOptsToQueryString(e) {
    const t = [];
    return (
      e.width && t.push(`width=${e.width}`),
      e.height && t.push(`height=${e.height}`),
      e.resize && t.push(`resize=${e.resize}`),
      e.format && t.push(`format=${e.format}`),
      e.quality && t.push(`quality=${e.quality}`),
      t.join("&")
    );
  }
};
const qP = "2.100.0",
  ha = { "X-Client-Info": `storage-js/${qP}` };
var GP = class extends Do {
    constructor(e, t = {}, r, n) {
      const s = new URL(e);
      n != null &&
        n.useNewHostname &&
        /supabase\.(co|in|red)$/.test(s.hostname) &&
        !s.hostname.includes("storage.supabase.") &&
        (s.hostname = s.hostname.replace("supabase.", "storage.supabase."));
      const o = s.href.replace(/\/$/, ""),
        i = J(J({}, ha), t);
      super(o, i, r, "storage");
    }
    async listBuckets(e) {
      var t = this;
      return t.handleOperation(async () => {
        const r = t.listBucketOptionsToQueryString(e);
        return await Xi(t.fetch, `${t.url}/bucket${r}`, { headers: t.headers });
      });
    }
    async getBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await Xi(t.fetch, `${t.url}/bucket/${e}`, { headers: t.headers })
      );
    }
    async createBucket(e, t = { public: !1 }) {
      var r = this;
      return r.handleOperation(
        async () =>
          await er(
            r.fetch,
            `${r.url}/bucket`,
            {
              id: e,
              name: e,
              type: t.type,
              public: t.public,
              file_size_limit: t.fileSizeLimit,
              allowed_mime_types: t.allowedMimeTypes,
            },
            { headers: r.headers }
          )
      );
    }
    async updateBucket(e, t) {
      var r = this;
      return r.handleOperation(
        async () =>
          await Yd(
            r.fetch,
            `${r.url}/bucket/${e}`,
            {
              id: e,
              name: e,
              public: t.public,
              file_size_limit: t.fileSizeLimit,
              allowed_mime_types: t.allowedMimeTypes,
            },
            { headers: r.headers }
          )
      );
    }
    async emptyBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await er(
            t.fetch,
            `${t.url}/bucket/${e}/empty`,
            {},
            { headers: t.headers }
          )
      );
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await Nf(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers })
      );
    }
    listBucketOptionsToQueryString(e) {
      const t = {};
      return (
        e &&
          ("limit" in e && (t.limit = String(e.limit)),
          "offset" in e && (t.offset = String(e.offset)),
          e.search && (t.search = e.search),
          e.sortColumn && (t.sortColumn = e.sortColumn),
          e.sortOrder && (t.sortOrder = e.sortOrder)),
        Object.keys(t).length > 0 ? "?" + new URLSearchParams(t).toString() : ""
      );
    }
  },
  JP = class extends Do {
    constructor(e, t = {}, r) {
      const n = e.replace(/\/$/, ""),
        s = J(J({}, ha), t);
      super(n, s, r, "storage");
    }
    async createBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await er(
            t.fetch,
            `${t.url}/bucket`,
            { name: e },
            { headers: t.headers }
          )
      );
    }
    async listBuckets(e) {
      var t = this;
      return t.handleOperation(async () => {
        const r = new URLSearchParams();
        (e == null ? void 0 : e.limit) !== void 0 &&
          r.set("limit", e.limit.toString()),
          (e == null ? void 0 : e.offset) !== void 0 &&
            r.set("offset", e.offset.toString()),
          e != null && e.sortColumn && r.set("sortColumn", e.sortColumn),
          e != null && e.sortOrder && r.set("sortOrder", e.sortOrder),
          e != null && e.search && r.set("search", e.search);
        const n = r.toString(),
          s = n ? `${t.url}/bucket?${n}` : `${t.url}/bucket`;
        return await Xi(t.fetch, s, { headers: t.headers });
      });
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await Nf(t.fetch, `${t.url}/bucket/${e}`, {}, { headers: t.headers })
      );
    }
    from(e) {
      var t = this;
      if (!LP(e))
        throw new Nc(
          "Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters."
        );
      const r = new jP({
          baseUrl: this.url,
          catalogName: e,
          auth: { type: "custom", getHeaders: async () => t.headers },
          fetch: this.fetch,
        }),
        n = this.shouldThrowOnError;
      return new Proxy(r, {
        get(s, o) {
          const i = s[o];
          return typeof i != "function"
            ? i
            : async (...a) => {
                try {
                  return { data: await i.apply(s, a), error: null };
                } catch (l) {
                  if (n) throw l;
                  return { data: null, error: l };
                }
              };
        },
      });
    }
  },
  QP = class extends Do {
    constructor(e, t = {}, r) {
      const n = e.replace(/\/$/, ""),
        s = J(J({}, ha), {}, { "Content-Type": "application/json" }, t);
      super(n, s, r, "vectors");
    }
    async createIndex(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await At.post(t.fetch, `${t.url}/CreateIndex`, e, {
            headers: t.headers,
          })) || {}
      );
    }
    async getIndex(e, t) {
      var r = this;
      return r.handleOperation(
        async () =>
          await At.post(
            r.fetch,
            `${r.url}/GetIndex`,
            { vectorBucketName: e, indexName: t },
            { headers: r.headers }
          )
      );
    }
    async listIndexes(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await At.post(t.fetch, `${t.url}/ListIndexes`, e, {
            headers: t.headers,
          })
      );
    }
    async deleteIndex(e, t) {
      var r = this;
      return r.handleOperation(
        async () =>
          (await At.post(
            r.fetch,
            `${r.url}/DeleteIndex`,
            { vectorBucketName: e, indexName: t },
            { headers: r.headers }
          )) || {}
      );
    }
  },
  YP = class extends Do {
    constructor(e, t = {}, r) {
      const n = e.replace(/\/$/, ""),
        s = J(J({}, ha), {}, { "Content-Type": "application/json" }, t);
      super(n, s, r, "vectors");
    }
    async putVectors(e) {
      var t = this;
      if (e.vectors.length < 1 || e.vectors.length > 500)
        throw new Error("Vector batch size must be between 1 and 500 items");
      return t.handleOperation(
        async () =>
          (await At.post(t.fetch, `${t.url}/PutVectors`, e, {
            headers: t.headers,
          })) || {}
      );
    }
    async getVectors(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await At.post(t.fetch, `${t.url}/GetVectors`, e, {
            headers: t.headers,
          })
      );
    }
    async listVectors(e) {
      var t = this;
      if (e.segmentCount !== void 0) {
        if (e.segmentCount < 1 || e.segmentCount > 16)
          throw new Error("segmentCount must be between 1 and 16");
        if (
          e.segmentIndex !== void 0 &&
          (e.segmentIndex < 0 || e.segmentIndex >= e.segmentCount)
        )
          throw new Error(
            `segmentIndex must be between 0 and ${e.segmentCount - 1}`
          );
      }
      return t.handleOperation(
        async () =>
          await At.post(t.fetch, `${t.url}/ListVectors`, e, {
            headers: t.headers,
          })
      );
    }
    async queryVectors(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await At.post(t.fetch, `${t.url}/QueryVectors`, e, {
            headers: t.headers,
          })
      );
    }
    async deleteVectors(e) {
      var t = this;
      if (e.keys.length < 1 || e.keys.length > 500)
        throw new Error("Keys batch size must be between 1 and 500 items");
      return t.handleOperation(
        async () =>
          (await At.post(t.fetch, `${t.url}/DeleteVectors`, e, {
            headers: t.headers,
          })) || {}
      );
    }
  },
  XP = class extends Do {
    constructor(e, t = {}, r) {
      const n = e.replace(/\/$/, ""),
        s = J(J({}, ha), {}, { "Content-Type": "application/json" }, t);
      super(n, s, r, "vectors");
    }
    async createBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await At.post(
            t.fetch,
            `${t.url}/CreateVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers }
          )) || {}
      );
    }
    async getBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          await At.post(
            t.fetch,
            `${t.url}/GetVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers }
          )
      );
    }
    async listBuckets(e = {}) {
      var t = this;
      return t.handleOperation(
        async () =>
          await At.post(t.fetch, `${t.url}/ListVectorBuckets`, e, {
            headers: t.headers,
          })
      );
    }
    async deleteBucket(e) {
      var t = this;
      return t.handleOperation(
        async () =>
          (await At.post(
            t.fetch,
            `${t.url}/DeleteVectorBucket`,
            { vectorBucketName: e },
            { headers: t.headers }
          )) || {}
      );
    }
  },
  ZP = class extends XP {
    constructor(e, t = {}) {
      super(e, t.headers || {}, t.fetch);
    }
    from(e) {
      return new eN(this.url, this.headers, e, this.fetch);
    }
    async createBucket(e) {
      var t = () => super.createBucket,
        r = this;
      return t().call(r, e);
    }
    async getBucket(e) {
      var t = () => super.getBucket,
        r = this;
      return t().call(r, e);
    }
    async listBuckets(e = {}) {
      var t = () => super.listBuckets,
        r = this;
      return t().call(r, e);
    }
    async deleteBucket(e) {
      var t = () => super.deleteBucket,
        r = this;
      return t().call(r, e);
    }
  },
  eN = class extends QP {
    constructor(e, t, r, n) {
      super(e, t, n), (this.vectorBucketName = r);
    }
    async createIndex(e) {
      var t = () => super.createIndex,
        r = this;
      return t().call(
        r,
        J(J({}, e), {}, { vectorBucketName: r.vectorBucketName })
      );
    }
    async listIndexes(e = {}) {
      var t = () => super.listIndexes,
        r = this;
      return t().call(
        r,
        J(J({}, e), {}, { vectorBucketName: r.vectorBucketName })
      );
    }
    async getIndex(e) {
      var t = () => super.getIndex,
        r = this;
      return t().call(r, r.vectorBucketName, e);
    }
    async deleteIndex(e) {
      var t = () => super.deleteIndex,
        r = this;
      return t().call(r, r.vectorBucketName, e);
    }
    index(e) {
      return new tN(
        this.url,
        this.headers,
        this.vectorBucketName,
        e,
        this.fetch
      );
    }
  },
  tN = class extends YP {
    constructor(e, t, r, n, s) {
      super(e, t, s), (this.vectorBucketName = r), (this.indexName = n);
    }
    async putVectors(e) {
      var t = () => super.putVectors,
        r = this;
      return t().call(
        r,
        J(
          J({}, e),
          {},
          { vectorBucketName: r.vectorBucketName, indexName: r.indexName }
        )
      );
    }
    async getVectors(e) {
      var t = () => super.getVectors,
        r = this;
      return t().call(
        r,
        J(
          J({}, e),
          {},
          { vectorBucketName: r.vectorBucketName, indexName: r.indexName }
        )
      );
    }
    async listVectors(e = {}) {
      var t = () => super.listVectors,
        r = this;
      return t().call(
        r,
        J(
          J({}, e),
          {},
          { vectorBucketName: r.vectorBucketName, indexName: r.indexName }
        )
      );
    }
    async queryVectors(e) {
      var t = () => super.queryVectors,
        r = this;
      return t().call(
        r,
        J(
          J({}, e),
          {},
          { vectorBucketName: r.vectorBucketName, indexName: r.indexName }
        )
      );
    }
    async deleteVectors(e) {
      var t = () => super.deleteVectors,
        r = this;
      return t().call(
        r,
        J(
          J({}, e),
          {},
          { vectorBucketName: r.vectorBucketName, indexName: r.indexName }
        )
      );
    }
  },
  rN = class extends GP {
    constructor(e, t = {}, r, n) {
      super(e, t, r, n);
    }
    from(e) {
      return new KP(this.url, this.headers, e, this.fetch);
    }
    get vectors() {
      return new ZP(this.url + "/vector", {
        headers: this.headers,
        fetch: this.fetch,
      });
    }
    get analytics() {
      return new JP(this.url + "/iceberg", this.headers, this.fetch);
    }
  };
function jc(e, t) {
  var r = {};
  for (var n in e)
    Object.prototype.hasOwnProperty.call(e, n) &&
      t.indexOf(n) < 0 &&
      (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, n = Object.getOwnPropertySymbols(e); s < n.length; s++)
      t.indexOf(n[s]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, n[s]) &&
        (r[n[s]] = e[n[s]]);
  return r;
}
const Mw = "2.100.0",
  Fs = 30 * 1e3,
  Xd = 3,
  ku = Xd * Fs,
  nN = "http://localhost:9999",
  sN = "supabase.auth.token",
  oN = { "X-Client-Info": `gotrue-js/${Mw}` },
  Zd = "X-Supabase-Api-Version",
  Uw = {
    "2024-01-01": {
      timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
      name: "2024-01-01",
    },
  },
  iN = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,
  aN = 10 * 60 * 1e3;
class Zi extends Error {
  constructor(t, r, n) {
    super(t),
      (this.__isAuthError = !0),
      (this.name = "AuthError"),
      (this.status = r),
      (this.code = n);
  }
}
function V(e) {
  return typeof e == "object" && e !== null && "__isAuthError" in e;
}
class lN extends Zi {
  constructor(t, r, n) {
    super(t, r, n),
      (this.name = "AuthApiError"),
      (this.status = r),
      (this.code = n);
  }
}
function cN(e) {
  return V(e) && e.name === "AuthApiError";
}
class Qn extends Zi {
  constructor(t, r) {
    super(t), (this.name = "AuthUnknownError"), (this.originalError = r);
  }
}
class en extends Zi {
  constructor(t, r, n, s) {
    super(t, n, s), (this.name = r), (this.status = n);
  }
}
class Et extends en {
  constructor() {
    super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
  }
}
function Cu(e) {
  return V(e) && e.name === "AuthSessionMissingError";
}
class Ns extends en {
  constructor() {
    super(
      "Auth session or user missing",
      "AuthInvalidTokenResponseError",
      500,
      void 0
    );
  }
}
class Wa extends en {
  constructor(t) {
    super(t, "AuthInvalidCredentialsError", 400, void 0);
  }
}
class Va extends en {
  constructor(t, r = null) {
    super(t, "AuthImplicitGrantRedirectError", 500, void 0),
      (this.details = null),
      (this.details = r);
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      details: this.details,
    };
  }
}
function uN(e) {
  return V(e) && e.name === "AuthImplicitGrantRedirectError";
}
class qm extends en {
  constructor(t, r = null) {
    super(t, "AuthPKCEGrantCodeExchangeError", 500, void 0),
      (this.details = null),
      (this.details = r);
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      details: this.details,
    };
  }
}
class dN extends en {
  constructor() {
    super(
      "PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.",
      "AuthPKCECodeVerifierMissingError",
      400,
      "pkce_code_verifier_not_found"
    );
  }
}
class eh extends en {
  constructor(t, r) {
    super(t, "AuthRetryableFetchError", r, void 0);
  }
}
function Tu(e) {
  return V(e) && e.name === "AuthRetryableFetchError";
}
class Gm extends en {
  constructor(t, r, n) {
    super(t, "AuthWeakPasswordError", r, "weak_password"), (this.reasons = n);
  }
}
class th extends en {
  constructor(t) {
    super(t, "AuthInvalidJwtError", 400, "invalid_jwt");
  }
}
const Jl =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(
      ""
    ),
  Jm = ` 	
\r=`.split(""),
  hN = (() => {
    const e = new Array(128);
    for (let t = 0; t < e.length; t += 1) e[t] = -1;
    for (let t = 0; t < Jm.length; t += 1) e[Jm[t].charCodeAt(0)] = -2;
    for (let t = 0; t < Jl.length; t += 1) e[Jl[t].charCodeAt(0)] = t;
    return e;
  })();
function Qm(e, t, r) {
  if (e !== null)
    for (t.queue = (t.queue << 8) | e, t.queuedBits += 8; t.queuedBits >= 6; ) {
      const n = (t.queue >> (t.queuedBits - 6)) & 63;
      r(Jl[n]), (t.queuedBits -= 6);
    }
  else if (t.queuedBits > 0)
    for (
      t.queue = t.queue << (6 - t.queuedBits), t.queuedBits = 6;
      t.queuedBits >= 6;

    ) {
      const n = (t.queue >> (t.queuedBits - 6)) & 63;
      r(Jl[n]), (t.queuedBits -= 6);
    }
}
function Fw(e, t, r) {
  const n = hN[e];
  if (n > -1)
    for (t.queue = (t.queue << 6) | n, t.queuedBits += 6; t.queuedBits >= 8; )
      r((t.queue >> (t.queuedBits - 8)) & 255), (t.queuedBits -= 8);
  else {
    if (n === -2) return;
    throw new Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`);
  }
}
function Ym(e) {
  const t = [],
    r = (i) => {
      t.push(String.fromCodePoint(i));
    },
    n = { utf8seq: 0, codepoint: 0 },
    s = { queue: 0, queuedBits: 0 },
    o = (i) => {
      mN(i, n, r);
    };
  for (let i = 0; i < e.length; i += 1) Fw(e.charCodeAt(i), s, o);
  return t.join("");
}
function fN(e, t) {
  if (e <= 127) {
    t(e);
    return;
  } else if (e <= 2047) {
    t(192 | (e >> 6)), t(128 | (e & 63));
    return;
  } else if (e <= 65535) {
    t(224 | (e >> 12)), t(128 | ((e >> 6) & 63)), t(128 | (e & 63));
    return;
  } else if (e <= 1114111) {
    t(240 | (e >> 18)),
      t(128 | ((e >> 12) & 63)),
      t(128 | ((e >> 6) & 63)),
      t(128 | (e & 63));
    return;
  }
  throw new Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`);
}
function pN(e, t) {
  for (let r = 0; r < e.length; r += 1) {
    let n = e.charCodeAt(r);
    if (n > 55295 && n <= 56319) {
      const s = ((n - 55296) * 1024) & 65535;
      (n = (((e.charCodeAt(r + 1) - 56320) & 65535) | s) + 65536), (r += 1);
    }
    fN(n, t);
  }
}
function mN(e, t, r) {
  if (t.utf8seq === 0) {
    if (e <= 127) {
      r(e);
      return;
    }
    for (let n = 1; n < 6; n += 1)
      if (!((e >> (7 - n)) & 1)) {
        t.utf8seq = n;
        break;
      }
    if (t.utf8seq === 2) t.codepoint = e & 31;
    else if (t.utf8seq === 3) t.codepoint = e & 15;
    else if (t.utf8seq === 4) t.codepoint = e & 7;
    else throw new Error("Invalid UTF-8 sequence");
    t.utf8seq -= 1;
  } else if (t.utf8seq > 0) {
    if (e <= 127) throw new Error("Invalid UTF-8 sequence");
    (t.codepoint = (t.codepoint << 6) | (e & 63)),
      (t.utf8seq -= 1),
      t.utf8seq === 0 && r(t.codepoint);
  }
}
function lo(e) {
  const t = [],
    r = { queue: 0, queuedBits: 0 },
    n = (s) => {
      t.push(s);
    };
  for (let s = 0; s < e.length; s += 1) Fw(e.charCodeAt(s), r, n);
  return new Uint8Array(t);
}
function gN(e) {
  const t = [];
  return pN(e, (r) => t.push(r)), new Uint8Array(t);
}
function es(e) {
  const t = [],
    r = { queue: 0, queuedBits: 0 },
    n = (s) => {
      t.push(s);
    };
  return e.forEach((s) => Qm(s, r, n)), Qm(null, r, n), t.join("");
}
function vN(e) {
  return Math.round(Date.now() / 1e3) + e;
}
function yN() {
  return Symbol("auth-callback");
}
const Ve = () => typeof window < "u" && typeof document < "u",
  Wn = { tested: !1, writable: !1 },
  Bw = () => {
    if (!Ve()) return !1;
    try {
      if (typeof globalThis.localStorage != "object") return !1;
    } catch {
      return !1;
    }
    if (Wn.tested) return Wn.writable;
    const e = `lswt-${Math.random()}${Math.random()}`;
    try {
      globalThis.localStorage.setItem(e, e),
        globalThis.localStorage.removeItem(e),
        (Wn.tested = !0),
        (Wn.writable = !0);
    } catch {
      (Wn.tested = !0), (Wn.writable = !1);
    }
    return Wn.writable;
  };
function wN(e) {
  const t = {},
    r = new URL(e);
  if (r.hash && r.hash[0] === "#")
    try {
      new URLSearchParams(r.hash.substring(1)).forEach((s, o) => {
        t[o] = s;
      });
    } catch {}
  return (
    r.searchParams.forEach((n, s) => {
      t[s] = n;
    }),
    t
  );
}
const zw = (e) => (e ? (...t) => e(...t) : (...t) => fetch(...t)),
  bN = (e) =>
    typeof e == "object" &&
    e !== null &&
    "status" in e &&
    "ok" in e &&
    "json" in e &&
    typeof e.json == "function",
  Bs = async (e, t, r) => {
    await e.setItem(t, JSON.stringify(r));
  },
  Vn = async (e, t) => {
    const r = await e.getItem(t);
    if (!r) return null;
    try {
      return JSON.parse(r);
    } catch {
      return r;
    }
  },
  We = async (e, t) => {
    await e.removeItem(t);
  };
class Oc {
  constructor() {
    this.promise = new Oc.promiseConstructor((t, r) => {
      (this.resolve = t), (this.reject = r);
    });
  }
}
Oc.promiseConstructor = Promise;
function Ka(e) {
  const t = e.split(".");
  if (t.length !== 3) throw new th("Invalid JWT structure");
  for (let n = 0; n < t.length; n++)
    if (!iN.test(t[n])) throw new th("JWT not in base64url format");
  return {
    header: JSON.parse(Ym(t[0])),
    payload: JSON.parse(Ym(t[1])),
    signature: lo(t[2]),
    raw: { header: t[0], payload: t[1] },
  };
}
async function xN(e) {
  return await new Promise((t) => {
    setTimeout(() => t(null), e);
  });
}
function SN(e, t) {
  return new Promise((n, s) => {
    (async () => {
      for (let o = 0; o < 1 / 0; o++)
        try {
          const i = await e(o);
          if (!t(o, null, i)) {
            n(i);
            return;
          }
        } catch (i) {
          if (!t(o, i)) {
            s(i);
            return;
          }
        }
    })();
  });
}
function _N(e) {
  return ("0" + e.toString(16)).substr(-2);
}
function EN() {
  const t = new Uint32Array(56);
  if (typeof crypto > "u") {
    const r =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",
      n = r.length;
    let s = "";
    for (let o = 0; o < 56; o++) s += r.charAt(Math.floor(Math.random() * n));
    return s;
  }
  return crypto.getRandomValues(t), Array.from(t, _N).join("");
}
async function kN(e) {
  const r = new TextEncoder().encode(e),
    n = await crypto.subtle.digest("SHA-256", r),
    s = new Uint8Array(n);
  return Array.from(s)
    .map((o) => String.fromCharCode(o))
    .join("");
}
async function CN(e) {
  if (
    !(
      typeof crypto < "u" &&
      typeof crypto.subtle < "u" &&
      typeof TextEncoder < "u"
    )
  )
    return (
      console.warn(
        "WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."
      ),
      e
    );
  const r = await kN(e);
  return btoa(r).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function As(e, t, r = !1) {
  const n = EN();
  let s = n;
  r && (s += "/PASSWORD_RECOVERY"), await Bs(e, `${t}-code-verifier`, s);
  const o = await CN(n);
  return [o, n === o ? "plain" : "s256"];
}
const TN = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function RN(e) {
  const t = e.headers.get(Zd);
  if (!t || !t.match(TN)) return null;
  try {
    return new Date(`${t}T00:00:00.0Z`);
  } catch {
    return null;
  }
}
function PN(e) {
  if (!e) throw new Error("Missing exp claim");
  const t = Math.floor(Date.now() / 1e3);
  if (e <= t) throw new Error("JWT has expired");
}
function NN(e) {
  switch (e) {
    case "RS256":
      return { name: "RSASSA-PKCS1-v1_5", hash: { name: "SHA-256" } };
    case "ES256":
      return { name: "ECDSA", namedCurve: "P-256", hash: { name: "SHA-256" } };
    default:
      throw new Error("Invalid alg claim");
  }
}
const AN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function js(e) {
  if (!AN.test(e))
    throw new Error(
      "@supabase/auth-js: Expected parameter to be UUID but is not"
    );
}
function Ru() {
  const e = {};
  return new Proxy(e, {
    get: (t, r) => {
      if (r === "__isUserNotAvailableProxy") return !0;
      if (typeof r == "symbol") {
        const n = r.toString();
        if (
          n === "Symbol(Symbol.toPrimitive)" ||
          n === "Symbol(Symbol.toStringTag)" ||
          n === "Symbol(util.inspect.custom)"
        )
          return;
      }
      throw new Error(
        `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${r}" property of the session object is not supported. Please use getUser() instead.`
      );
    },
    set: (t, r) => {
      throw new Error(
        `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`
      );
    },
    deleteProperty: (t, r) => {
      throw new Error(
        `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`
      );
    },
  });
}
function jN(e, t) {
  return new Proxy(e, {
    get: (r, n, s) => {
      if (n === "__isInsecureUserWarningProxy") return !0;
      if (typeof n == "symbol") {
        const o = n.toString();
        if (
          o === "Symbol(Symbol.toPrimitive)" ||
          o === "Symbol(Symbol.toStringTag)" ||
          o === "Symbol(util.inspect.custom)" ||
          o === "Symbol(nodejs.util.inspect.custom)"
        )
          return Reflect.get(r, n, s);
      }
      return (
        !t.value &&
          typeof n == "string" &&
          (console.warn(
            "Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."
          ),
          (t.value = !0)),
        Reflect.get(r, n, s)
      );
    },
  });
}
function Xm(e) {
  return JSON.parse(JSON.stringify(e));
}
const Jn = (e) =>
    e.msg || e.message || e.error_description || e.error || JSON.stringify(e),
  ON = [502, 503, 504];
async function Zm(e) {
  var t;
  if (!bN(e)) throw new eh(Jn(e), 0);
  if (ON.includes(e.status)) throw new eh(Jn(e), e.status);
  let r;
  try {
    r = await e.json();
  } catch (o) {
    throw new Qn(Jn(o), o);
  }
  let n;
  const s = RN(e);
  if (
    (s &&
    s.getTime() >= Uw["2024-01-01"].timestamp &&
    typeof r == "object" &&
    r &&
    typeof r.code == "string"
      ? (n = r.code)
      : typeof r == "object" &&
        r &&
        typeof r.error_code == "string" &&
        (n = r.error_code),
    n)
  ) {
    if (n === "weak_password")
      throw new Gm(
        Jn(r),
        e.status,
        ((t = r.weak_password) === null || t === void 0 ? void 0 : t.reasons) ||
          []
      );
    if (n === "session_not_found") throw new Et();
  } else if (
    typeof r == "object" &&
    r &&
    typeof r.weak_password == "object" &&
    r.weak_password &&
    Array.isArray(r.weak_password.reasons) &&
    r.weak_password.reasons.length &&
    r.weak_password.reasons.reduce((o, i) => o && typeof i == "string", !0)
  )
    throw new Gm(Jn(r), e.status, r.weak_password.reasons);
  throw new lN(Jn(r), e.status || 500, n);
}
const IN = (e, t, r, n) => {
  const s = { method: e, headers: (t == null ? void 0 : t.headers) || {} };
  return e === "GET"
    ? s
    : ((s.headers = Object.assign(
        { "Content-Type": "application/json;charset=UTF-8" },
        t == null ? void 0 : t.headers
      )),
      (s.body = JSON.stringify(n)),
      Object.assign(Object.assign({}, s), r));
};
async function q(e, t, r, n) {
  var s;
  const o = Object.assign({}, n == null ? void 0 : n.headers);
  o[Zd] || (o[Zd] = Uw["2024-01-01"].name),
    n != null && n.jwt && (o.Authorization = `Bearer ${n.jwt}`);
  const i =
    (s = n == null ? void 0 : n.query) !== null && s !== void 0 ? s : {};
  n != null && n.redirectTo && (i.redirect_to = n.redirectTo);
  const a = Object.keys(i).length
      ? "?" + new URLSearchParams(i).toString()
      : "",
    l = await LN(
      e,
      t,
      r + a,
      { headers: o, noResolveJson: n == null ? void 0 : n.noResolveJson },
      {},
      n == null ? void 0 : n.body
    );
  return n != null && n.xform
    ? n == null
      ? void 0
      : n.xform(l)
    : { data: Object.assign({}, l), error: null };
}
async function LN(e, t, r, n, s, o) {
  const i = IN(t, n, s, o);
  let a;
  try {
    a = await e(r, Object.assign({}, i));
  } catch (l) {
    throw (console.error(l), new eh(Jn(l), 0));
  }
  if ((a.ok || (await Zm(a)), n != null && n.noResolveJson)) return a;
  try {
    return await a.json();
  } catch (l) {
    await Zm(l);
  }
}
function Qt(e) {
  var t;
  let r = null;
  MN(e) &&
    ((r = Object.assign({}, e)),
    e.expires_at || (r.expires_at = vN(e.expires_in)));
  const n = (t = e.user) !== null && t !== void 0 ? t : e;
  return { data: { session: r, user: n }, error: null };
}
function eg(e) {
  const t = Qt(e);
  return (
    !t.error &&
      e.weak_password &&
      typeof e.weak_password == "object" &&
      Array.isArray(e.weak_password.reasons) &&
      e.weak_password.reasons.length &&
      e.weak_password.message &&
      typeof e.weak_password.message == "string" &&
      e.weak_password.reasons.reduce((r, n) => r && typeof n == "string", !0) &&
      (t.data.weak_password = e.weak_password),
    t
  );
}
function gn(e) {
  var t;
  return {
    data: { user: (t = e.user) !== null && t !== void 0 ? t : e },
    error: null,
  };
}
function DN(e) {
  return { data: e, error: null };
}
function $N(e) {
  const {
      action_link: t,
      email_otp: r,
      hashed_token: n,
      redirect_to: s,
      verification_type: o,
    } = e,
    i = jc(e, [
      "action_link",
      "email_otp",
      "hashed_token",
      "redirect_to",
      "verification_type",
    ]),
    a = {
      action_link: t,
      email_otp: r,
      hashed_token: n,
      redirect_to: s,
      verification_type: o,
    },
    l = Object.assign({}, i);
  return { data: { properties: a, user: l }, error: null };
}
function tg(e) {
  return e;
}
function MN(e) {
  return e.access_token && e.refresh_token && e.expires_in;
}
const Pu = ["global", "local", "others"];
class UN {
  constructor({ url: t = "", headers: r = {}, fetch: n }) {
    (this.url = t),
      (this.headers = r),
      (this.fetch = zw(n)),
      (this.mfa = {
        listFactors: this._listFactors.bind(this),
        deleteFactor: this._deleteFactor.bind(this),
      }),
      (this.oauth = {
        listClients: this._listOAuthClients.bind(this),
        createClient: this._createOAuthClient.bind(this),
        getClient: this._getOAuthClient.bind(this),
        updateClient: this._updateOAuthClient.bind(this),
        deleteClient: this._deleteOAuthClient.bind(this),
        regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this),
      }),
      (this.customProviders = {
        listProviders: this._listCustomProviders.bind(this),
        createProvider: this._createCustomProvider.bind(this),
        getProvider: this._getCustomProvider.bind(this),
        updateProvider: this._updateCustomProvider.bind(this),
        deleteProvider: this._deleteCustomProvider.bind(this),
      });
  }
  async signOut(t, r = Pu[0]) {
    if (Pu.indexOf(r) < 0)
      throw new Error(
        `@supabase/auth-js: Parameter scope must be one of ${Pu.join(", ")}`
      );
    try {
      return (
        await q(this.fetch, "POST", `${this.url}/logout?scope=${r}`, {
          headers: this.headers,
          jwt: t,
          noResolveJson: !0,
        }),
        { data: null, error: null }
      );
    } catch (n) {
      if (V(n)) return { data: null, error: n };
      throw n;
    }
  }
  async inviteUserByEmail(t, r = {}) {
    try {
      return await q(this.fetch, "POST", `${this.url}/invite`, {
        body: { email: t, data: r.data },
        headers: this.headers,
        redirectTo: r.redirectTo,
        xform: gn,
      });
    } catch (n) {
      if (V(n)) return { data: { user: null }, error: n };
      throw n;
    }
  }
  async generateLink(t) {
    try {
      const { options: r } = t,
        n = jc(t, ["options"]),
        s = Object.assign(Object.assign({}, n), r);
      return (
        "newEmail" in n &&
          ((s.new_email = n == null ? void 0 : n.newEmail), delete s.newEmail),
        await q(this.fetch, "POST", `${this.url}/admin/generate_link`, {
          body: s,
          headers: this.headers,
          xform: $N,
          redirectTo: r == null ? void 0 : r.redirectTo,
        })
      );
    } catch (r) {
      if (V(r)) return { data: { properties: null, user: null }, error: r };
      throw r;
    }
  }
  async createUser(t) {
    try {
      return await q(this.fetch, "POST", `${this.url}/admin/users`, {
        body: t,
        headers: this.headers,
        xform: gn,
      });
    } catch (r) {
      if (V(r)) return { data: { user: null }, error: r };
      throw r;
    }
  }
  async listUsers(t) {
    var r, n, s, o, i, a, l;
    try {
      const c = { nextPage: null, lastPage: 0, total: 0 },
        u = await q(this.fetch, "GET", `${this.url}/admin/users`, {
          headers: this.headers,
          noResolveJson: !0,
          query: {
            page:
              (n =
                (r = t == null ? void 0 : t.page) === null || r === void 0
                  ? void 0
                  : r.toString()) !== null && n !== void 0
                ? n
                : "",
            per_page:
              (o =
                (s = t == null ? void 0 : t.perPage) === null || s === void 0
                  ? void 0
                  : s.toString()) !== null && o !== void 0
                ? o
                : "",
          },
          xform: tg,
        });
      if (u.error) throw u.error;
      const d = await u.json(),
        p =
          (i = u.headers.get("x-total-count")) !== null && i !== void 0 ? i : 0,
        h =
          (l =
            (a = u.headers.get("link")) === null || a === void 0
              ? void 0
              : a.split(",")) !== null && l !== void 0
            ? l
            : [];
      return (
        h.length > 0 &&
          (h.forEach((x) => {
            const m = parseInt(x.split(";")[0].split("=")[1].substring(0, 1)),
              y = JSON.parse(x.split(";")[1].split("=")[1]);
            c[`${y}Page`] = m;
          }),
          (c.total = parseInt(p))),
        { data: Object.assign(Object.assign({}, d), c), error: null }
      );
    } catch (c) {
      if (V(c)) return { data: { users: [] }, error: c };
      throw c;
    }
  }
  async getUserById(t) {
    js(t);
    try {
      return await q(this.fetch, "GET", `${this.url}/admin/users/${t}`, {
        headers: this.headers,
        xform: gn,
      });
    } catch (r) {
      if (V(r)) return { data: { user: null }, error: r };
      throw r;
    }
  }
  async updateUserById(t, r) {
    js(t);
    try {
      return await q(this.fetch, "PUT", `${this.url}/admin/users/${t}`, {
        body: r,
        headers: this.headers,
        xform: gn,
      });
    } catch (n) {
      if (V(n)) return { data: { user: null }, error: n };
      throw n;
    }
  }
  async deleteUser(t, r = !1) {
    js(t);
    try {
      return await q(this.fetch, "DELETE", `${this.url}/admin/users/${t}`, {
        headers: this.headers,
        body: { should_soft_delete: r },
        xform: gn,
      });
    } catch (n) {
      if (V(n)) return { data: { user: null }, error: n };
      throw n;
    }
  }
  async _listFactors(t) {
    js(t.userId);
    try {
      const { data: r, error: n } = await q(
        this.fetch,
        "GET",
        `${this.url}/admin/users/${t.userId}/factors`,
        {
          headers: this.headers,
          xform: (s) => ({ data: { factors: s }, error: null }),
        }
      );
      return { data: r, error: n };
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _deleteFactor(t) {
    js(t.userId), js(t.id);
    try {
      return {
        data: await q(
          this.fetch,
          "DELETE",
          `${this.url}/admin/users/${t.userId}/factors/${t.id}`,
          { headers: this.headers }
        ),
        error: null,
      };
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _listOAuthClients(t) {
    var r, n, s, o, i, a, l;
    try {
      const c = { nextPage: null, lastPage: 0, total: 0 },
        u = await q(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
          headers: this.headers,
          noResolveJson: !0,
          query: {
            page:
              (n =
                (r = t == null ? void 0 : t.page) === null || r === void 0
                  ? void 0
                  : r.toString()) !== null && n !== void 0
                ? n
                : "",
            per_page:
              (o =
                (s = t == null ? void 0 : t.perPage) === null || s === void 0
                  ? void 0
                  : s.toString()) !== null && o !== void 0
                ? o
                : "",
          },
          xform: tg,
        });
      if (u.error) throw u.error;
      const d = await u.json(),
        p =
          (i = u.headers.get("x-total-count")) !== null && i !== void 0 ? i : 0,
        h =
          (l =
            (a = u.headers.get("link")) === null || a === void 0
              ? void 0
              : a.split(",")) !== null && l !== void 0
            ? l
            : [];
      return (
        h.length > 0 &&
          (h.forEach((x) => {
            const m = parseInt(x.split(";")[0].split("=")[1].substring(0, 1)),
              y = JSON.parse(x.split(";")[1].split("=")[1]);
            c[`${y}Page`] = m;
          }),
          (c.total = parseInt(p))),
        { data: Object.assign(Object.assign({}, d), c), error: null }
      );
    } catch (c) {
      if (V(c)) return { data: { clients: [] }, error: c };
      throw c;
    }
  }
  async _createOAuthClient(t) {
    try {
      return await q(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
        body: t,
        headers: this.headers,
        xform: (r) => ({ data: r, error: null }),
      });
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _getOAuthClient(t) {
    try {
      return await q(
        this.fetch,
        "GET",
        `${this.url}/admin/oauth/clients/${t}`,
        { headers: this.headers, xform: (r) => ({ data: r, error: null }) }
      );
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _updateOAuthClient(t, r) {
    try {
      return await q(
        this.fetch,
        "PUT",
        `${this.url}/admin/oauth/clients/${t}`,
        {
          body: r,
          headers: this.headers,
          xform: (n) => ({ data: n, error: null }),
        }
      );
    } catch (n) {
      if (V(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _deleteOAuthClient(t) {
    try {
      return (
        await q(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${t}`, {
          headers: this.headers,
          noResolveJson: !0,
        }),
        { data: null, error: null }
      );
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _regenerateOAuthClientSecret(t) {
    try {
      return await q(
        this.fetch,
        "POST",
        `${this.url}/admin/oauth/clients/${t}/regenerate_secret`,
        { headers: this.headers, xform: (r) => ({ data: r, error: null }) }
      );
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _listCustomProviders(t) {
    try {
      const r = {};
      return (
        t != null && t.type && (r.type = t.type),
        await q(this.fetch, "GET", `${this.url}/admin/custom-providers`, {
          headers: this.headers,
          query: r,
          xform: (n) => {
            var s;
            return {
              data: {
                providers:
                  (s = n == null ? void 0 : n.providers) !== null &&
                  s !== void 0
                    ? s
                    : [],
              },
              error: null,
            };
          },
        })
      );
    } catch (r) {
      if (V(r)) return { data: { providers: [] }, error: r };
      throw r;
    }
  }
  async _createCustomProvider(t) {
    try {
      return await q(this.fetch, "POST", `${this.url}/admin/custom-providers`, {
        body: t,
        headers: this.headers,
        xform: (r) => ({ data: r, error: null }),
      });
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _getCustomProvider(t) {
    try {
      return await q(
        this.fetch,
        "GET",
        `${this.url}/admin/custom-providers/${t}`,
        { headers: this.headers, xform: (r) => ({ data: r, error: null }) }
      );
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _updateCustomProvider(t, r) {
    try {
      return await q(
        this.fetch,
        "PUT",
        `${this.url}/admin/custom-providers/${t}`,
        {
          body: r,
          headers: this.headers,
          xform: (n) => ({ data: n, error: null }),
        }
      );
    } catch (n) {
      if (V(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _deleteCustomProvider(t) {
    try {
      return (
        await q(
          this.fetch,
          "DELETE",
          `${this.url}/admin/custom-providers/${t}`,
          { headers: this.headers, noResolveJson: !0 }
        ),
        { data: null, error: null }
      );
    } catch (r) {
      if (V(r)) return { data: null, error: r };
      throw r;
    }
  }
}
function rg(e = {}) {
  return {
    getItem: (t) => e[t] || null,
    setItem: (t, r) => {
      e[t] = r;
    },
    removeItem: (t) => {
      delete e[t];
    },
  };
}
const vr = {
  debug: !!(
    globalThis &&
    Bw() &&
    globalThis.localStorage &&
    globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug") === "true"
  ),
};
class Hw extends Error {
  constructor(t) {
    super(t), (this.isAcquireTimeout = !0);
  }
}
class ng extends Hw {}
async function FN(e, t, r) {
  vr.debug &&
    console.log("@supabase/gotrue-js: navigatorLock: acquire lock", e, t);
  const n = new globalThis.AbortController();
  let s;
  t > 0 &&
    (s = setTimeout(() => {
      n.abort(),
        vr.debug &&
          console.log(
            "@supabase/gotrue-js: navigatorLock acquire timed out",
            e
          );
    }, t)),
    await Promise.resolve();
  try {
    return await globalThis.navigator.locks.request(
      e,
      t === 0
        ? { mode: "exclusive", ifAvailable: !0 }
        : { mode: "exclusive", signal: n.signal },
      async (o) => {
        if (o) {
          clearTimeout(s),
            vr.debug &&
              console.log(
                "@supabase/gotrue-js: navigatorLock: acquired",
                e,
                o.name
              );
          try {
            return await r();
          } finally {
            vr.debug &&
              console.log(
                "@supabase/gotrue-js: navigatorLock: released",
                e,
                o.name
              );
          }
        } else {
          if (t === 0)
            throw (
              (vr.debug &&
                console.log(
                  "@supabase/gotrue-js: navigatorLock: not immediately available",
                  e
                ),
              new ng(
                `Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`
              ))
            );
          if (vr.debug)
            try {
              const i = await globalThis.navigator.locks.query();
              console.log(
                "@supabase/gotrue-js: Navigator LockManager state",
                JSON.stringify(i, null, "  ")
              );
            } catch (i) {
              console.warn(
                "@supabase/gotrue-js: Error when querying Navigator LockManager state",
                i
              );
            }
          return (
            console.warn(
              "@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"
            ),
            clearTimeout(s),
            await r()
          );
        }
      }
    );
  } catch (o) {
    if (
      (t > 0 && clearTimeout(s),
      (o == null ? void 0 : o.name) === "AbortError" && t > 0)
    ) {
      if (n.signal.aborted)
        return (
          vr.debug &&
            console.log(
              "@supabase/gotrue-js: navigatorLock: acquire timeout, recovering by stealing lock",
              e
            ),
          console.warn(
            `@supabase/gotrue-js: Lock "${e}" was not released within ${t}ms. This may indicate an orphaned lock from a component unmount (e.g., React Strict Mode). Forcefully acquiring the lock to recover.`
          ),
          await Promise.resolve().then(() =>
            globalThis.navigator.locks.request(
              e,
              { mode: "exclusive", steal: !0 },
              async (i) => {
                if (i) {
                  vr.debug &&
                    console.log(
                      "@supabase/gotrue-js: navigatorLock: recovered (stolen)",
                      e,
                      i.name
                    );
                  try {
                    return await r();
                  } finally {
                    vr.debug &&
                      console.log(
                        "@supabase/gotrue-js: navigatorLock: released (stolen)",
                        e,
                        i.name
                      );
                  }
                } else
                  return (
                    console.warn(
                      "@supabase/gotrue-js: Navigator LockManager returned null lock even with steal: true"
                    ),
                    await r()
                  );
              }
            )
          )
        );
      throw (
        (vr.debug &&
          console.log(
            "@supabase/gotrue-js: navigatorLock: lock was stolen by another request",
            e
          ),
        new ng(`Lock "${e}" was released because another request stole it`))
      );
    }
    throw o;
  }
}
function BN() {
  if (typeof globalThis != "object")
    try {
      Object.defineProperty(Object.prototype, "__magic__", {
        get: function () {
          return this;
        },
        configurable: !0,
      }),
        (__magic__.globalThis = __magic__),
        delete Object.prototype.__magic__;
    } catch {
      typeof self < "u" && (self.globalThis = self);
    }
}
function Ww(e) {
  if (!/^0x[a-fA-F0-9]{40}$/.test(e))
    throw new Error(`@supabase/auth-js: Address "${e}" is invalid.`);
  return e.toLowerCase();
}
function zN(e) {
  return parseInt(e, 16);
}
function HN(e) {
  const t = new TextEncoder().encode(e);
  return "0x" + Array.from(t, (n) => n.toString(16).padStart(2, "0")).join("");
}
function WN(e) {
  var t;
  const {
    chainId: r,
    domain: n,
    expirationTime: s,
    issuedAt: o = new Date(),
    nonce: i,
    notBefore: a,
    requestId: l,
    resources: c,
    scheme: u,
    uri: d,
    version: p,
  } = e;
  {
    if (!Number.isInteger(r))
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${r}`
      );
    if (!n)
      throw new Error(
        '@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.'
      );
    if (i && i.length < 8)
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${i}`
      );
    if (!d)
      throw new Error(
        '@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.'
      );
    if (p !== "1")
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${p}`
      );
    if (
      !((t = e.statement) === null || t === void 0) &&
      t.includes(`
`)
    )
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`
      );
  }
  const h = Ww(e.address),
    x = u ? `${u}://${n}` : n,
    m = e.statement
      ? `${e.statement}
`
      : "",
    y = `${x} wants you to sign in with your Ethereum account:
${h}

${m}`;
  let w = `URI: ${d}
Version: ${p}
Chain ID: ${r}${
    i
      ? `
Nonce: ${i}`
      : ""
  }
Issued At: ${o.toISOString()}`;
  if (
    (s &&
      (w += `
Expiration Time: ${s.toISOString()}`),
    a &&
      (w += `
Not Before: ${a.toISOString()}`),
    l &&
      (w += `
Request ID: ${l}`),
    c)
  ) {
    let g = `
Resources:`;
    for (const b of c) {
      if (!b || typeof b != "string")
        throw new Error(
          `@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${b}`
        );
      g += `
- ${b}`;
    }
    w += g;
  }
  return `${y}
${w}`;
}
class De extends Error {
  constructor({ message: t, code: r, cause: n, name: s }) {
    var o;
    super(t, { cause: n }),
      (this.__isWebAuthnError = !0),
      (this.name =
        (o = s ?? (n instanceof Error ? n.name : void 0)) !== null &&
        o !== void 0
          ? o
          : "Unknown Error"),
      (this.code = r);
  }
}
class Ql extends De {
  constructor(t, r) {
    super({
      code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
      cause: r,
      message: t,
    }),
      (this.name = "WebAuthnUnknownError"),
      (this.originalError = r);
  }
}
function VN({ error: e, options: t }) {
  var r, n, s;
  const { publicKey: o } = t;
  if (!o) throw Error("options was missing required publicKey property");
  if (e.name === "AbortError") {
    if (t.signal instanceof AbortSignal)
      return new De({
        message: "Registration ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: e,
      });
  } else if (e.name === "ConstraintError") {
    if (
      ((r = o.authenticatorSelection) === null || r === void 0
        ? void 0
        : r.requireResidentKey) === !0
    )
      return new De({
        message:
          "Discoverable credentials were required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
        cause: e,
      });
    if (
      t.mediation === "conditional" &&
      ((n = o.authenticatorSelection) === null || n === void 0
        ? void 0
        : n.userVerification) === "required"
    )
      return new De({
        message:
          "User verification was required during automatic registration but it could not be performed",
        code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
        cause: e,
      });
    if (
      ((s = o.authenticatorSelection) === null || s === void 0
        ? void 0
        : s.userVerification) === "required"
    )
      return new De({
        message:
          "User verification was required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
        cause: e,
      });
  } else {
    if (e.name === "InvalidStateError")
      return new De({
        message: "The authenticator was previously registered",
        code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
        cause: e,
      });
    if (e.name === "NotAllowedError")
      return new De({
        message: e.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: e,
      });
    if (e.name === "NotSupportedError")
      return o.pubKeyCredParams.filter((a) => a.type === "public-key")
        .length === 0
        ? new De({
            message: 'No entry in pubKeyCredParams was of type "public-key"',
            code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
            cause: e,
          })
        : new De({
            message:
              "No available authenticator supported any of the specified pubKeyCredParams algorithms",
            code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
            cause: e,
          });
    if (e.name === "SecurityError") {
      const i = window.location.hostname;
      if (Vw(i)) {
        if (o.rp.id !== i)
          return new De({
            message: `The RP ID "${o.rp.id}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: e,
          });
      } else
        return new De({
          message: `${window.location.hostname} is an invalid domain`,
          code: "ERROR_INVALID_DOMAIN",
          cause: e,
        });
    } else if (e.name === "TypeError") {
      if (o.user.id.byteLength < 1 || o.user.id.byteLength > 64)
        return new De({
          message: "User ID was not between 1 and 64 characters",
          code: "ERROR_INVALID_USER_ID_LENGTH",
          cause: e,
        });
    } else if (e.name === "UnknownError")
      return new De({
        message:
          "The authenticator was unable to process the specified options, or could not create a new credential",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: e,
      });
  }
  return new De({
    message: "a Non-Webauthn related error has occurred",
    code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
    cause: e,
  });
}
function KN({ error: e, options: t }) {
  const { publicKey: r } = t;
  if (!r) throw Error("options was missing required publicKey property");
  if (e.name === "AbortError") {
    if (t.signal instanceof AbortSignal)
      return new De({
        message: "Authentication ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: e,
      });
  } else {
    if (e.name === "NotAllowedError")
      return new De({
        message: e.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: e,
      });
    if (e.name === "SecurityError") {
      const n = window.location.hostname;
      if (Vw(n)) {
        if (r.rpId !== n)
          return new De({
            message: `The RP ID "${r.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: e,
          });
      } else
        return new De({
          message: `${window.location.hostname} is an invalid domain`,
          code: "ERROR_INVALID_DOMAIN",
          cause: e,
        });
    } else if (e.name === "UnknownError")
      return new De({
        message:
          "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: e,
      });
  }
  return new De({
    message: "a Non-Webauthn related error has occurred",
    code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
    cause: e,
  });
}
class qN {
  createNewAbortSignal() {
    if (this.controller) {
      const r = new Error("Cancelling existing WebAuthn API call for new one");
      (r.name = "AbortError"), this.controller.abort(r);
    }
    const t = new AbortController();
    return (this.controller = t), t.signal;
  }
  cancelCeremony() {
    if (this.controller) {
      const t = new Error("Manually cancelling existing WebAuthn API call");
      (t.name = "AbortError"),
        this.controller.abort(t),
        (this.controller = void 0);
    }
  }
}
const GN = new qN();
function JN(e) {
  if (!e) throw new Error("Credential creation options are required");
  if (
    typeof PublicKeyCredential < "u" &&
    "parseCreationOptionsFromJSON" in PublicKeyCredential &&
    typeof PublicKeyCredential.parseCreationOptionsFromJSON == "function"
  )
    return PublicKeyCredential.parseCreationOptionsFromJSON(e);
  const { challenge: t, user: r, excludeCredentials: n } = e,
    s = jc(e, ["challenge", "user", "excludeCredentials"]),
    o = lo(t).buffer,
    i = Object.assign(Object.assign({}, r), { id: lo(r.id).buffer }),
    a = Object.assign(Object.assign({}, s), { challenge: o, user: i });
  if (n && n.length > 0) {
    a.excludeCredentials = new Array(n.length);
    for (let l = 0; l < n.length; l++) {
      const c = n[l];
      a.excludeCredentials[l] = Object.assign(Object.assign({}, c), {
        id: lo(c.id).buffer,
        type: c.type || "public-key",
        transports: c.transports,
      });
    }
  }
  return a;
}
function QN(e) {
  if (!e) throw new Error("Credential request options are required");
  if (
    typeof PublicKeyCredential < "u" &&
    "parseRequestOptionsFromJSON" in PublicKeyCredential &&
    typeof PublicKeyCredential.parseRequestOptionsFromJSON == "function"
  )
    return PublicKeyCredential.parseRequestOptionsFromJSON(e);
  const { challenge: t, allowCredentials: r } = e,
    n = jc(e, ["challenge", "allowCredentials"]),
    s = lo(t).buffer,
    o = Object.assign(Object.assign({}, n), { challenge: s });
  if (r && r.length > 0) {
    o.allowCredentials = new Array(r.length);
    for (let i = 0; i < r.length; i++) {
      const a = r[i];
      o.allowCredentials[i] = Object.assign(Object.assign({}, a), {
        id: lo(a.id).buffer,
        type: a.type || "public-key",
        transports: a.transports,
      });
    }
  }
  return o;
}
function YN(e) {
  var t;
  if ("toJSON" in e && typeof e.toJSON == "function") return e.toJSON();
  const r = e;
  return {
    id: e.id,
    rawId: e.id,
    response: {
      attestationObject: es(new Uint8Array(e.response.attestationObject)),
      clientDataJSON: es(new Uint8Array(e.response.clientDataJSON)),
    },
    type: "public-key",
    clientExtensionResults: e.getClientExtensionResults(),
    authenticatorAttachment:
      (t = r.authenticatorAttachment) !== null && t !== void 0 ? t : void 0,
  };
}
function XN(e) {
  var t;
  if ("toJSON" in e && typeof e.toJSON == "function") return e.toJSON();
  const r = e,
    n = e.getClientExtensionResults(),
    s = e.response;
  return {
    id: e.id,
    rawId: e.id,
    response: {
      authenticatorData: es(new Uint8Array(s.authenticatorData)),
      clientDataJSON: es(new Uint8Array(s.clientDataJSON)),
      signature: es(new Uint8Array(s.signature)),
      userHandle: s.userHandle ? es(new Uint8Array(s.userHandle)) : void 0,
    },
    type: "public-key",
    clientExtensionResults: n,
    authenticatorAttachment:
      (t = r.authenticatorAttachment) !== null && t !== void 0 ? t : void 0,
  };
}
function Vw(e) {
  return e === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e);
}
function sg() {
  var e, t;
  return !!(
    Ve() &&
    "PublicKeyCredential" in window &&
    window.PublicKeyCredential &&
    "credentials" in navigator &&
    typeof ((e = navigator == null ? void 0 : navigator.credentials) === null ||
    e === void 0
      ? void 0
      : e.create) == "function" &&
    typeof ((t = navigator == null ? void 0 : navigator.credentials) === null ||
    t === void 0
      ? void 0
      : t.get) == "function"
  );
}
async function ZN(e) {
  try {
    const t = await navigator.credentials.create(e);
    return t
      ? t instanceof PublicKeyCredential
        ? { data: t, error: null }
        : {
            data: null,
            error: new Ql("Browser returned unexpected credential type", t),
          }
      : { data: null, error: new Ql("Empty credential response", t) };
  } catch (t) {
    return { data: null, error: VN({ error: t, options: e }) };
  }
}
async function eA(e) {
  try {
    const t = await navigator.credentials.get(e);
    return t
      ? t instanceof PublicKeyCredential
        ? { data: t, error: null }
        : {
            data: null,
            error: new Ql("Browser returned unexpected credential type", t),
          }
      : { data: null, error: new Ql("Empty credential response", t) };
  } catch (t) {
    return { data: null, error: KN({ error: t, options: e }) };
  }
}
const tA = {
    hints: ["security-key"],
    authenticatorSelection: {
      authenticatorAttachment: "cross-platform",
      requireResidentKey: !1,
      userVerification: "preferred",
      residentKey: "discouraged",
    },
    attestation: "direct",
  },
  rA = {
    userVerification: "preferred",
    hints: ["security-key"],
    attestation: "direct",
  };
function Yl(...e) {
  const t = (s) => s !== null && typeof s == "object" && !Array.isArray(s),
    r = (s) => s instanceof ArrayBuffer || ArrayBuffer.isView(s),
    n = {};
  for (const s of e)
    if (s)
      for (const o in s) {
        const i = s[o];
        if (i !== void 0)
          if (Array.isArray(i)) n[o] = i;
          else if (r(i)) n[o] = i;
          else if (t(i)) {
            const a = n[o];
            t(a) ? (n[o] = Yl(a, i)) : (n[o] = Yl(i));
          } else n[o] = i;
      }
  return n;
}
function nA(e, t) {
  return Yl(tA, e, t || {});
}
function sA(e, t) {
  return Yl(rA, e, t || {});
}
class oA {
  constructor(t) {
    (this.client = t),
      (this.enroll = this._enroll.bind(this)),
      (this.challenge = this._challenge.bind(this)),
      (this.verify = this._verify.bind(this)),
      (this.authenticate = this._authenticate.bind(this)),
      (this.register = this._register.bind(this));
  }
  async _enroll(t) {
    return this.client.mfa.enroll(
      Object.assign(Object.assign({}, t), { factorType: "webauthn" })
    );
  }
  async _challenge(
    { factorId: t, webauthn: r, friendlyName: n, signal: s },
    o
  ) {
    var i;
    try {
      const { data: a, error: l } = await this.client.mfa.challenge({
        factorId: t,
        webauthn: r,
      });
      if (!a) return { data: null, error: l };
      const c = s ?? GN.createNewAbortSignal();
      if (a.webauthn.type === "create") {
        const { user: u } = a.webauthn.credential_options.publicKey;
        if (!u.name) {
          const d = n;
          if (d) u.name = `${u.id}:${d}`;
          else {
            const h = (await this.client.getUser()).data.user,
              x =
                ((i = h == null ? void 0 : h.user_metadata) === null ||
                i === void 0
                  ? void 0
                  : i.name) ||
                (h == null ? void 0 : h.email) ||
                (h == null ? void 0 : h.id) ||
                "User";
            u.name = `${u.id}:${x}`;
          }
        }
        u.displayName || (u.displayName = u.name);
      }
      switch (a.webauthn.type) {
        case "create": {
          const u = nA(
              a.webauthn.credential_options.publicKey,
              o == null ? void 0 : o.create
            ),
            { data: d, error: p } = await ZN({ publicKey: u, signal: c });
          return d
            ? {
                data: {
                  factorId: t,
                  challengeId: a.id,
                  webauthn: { type: a.webauthn.type, credential_response: d },
                },
                error: null,
              }
            : { data: null, error: p };
        }
        case "request": {
          const u = sA(
              a.webauthn.credential_options.publicKey,
              o == null ? void 0 : o.request
            ),
            { data: d, error: p } = await eA(
              Object.assign(Object.assign({}, a.webauthn.credential_options), {
                publicKey: u,
                signal: c,
              })
            );
          return d
            ? {
                data: {
                  factorId: t,
                  challengeId: a.id,
                  webauthn: { type: a.webauthn.type, credential_response: d },
                },
                error: null,
              }
            : { data: null, error: p };
        }
      }
    } catch (a) {
      return V(a)
        ? { data: null, error: a }
        : { data: null, error: new Qn("Unexpected error in challenge", a) };
    }
  }
  async _verify({ challengeId: t, factorId: r, webauthn: n }) {
    return this.client.mfa.verify({ factorId: r, challengeId: t, webauthn: n });
  }
  async _authenticate(
    {
      factorId: t,
      webauthn: {
        rpId: r = typeof window < "u" ? window.location.hostname : void 0,
        rpOrigins: n = typeof window < "u" ? [window.location.origin] : void 0,
        signal: s,
      } = {},
    },
    o
  ) {
    if (!r)
      return {
        data: null,
        error: new Zi("rpId is required for WebAuthn authentication"),
      };
    try {
      if (!sg())
        return {
          data: null,
          error: new Qn("Browser does not support WebAuthn", null),
        };
      const { data: i, error: a } = await this.challenge(
        { factorId: t, webauthn: { rpId: r, rpOrigins: n }, signal: s },
        { request: o }
      );
      if (!i) return { data: null, error: a };
      const { webauthn: l } = i;
      return this._verify({
        factorId: t,
        challengeId: i.challengeId,
        webauthn: {
          type: l.type,
          rpId: r,
          rpOrigins: n,
          credential_response: l.credential_response,
        },
      });
    } catch (i) {
      return V(i)
        ? { data: null, error: i }
        : { data: null, error: new Qn("Unexpected error in authenticate", i) };
    }
  }
  async _register(
    {
      friendlyName: t,
      webauthn: {
        rpId: r = typeof window < "u" ? window.location.hostname : void 0,
        rpOrigins: n = typeof window < "u" ? [window.location.origin] : void 0,
        signal: s,
      } = {},
    },
    o
  ) {
    if (!r)
      return {
        data: null,
        error: new Zi("rpId is required for WebAuthn registration"),
      };
    try {
      if (!sg())
        return {
          data: null,
          error: new Qn("Browser does not support WebAuthn", null),
        };
      const { data: i, error: a } = await this._enroll({ friendlyName: t });
      if (!i)
        return (
          await this.client.mfa
            .listFactors()
            .then((u) => {
              var d;
              return (d = u.data) === null || d === void 0
                ? void 0
                : d.all.find(
                    (p) =>
                      p.factor_type === "webauthn" &&
                      p.friendly_name === t &&
                      p.status !== "unverified"
                  );
            })
            .then((u) =>
              u
                ? this.client.mfa.unenroll({
                    factorId: u == null ? void 0 : u.id,
                  })
                : void 0
            ),
          { data: null, error: a }
        );
      const { data: l, error: c } = await this._challenge(
        {
          factorId: i.id,
          friendlyName: i.friendly_name,
          webauthn: { rpId: r, rpOrigins: n },
          signal: s,
        },
        { create: o }
      );
      return l
        ? this._verify({
            factorId: i.id,
            challengeId: l.challengeId,
            webauthn: {
              rpId: r,
              rpOrigins: n,
              type: l.webauthn.type,
              credential_response: l.webauthn.credential_response,
            },
          })
        : { data: null, error: c };
    } catch (i) {
      return V(i)
        ? { data: null, error: i }
        : { data: null, error: new Qn("Unexpected error in register", i) };
    }
  }
}
BN();
const iA = {
  url: nN,
  storageKey: sN,
  autoRefreshToken: !0,
  persistSession: !0,
  detectSessionInUrl: !0,
  headers: oN,
  flowType: "implicit",
  debug: !1,
  hasCustomAuthorizationHeader: !1,
  throwOnError: !1,
  lockAcquireTimeout: 5e3,
  skipAutoInitialize: !1,
};
async function og(e, t, r) {
  return await r();
}
const Os = {};
class ea {
  get jwks() {
    var t, r;
    return (r =
      (t = Os[this.storageKey]) === null || t === void 0 ? void 0 : t.jwks) !==
      null && r !== void 0
      ? r
      : { keys: [] };
  }
  set jwks(t) {
    Os[this.storageKey] = Object.assign(
      Object.assign({}, Os[this.storageKey]),
      { jwks: t }
    );
  }
  get jwks_cached_at() {
    var t, r;
    return (r =
      (t = Os[this.storageKey]) === null || t === void 0
        ? void 0
        : t.cachedAt) !== null && r !== void 0
      ? r
      : Number.MIN_SAFE_INTEGER;
  }
  set jwks_cached_at(t) {
    Os[this.storageKey] = Object.assign(
      Object.assign({}, Os[this.storageKey]),
      { cachedAt: t }
    );
  }
  constructor(t) {
    var r, n, s;
    (this.userStorage = null),
      (this.memoryStorage = null),
      (this.stateChangeEmitters = new Map()),
      (this.autoRefreshTicker = null),
      (this.autoRefreshTickTimeout = null),
      (this.visibilityChangedCallback = null),
      (this.refreshingDeferred = null),
      (this.initializePromise = null),
      (this.detectSessionInUrl = !0),
      (this.hasCustomAuthorizationHeader = !1),
      (this.suppressGetSessionWarning = !1),
      (this.lockAcquired = !1),
      (this.pendingInLock = []),
      (this.broadcastChannel = null),
      (this.logger = console.log);
    const o = Object.assign(Object.assign({}, iA), t);
    if (
      ((this.storageKey = o.storageKey),
      (this.instanceID =
        (r = ea.nextInstanceID[this.storageKey]) !== null && r !== void 0
          ? r
          : 0),
      (ea.nextInstanceID[this.storageKey] = this.instanceID + 1),
      (this.logDebugMessages = !!o.debug),
      typeof o.debug == "function" && (this.logger = o.debug),
      this.instanceID > 0 && Ve())
    ) {
      const i = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
      console.warn(i), this.logDebugMessages && console.trace(i);
    }
    if (
      ((this.persistSession = o.persistSession),
      (this.autoRefreshToken = o.autoRefreshToken),
      (this.admin = new UN({ url: o.url, headers: o.headers, fetch: o.fetch })),
      (this.url = o.url),
      (this.headers = o.headers),
      (this.fetch = zw(o.fetch)),
      (this.lock = o.lock || og),
      (this.detectSessionInUrl = o.detectSessionInUrl),
      (this.flowType = o.flowType),
      (this.hasCustomAuthorizationHeader = o.hasCustomAuthorizationHeader),
      (this.throwOnError = o.throwOnError),
      (this.lockAcquireTimeout = o.lockAcquireTimeout),
      o.lock
        ? (this.lock = o.lock)
        : this.persistSession &&
          Ve() &&
          !(
            (n = globalThis == null ? void 0 : globalThis.navigator) === null ||
            n === void 0
          ) &&
          n.locks
        ? (this.lock = FN)
        : (this.lock = og),
      this.jwks ||
        ((this.jwks = { keys: [] }),
        (this.jwks_cached_at = Number.MIN_SAFE_INTEGER)),
      (this.mfa = {
        verify: this._verify.bind(this),
        enroll: this._enroll.bind(this),
        unenroll: this._unenroll.bind(this),
        challenge: this._challenge.bind(this),
        listFactors: this._listFactors.bind(this),
        challengeAndVerify: this._challengeAndVerify.bind(this),
        getAuthenticatorAssuranceLevel:
          this._getAuthenticatorAssuranceLevel.bind(this),
        webauthn: new oA(this),
      }),
      (this.oauth = {
        getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
        approveAuthorization: this._approveAuthorization.bind(this),
        denyAuthorization: this._denyAuthorization.bind(this),
        listGrants: this._listOAuthGrants.bind(this),
        revokeGrant: this._revokeOAuthGrant.bind(this),
      }),
      this.persistSession
        ? (o.storage
            ? (this.storage = o.storage)
            : Bw()
            ? (this.storage = globalThis.localStorage)
            : ((this.memoryStorage = {}),
              (this.storage = rg(this.memoryStorage))),
          o.userStorage && (this.userStorage = o.userStorage))
        : ((this.memoryStorage = {}), (this.storage = rg(this.memoryStorage))),
      Ve() &&
        globalThis.BroadcastChannel &&
        this.persistSession &&
        this.storageKey)
    ) {
      try {
        this.broadcastChannel = new globalThis.BroadcastChannel(
          this.storageKey
        );
      } catch (i) {
        console.error(
          "Failed to create a new BroadcastChannel, multi-tab state changes will not be available",
          i
        );
      }
      (s = this.broadcastChannel) === null ||
        s === void 0 ||
        s.addEventListener("message", async (i) => {
          this._debug(
            "received broadcast notification from other tab or client",
            i
          );
          try {
            await this._notifyAllSubscribers(i.data.event, i.data.session, !1);
          } catch (a) {
            this._debug("#broadcastChannel", "error", a);
          }
        });
    }
    o.skipAutoInitialize ||
      this.initialize().catch((i) => {
        this._debug("#initialize()", "error", i);
      });
  }
  isThrowOnErrorEnabled() {
    return this.throwOnError;
  }
  _returnResult(t) {
    if (this.throwOnError && t && t.error) throw t.error;
    return t;
  }
  _logPrefix() {
    return `GoTrueClient@${this.storageKey}:${
      this.instanceID
    } (${Mw}) ${new Date().toISOString()}`;
  }
  _debug(...t) {
    return this.logDebugMessages && this.logger(this._logPrefix(), ...t), this;
  }
  async initialize() {
    return this.initializePromise
      ? await this.initializePromise
      : ((this.initializePromise = (async () =>
          await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._initialize()
          ))()),
        await this.initializePromise);
  }
  async _initialize() {
    var t;
    try {
      let r = {},
        n = "none";
      if (
        (Ve() &&
          ((r = wN(window.location.href)),
          this._isImplicitGrantCallback(r)
            ? (n = "implicit")
            : (await this._isPKCECallback(r)) && (n = "pkce")),
        Ve() && this.detectSessionInUrl && n !== "none")
      ) {
        const { data: s, error: o } = await this._getSessionFromURL(r, n);
        if (o) {
          if (
            (this._debug(
              "#_initialize()",
              "error detecting session from URL",
              o
            ),
            uN(o))
          ) {
            const l =
              (t = o.details) === null || t === void 0 ? void 0 : t.code;
            if (
              l === "identity_already_exists" ||
              l === "identity_not_found" ||
              l === "single_identity_not_deletable"
            )
              return { error: o };
          }
          return { error: o };
        }
        const { session: i, redirectType: a } = s;
        return (
          this._debug(
            "#_initialize()",
            "detected session in URL",
            i,
            "redirect type",
            a
          ),
          await this._saveSession(i),
          setTimeout(async () => {
            a === "recovery"
              ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", i)
              : await this._notifyAllSubscribers("SIGNED_IN", i);
          }, 0),
          { error: null }
        );
      }
      return await this._recoverAndRefresh(), { error: null };
    } catch (r) {
      return V(r)
        ? this._returnResult({ error: r })
        : this._returnResult({
            error: new Qn("Unexpected error during initialization", r),
          });
    } finally {
      await this._handleVisibilityChange(),
        this._debug("#_initialize()", "end");
    }
  }
  async signInAnonymously(t) {
    var r, n, s;
    try {
      const o = await q(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          body: {
            data:
              (n =
                (r = t == null ? void 0 : t.options) === null || r === void 0
                  ? void 0
                  : r.data) !== null && n !== void 0
                ? n
                : {},
            gotrue_meta_security: {
              captcha_token:
                (s = t == null ? void 0 : t.options) === null || s === void 0
                  ? void 0
                  : s.captchaToken,
            },
          },
          xform: Qt,
        }),
        { data: i, error: a } = o;
      if (a || !i)
        return this._returnResult({
          data: { user: null, session: null },
          error: a,
        });
      const l = i.session,
        c = i.user;
      return (
        i.session &&
          (await this._saveSession(i.session),
          await this._notifyAllSubscribers("SIGNED_IN", l)),
        this._returnResult({ data: { user: c, session: l }, error: null })
      );
    } catch (o) {
      if (V(o))
        return this._returnResult({
          data: { user: null, session: null },
          error: o,
        });
      throw o;
    }
  }
  async signUp(t) {
    var r, n, s;
    try {
      let o;
      if ("email" in t) {
        const { email: u, password: d, options: p } = t;
        let h = null,
          x = null;
        this.flowType === "pkce" &&
          ([h, x] = await As(this.storage, this.storageKey)),
          (o = await q(this.fetch, "POST", `${this.url}/signup`, {
            headers: this.headers,
            redirectTo: p == null ? void 0 : p.emailRedirectTo,
            body: {
              email: u,
              password: d,
              data:
                (r = p == null ? void 0 : p.data) !== null && r !== void 0
                  ? r
                  : {},
              gotrue_meta_security: {
                captcha_token: p == null ? void 0 : p.captchaToken,
              },
              code_challenge: h,
              code_challenge_method: x,
            },
            xform: Qt,
          }));
      } else if ("phone" in t) {
        const { phone: u, password: d, options: p } = t;
        o = await q(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          body: {
            phone: u,
            password: d,
            data:
              (n = p == null ? void 0 : p.data) !== null && n !== void 0
                ? n
                : {},
            channel:
              (s = p == null ? void 0 : p.channel) !== null && s !== void 0
                ? s
                : "sms",
            gotrue_meta_security: {
              captcha_token: p == null ? void 0 : p.captchaToken,
            },
          },
          xform: Qt,
        });
      } else
        throw new Wa(
          "You must provide either an email or phone number and a password"
        );
      const { data: i, error: a } = o;
      if (a || !i)
        return (
          await We(this.storage, `${this.storageKey}-code-verifier`),
          this._returnResult({ data: { user: null, session: null }, error: a })
        );
      const l = i.session,
        c = i.user;
      return (
        i.session &&
          (await this._saveSession(i.session),
          await this._notifyAllSubscribers("SIGNED_IN", l)),
        this._returnResult({ data: { user: c, session: l }, error: null })
      );
    } catch (o) {
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(o)))
        return this._returnResult({
          data: { user: null, session: null },
          error: o,
        });
      throw o;
    }
  }
  async signInWithPassword(t) {
    try {
      let r;
      if ("email" in t) {
        const { email: o, password: i, options: a } = t;
        r = await q(
          this.fetch,
          "POST",
          `${this.url}/token?grant_type=password`,
          {
            headers: this.headers,
            body: {
              email: o,
              password: i,
              gotrue_meta_security: {
                captcha_token: a == null ? void 0 : a.captchaToken,
              },
            },
            xform: eg,
          }
        );
      } else if ("phone" in t) {
        const { phone: o, password: i, options: a } = t;
        r = await q(
          this.fetch,
          "POST",
          `${this.url}/token?grant_type=password`,
          {
            headers: this.headers,
            body: {
              phone: o,
              password: i,
              gotrue_meta_security: {
                captcha_token: a == null ? void 0 : a.captchaToken,
              },
            },
            xform: eg,
          }
        );
      } else
        throw new Wa(
          "You must provide either an email or phone number and a password"
        );
      const { data: n, error: s } = r;
      if (s)
        return this._returnResult({
          data: { user: null, session: null },
          error: s,
        });
      if (!n || !n.session || !n.user) {
        const o = new Ns();
        return this._returnResult({
          data: { user: null, session: null },
          error: o,
        });
      }
      return (
        n.session &&
          (await this._saveSession(n.session),
          await this._notifyAllSubscribers("SIGNED_IN", n.session)),
        this._returnResult({
          data: Object.assign(
            { user: n.user, session: n.session },
            n.weak_password ? { weakPassword: n.weak_password } : null
          ),
          error: s,
        })
      );
    } catch (r) {
      if (V(r))
        return this._returnResult({
          data: { user: null, session: null },
          error: r,
        });
      throw r;
    }
  }
  async signInWithOAuth(t) {
    var r, n, s, o;
    return await this._handleProviderSignIn(t.provider, {
      redirectTo:
        (r = t.options) === null || r === void 0 ? void 0 : r.redirectTo,
      scopes: (n = t.options) === null || n === void 0 ? void 0 : n.scopes,
      queryParams:
        (s = t.options) === null || s === void 0 ? void 0 : s.queryParams,
      skipBrowserRedirect:
        (o = t.options) === null || o === void 0
          ? void 0
          : o.skipBrowserRedirect,
    });
  }
  async exchangeCodeForSession(t) {
    return (
      await this.initializePromise,
      this._acquireLock(this.lockAcquireTimeout, async () =>
        this._exchangeCodeForSession(t)
      )
    );
  }
  async signInWithWeb3(t) {
    const { chain: r } = t;
    switch (r) {
      case "ethereum":
        return await this.signInWithEthereum(t);
      case "solana":
        return await this.signInWithSolana(t);
      default:
        throw new Error(`@supabase/auth-js: Unsupported chain "${r}"`);
    }
  }
  async signInWithEthereum(t) {
    var r, n, s, o, i, a, l, c, u, d, p;
    let h, x;
    if ("message" in t) (h = t.message), (x = t.signature);
    else {
      const { chain: m, wallet: y, statement: w, options: g } = t;
      let b;
      if (Ve())
        if (typeof y == "object") b = y;
        else {
          const N = window;
          if (
            "ethereum" in N &&
            typeof N.ethereum == "object" &&
            "request" in N.ethereum &&
            typeof N.ethereum.request == "function"
          )
            b = N.ethereum;
          else
            throw new Error(
              "@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead."
            );
        }
      else {
        if (typeof y != "object" || !(g != null && g.url))
          throw new Error(
            "@supabase/auth-js: Both wallet and url must be specified in non-browser environments."
          );
        b = y;
      }
      const S = new URL(
          (r = g == null ? void 0 : g.url) !== null && r !== void 0
            ? r
            : window.location.href
        ),
        _ = await b
          .request({ method: "eth_requestAccounts" })
          .then((N) => N)
          .catch(() => {
            throw new Error(
              "@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid"
            );
          });
      if (!_ || _.length === 0)
        throw new Error(
          "@supabase/auth-js: No accounts available. Please ensure the wallet is connected."
        );
      const k = Ww(_[0]);
      let E =
        (n = g == null ? void 0 : g.signInWithEthereum) === null || n === void 0
          ? void 0
          : n.chainId;
      if (!E) {
        const N = await b.request({ method: "eth_chainId" });
        E = zN(N);
      }
      const C = {
        domain: S.host,
        address: k,
        statement: w,
        uri: S.href,
        version: "1",
        chainId: E,
        nonce:
          (s = g == null ? void 0 : g.signInWithEthereum) === null ||
          s === void 0
            ? void 0
            : s.nonce,
        issuedAt:
          (i =
            (o = g == null ? void 0 : g.signInWithEthereum) === null ||
            o === void 0
              ? void 0
              : o.issuedAt) !== null && i !== void 0
            ? i
            : new Date(),
        expirationTime:
          (a = g == null ? void 0 : g.signInWithEthereum) === null ||
          a === void 0
            ? void 0
            : a.expirationTime,
        notBefore:
          (l = g == null ? void 0 : g.signInWithEthereum) === null ||
          l === void 0
            ? void 0
            : l.notBefore,
        requestId:
          (c = g == null ? void 0 : g.signInWithEthereum) === null ||
          c === void 0
            ? void 0
            : c.requestId,
        resources:
          (u = g == null ? void 0 : g.signInWithEthereum) === null ||
          u === void 0
            ? void 0
            : u.resources,
      };
      (h = WN(C)),
        (x = await b.request({ method: "personal_sign", params: [HN(h), k] }));
    }
    try {
      const { data: m, error: y } = await q(
        this.fetch,
        "POST",
        `${this.url}/token?grant_type=web3`,
        {
          headers: this.headers,
          body: Object.assign(
            { chain: "ethereum", message: h, signature: x },
            !((d = t.options) === null || d === void 0) && d.captchaToken
              ? {
                  gotrue_meta_security: {
                    captcha_token:
                      (p = t.options) === null || p === void 0
                        ? void 0
                        : p.captchaToken,
                  },
                }
              : null
          ),
          xform: Qt,
        }
      );
      if (y) throw y;
      if (!m || !m.session || !m.user) {
        const w = new Ns();
        return this._returnResult({
          data: { user: null, session: null },
          error: w,
        });
      }
      return (
        m.session &&
          (await this._saveSession(m.session),
          await this._notifyAllSubscribers("SIGNED_IN", m.session)),
        this._returnResult({ data: Object.assign({}, m), error: y })
      );
    } catch (m) {
      if (V(m))
        return this._returnResult({
          data: { user: null, session: null },
          error: m,
        });
      throw m;
    }
  }
  async signInWithSolana(t) {
    var r, n, s, o, i, a, l, c, u, d, p, h;
    let x, m;
    if ("message" in t) (x = t.message), (m = t.signature);
    else {
      const { chain: y, wallet: w, statement: g, options: b } = t;
      let S;
      if (Ve())
        if (typeof w == "object") S = w;
        else {
          const k = window;
          if (
            "solana" in k &&
            typeof k.solana == "object" &&
            (("signIn" in k.solana && typeof k.solana.signIn == "function") ||
              ("signMessage" in k.solana &&
                typeof k.solana.signMessage == "function"))
          )
            S = k.solana;
          else
            throw new Error(
              "@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead."
            );
        }
      else {
        if (typeof w != "object" || !(b != null && b.url))
          throw new Error(
            "@supabase/auth-js: Both wallet and url must be specified in non-browser environments."
          );
        S = w;
      }
      const _ = new URL(
        (r = b == null ? void 0 : b.url) !== null && r !== void 0
          ? r
          : window.location.href
      );
      if ("signIn" in S && S.signIn) {
        const k = await S.signIn(
          Object.assign(
            Object.assign(
              Object.assign(
                { issuedAt: new Date().toISOString() },
                b == null ? void 0 : b.signInWithSolana
              ),
              { version: "1", domain: _.host, uri: _.href }
            ),
            g ? { statement: g } : null
          )
        );
        let E;
        if (Array.isArray(k) && k[0] && typeof k[0] == "object") E = k[0];
        else if (
          k &&
          typeof k == "object" &&
          "signedMessage" in k &&
          "signature" in k
        )
          E = k;
        else
          throw new Error(
            "@supabase/auth-js: Wallet method signIn() returned unrecognized value"
          );
        if (
          "signedMessage" in E &&
          "signature" in E &&
          (typeof E.signedMessage == "string" ||
            E.signedMessage instanceof Uint8Array) &&
          E.signature instanceof Uint8Array
        )
          (x =
            typeof E.signedMessage == "string"
              ? E.signedMessage
              : new TextDecoder().decode(E.signedMessage)),
            (m = E.signature);
        else
          throw new Error(
            "@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields"
          );
      } else {
        if (
          !("signMessage" in S) ||
          typeof S.signMessage != "function" ||
          !("publicKey" in S) ||
          typeof S != "object" ||
          !S.publicKey ||
          !("toBase58" in S.publicKey) ||
          typeof S.publicKey.toBase58 != "function"
        )
          throw new Error(
            "@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API"
          );
        x = [
          `${_.host} wants you to sign in with your Solana account:`,
          S.publicKey.toBase58(),
          ...(g ? ["", g, ""] : [""]),
          "Version: 1",
          `URI: ${_.href}`,
          `Issued At: ${
            (s =
              (n = b == null ? void 0 : b.signInWithSolana) === null ||
              n === void 0
                ? void 0
                : n.issuedAt) !== null && s !== void 0
              ? s
              : new Date().toISOString()
          }`,
          ...(!(
            (o = b == null ? void 0 : b.signInWithSolana) === null ||
            o === void 0
          ) && o.notBefore
            ? [`Not Before: ${b.signInWithSolana.notBefore}`]
            : []),
          ...(!(
            (i = b == null ? void 0 : b.signInWithSolana) === null ||
            i === void 0
          ) && i.expirationTime
            ? [`Expiration Time: ${b.signInWithSolana.expirationTime}`]
            : []),
          ...(!(
            (a = b == null ? void 0 : b.signInWithSolana) === null ||
            a === void 0
          ) && a.chainId
            ? [`Chain ID: ${b.signInWithSolana.chainId}`]
            : []),
          ...(!(
            (l = b == null ? void 0 : b.signInWithSolana) === null ||
            l === void 0
          ) && l.nonce
            ? [`Nonce: ${b.signInWithSolana.nonce}`]
            : []),
          ...(!(
            (c = b == null ? void 0 : b.signInWithSolana) === null ||
            c === void 0
          ) && c.requestId
            ? [`Request ID: ${b.signInWithSolana.requestId}`]
            : []),
          ...(!(
            (d =
              (u = b == null ? void 0 : b.signInWithSolana) === null ||
              u === void 0
                ? void 0
                : u.resources) === null || d === void 0
          ) && d.length
            ? [
                "Resources",
                ...b.signInWithSolana.resources.map((E) => `- ${E}`),
              ]
            : []),
        ].join(`
`);
        const k = await S.signMessage(new TextEncoder().encode(x), "utf8");
        if (!k || !(k instanceof Uint8Array))
          throw new Error(
            "@supabase/auth-js: Wallet signMessage() API returned an recognized value"
          );
        m = k;
      }
    }
    try {
      const { data: y, error: w } = await q(
        this.fetch,
        "POST",
        `${this.url}/token?grant_type=web3`,
        {
          headers: this.headers,
          body: Object.assign(
            { chain: "solana", message: x, signature: es(m) },
            !((p = t.options) === null || p === void 0) && p.captchaToken
              ? {
                  gotrue_meta_security: {
                    captcha_token:
                      (h = t.options) === null || h === void 0
                        ? void 0
                        : h.captchaToken,
                  },
                }
              : null
          ),
          xform: Qt,
        }
      );
      if (w) throw w;
      if (!y || !y.session || !y.user) {
        const g = new Ns();
        return this._returnResult({
          data: { user: null, session: null },
          error: g,
        });
      }
      return (
        y.session &&
          (await this._saveSession(y.session),
          await this._notifyAllSubscribers("SIGNED_IN", y.session)),
        this._returnResult({ data: Object.assign({}, y), error: w })
      );
    } catch (y) {
      if (V(y))
        return this._returnResult({
          data: { user: null, session: null },
          error: y,
        });
      throw y;
    }
  }
  async _exchangeCodeForSession(t) {
    const r = await Vn(this.storage, `${this.storageKey}-code-verifier`),
      [n, s] = (r ?? "").split("/");
    try {
      if (!n && this.flowType === "pkce") throw new dN();
      const { data: o, error: i } = await q(
        this.fetch,
        "POST",
        `${this.url}/token?grant_type=pkce`,
        {
          headers: this.headers,
          body: { auth_code: t, code_verifier: n },
          xform: Qt,
        }
      );
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), i))
        throw i;
      if (!o || !o.session || !o.user) {
        const a = new Ns();
        return this._returnResult({
          data: { user: null, session: null, redirectType: null },
          error: a,
        });
      }
      return (
        o.session &&
          (await this._saveSession(o.session),
          await this._notifyAllSubscribers("SIGNED_IN", o.session)),
        this._returnResult({
          data: Object.assign(Object.assign({}, o), {
            redirectType: s ?? null,
          }),
          error: i,
        })
      );
    } catch (o) {
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(o)))
        return this._returnResult({
          data: { user: null, session: null, redirectType: null },
          error: o,
        });
      throw o;
    }
  }
  async signInWithIdToken(t) {
    try {
      const {
          options: r,
          provider: n,
          token: s,
          access_token: o,
          nonce: i,
        } = t,
        a = await q(
          this.fetch,
          "POST",
          `${this.url}/token?grant_type=id_token`,
          {
            headers: this.headers,
            body: {
              provider: n,
              id_token: s,
              access_token: o,
              nonce: i,
              gotrue_meta_security: {
                captcha_token: r == null ? void 0 : r.captchaToken,
              },
            },
            xform: Qt,
          }
        ),
        { data: l, error: c } = a;
      if (c)
        return this._returnResult({
          data: { user: null, session: null },
          error: c,
        });
      if (!l || !l.session || !l.user) {
        const u = new Ns();
        return this._returnResult({
          data: { user: null, session: null },
          error: u,
        });
      }
      return (
        l.session &&
          (await this._saveSession(l.session),
          await this._notifyAllSubscribers("SIGNED_IN", l.session)),
        this._returnResult({ data: l, error: c })
      );
    } catch (r) {
      if (V(r))
        return this._returnResult({
          data: { user: null, session: null },
          error: r,
        });
      throw r;
    }
  }
  async signInWithOtp(t) {
    var r, n, s, o, i;
    try {
      if ("email" in t) {
        const { email: a, options: l } = t;
        let c = null,
          u = null;
        this.flowType === "pkce" &&
          ([c, u] = await As(this.storage, this.storageKey));
        const { error: d } = await q(this.fetch, "POST", `${this.url}/otp`, {
          headers: this.headers,
          body: {
            email: a,
            data:
              (r = l == null ? void 0 : l.data) !== null && r !== void 0
                ? r
                : {},
            create_user:
              (n = l == null ? void 0 : l.shouldCreateUser) !== null &&
              n !== void 0
                ? n
                : !0,
            gotrue_meta_security: {
              captcha_token: l == null ? void 0 : l.captchaToken,
            },
            code_challenge: c,
            code_challenge_method: u,
          },
          redirectTo: l == null ? void 0 : l.emailRedirectTo,
        });
        return this._returnResult({
          data: { user: null, session: null },
          error: d,
        });
      }
      if ("phone" in t) {
        const { phone: a, options: l } = t,
          { data: c, error: u } = await q(
            this.fetch,
            "POST",
            `${this.url}/otp`,
            {
              headers: this.headers,
              body: {
                phone: a,
                data:
                  (s = l == null ? void 0 : l.data) !== null && s !== void 0
                    ? s
                    : {},
                create_user:
                  (o = l == null ? void 0 : l.shouldCreateUser) !== null &&
                  o !== void 0
                    ? o
                    : !0,
                gotrue_meta_security: {
                  captcha_token: l == null ? void 0 : l.captchaToken,
                },
                channel:
                  (i = l == null ? void 0 : l.channel) !== null && i !== void 0
                    ? i
                    : "sms",
              },
            }
          );
        return this._returnResult({
          data: {
            user: null,
            session: null,
            messageId: c == null ? void 0 : c.message_id,
          },
          error: u,
        });
      }
      throw new Wa("You must provide either an email or phone number.");
    } catch (a) {
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(a)))
        return this._returnResult({
          data: { user: null, session: null },
          error: a,
        });
      throw a;
    }
  }
  async verifyOtp(t) {
    var r, n;
    try {
      let s, o;
      "options" in t &&
        ((s = (r = t.options) === null || r === void 0 ? void 0 : r.redirectTo),
        (o =
          (n = t.options) === null || n === void 0 ? void 0 : n.captchaToken));
      const { data: i, error: a } = await q(
        this.fetch,
        "POST",
        `${this.url}/verify`,
        {
          headers: this.headers,
          body: Object.assign(Object.assign({}, t), {
            gotrue_meta_security: { captcha_token: o },
          }),
          redirectTo: s,
          xform: Qt,
        }
      );
      if (a) throw a;
      if (!i) throw new Error("An error occurred on token verification.");
      const l = i.session,
        c = i.user;
      return (
        l != null &&
          l.access_token &&
          (await this._saveSession(l),
          await this._notifyAllSubscribers(
            t.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN",
            l
          )),
        this._returnResult({ data: { user: c, session: l }, error: null })
      );
    } catch (s) {
      if (V(s))
        return this._returnResult({
          data: { user: null, session: null },
          error: s,
        });
      throw s;
    }
  }
  async signInWithSSO(t) {
    var r, n, s, o, i;
    try {
      let a = null,
        l = null;
      this.flowType === "pkce" &&
        ([a, l] = await As(this.storage, this.storageKey));
      const c = await q(this.fetch, "POST", `${this.url}/sso`, {
        body: Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  {},
                  "providerId" in t ? { provider_id: t.providerId } : null
                ),
                "domain" in t ? { domain: t.domain } : null
              ),
              {
                redirect_to:
                  (n =
                    (r = t.options) === null || r === void 0
                      ? void 0
                      : r.redirectTo) !== null && n !== void 0
                    ? n
                    : void 0,
              }
            ),
            !((s = t == null ? void 0 : t.options) === null || s === void 0) &&
              s.captchaToken
              ? {
                  gotrue_meta_security: {
                    captcha_token: t.options.captchaToken,
                  },
                }
              : null
          ),
          {
            skip_http_redirect: !0,
            code_challenge: a,
            code_challenge_method: l,
          }
        ),
        headers: this.headers,
        xform: DN,
      });
      return (
        !((o = c.data) === null || o === void 0) &&
          o.url &&
          Ve() &&
          !(
            !((i = t.options) === null || i === void 0) && i.skipBrowserRedirect
          ) &&
          window.location.assign(c.data.url),
        this._returnResult(c)
      );
    } catch (a) {
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(a)))
        return this._returnResult({ data: null, error: a });
      throw a;
    }
  }
  async reauthenticate() {
    return (
      await this.initializePromise,
      await this._acquireLock(
        this.lockAcquireTimeout,
        async () => await this._reauthenticate()
      )
    );
  }
  async _reauthenticate() {
    try {
      return await this._useSession(async (t) => {
        const {
          data: { session: r },
          error: n,
        } = t;
        if (n) throw n;
        if (!r) throw new Et();
        const { error: s } = await q(
          this.fetch,
          "GET",
          `${this.url}/reauthenticate`,
          { headers: this.headers, jwt: r.access_token }
        );
        return this._returnResult({
          data: { user: null, session: null },
          error: s,
        });
      });
    } catch (t) {
      if (V(t))
        return this._returnResult({
          data: { user: null, session: null },
          error: t,
        });
      throw t;
    }
  }
  async resend(t) {
    try {
      const r = `${this.url}/resend`;
      if ("email" in t) {
        const { email: n, type: s, options: o } = t,
          { error: i } = await q(this.fetch, "POST", r, {
            headers: this.headers,
            body: {
              email: n,
              type: s,
              gotrue_meta_security: {
                captcha_token: o == null ? void 0 : o.captchaToken,
              },
            },
            redirectTo: o == null ? void 0 : o.emailRedirectTo,
          });
        return this._returnResult({
          data: { user: null, session: null },
          error: i,
        });
      } else if ("phone" in t) {
        const { phone: n, type: s, options: o } = t,
          { data: i, error: a } = await q(this.fetch, "POST", r, {
            headers: this.headers,
            body: {
              phone: n,
              type: s,
              gotrue_meta_security: {
                captcha_token: o == null ? void 0 : o.captchaToken,
              },
            },
          });
        return this._returnResult({
          data: {
            user: null,
            session: null,
            messageId: i == null ? void 0 : i.message_id,
          },
          error: a,
        });
      }
      throw new Wa(
        "You must provide either an email or phone number and a type"
      );
    } catch (r) {
      if (V(r))
        return this._returnResult({
          data: { user: null, session: null },
          error: r,
        });
      throw r;
    }
  }
  async getSession() {
    return (
      await this.initializePromise,
      await this._acquireLock(this.lockAcquireTimeout, async () =>
        this._useSession(async (r) => r)
      )
    );
  }
  async _acquireLock(t, r) {
    this._debug("#_acquireLock", "begin", t);
    try {
      if (this.lockAcquired) {
        const n = this.pendingInLock.length
            ? this.pendingInLock[this.pendingInLock.length - 1]
            : Promise.resolve(),
          s = (async () => (await n, await r()))();
        return (
          this.pendingInLock.push(
            (async () => {
              try {
                await s;
              } catch {}
            })()
          ),
          s
        );
      }
      return await this.lock(`lock:${this.storageKey}`, t, async () => {
        this._debug(
          "#_acquireLock",
          "lock acquired for storage key",
          this.storageKey
        );
        try {
          this.lockAcquired = !0;
          const n = r();
          for (
            this.pendingInLock.push(
              (async () => {
                try {
                  await n;
                } catch {}
              })()
            ),
              await n;
            this.pendingInLock.length;

          ) {
            const s = [...this.pendingInLock];
            await Promise.all(s), this.pendingInLock.splice(0, s.length);
          }
          return await n;
        } finally {
          this._debug(
            "#_acquireLock",
            "lock released for storage key",
            this.storageKey
          ),
            (this.lockAcquired = !1);
        }
      });
    } finally {
      this._debug("#_acquireLock", "end");
    }
  }
  async _useSession(t) {
    this._debug("#_useSession", "begin");
    try {
      const r = await this.__loadSession();
      return await t(r);
    } finally {
      this._debug("#_useSession", "end");
    }
  }
  async __loadSession() {
    this._debug("#__loadSession()", "begin"),
      this.lockAcquired ||
        this._debug(
          "#__loadSession()",
          "used outside of an acquired lock!",
          new Error().stack
        );
    try {
      let t = null;
      const r = await Vn(this.storage, this.storageKey);
      if (
        (this._debug("#getSession()", "session from storage", r),
        r !== null &&
          (this._isValidSession(r)
            ? (t = r)
            : (this._debug(
                "#getSession()",
                "session from storage is not valid"
              ),
              await this._removeSession())),
        !t)
      )
        return { data: { session: null }, error: null };
      const n = t.expires_at ? t.expires_at * 1e3 - Date.now() < ku : !1;
      if (
        (this._debug(
          "#__loadSession()",
          `session has${n ? "" : " not"} expired`,
          "expires_at",
          t.expires_at
        ),
        !n)
      ) {
        if (this.userStorage) {
          const i = await Vn(this.userStorage, this.storageKey + "-user");
          i != null && i.user ? (t.user = i.user) : (t.user = Ru());
        }
        if (
          this.storage.isServer &&
          t.user &&
          !t.user.__isUserNotAvailableProxy
        ) {
          const i = { value: this.suppressGetSessionWarning };
          (t.user = jN(t.user, i)),
            i.value && (this.suppressGetSessionWarning = !0);
        }
        return { data: { session: t }, error: null };
      }
      const { data: s, error: o } = await this._callRefreshToken(
        t.refresh_token
      );
      return o
        ? this._returnResult({ data: { session: null }, error: o })
        : this._returnResult({ data: { session: s }, error: null });
    } finally {
      this._debug("#__loadSession()", "end");
    }
  }
  async getUser(t) {
    if (t) return await this._getUser(t);
    await this.initializePromise;
    const r = await this._acquireLock(
      this.lockAcquireTimeout,
      async () => await this._getUser()
    );
    return r.data.user && (this.suppressGetSessionWarning = !0), r;
  }
  async _getUser(t) {
    try {
      return t
        ? await q(this.fetch, "GET", `${this.url}/user`, {
            headers: this.headers,
            jwt: t,
            xform: gn,
          })
        : await this._useSession(async (r) => {
            var n, s, o;
            const { data: i, error: a } = r;
            if (a) throw a;
            return !(
              !((n = i.session) === null || n === void 0) && n.access_token
            ) && !this.hasCustomAuthorizationHeader
              ? { data: { user: null }, error: new Et() }
              : await q(this.fetch, "GET", `${this.url}/user`, {
                  headers: this.headers,
                  jwt:
                    (o =
                      (s = i.session) === null || s === void 0
                        ? void 0
                        : s.access_token) !== null && o !== void 0
                      ? o
                      : void 0,
                  xform: gn,
                });
          });
    } catch (r) {
      if (V(r))
        return (
          Cu(r) &&
            (await this._removeSession(),
            await We(this.storage, `${this.storageKey}-code-verifier`)),
          this._returnResult({ data: { user: null }, error: r })
        );
      throw r;
    }
  }
  async updateUser(t, r = {}) {
    return (
      await this.initializePromise,
      await this._acquireLock(
        this.lockAcquireTimeout,
        async () => await this._updateUser(t, r)
      )
    );
  }
  async _updateUser(t, r = {}) {
    try {
      return await this._useSession(async (n) => {
        const { data: s, error: o } = n;
        if (o) throw o;
        if (!s.session) throw new Et();
        const i = s.session;
        let a = null,
          l = null;
        this.flowType === "pkce" &&
          t.email != null &&
          ([a, l] = await As(this.storage, this.storageKey));
        const { data: c, error: u } = await q(
          this.fetch,
          "PUT",
          `${this.url}/user`,
          {
            headers: this.headers,
            redirectTo: r == null ? void 0 : r.emailRedirectTo,
            body: Object.assign(Object.assign({}, t), {
              code_challenge: a,
              code_challenge_method: l,
            }),
            jwt: i.access_token,
            xform: gn,
          }
        );
        if (u) throw u;
        return (
          (i.user = c.user),
          await this._saveSession(i),
          await this._notifyAllSubscribers("USER_UPDATED", i),
          this._returnResult({ data: { user: i.user }, error: null })
        );
      });
    } catch (n) {
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(n)))
        return this._returnResult({ data: { user: null }, error: n });
      throw n;
    }
  }
  async setSession(t) {
    return (
      await this.initializePromise,
      await this._acquireLock(
        this.lockAcquireTimeout,
        async () => await this._setSession(t)
      )
    );
  }
  async _setSession(t) {
    try {
      if (!t.access_token || !t.refresh_token) throw new Et();
      const r = Date.now() / 1e3;
      let n = r,
        s = !0,
        o = null;
      const { payload: i } = Ka(t.access_token);
      if ((i.exp && ((n = i.exp), (s = n <= r)), s)) {
        const { data: a, error: l } = await this._callRefreshToken(
          t.refresh_token
        );
        if (l)
          return this._returnResult({
            data: { user: null, session: null },
            error: l,
          });
        if (!a) return { data: { user: null, session: null }, error: null };
        o = a;
      } else {
        const { data: a, error: l } = await this._getUser(t.access_token);
        if (l)
          return this._returnResult({
            data: { user: null, session: null },
            error: l,
          });
        (o = {
          access_token: t.access_token,
          refresh_token: t.refresh_token,
          user: a.user,
          token_type: "bearer",
          expires_in: n - r,
          expires_at: n,
        }),
          await this._saveSession(o),
          await this._notifyAllSubscribers("SIGNED_IN", o);
      }
      return this._returnResult({
        data: { user: o.user, session: o },
        error: null,
      });
    } catch (r) {
      if (V(r))
        return this._returnResult({
          data: { session: null, user: null },
          error: r,
        });
      throw r;
    }
  }
  async refreshSession(t) {
    return (
      await this.initializePromise,
      await this._acquireLock(
        this.lockAcquireTimeout,
        async () => await this._refreshSession(t)
      )
    );
  }
  async _refreshSession(t) {
    try {
      return await this._useSession(async (r) => {
        var n;
        if (!t) {
          const { data: i, error: a } = r;
          if (a) throw a;
          t = (n = i.session) !== null && n !== void 0 ? n : void 0;
        }
        if (!(t != null && t.refresh_token)) throw new Et();
        const { data: s, error: o } = await this._callRefreshToken(
          t.refresh_token
        );
        return o
          ? this._returnResult({
              data: { user: null, session: null },
              error: o,
            })
          : s
          ? this._returnResult({
              data: { user: s.user, session: s },
              error: null,
            })
          : this._returnResult({
              data: { user: null, session: null },
              error: null,
            });
      });
    } catch (r) {
      if (V(r))
        return this._returnResult({
          data: { user: null, session: null },
          error: r,
        });
      throw r;
    }
  }
  async _getSessionFromURL(t, r) {
    try {
      if (!Ve()) throw new Va("No browser detected.");
      if (t.error || t.error_description || t.error_code)
        throw new Va(
          t.error_description ||
            "Error in URL with unspecified error_description",
          {
            error: t.error || "unspecified_error",
            code: t.error_code || "unspecified_code",
          }
        );
      switch (r) {
        case "implicit":
          if (this.flowType === "pkce")
            throw new qm("Not a valid PKCE flow url.");
          break;
        case "pkce":
          if (this.flowType === "implicit")
            throw new Va("Not a valid implicit grant flow url.");
          break;
        default:
      }
      if (r === "pkce") {
        if (
          (this._debug("#_initialize()", "begin", "is PKCE flow", !0), !t.code)
        )
          throw new qm("No code detected.");
        const { data: g, error: b } = await this._exchangeCodeForSession(
          t.code
        );
        if (b) throw b;
        const S = new URL(window.location.href);
        return (
          S.searchParams.delete("code"),
          window.history.replaceState(window.history.state, "", S.toString()),
          { data: { session: g.session, redirectType: null }, error: null }
        );
      }
      const {
        provider_token: n,
        provider_refresh_token: s,
        access_token: o,
        refresh_token: i,
        expires_in: a,
        expires_at: l,
        token_type: c,
      } = t;
      if (!o || !a || !i || !c) throw new Va("No session defined in URL");
      const u = Math.round(Date.now() / 1e3),
        d = parseInt(a);
      let p = u + d;
      l && (p = parseInt(l));
      const h = p - u;
      h * 1e3 <= Fs &&
        console.warn(
          `@supabase/gotrue-js: Session as retrieved from URL expires in ${h}s, should have been closer to ${d}s`
        );
      const x = p - d;
      u - x >= 120
        ? console.warn(
            "@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",
            x,
            p,
            u
          )
        : u - x < 0 &&
          console.warn(
            "@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",
            x,
            p,
            u
          );
      const { data: m, error: y } = await this._getUser(o);
      if (y) throw y;
      const w = {
        provider_token: n,
        provider_refresh_token: s,
        access_token: o,
        expires_in: d,
        expires_at: p,
        refresh_token: i,
        token_type: c,
        user: m.user,
      };
      return (
        (window.location.hash = ""),
        this._debug("#_getSessionFromURL()", "clearing window.location.hash"),
        this._returnResult({
          data: { session: w, redirectType: t.type },
          error: null,
        })
      );
    } catch (n) {
      if (V(n))
        return this._returnResult({
          data: { session: null, redirectType: null },
          error: n,
        });
      throw n;
    }
  }
  _isImplicitGrantCallback(t) {
    return typeof this.detectSessionInUrl == "function"
      ? this.detectSessionInUrl(new URL(window.location.href), t)
      : !!(t.access_token || t.error_description);
  }
  async _isPKCECallback(t) {
    const r = await Vn(this.storage, `${this.storageKey}-code-verifier`);
    return !!(t.code && r);
  }
  async signOut(t = { scope: "global" }) {
    return (
      await this.initializePromise,
      await this._acquireLock(
        this.lockAcquireTimeout,
        async () => await this._signOut(t)
      )
    );
  }
  async _signOut({ scope: t } = { scope: "global" }) {
    return await this._useSession(async (r) => {
      var n;
      const { data: s, error: o } = r;
      if (o && !Cu(o)) return this._returnResult({ error: o });
      const i =
        (n = s.session) === null || n === void 0 ? void 0 : n.access_token;
      if (i) {
        const { error: a } = await this.admin.signOut(i, t);
        if (
          a &&
          !(
            (cN(a) &&
              (a.status === 404 || a.status === 401 || a.status === 403)) ||
            Cu(a)
          )
        )
          return this._returnResult({ error: a });
      }
      return (
        t !== "others" &&
          (await this._removeSession(),
          await We(this.storage, `${this.storageKey}-code-verifier`)),
        this._returnResult({ error: null })
      );
    });
  }
  onAuthStateChange(t) {
    const r = yN(),
      n = {
        id: r,
        callback: t,
        unsubscribe: () => {
          this._debug(
            "#unsubscribe()",
            "state change callback with id removed",
            r
          ),
            this.stateChangeEmitters.delete(r);
        },
      };
    return (
      this._debug("#onAuthStateChange()", "registered callback with id", r),
      this.stateChangeEmitters.set(r, n),
      (async () => (
        await this.initializePromise,
        await this._acquireLock(this.lockAcquireTimeout, async () => {
          this._emitInitialSession(r);
        })
      ))(),
      { data: { subscription: n } }
    );
  }
  async _emitInitialSession(t) {
    return await this._useSession(async (r) => {
      var n, s;
      try {
        const {
          data: { session: o },
          error: i,
        } = r;
        if (i) throw i;
        await ((n = this.stateChangeEmitters.get(t)) === null || n === void 0
          ? void 0
          : n.callback("INITIAL_SESSION", o)),
          this._debug("INITIAL_SESSION", "callback id", t, "session", o);
      } catch (o) {
        await ((s = this.stateChangeEmitters.get(t)) === null || s === void 0
          ? void 0
          : s.callback("INITIAL_SESSION", null)),
          this._debug("INITIAL_SESSION", "callback id", t, "error", o),
          console.error(o);
      }
    });
  }
  async resetPasswordForEmail(t, r = {}) {
    let n = null,
      s = null;
    this.flowType === "pkce" &&
      ([n, s] = await As(this.storage, this.storageKey, !0));
    try {
      return await q(this.fetch, "POST", `${this.url}/recover`, {
        body: {
          email: t,
          code_challenge: n,
          code_challenge_method: s,
          gotrue_meta_security: { captcha_token: r.captchaToken },
        },
        headers: this.headers,
        redirectTo: r.redirectTo,
      });
    } catch (o) {
      if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(o)))
        return this._returnResult({ data: null, error: o });
      throw o;
    }
  }
  async getUserIdentities() {
    var t;
    try {
      const { data: r, error: n } = await this.getUser();
      if (n) throw n;
      return this._returnResult({
        data: {
          identities: (t = r.user.identities) !== null && t !== void 0 ? t : [],
        },
        error: null,
      });
    } catch (r) {
      if (V(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async linkIdentity(t) {
    return "token" in t
      ? this.linkIdentityIdToken(t)
      : this.linkIdentityOAuth(t);
  }
  async linkIdentityOAuth(t) {
    var r;
    try {
      const { data: n, error: s } = await this._useSession(async (o) => {
        var i, a, l, c, u;
        const { data: d, error: p } = o;
        if (p) throw p;
        const h = await this._getUrlForProvider(
          `${this.url}/user/identities/authorize`,
          t.provider,
          {
            redirectTo:
              (i = t.options) === null || i === void 0 ? void 0 : i.redirectTo,
            scopes:
              (a = t.options) === null || a === void 0 ? void 0 : a.scopes,
            queryParams:
              (l = t.options) === null || l === void 0 ? void 0 : l.queryParams,
            skipBrowserRedirect: !0,
          }
        );
        return await q(this.fetch, "GET", h, {
          headers: this.headers,
          jwt:
            (u =
              (c = d.session) === null || c === void 0
                ? void 0
                : c.access_token) !== null && u !== void 0
              ? u
              : void 0,
        });
      });
      if (s) throw s;
      return (
        Ve() &&
          !(
            !((r = t.options) === null || r === void 0) && r.skipBrowserRedirect
          ) &&
          window.location.assign(n == null ? void 0 : n.url),
        this._returnResult({
          data: { provider: t.provider, url: n == null ? void 0 : n.url },
          error: null,
        })
      );
    } catch (n) {
      if (V(n))
        return this._returnResult({
          data: { provider: t.provider, url: null },
          error: n,
        });
      throw n;
    }
  }
  async linkIdentityIdToken(t) {
    return await this._useSession(async (r) => {
      var n;
      try {
        const {
          error: s,
          data: { session: o },
        } = r;
        if (s) throw s;
        const {
            options: i,
            provider: a,
            token: l,
            access_token: c,
            nonce: u,
          } = t,
          d = await q(
            this.fetch,
            "POST",
            `${this.url}/token?grant_type=id_token`,
            {
              headers: this.headers,
              jwt:
                (n = o == null ? void 0 : o.access_token) !== null &&
                n !== void 0
                  ? n
                  : void 0,
              body: {
                provider: a,
                id_token: l,
                access_token: c,
                nonce: u,
                link_identity: !0,
                gotrue_meta_security: {
                  captcha_token: i == null ? void 0 : i.captchaToken,
                },
              },
              xform: Qt,
            }
          ),
          { data: p, error: h } = d;
        return h
          ? this._returnResult({
              data: { user: null, session: null },
              error: h,
            })
          : !p || !p.session || !p.user
          ? this._returnResult({
              data: { user: null, session: null },
              error: new Ns(),
            })
          : (p.session &&
              (await this._saveSession(p.session),
              await this._notifyAllSubscribers("USER_UPDATED", p.session)),
            this._returnResult({ data: p, error: h }));
      } catch (s) {
        if ((await We(this.storage, `${this.storageKey}-code-verifier`), V(s)))
          return this._returnResult({
            data: { user: null, session: null },
            error: s,
          });
        throw s;
      }
    });
  }
  async unlinkIdentity(t) {
    try {
      return await this._useSession(async (r) => {
        var n, s;
        const { data: o, error: i } = r;
        if (i) throw i;
        return await q(
          this.fetch,
          "DELETE",
          `${this.url}/user/identities/${t.identity_id}`,
          {
            headers: this.headers,
            jwt:
              (s =
                (n = o.session) === null || n === void 0
                  ? void 0
                  : n.access_token) !== null && s !== void 0
                ? s
                : void 0,
          }
        );
      });
    } catch (r) {
      if (V(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _refreshAccessToken(t) {
    const r = `#_refreshAccessToken(${t.substring(0, 5)}...)`;
    this._debug(r, "begin");
    try {
      const n = Date.now();
      return await SN(
        async (s) => (
          s > 0 && (await xN(200 * Math.pow(2, s - 1))),
          this._debug(r, "refreshing attempt", s),
          await q(
            this.fetch,
            "POST",
            `${this.url}/token?grant_type=refresh_token`,
            { body: { refresh_token: t }, headers: this.headers, xform: Qt }
          )
        ),
        (s, o) => {
          const i = 200 * Math.pow(2, s);
          return o && Tu(o) && Date.now() + i - n < Fs;
        }
      );
    } catch (n) {
      if ((this._debug(r, "error", n), V(n)))
        return this._returnResult({
          data: { session: null, user: null },
          error: n,
        });
      throw n;
    } finally {
      this._debug(r, "end");
    }
  }
  _isValidSession(t) {
    return (
      typeof t == "object" &&
      t !== null &&
      "access_token" in t &&
      "refresh_token" in t &&
      "expires_at" in t
    );
  }
  async _handleProviderSignIn(t, r) {
    const n = await this._getUrlForProvider(`${this.url}/authorize`, t, {
      redirectTo: r.redirectTo,
      scopes: r.scopes,
      queryParams: r.queryParams,
    });
    return (
      this._debug(
        "#_handleProviderSignIn()",
        "provider",
        t,
        "options",
        r,
        "url",
        n
      ),
      Ve() && !r.skipBrowserRedirect && window.location.assign(n),
      { data: { provider: t, url: n }, error: null }
    );
  }
  async _recoverAndRefresh() {
    var t, r;
    const n = "#_recoverAndRefresh()";
    this._debug(n, "begin");
    try {
      const s = await Vn(this.storage, this.storageKey);
      if (s && this.userStorage) {
        let i = await Vn(this.userStorage, this.storageKey + "-user");
        !this.storage.isServer &&
          Object.is(this.storage, this.userStorage) &&
          !i &&
          ((i = { user: s.user }),
          await Bs(this.userStorage, this.storageKey + "-user", i)),
          (s.user =
            (t = i == null ? void 0 : i.user) !== null && t !== void 0
              ? t
              : Ru());
      } else if (s && !s.user && !s.user) {
        const i = await Vn(this.storage, this.storageKey + "-user");
        i && i != null && i.user
          ? ((s.user = i.user),
            await We(this.storage, this.storageKey + "-user"),
            await Bs(this.storage, this.storageKey, s))
          : (s.user = Ru());
      }
      if (
        (this._debug(n, "session from storage", s), !this._isValidSession(s))
      ) {
        this._debug(n, "session is not valid"),
          s !== null && (await this._removeSession());
        return;
      }
      const o =
        ((r = s.expires_at) !== null && r !== void 0 ? r : 1 / 0) * 1e3 -
          Date.now() <
        ku;
      if (
        (this._debug(
          n,
          `session has${o ? "" : " not"} expired with margin of ${ku}s`
        ),
        o)
      ) {
        if (this.autoRefreshToken && s.refresh_token) {
          const { error: i } = await this._callRefreshToken(s.refresh_token);
          i &&
            (console.error(i),
            Tu(i) ||
              (this._debug(
                n,
                "refresh failed with a non-retryable error, removing the session",
                i
              ),
              await this._removeSession()));
        }
      } else if (s.user && s.user.__isUserNotAvailableProxy === !0)
        try {
          const { data: i, error: a } = await this._getUser(s.access_token);
          !a && i != null && i.user
            ? ((s.user = i.user),
              await this._saveSession(s),
              await this._notifyAllSubscribers("SIGNED_IN", s))
            : this._debug(
                n,
                "could not get user data, skipping SIGNED_IN notification"
              );
        } catch (i) {
          console.error("Error getting user data:", i),
            this._debug(
              n,
              "error getting user data, skipping SIGNED_IN notification",
              i
            );
        }
      else await this._notifyAllSubscribers("SIGNED_IN", s);
    } catch (s) {
      this._debug(n, "error", s), console.error(s);
      return;
    } finally {
      this._debug(n, "end");
    }
  }
  async _callRefreshToken(t) {
    var r, n;
    if (!t) throw new Et();
    if (this.refreshingDeferred) return this.refreshingDeferred.promise;
    const s = `#_callRefreshToken(${t.substring(0, 5)}...)`;
    this._debug(s, "begin");
    try {
      this.refreshingDeferred = new Oc();
      const { data: o, error: i } = await this._refreshAccessToken(t);
      if (i) throw i;
      if (!o.session) throw new Et();
      await this._saveSession(o.session),
        await this._notifyAllSubscribers("TOKEN_REFRESHED", o.session);
      const a = { data: o.session, error: null };
      return this.refreshingDeferred.resolve(a), a;
    } catch (o) {
      if ((this._debug(s, "error", o), V(o))) {
        const i = { data: null, error: o };
        return (
          Tu(o) || (await this._removeSession()),
          (r = this.refreshingDeferred) === null ||
            r === void 0 ||
            r.resolve(i),
          i
        );
      }
      throw (
        ((n = this.refreshingDeferred) === null || n === void 0 || n.reject(o),
        o)
      );
    } finally {
      (this.refreshingDeferred = null), this._debug(s, "end");
    }
  }
  async _notifyAllSubscribers(t, r, n = !0) {
    const s = `#_notifyAllSubscribers(${t})`;
    this._debug(s, "begin", r, `broadcast = ${n}`);
    try {
      this.broadcastChannel &&
        n &&
        this.broadcastChannel.postMessage({ event: t, session: r });
      const o = [],
        i = Array.from(this.stateChangeEmitters.values()).map(async (a) => {
          try {
            await a.callback(t, r);
          } catch (l) {
            o.push(l);
          }
        });
      if ((await Promise.all(i), o.length > 0)) {
        for (let a = 0; a < o.length; a += 1) console.error(o[a]);
        throw o[0];
      }
    } finally {
      this._debug(s, "end");
    }
  }
  async _saveSession(t) {
    this._debug("#_saveSession()", t),
      (this.suppressGetSessionWarning = !0),
      await We(this.storage, `${this.storageKey}-code-verifier`);
    const r = Object.assign({}, t),
      n = r.user && r.user.__isUserNotAvailableProxy === !0;
    if (this.userStorage) {
      !n &&
        r.user &&
        (await Bs(this.userStorage, this.storageKey + "-user", {
          user: r.user,
        }));
      const s = Object.assign({}, r);
      delete s.user;
      const o = Xm(s);
      await Bs(this.storage, this.storageKey, o);
    } else {
      const s = Xm(r);
      await Bs(this.storage, this.storageKey, s);
    }
  }
  async _removeSession() {
    this._debug("#_removeSession()"),
      (this.suppressGetSessionWarning = !1),
      await We(this.storage, this.storageKey),
      await We(this.storage, this.storageKey + "-code-verifier"),
      await We(this.storage, this.storageKey + "-user"),
      this.userStorage &&
        (await We(this.userStorage, this.storageKey + "-user")),
      await this._notifyAllSubscribers("SIGNED_OUT", null);
  }
  _removeVisibilityChangedCallback() {
    this._debug("#_removeVisibilityChangedCallback()");
    const t = this.visibilityChangedCallback;
    this.visibilityChangedCallback = null;
    try {
      t &&
        Ve() &&
        window != null &&
        window.removeEventListener &&
        window.removeEventListener("visibilitychange", t);
    } catch (r) {
      console.error("removing visibilitychange callback failed", r);
    }
  }
  async _startAutoRefresh() {
    await this._stopAutoRefresh(), this._debug("#_startAutoRefresh()");
    const t = setInterval(() => this._autoRefreshTokenTick(), Fs);
    (this.autoRefreshTicker = t),
      t && typeof t == "object" && typeof t.unref == "function"
        ? t.unref()
        : typeof Deno < "u" &&
          typeof Deno.unrefTimer == "function" &&
          Deno.unrefTimer(t);
    const r = setTimeout(async () => {
      await this.initializePromise, await this._autoRefreshTokenTick();
    }, 0);
    (this.autoRefreshTickTimeout = r),
      r && typeof r == "object" && typeof r.unref == "function"
        ? r.unref()
        : typeof Deno < "u" &&
          typeof Deno.unrefTimer == "function" &&
          Deno.unrefTimer(r);
  }
  async _stopAutoRefresh() {
    this._debug("#_stopAutoRefresh()");
    const t = this.autoRefreshTicker;
    (this.autoRefreshTicker = null), t && clearInterval(t);
    const r = this.autoRefreshTickTimeout;
    (this.autoRefreshTickTimeout = null), r && clearTimeout(r);
  }
  async startAutoRefresh() {
    this._removeVisibilityChangedCallback(), await this._startAutoRefresh();
  }
  async stopAutoRefresh() {
    this._removeVisibilityChangedCallback(), await this._stopAutoRefresh();
  }
  async _autoRefreshTokenTick() {
    this._debug("#_autoRefreshTokenTick()", "begin");
    try {
      await this._acquireLock(0, async () => {
        try {
          const t = Date.now();
          try {
            return await this._useSession(async (r) => {
              const {
                data: { session: n },
              } = r;
              if (!n || !n.refresh_token || !n.expires_at) {
                this._debug("#_autoRefreshTokenTick()", "no session");
                return;
              }
              const s = Math.floor((n.expires_at * 1e3 - t) / Fs);
              this._debug(
                "#_autoRefreshTokenTick()",
                `access token expires in ${s} ticks, a tick lasts ${Fs}ms, refresh threshold is ${Xd} ticks`
              ),
                s <= Xd && (await this._callRefreshToken(n.refresh_token));
            });
          } catch (r) {
            console.error(
              "Auto refresh tick failed with error. This is likely a transient error.",
              r
            );
          }
        } finally {
          this._debug("#_autoRefreshTokenTick()", "end");
        }
      });
    } catch (t) {
      if (t.isAcquireTimeout || t instanceof Hw)
        this._debug("auto refresh token tick lock not available");
      else throw t;
    }
  }
  async _handleVisibilityChange() {
    if (
      (this._debug("#_handleVisibilityChange()"),
      !Ve() || !(window != null && window.addEventListener))
    )
      return this.autoRefreshToken && this.startAutoRefresh(), !1;
    try {
      (this.visibilityChangedCallback = async () => {
        try {
          await this._onVisibilityChanged(!1);
        } catch (t) {
          this._debug("#visibilityChangedCallback", "error", t);
        }
      }),
        window == null ||
          window.addEventListener(
            "visibilitychange",
            this.visibilityChangedCallback
          ),
        await this._onVisibilityChanged(!0);
    } catch (t) {
      console.error("_handleVisibilityChange", t);
    }
  }
  async _onVisibilityChanged(t) {
    const r = `#_onVisibilityChanged(${t})`;
    this._debug(r, "visibilityState", document.visibilityState),
      document.visibilityState === "visible"
        ? (this.autoRefreshToken && this._startAutoRefresh(),
          t ||
            (await this.initializePromise,
            await this._acquireLock(this.lockAcquireTimeout, async () => {
              if (document.visibilityState !== "visible") {
                this._debug(
                  r,
                  "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting"
                );
                return;
              }
              await this._recoverAndRefresh();
            })))
        : document.visibilityState === "hidden" &&
          this.autoRefreshToken &&
          this._stopAutoRefresh();
  }
  async _getUrlForProvider(t, r, n) {
    const s = [`provider=${encodeURIComponent(r)}`];
    if (
      (n != null &&
        n.redirectTo &&
        s.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),
      n != null && n.scopes && s.push(`scopes=${encodeURIComponent(n.scopes)}`),
      this.flowType === "pkce")
    ) {
      const [o, i] = await As(this.storage, this.storageKey),
        a = new URLSearchParams({
          code_challenge: `${encodeURIComponent(o)}`,
          code_challenge_method: `${encodeURIComponent(i)}`,
        });
      s.push(a.toString());
    }
    if (n != null && n.queryParams) {
      const o = new URLSearchParams(n.queryParams);
      s.push(o.toString());
    }
    return (
      n != null &&
        n.skipBrowserRedirect &&
        s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),
      `${t}?${s.join("&")}`
    );
  }
  async _unenroll(t) {
    try {
      return await this._useSession(async (r) => {
        var n;
        const { data: s, error: o } = r;
        return o
          ? this._returnResult({ data: null, error: o })
          : await q(this.fetch, "DELETE", `${this.url}/factors/${t.factorId}`, {
              headers: this.headers,
              jwt:
                (n = s == null ? void 0 : s.session) === null || n === void 0
                  ? void 0
                  : n.access_token,
            });
      });
    } catch (r) {
      if (V(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _enroll(t) {
    try {
      return await this._useSession(async (r) => {
        var n, s;
        const { data: o, error: i } = r;
        if (i) return this._returnResult({ data: null, error: i });
        const a = Object.assign(
            { friendly_name: t.friendlyName, factor_type: t.factorType },
            t.factorType === "phone"
              ? { phone: t.phone }
              : t.factorType === "totp"
              ? { issuer: t.issuer }
              : {}
          ),
          { data: l, error: c } = await q(
            this.fetch,
            "POST",
            `${this.url}/factors`,
            {
              body: a,
              headers: this.headers,
              jwt:
                (n = o == null ? void 0 : o.session) === null || n === void 0
                  ? void 0
                  : n.access_token,
            }
          );
        return c
          ? this._returnResult({ data: null, error: c })
          : (t.factorType === "totp" &&
              l.type === "totp" &&
              !((s = l == null ? void 0 : l.totp) === null || s === void 0) &&
              s.qr_code &&
              (l.totp.qr_code = `data:image/svg+xml;utf-8,${l.totp.qr_code}`),
            this._returnResult({ data: l, error: null }));
      });
    } catch (r) {
      if (V(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _verify(t) {
    return this._acquireLock(this.lockAcquireTimeout, async () => {
      try {
        return await this._useSession(async (r) => {
          var n;
          const { data: s, error: o } = r;
          if (o) return this._returnResult({ data: null, error: o });
          const i = Object.assign(
              { challenge_id: t.challengeId },
              "webauthn" in t
                ? {
                    webauthn: Object.assign(Object.assign({}, t.webauthn), {
                      credential_response:
                        t.webauthn.type === "create"
                          ? YN(t.webauthn.credential_response)
                          : XN(t.webauthn.credential_response),
                    }),
                  }
                : { code: t.code }
            ),
            { data: a, error: l } = await q(
              this.fetch,
              "POST",
              `${this.url}/factors/${t.factorId}/verify`,
              {
                body: i,
                headers: this.headers,
                jwt:
                  (n = s == null ? void 0 : s.session) === null || n === void 0
                    ? void 0
                    : n.access_token,
              }
            );
          return l
            ? this._returnResult({ data: null, error: l })
            : (await this._saveSession(
                Object.assign(
                  { expires_at: Math.round(Date.now() / 1e3) + a.expires_in },
                  a
                )
              ),
              await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", a),
              this._returnResult({ data: a, error: l }));
        });
      } catch (r) {
        if (V(r)) return this._returnResult({ data: null, error: r });
        throw r;
      }
    });
  }
  async _challenge(t) {
    return this._acquireLock(this.lockAcquireTimeout, async () => {
      try {
        return await this._useSession(async (r) => {
          var n;
          const { data: s, error: o } = r;
          if (o) return this._returnResult({ data: null, error: o });
          const i = await q(
            this.fetch,
            "POST",
            `${this.url}/factors/${t.factorId}/challenge`,
            {
              body: t,
              headers: this.headers,
              jwt:
                (n = s == null ? void 0 : s.session) === null || n === void 0
                  ? void 0
                  : n.access_token,
            }
          );
          if (i.error) return i;
          const { data: a } = i;
          if (a.type !== "webauthn") return { data: a, error: null };
          switch (a.webauthn.type) {
            case "create":
              return {
                data: Object.assign(Object.assign({}, a), {
                  webauthn: Object.assign(Object.assign({}, a.webauthn), {
                    credential_options: Object.assign(
                      Object.assign({}, a.webauthn.credential_options),
                      { publicKey: JN(a.webauthn.credential_options.publicKey) }
                    ),
                  }),
                }),
                error: null,
              };
            case "request":
              return {
                data: Object.assign(Object.assign({}, a), {
                  webauthn: Object.assign(Object.assign({}, a.webauthn), {
                    credential_options: Object.assign(
                      Object.assign({}, a.webauthn.credential_options),
                      { publicKey: QN(a.webauthn.credential_options.publicKey) }
                    ),
                  }),
                }),
                error: null,
              };
          }
        });
      } catch (r) {
        if (V(r)) return this._returnResult({ data: null, error: r });
        throw r;
      }
    });
  }
  async _challengeAndVerify(t) {
    const { data: r, error: n } = await this._challenge({
      factorId: t.factorId,
    });
    return n
      ? this._returnResult({ data: null, error: n })
      : await this._verify({
          factorId: t.factorId,
          challengeId: r.id,
          code: t.code,
        });
  }
  async _listFactors() {
    var t;
    const {
      data: { user: r },
      error: n,
    } = await this.getUser();
    if (n) return { data: null, error: n };
    const s = { all: [], phone: [], totp: [], webauthn: [] };
    for (const o of (t = r == null ? void 0 : r.factors) !== null &&
    t !== void 0
      ? t
      : [])
      s.all.push(o), o.status === "verified" && s[o.factor_type].push(o);
    return { data: s, error: null };
  }
  async _getAuthenticatorAssuranceLevel(t) {
    var r, n, s, o;
    if (t)
      try {
        const { payload: h } = Ka(t);
        let x = null;
        h.aal && (x = h.aal);
        let m = x;
        const {
          data: { user: y },
          error: w,
        } = await this.getUser(t);
        if (w) return this._returnResult({ data: null, error: w });
        ((n =
          (r = y == null ? void 0 : y.factors) === null || r === void 0
            ? void 0
            : r.filter((S) => S.status === "verified")) !== null && n !== void 0
          ? n
          : []
        ).length > 0 && (m = "aal2");
        const b = h.amr || [];
        return {
          data: {
            currentLevel: x,
            nextLevel: m,
            currentAuthenticationMethods: b,
          },
          error: null,
        };
      } catch (h) {
        if (V(h)) return this._returnResult({ data: null, error: h });
        throw h;
      }
    const {
      data: { session: i },
      error: a,
    } = await this.getSession();
    if (a) return this._returnResult({ data: null, error: a });
    if (!i)
      return {
        data: {
          currentLevel: null,
          nextLevel: null,
          currentAuthenticationMethods: [],
        },
        error: null,
      };
    const { payload: l } = Ka(i.access_token);
    let c = null;
    l.aal && (c = l.aal);
    let u = c;
    ((o =
      (s = i.user.factors) === null || s === void 0
        ? void 0
        : s.filter((h) => h.status === "verified")) !== null && o !== void 0
      ? o
      : []
    ).length > 0 && (u = "aal2");
    const p = l.amr || [];
    return {
      data: { currentLevel: c, nextLevel: u, currentAuthenticationMethods: p },
      error: null,
    };
  }
  async _getAuthorizationDetails(t) {
    try {
      return await this._useSession(async (r) => {
        const {
          data: { session: n },
          error: s,
        } = r;
        return s
          ? this._returnResult({ data: null, error: s })
          : n
          ? await q(
              this.fetch,
              "GET",
              `${this.url}/oauth/authorizations/${t}`,
              {
                headers: this.headers,
                jwt: n.access_token,
                xform: (o) => ({ data: o, error: null }),
              }
            )
          : this._returnResult({ data: null, error: new Et() });
      });
    } catch (r) {
      if (V(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _approveAuthorization(t, r) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: s },
          error: o,
        } = n;
        if (o) return this._returnResult({ data: null, error: o });
        if (!s) return this._returnResult({ data: null, error: new Et() });
        const i = await q(
          this.fetch,
          "POST",
          `${this.url}/oauth/authorizations/${t}/consent`,
          {
            headers: this.headers,
            jwt: s.access_token,
            body: { action: "approve" },
            xform: (a) => ({ data: a, error: null }),
          }
        );
        return (
          i.data &&
            i.data.redirect_url &&
            Ve() &&
            !(r != null && r.skipBrowserRedirect) &&
            window.location.assign(i.data.redirect_url),
          i
        );
      });
    } catch (n) {
      if (V(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _denyAuthorization(t, r) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: s },
          error: o,
        } = n;
        if (o) return this._returnResult({ data: null, error: o });
        if (!s) return this._returnResult({ data: null, error: new Et() });
        const i = await q(
          this.fetch,
          "POST",
          `${this.url}/oauth/authorizations/${t}/consent`,
          {
            headers: this.headers,
            jwt: s.access_token,
            body: { action: "deny" },
            xform: (a) => ({ data: a, error: null }),
          }
        );
        return (
          i.data &&
            i.data.redirect_url &&
            Ve() &&
            !(r != null && r.skipBrowserRedirect) &&
            window.location.assign(i.data.redirect_url),
          i
        );
      });
    } catch (n) {
      if (V(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _listOAuthGrants() {
    try {
      return await this._useSession(async (t) => {
        const {
          data: { session: r },
          error: n,
        } = t;
        return n
          ? this._returnResult({ data: null, error: n })
          : r
          ? await q(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
              headers: this.headers,
              jwt: r.access_token,
              xform: (s) => ({ data: s, error: null }),
            })
          : this._returnResult({ data: null, error: new Et() });
      });
    } catch (t) {
      if (V(t)) return this._returnResult({ data: null, error: t });
      throw t;
    }
  }
  async _revokeOAuthGrant(t) {
    try {
      return await this._useSession(async (r) => {
        const {
          data: { session: n },
          error: s,
        } = r;
        return s
          ? this._returnResult({ data: null, error: s })
          : n
          ? (await q(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
              headers: this.headers,
              jwt: n.access_token,
              query: { client_id: t.clientId },
              noResolveJson: !0,
            }),
            { data: {}, error: null })
          : this._returnResult({ data: null, error: new Et() });
      });
    } catch (r) {
      if (V(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async fetchJwk(t, r = { keys: [] }) {
    let n = r.keys.find((a) => a.kid === t);
    if (n) return n;
    const s = Date.now();
    if (
      ((n = this.jwks.keys.find((a) => a.kid === t)),
      n && this.jwks_cached_at + aN > s)
    )
      return n;
    const { data: o, error: i } = await q(
      this.fetch,
      "GET",
      `${this.url}/.well-known/jwks.json`,
      { headers: this.headers }
    );
    if (i) throw i;
    return !o.keys ||
      o.keys.length === 0 ||
      ((this.jwks = o),
      (this.jwks_cached_at = s),
      (n = o.keys.find((a) => a.kid === t)),
      !n)
      ? null
      : n;
  }
  async getClaims(t, r = {}) {
    try {
      let n = t;
      if (!n) {
        const { data: h, error: x } = await this.getSession();
        if (x || !h.session)
          return this._returnResult({ data: null, error: x });
        n = h.session.access_token;
      }
      const {
        header: s,
        payload: o,
        signature: i,
        raw: { header: a, payload: l },
      } = Ka(n);
      (r != null && r.allowExpired) || PN(o.exp);
      const c =
        !s.alg ||
        s.alg.startsWith("HS") ||
        !s.kid ||
        !("crypto" in globalThis && "subtle" in globalThis.crypto)
          ? null
          : await this.fetchJwk(
              s.kid,
              r != null && r.keys
                ? { keys: r.keys }
                : r == null
                ? void 0
                : r.jwks
            );
      if (!c) {
        const { error: h } = await this.getUser(n);
        if (h) throw h;
        return { data: { claims: o, header: s, signature: i }, error: null };
      }
      const u = NN(s.alg),
        d = await crypto.subtle.importKey("jwk", c, u, !0, ["verify"]);
      if (!(await crypto.subtle.verify(u, d, i, gN(`${a}.${l}`))))
        throw new th("Invalid JWT signature");
      return { data: { claims: o, header: s, signature: i }, error: null };
    } catch (n) {
      if (V(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
}
ea.nextInstanceID = {};
const aA = ea,
  lA = "2.100.0";
let li = "";
typeof Deno < "u"
  ? (li = "deno")
  : typeof document < "u"
  ? (li = "web")
  : typeof navigator < "u" && navigator.product === "ReactNative"
  ? (li = "react-native")
  : (li = "node");
const cA = { "X-Client-Info": `supabase-js-${li}/${lA}` },
  uA = { headers: cA },
  dA = { schema: "public" },
  hA = {
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    flowType: "implicit",
  },
  fA = {};
function ta(e) {
  "@babel/helpers - typeof";
  return (
    (ta =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ta(e)
  );
}
function pA(e, t) {
  if (ta(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (ta(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function mA(e) {
  var t = pA(e, "string");
  return ta(t) == "symbol" ? t : t + "";
}
function gA(e, t, r) {
  return (
    (t = mA(t)) in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function ig(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t &&
      (n = n.filter(function (s) {
        return Object.getOwnPropertyDescriptor(e, s).enumerable;
      })),
      r.push.apply(r, n);
  }
  return r;
}
function Oe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? ig(Object(r), !0).forEach(function (n) {
          gA(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
      : ig(Object(r)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
        });
  }
  return e;
}
const vA = (e) => (e ? (...t) => e(...t) : (...t) => fetch(...t)),
  yA = () => Headers,
  wA = (e, t, r) => {
    const n = vA(r),
      s = yA();
    return async (o, i) => {
      var a;
      const l = (a = await t()) !== null && a !== void 0 ? a : e;
      let c = new s(i == null ? void 0 : i.headers);
      return (
        c.has("apikey") || c.set("apikey", e),
        c.has("Authorization") || c.set("Authorization", `Bearer ${l}`),
        n(o, Oe(Oe({}, i), {}, { headers: c }))
      );
    };
  };
function bA(e) {
  return e.endsWith("/") ? e : e + "/";
}
function xA(e, t) {
  var r, n;
  const { db: s, auth: o, realtime: i, global: a } = e,
    { db: l, auth: c, realtime: u, global: d } = t,
    p = {
      db: Oe(Oe({}, l), s),
      auth: Oe(Oe({}, c), o),
      realtime: Oe(Oe({}, u), i),
      storage: {},
      global: Oe(
        Oe(Oe({}, d), a),
        {},
        {
          headers: Oe(
            Oe(
              {},
              (r = d == null ? void 0 : d.headers) !== null && r !== void 0
                ? r
                : {}
            ),
            (n = a == null ? void 0 : a.headers) !== null && n !== void 0
              ? n
              : {}
          ),
        }
      ),
      accessToken: async () => "",
    };
  return (
    e.accessToken ? (p.accessToken = e.accessToken) : delete p.accessToken, p
  );
}
function SA(e) {
  const t = e == null ? void 0 : e.trim();
  if (!t) throw new Error("supabaseUrl is required.");
  if (!t.match(/^https?:\/\//i))
    throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
  try {
    return new URL(bA(t));
  } catch {
    throw Error("Invalid supabaseUrl: Provided URL is malformed.");
  }
}
var _A = class extends aA {
    constructor(e) {
      super(e);
    }
  },
  EA = class {
    constructor(e, t, r) {
      var n, s;
      (this.supabaseUrl = e), (this.supabaseKey = t);
      const o = SA(e);
      if (!t) throw new Error("supabaseKey is required.");
      (this.realtimeUrl = new URL("realtime/v1", o)),
        (this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace(
          "http",
          "ws"
        )),
        (this.authUrl = new URL("auth/v1", o)),
        (this.storageUrl = new URL("storage/v1", o)),
        (this.functionsUrl = new URL("functions/v1", o));
      const i = `sb-${o.hostname.split(".")[0]}-auth-token`,
        a = {
          db: dA,
          realtime: fA,
          auth: Oe(Oe({}, hA), {}, { storageKey: i }),
          global: uA,
        },
        l = xA(r ?? {}, a);
      if (
        ((this.storageKey =
          (n = l.auth.storageKey) !== null && n !== void 0 ? n : ""),
        (this.headers =
          (s = l.global.headers) !== null && s !== void 0 ? s : {}),
        l.accessToken)
      )
        (this.accessToken = l.accessToken),
          (this.auth = new Proxy(
            {},
            {
              get: (u, d) => {
                throw new Error(
                  `@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(
                    d
                  )} is not possible`
                );
              },
            }
          ));
      else {
        var c;
        this.auth = this._initSupabaseAuthClient(
          (c = l.auth) !== null && c !== void 0 ? c : {},
          this.headers,
          l.global.fetch
        );
      }
      (this.fetch = wA(t, this._getAccessToken.bind(this), l.global.fetch)),
        (this.realtime = this._initRealtimeClient(
          Oe(
            {
              headers: this.headers,
              accessToken: this._getAccessToken.bind(this),
            },
            l.realtime
          )
        )),
        this.accessToken &&
          Promise.resolve(this.accessToken())
            .then((u) => this.realtime.setAuth(u))
            .catch((u) =>
              console.warn("Failed to set initial Realtime auth token:", u)
            ),
        (this.rest = new KR(new URL("rest/v1", o).href, {
          headers: this.headers,
          schema: l.db.schema,
          fetch: this.fetch,
          timeout: l.db.timeout,
          urlLengthLimit: l.db.urlLengthLimit,
        })),
        (this.storage = new rN(
          this.storageUrl.href,
          this.headers,
          this.fetch,
          r == null ? void 0 : r.storage
        )),
        l.accessToken || this._listenForAuthEvents();
    }
    get functions() {
      return new MR(this.functionsUrl.href, {
        headers: this.headers,
        customFetch: this.fetch,
      });
    }
    from(e) {
      return this.rest.from(e);
    }
    schema(e) {
      return this.rest.schema(e);
    }
    rpc(e, t = {}, r = { head: !1, get: !1, count: void 0 }) {
      return this.rest.rpc(e, t, r);
    }
    channel(e, t = { config: {} }) {
      return this.realtime.channel(e, t);
    }
    getChannels() {
      return this.realtime.getChannels();
    }
    removeChannel(e) {
      return this.realtime.removeChannel(e);
    }
    removeAllChannels() {
      return this.realtime.removeAllChannels();
    }
    async _getAccessToken() {
      var e = this,
        t,
        r;
      if (e.accessToken) return await e.accessToken();
      const { data: n } = await e.auth.getSession();
      return (t =
        (r = n.session) === null || r === void 0 ? void 0 : r.access_token) !==
        null && t !== void 0
        ? t
        : e.supabaseKey;
    }
    _initSupabaseAuthClient(
      {
        autoRefreshToken: e,
        persistSession: t,
        detectSessionInUrl: r,
        storage: n,
        userStorage: s,
        storageKey: o,
        flowType: i,
        lock: a,
        debug: l,
        throwOnError: c,
      },
      u,
      d
    ) {
      const p = {
        Authorization: `Bearer ${this.supabaseKey}`,
        apikey: `${this.supabaseKey}`,
      };
      return new _A({
        url: this.authUrl.href,
        headers: Oe(Oe({}, p), u),
        storageKey: o,
        autoRefreshToken: e,
        persistSession: t,
        detectSessionInUrl: r,
        storage: n,
        userStorage: s,
        flowType: i,
        lock: a,
        debug: l,
        throwOnError: c,
        fetch: d,
        hasCustomAuthorizationHeader: Object.keys(this.headers).some(
          (h) => h.toLowerCase() === "authorization"
        ),
      });
    }
    _initRealtimeClient(e) {
      return new CP(
        this.realtimeUrl.href,
        Oe(
          Oe({}, e),
          {},
          {
            params: Oe(
              Oe({}, { apikey: this.supabaseKey }),
              e == null ? void 0 : e.params
            ),
          }
        )
      );
    }
    _listenForAuthEvents() {
      return this.auth.onAuthStateChange((e, t) => {
        this._handleTokenChanged(
          e,
          "CLIENT",
          t == null ? void 0 : t.access_token
        );
      });
    }
    _handleTokenChanged(e, t, r) {
      (e === "TOKEN_REFRESHED" || e === "SIGNED_IN") &&
      this.changedAccessToken !== r
        ? ((this.changedAccessToken = r), this.realtime.setAuth(r))
        : e === "SIGNED_OUT" &&
          (this.realtime.setAuth(),
          t == "STORAGE" && this.auth.signOut(),
          (this.changedAccessToken = void 0));
    }
  };
const kA = (e, t, r) => new EA(e, t, r);
function CA() {
  if (typeof window < "u") return !1;
  const e = globalThis.process;
  if (!e) return !1;
  const t = e.version;
  if (t == null) return !1;
  const r = t.match(/^v(\d+)\./);
  return r ? parseInt(r[1], 10) <= 18 : !1;
}
CA() &&
  console.warn(
    "⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217"
  );
const TA = "https://xamawvtqkvikbtpdrypr.supabase.co",
  RA =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhbWF3dnRxa3Zpa2J0cGRyeXByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2NDUwODUsImV4cCI6MjA4ODIyMTA4NX0.kc4YDiynzbgulibnL6Hu17X8vJcMlE0KuQ97D5S1n24",
  re = kA(TA, RA, {
    auth: { storage: localStorage, persistSession: !0, autoRefreshToken: !0 },
  }),
  PA = y0(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          outline:
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-10 px-4 py-2",
          sm: "h-9 rounded-md px-3",
          lg: "h-11 rounded-md px-8",
          icon: "h-10 w-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    }
  ),
  lt = v.forwardRef(
    ({ className: e, variant: t, size: r, asChild: n = !1, ...s }, o) => {
      const i = n ? Y_ : "button";
      return f.jsx(i, {
        className: ge(PA({ variant: t, size: r, className: e })),
        ref: o,
        ...s,
      });
    }
  );
lt.displayName = "Button";
const fl = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("textarea", {
    className: ge(
      "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      e
    ),
    ref: r,
    ...t,
  })
);
fl.displayName = "Textarea";
const it = v.forwardRef(({ className: e, type: t, ...r }, n) =>
  f.jsx("input", {
    type: t,
    className: ge(
      "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
      e
    ),
    ref: n,
    ...r,
  })
);
it.displayName = "Input";
const kt = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("div", {
    ref: r,
    className: ge(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      e
    ),
    ...t,
  })
);
kt.displayName = "Card";
const Ct = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("div", {
    ref: r,
    className: ge("flex flex-col space-y-1.5 p-6", e),
    ...t,
  })
);
Ct.displayName = "CardHeader";
const Tt = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("h3", {
    ref: r,
    className: ge("text-2xl font-semibold leading-none tracking-tight", e),
    ...t,
  })
);
Tt.displayName = "CardTitle";
const NA = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("p", {
    ref: r,
    className: ge("text-sm text-muted-foreground", e),
    ...t,
  })
);
NA.displayName = "CardDescription";
const Rt = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("div", { ref: r, className: ge("p-6 pt-0", e), ...t })
);
Rt.displayName = "CardContent";
const AA = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx("div", { ref: r, className: ge("flex items-center p-6 pt-0", e), ...t })
);
AA.displayName = "CardFooter";
function ag(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
var jA = v.createContext(void 0);
function Af(e) {
  const t = v.useContext(jA);
  return e || t || "ltr";
}
var Nu = 0;
function OA() {
  v.useEffect(() => {
    const e = document.querySelectorAll("[data-radix-focus-guard]");
    return (
      document.body.insertAdjacentElement("afterbegin", e[0] ?? lg()),
      document.body.insertAdjacentElement("beforeend", e[1] ?? lg()),
      Nu++,
      () => {
        Nu === 1 &&
          document
            .querySelectorAll("[data-radix-focus-guard]")
            .forEach((t) => t.remove()),
          Nu--;
      }
    );
  }, []);
}
function lg() {
  const e = document.createElement("span");
  return (
    e.setAttribute("data-radix-focus-guard", ""),
    (e.tabIndex = 0),
    (e.style.outline = "none"),
    (e.style.opacity = "0"),
    (e.style.position = "fixed"),
    (e.style.pointerEvents = "none"),
    e
  );
}
var Au = "focusScope.autoFocusOnMount",
  ju = "focusScope.autoFocusOnUnmount",
  cg = { bubbles: !1, cancelable: !0 },
  IA = "FocusScope",
  Kw = v.forwardRef((e, t) => {
    const {
        loop: r = !1,
        trapped: n = !1,
        onMountAutoFocus: s,
        onUnmountAutoFocus: o,
        ...i
      } = e,
      [a, l] = v.useState(null),
      c = Vt(s),
      u = Vt(o),
      d = v.useRef(null),
      p = Ne(t, (m) => l(m)),
      h = v.useRef({
        paused: !1,
        pause() {
          this.paused = !0;
        },
        resume() {
          this.paused = !1;
        },
      }).current;
    v.useEffect(() => {
      if (n) {
        let m = function (b) {
            if (h.paused || !a) return;
            const S = b.target;
            a.contains(S) ? (d.current = S) : un(d.current, { select: !0 });
          },
          y = function (b) {
            if (h.paused || !a) return;
            const S = b.relatedTarget;
            S !== null && (a.contains(S) || un(d.current, { select: !0 }));
          },
          w = function (b) {
            if (document.activeElement === document.body)
              for (const _ of b) _.removedNodes.length > 0 && un(a);
          };
        document.addEventListener("focusin", m),
          document.addEventListener("focusout", y);
        const g = new MutationObserver(w);
        return (
          a && g.observe(a, { childList: !0, subtree: !0 }),
          () => {
            document.removeEventListener("focusin", m),
              document.removeEventListener("focusout", y),
              g.disconnect();
          }
        );
      }
    }, [n, a, h.paused]),
      v.useEffect(() => {
        if (a) {
          dg.add(h);
          const m = document.activeElement;
          if (!a.contains(m)) {
            const w = new CustomEvent(Au, cg);
            a.addEventListener(Au, c),
              a.dispatchEvent(w),
              w.defaultPrevented ||
                (LA(FA(qw(a)), { select: !0 }),
                document.activeElement === m && un(a));
          }
          return () => {
            a.removeEventListener(Au, c),
              setTimeout(() => {
                const w = new CustomEvent(ju, cg);
                a.addEventListener(ju, u),
                  a.dispatchEvent(w),
                  w.defaultPrevented || un(m ?? document.body, { select: !0 }),
                  a.removeEventListener(ju, u),
                  dg.remove(h);
              }, 0);
          };
        }
      }, [a, c, u, h]);
    const x = v.useCallback(
      (m) => {
        if ((!r && !n) || h.paused) return;
        const y = m.key === "Tab" && !m.altKey && !m.ctrlKey && !m.metaKey,
          w = document.activeElement;
        if (y && w) {
          const g = m.currentTarget,
            [b, S] = DA(g);
          b && S
            ? !m.shiftKey && w === S
              ? (m.preventDefault(), r && un(b, { select: !0 }))
              : m.shiftKey &&
                w === b &&
                (m.preventDefault(), r && un(S, { select: !0 }))
            : w === g && m.preventDefault();
        }
      },
      [r, n, h.paused]
    );
    return f.jsx(ue.div, { tabIndex: -1, ...i, ref: p, onKeyDown: x });
  });
Kw.displayName = IA;
function LA(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const n of e)
    if ((un(n, { select: t }), document.activeElement !== r)) return;
}
function DA(e) {
  const t = qw(e),
    r = ug(t, e),
    n = ug(t.reverse(), e);
  return [r, n];
}
function qw(e) {
  const t = [],
    r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (n) => {
        const s = n.tagName === "INPUT" && n.type === "hidden";
        return n.disabled || n.hidden || s
          ? NodeFilter.FILTER_SKIP
          : n.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; r.nextNode(); ) t.push(r.currentNode);
  return t;
}
function ug(e, t) {
  for (const r of e) if (!$A(r, { upTo: t })) return r;
}
function $A(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function MA(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function un(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== r && MA(e) && t && e.select();
  }
}
var dg = UA();
function UA() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), (e = hg(e, t)), e.unshift(t);
    },
    remove(t) {
      var r;
      (e = hg(e, t)), (r = e[0]) == null || r.resume();
    },
  };
}
function hg(e, t) {
  const r = [...e],
    n = r.indexOf(t);
  return n !== -1 && r.splice(n, 1), r;
}
function FA(e) {
  return e.filter((t) => t.tagName !== "A");
}
function BA(e) {
  const t = v.useRef({ value: e, previous: e });
  return v.useMemo(
    () => (
      t.current.value !== e &&
        ((t.current.previous = t.current.value), (t.current.value = e)),
      t.current.previous
    ),
    [e]
  );
}
var zA = function (e) {
    if (typeof document > "u") return null;
    var t = Array.isArray(e) ? e[0] : e;
    return t.ownerDocument.body;
  },
  Is = new WeakMap(),
  qa = new WeakMap(),
  Ga = {},
  Ou = 0,
  Gw = function (e) {
    return e && (e.host || Gw(e.parentNode));
  },
  HA = function (e, t) {
    return t
      .map(function (r) {
        if (e.contains(r)) return r;
        var n = Gw(r);
        return n && e.contains(n)
          ? n
          : (console.error(
              "aria-hidden",
              r,
              "in not contained inside",
              e,
              ". Doing nothing"
            ),
            null);
      })
      .filter(function (r) {
        return !!r;
      });
  },
  WA = function (e, t, r, n) {
    var s = HA(t, Array.isArray(e) ? e : [e]);
    Ga[r] || (Ga[r] = new WeakMap());
    var o = Ga[r],
      i = [],
      a = new Set(),
      l = new Set(s),
      c = function (d) {
        !d || a.has(d) || (a.add(d), c(d.parentNode));
      };
    s.forEach(c);
    var u = function (d) {
      !d ||
        l.has(d) ||
        Array.prototype.forEach.call(d.children, function (p) {
          if (a.has(p)) u(p);
          else
            try {
              var h = p.getAttribute(n),
                x = h !== null && h !== "false",
                m = (Is.get(p) || 0) + 1,
                y = (o.get(p) || 0) + 1;
              Is.set(p, m),
                o.set(p, y),
                i.push(p),
                m === 1 && x && qa.set(p, !0),
                y === 1 && p.setAttribute(r, "true"),
                x || p.setAttribute(n, "true");
            } catch (w) {
              console.error("aria-hidden: cannot operate on ", p, w);
            }
        });
    };
    return (
      u(t),
      a.clear(),
      Ou++,
      function () {
        i.forEach(function (d) {
          var p = Is.get(d) - 1,
            h = o.get(d) - 1;
          Is.set(d, p),
            o.set(d, h),
            p || (qa.has(d) || d.removeAttribute(n), qa.delete(d)),
            h || d.removeAttribute(r);
        }),
          Ou--,
          Ou ||
            ((Is = new WeakMap()),
            (Is = new WeakMap()),
            (qa = new WeakMap()),
            (Ga = {}));
      }
    );
  },
  VA = function (e, t, r) {
    r === void 0 && (r = "data-aria-hidden");
    var n = Array.from(Array.isArray(e) ? e : [e]),
      s = zA(e);
    return s
      ? (n.push.apply(n, Array.from(s.querySelectorAll("[aria-live]"))),
        WA(n, s, r, "aria-hidden"))
      : function () {
          return null;
        };
  },
  kr = function () {
    return (
      (kr =
        Object.assign ||
        function (t) {
          for (var r, n = 1, s = arguments.length; n < s; n++) {
            r = arguments[n];
            for (var o in r)
              Object.prototype.hasOwnProperty.call(r, o) && (t[o] = r[o]);
          }
          return t;
        }),
      kr.apply(this, arguments)
    );
  };
function Jw(e, t) {
  var r = {};
  for (var n in e)
    Object.prototype.hasOwnProperty.call(e, n) &&
      t.indexOf(n) < 0 &&
      (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, n = Object.getOwnPropertySymbols(e); s < n.length; s++)
      t.indexOf(n[s]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, n[s]) &&
        (r[n[s]] = e[n[s]]);
  return r;
}
function KA(e, t, r) {
  if (r || arguments.length === 2)
    for (var n = 0, s = t.length, o; n < s; n++)
      (o || !(n in t)) &&
        (o || (o = Array.prototype.slice.call(t, 0, n)), (o[n] = t[n]));
  return e.concat(o || Array.prototype.slice.call(t));
}
var pl = "right-scroll-bar-position",
  ml = "width-before-scroll-bar",
  qA = "with-scroll-bars-hidden",
  GA = "--removed-body-scroll-bar-size";
function Iu(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function JA(e, t) {
  var r = v.useState(function () {
    return {
      value: e,
      callback: t,
      facade: {
        get current() {
          return r.value;
        },
        set current(n) {
          var s = r.value;
          s !== n && ((r.value = n), r.callback(n, s));
        },
      },
    };
  })[0];
  return (r.callback = t), r.facade;
}
var QA = typeof window < "u" ? v.useLayoutEffect : v.useEffect,
  fg = new WeakMap();
function YA(e, t) {
  var r = JA(null, function (n) {
    return e.forEach(function (s) {
      return Iu(s, n);
    });
  });
  return (
    QA(
      function () {
        var n = fg.get(r);
        if (n) {
          var s = new Set(n),
            o = new Set(e),
            i = r.current;
          s.forEach(function (a) {
            o.has(a) || Iu(a, null);
          }),
            o.forEach(function (a) {
              s.has(a) || Iu(a, i);
            });
        }
        fg.set(r, e);
      },
      [e]
    ),
    r
  );
}
function XA(e) {
  return e;
}
function ZA(e, t) {
  t === void 0 && (t = XA);
  var r = [],
    n = !1,
    s = {
      read: function () {
        if (n)
          throw new Error(
            "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`."
          );
        return r.length ? r[r.length - 1] : e;
      },
      useMedium: function (o) {
        var i = t(o, n);
        return (
          r.push(i),
          function () {
            r = r.filter(function (a) {
              return a !== i;
            });
          }
        );
      },
      assignSyncMedium: function (o) {
        for (n = !0; r.length; ) {
          var i = r;
          (r = []), i.forEach(o);
        }
        r = {
          push: function (a) {
            return o(a);
          },
          filter: function () {
            return r;
          },
        };
      },
      assignMedium: function (o) {
        n = !0;
        var i = [];
        if (r.length) {
          var a = r;
          (r = []), a.forEach(o), (i = r);
        }
        var l = function () {
            var u = i;
            (i = []), u.forEach(o);
          },
          c = function () {
            return Promise.resolve().then(l);
          };
        c(),
          (r = {
            push: function (u) {
              i.push(u), c();
            },
            filter: function (u) {
              return (i = i.filter(u)), r;
            },
          });
      },
    };
  return s;
}
function ej(e) {
  e === void 0 && (e = {});
  var t = ZA(null);
  return (t.options = kr({ async: !0, ssr: !1 }, e)), t;
}
var Qw = function (e) {
  var t = e.sideCar,
    r = Jw(e, ["sideCar"]);
  if (!t)
    throw new Error(
      "Sidecar: please provide `sideCar` property to import the right car"
    );
  var n = t.read();
  if (!n) throw new Error("Sidecar medium not found");
  return v.createElement(n, kr({}, r));
};
Qw.isSideCarExport = !0;
function tj(e, t) {
  return e.useMedium(t), Qw;
}
var Yw = ej(),
  Lu = function () {},
  Ic = v.forwardRef(function (e, t) {
    var r = v.useRef(null),
      n = v.useState({
        onScrollCapture: Lu,
        onWheelCapture: Lu,
        onTouchMoveCapture: Lu,
      }),
      s = n[0],
      o = n[1],
      i = e.forwardProps,
      a = e.children,
      l = e.className,
      c = e.removeScrollBar,
      u = e.enabled,
      d = e.shards,
      p = e.sideCar,
      h = e.noRelative,
      x = e.noIsolation,
      m = e.inert,
      y = e.allowPinchZoom,
      w = e.as,
      g = w === void 0 ? "div" : w,
      b = e.gapMode,
      S = Jw(e, [
        "forwardProps",
        "children",
        "className",
        "removeScrollBar",
        "enabled",
        "shards",
        "sideCar",
        "noRelative",
        "noIsolation",
        "inert",
        "allowPinchZoom",
        "as",
        "gapMode",
      ]),
      _ = p,
      k = YA([r, t]),
      E = kr(kr({}, S), s);
    return v.createElement(
      v.Fragment,
      null,
      u &&
        v.createElement(_, {
          sideCar: Yw,
          removeScrollBar: c,
          shards: d,
          noRelative: h,
          noIsolation: x,
          inert: m,
          setCallbacks: o,
          allowPinchZoom: !!y,
          lockRef: r,
          gapMode: b,
        }),
      i
        ? v.cloneElement(v.Children.only(a), kr(kr({}, E), { ref: k }))
        : v.createElement(g, kr({}, E, { className: l, ref: k }), a)
    );
  });
Ic.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 };
Ic.classNames = { fullWidth: ml, zeroRight: pl };
var rj = function () {
  if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
function nj() {
  if (!document) return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = rj();
  return t && e.setAttribute("nonce", t), e;
}
function sj(e, t) {
  e.styleSheet
    ? (e.styleSheet.cssText = t)
    : e.appendChild(document.createTextNode(t));
}
function oj(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var ij = function () {
    var e = 0,
      t = null;
    return {
      add: function (r) {
        e == 0 && (t = nj()) && (sj(t, r), oj(t)), e++;
      },
      remove: function () {
        e--,
          !e && t && (t.parentNode && t.parentNode.removeChild(t), (t = null));
      },
    };
  },
  aj = function () {
    var e = ij();
    return function (t, r) {
      v.useEffect(
        function () {
          return (
            e.add(t),
            function () {
              e.remove();
            }
          );
        },
        [t && r]
      );
    };
  },
  Xw = function () {
    var e = aj(),
      t = function (r) {
        var n = r.styles,
          s = r.dynamic;
        return e(n, s), null;
      };
    return t;
  },
  lj = { left: 0, top: 0, right: 0, gap: 0 },
  Du = function (e) {
    return parseInt(e || "", 10) || 0;
  },
  cj = function (e) {
    var t = window.getComputedStyle(document.body),
      r = t[e === "padding" ? "paddingLeft" : "marginLeft"],
      n = t[e === "padding" ? "paddingTop" : "marginTop"],
      s = t[e === "padding" ? "paddingRight" : "marginRight"];
    return [Du(r), Du(n), Du(s)];
  },
  uj = function (e) {
    if ((e === void 0 && (e = "margin"), typeof window > "u")) return lj;
    var t = cj(e),
      r = document.documentElement.clientWidth,
      n = window.innerWidth;
    return {
      left: t[0],
      top: t[1],
      right: t[2],
      gap: Math.max(0, n - r + t[2] - t[0]),
    };
  },
  dj = Xw(),
  co = "data-scroll-locked",
  hj = function (e, t, r, n) {
    var s = e.left,
      o = e.top,
      i = e.right,
      a = e.gap;
    return (
      r === void 0 && (r = "margin"),
      `
  .`
        .concat(
          qA,
          ` {
   overflow: hidden `
        )
        .concat(
          n,
          `;
   padding-right: `
        )
        .concat(a, "px ")
        .concat(
          n,
          `;
  }
  body[`
        )
        .concat(
          co,
          `] {
    overflow: hidden `
        )
        .concat(
          n,
          `;
    overscroll-behavior: contain;
    `
        )
        .concat(
          [
            t && "position: relative ".concat(n, ";"),
            r === "margin" &&
              `
    padding-left: `
                .concat(
                  s,
                  `px;
    padding-top: `
                )
                .concat(
                  o,
                  `px;
    padding-right: `
                )
                .concat(
                  i,
                  `px;
    margin-left:0;
    margin-top:0;
    margin-right: `
                )
                .concat(a, "px ")
                .concat(
                  n,
                  `;
    `
                ),
            r === "padding" &&
              "padding-right: ".concat(a, "px ").concat(n, ";"),
          ]
            .filter(Boolean)
            .join(""),
          `
  }
  
  .`
        )
        .concat(
          pl,
          ` {
    right: `
        )
        .concat(a, "px ")
        .concat(
          n,
          `;
  }
  
  .`
        )
        .concat(
          ml,
          ` {
    margin-right: `
        )
        .concat(a, "px ")
        .concat(
          n,
          `;
  }
  
  .`
        )
        .concat(pl, " .")
        .concat(
          pl,
          ` {
    right: 0 `
        )
        .concat(
          n,
          `;
  }
  
  .`
        )
        .concat(ml, " .")
        .concat(
          ml,
          ` {
    margin-right: 0 `
        )
        .concat(
          n,
          `;
  }
  
  body[`
        )
        .concat(
          co,
          `] {
    `
        )
        .concat(GA, ": ")
        .concat(
          a,
          `px;
  }
`
        )
    );
  },
  pg = function () {
    var e = parseInt(document.body.getAttribute(co) || "0", 10);
    return isFinite(e) ? e : 0;
  },
  fj = function () {
    v.useEffect(function () {
      return (
        document.body.setAttribute(co, (pg() + 1).toString()),
        function () {
          var e = pg() - 1;
          e <= 0
            ? document.body.removeAttribute(co)
            : document.body.setAttribute(co, e.toString());
        }
      );
    }, []);
  },
  pj = function (e) {
    var t = e.noRelative,
      r = e.noImportant,
      n = e.gapMode,
      s = n === void 0 ? "margin" : n;
    fj();
    var o = v.useMemo(
      function () {
        return uj(s);
      },
      [s]
    );
    return v.createElement(dj, { styles: hj(o, !t, s, r ? "" : "!important") });
  },
  rh = !1;
if (typeof window < "u")
  try {
    var Ja = Object.defineProperty({}, "passive", {
      get: function () {
        return (rh = !0), !0;
      },
    });
    window.addEventListener("test", Ja, Ja),
      window.removeEventListener("test", Ja, Ja);
  } catch {
    rh = !1;
  }
var Ls = rh ? { passive: !1 } : !1,
  mj = function (e) {
    return e.tagName === "TEXTAREA";
  },
  Zw = function (e, t) {
    if (!(e instanceof Element)) return !1;
    var r = window.getComputedStyle(e);
    return (
      r[t] !== "hidden" &&
      !(r.overflowY === r.overflowX && !mj(e) && r[t] === "visible")
    );
  },
  gj = function (e) {
    return Zw(e, "overflowY");
  },
  vj = function (e) {
    return Zw(e, "overflowX");
  },
  mg = function (e, t) {
    var r = t.ownerDocument,
      n = t;
    do {
      typeof ShadowRoot < "u" && n instanceof ShadowRoot && (n = n.host);
      var s = eb(e, n);
      if (s) {
        var o = tb(e, n),
          i = o[1],
          a = o[2];
        if (i > a) return !0;
      }
      n = n.parentNode;
    } while (n && n !== r.body);
    return !1;
  },
  yj = function (e) {
    var t = e.scrollTop,
      r = e.scrollHeight,
      n = e.clientHeight;
    return [t, r, n];
  },
  wj = function (e) {
    var t = e.scrollLeft,
      r = e.scrollWidth,
      n = e.clientWidth;
    return [t, r, n];
  },
  eb = function (e, t) {
    return e === "v" ? gj(t) : vj(t);
  },
  tb = function (e, t) {
    return e === "v" ? yj(t) : wj(t);
  },
  bj = function (e, t) {
    return e === "h" && t === "rtl" ? -1 : 1;
  },
  xj = function (e, t, r, n, s) {
    var o = bj(e, window.getComputedStyle(t).direction),
      i = o * n,
      a = r.target,
      l = t.contains(a),
      c = !1,
      u = i > 0,
      d = 0,
      p = 0;
    do {
      if (!a) break;
      var h = tb(e, a),
        x = h[0],
        m = h[1],
        y = h[2],
        w = m - y - o * x;
      (x || w) && eb(e, a) && ((d += w), (p += x));
      var g = a.parentNode;
      a = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
    } while ((!l && a !== document.body) || (l && (t.contains(a) || t === a)));
    return (
      ((u && (Math.abs(d) < 1 || !s)) || (!u && (Math.abs(p) < 1 || !s))) &&
        (c = !0),
      c
    );
  },
  Qa = function (e) {
    return "changedTouches" in e
      ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
      : [0, 0];
  },
  gg = function (e) {
    return [e.deltaX, e.deltaY];
  },
  vg = function (e) {
    return e && "current" in e ? e.current : e;
  },
  Sj = function (e, t) {
    return e[0] === t[0] && e[1] === t[1];
  },
  _j = function (e) {
    return `
  .block-interactivity-`
      .concat(
        e,
        ` {pointer-events: none;}
  .allow-interactivity-`
      )
      .concat(
        e,
        ` {pointer-events: all;}
`
      );
  },
  Ej = 0,
  Ds = [];
function kj(e) {
  var t = v.useRef([]),
    r = v.useRef([0, 0]),
    n = v.useRef(),
    s = v.useState(Ej++)[0],
    o = v.useState(Xw)[0],
    i = v.useRef(e);
  v.useEffect(
    function () {
      i.current = e;
    },
    [e]
  ),
    v.useEffect(
      function () {
        if (e.inert) {
          document.body.classList.add("block-interactivity-".concat(s));
          var m = KA([e.lockRef.current], (e.shards || []).map(vg), !0).filter(
            Boolean
          );
          return (
            m.forEach(function (y) {
              return y.classList.add("allow-interactivity-".concat(s));
            }),
            function () {
              document.body.classList.remove("block-interactivity-".concat(s)),
                m.forEach(function (y) {
                  return y.classList.remove("allow-interactivity-".concat(s));
                });
            }
          );
        }
      },
      [e.inert, e.lockRef.current, e.shards]
    );
  var a = v.useCallback(function (m, y) {
      if (
        ("touches" in m && m.touches.length === 2) ||
        (m.type === "wheel" && m.ctrlKey)
      )
        return !i.current.allowPinchZoom;
      var w = Qa(m),
        g = r.current,
        b = "deltaX" in m ? m.deltaX : g[0] - w[0],
        S = "deltaY" in m ? m.deltaY : g[1] - w[1],
        _,
        k = m.target,
        E = Math.abs(b) > Math.abs(S) ? "h" : "v";
      if ("touches" in m && E === "h" && k.type === "range") return !1;
      var C = mg(E, k);
      if (!C) return !0;
      if ((C ? (_ = E) : ((_ = E === "v" ? "h" : "v"), (C = mg(E, k))), !C))
        return !1;
      if (
        (!n.current && "changedTouches" in m && (b || S) && (n.current = _), !_)
      )
        return !0;
      var N = n.current || _;
      return xj(N, y, m, N === "h" ? b : S, !0);
    }, []),
    l = v.useCallback(function (m) {
      var y = m;
      if (!(!Ds.length || Ds[Ds.length - 1] !== o)) {
        var w = "deltaY" in y ? gg(y) : Qa(y),
          g = t.current.filter(function (_) {
            return (
              _.name === y.type &&
              (_.target === y.target || y.target === _.shadowParent) &&
              Sj(_.delta, w)
            );
          })[0];
        if (g && g.should) {
          y.cancelable && y.preventDefault();
          return;
        }
        if (!g) {
          var b = (i.current.shards || [])
              .map(vg)
              .filter(Boolean)
              .filter(function (_) {
                return _.contains(y.target);
              }),
            S = b.length > 0 ? a(y, b[0]) : !i.current.noIsolation;
          S && y.cancelable && y.preventDefault();
        }
      }
    }, []),
    c = v.useCallback(function (m, y, w, g) {
      var b = { name: m, delta: y, target: w, should: g, shadowParent: Cj(w) };
      t.current.push(b),
        setTimeout(function () {
          t.current = t.current.filter(function (S) {
            return S !== b;
          });
        }, 1);
    }, []),
    u = v.useCallback(function (m) {
      (r.current = Qa(m)), (n.current = void 0);
    }, []),
    d = v.useCallback(function (m) {
      c(m.type, gg(m), m.target, a(m, e.lockRef.current));
    }, []),
    p = v.useCallback(function (m) {
      c(m.type, Qa(m), m.target, a(m, e.lockRef.current));
    }, []);
  v.useEffect(function () {
    return (
      Ds.push(o),
      e.setCallbacks({
        onScrollCapture: d,
        onWheelCapture: d,
        onTouchMoveCapture: p,
      }),
      document.addEventListener("wheel", l, Ls),
      document.addEventListener("touchmove", l, Ls),
      document.addEventListener("touchstart", u, Ls),
      function () {
        (Ds = Ds.filter(function (m) {
          return m !== o;
        })),
          document.removeEventListener("wheel", l, Ls),
          document.removeEventListener("touchmove", l, Ls),
          document.removeEventListener("touchstart", u, Ls);
      }
    );
  }, []);
  var h = e.removeScrollBar,
    x = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    x ? v.createElement(o, { styles: _j(s) }) : null,
    h
      ? v.createElement(pj, { noRelative: e.noRelative, gapMode: e.gapMode })
      : null
  );
}
function Cj(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && ((t = e.host), (e = e.host)), (e = e.parentNode);
  return t;
}
const Tj = tj(Yw, kj);
var rb = v.forwardRef(function (e, t) {
  return v.createElement(Ic, kr({}, e, { ref: t, sideCar: Tj }));
});
rb.classNames = Ic.classNames;
var Rj = [" ", "Enter", "ArrowUp", "ArrowDown"],
  Pj = [" ", "Enter"],
  gs = "Select",
  [Lc, Dc, Nj] = of(gs),
  [$o, KO] = xs(gs, [Nj, Sc]),
  $c = Sc(),
  [Aj, Fn] = $o(gs),
  [jj, Oj] = $o(gs),
  nb = (e) => {
    const {
        __scopeSelect: t,
        children: r,
        open: n,
        defaultOpen: s,
        onOpenChange: o,
        value: i,
        defaultValue: a,
        onValueChange: l,
        dir: c,
        name: u,
        autoComplete: d,
        disabled: p,
        required: h,
        form: x,
      } = e,
      m = $c(t),
      [y, w] = v.useState(null),
      [g, b] = v.useState(null),
      [S, _] = v.useState(!1),
      k = Af(c),
      [E, C] = zi({ prop: n, defaultProp: s ?? !1, onChange: o, caller: gs }),
      [N, j] = zi({ prop: i, defaultProp: a, onChange: l, caller: gs }),
      B = v.useRef(null),
      $ = y ? x || !!y.closest("form") : !0,
      [K, I] = v.useState(new Set()),
      z = Array.from(K)
        .map((L) => L.props.value)
        .join(";");
    return f.jsx(OC, {
      ...m,
      children: f.jsxs(Aj, {
        required: h,
        scope: t,
        trigger: y,
        onTriggerChange: w,
        valueNode: g,
        onValueNodeChange: b,
        valueNodeHasChildren: S,
        onValueNodeHasChildrenChange: _,
        contentId: ua(),
        value: N,
        onValueChange: j,
        open: E,
        onOpenChange: C,
        dir: k,
        triggerPointerDownPosRef: B,
        disabled: p,
        children: [
          f.jsx(Lc.Provider, {
            scope: t,
            children: f.jsx(jj, {
              scope: e.__scopeSelect,
              onNativeOptionAdd: v.useCallback((L) => {
                I((U) => new Set(U).add(L));
              }, []),
              onNativeOptionRemove: v.useCallback((L) => {
                I((U) => {
                  const R = new Set(U);
                  return R.delete(L), R;
                });
              }, []),
              children: r,
            }),
          }),
          $
            ? f.jsxs(
                Tb,
                {
                  "aria-hidden": !0,
                  required: h,
                  tabIndex: -1,
                  name: u,
                  autoComplete: d,
                  value: N,
                  onChange: (L) => j(L.target.value),
                  disabled: p,
                  form: x,
                  children: [
                    N === void 0 ? f.jsx("option", { value: "" }) : null,
                    Array.from(K),
                  ],
                },
                z
              )
            : null,
        ],
      }),
    });
  };
nb.displayName = gs;
var sb = "SelectTrigger",
  ob = v.forwardRef((e, t) => {
    const { __scopeSelect: r, disabled: n = !1, ...s } = e,
      o = $c(r),
      i = Fn(sb, r),
      a = i.disabled || n,
      l = Ne(t, i.onTriggerChange),
      c = Dc(r),
      u = v.useRef("touch"),
      [d, p, h] = Pb((m) => {
        const y = c().filter((b) => !b.disabled),
          w = y.find((b) => b.value === i.value),
          g = Nb(y, m, w);
        g !== void 0 && i.onValueChange(g.value);
      }),
      x = (m) => {
        a || (i.onOpenChange(!0), h()),
          m &&
            (i.triggerPointerDownPosRef.current = {
              x: Math.round(m.pageX),
              y: Math.round(m.pageY),
            });
      };
    return f.jsx(Z0, {
      asChild: !0,
      ...o,
      children: f.jsx(ue.button, {
        type: "button",
        role: "combobox",
        "aria-controls": i.contentId,
        "aria-expanded": i.open,
        "aria-required": i.required,
        "aria-autocomplete": "none",
        dir: i.dir,
        "data-state": i.open ? "open" : "closed",
        disabled: a,
        "data-disabled": a ? "" : void 0,
        "data-placeholder": Rb(i.value) ? "" : void 0,
        ...s,
        ref: l,
        onClick: Z(s.onClick, (m) => {
          m.currentTarget.focus(), u.current !== "mouse" && x(m);
        }),
        onPointerDown: Z(s.onPointerDown, (m) => {
          u.current = m.pointerType;
          const y = m.target;
          y.hasPointerCapture(m.pointerId) &&
            y.releasePointerCapture(m.pointerId),
            m.button === 0 &&
              m.ctrlKey === !1 &&
              m.pointerType === "mouse" &&
              (x(m), m.preventDefault());
        }),
        onKeyDown: Z(s.onKeyDown, (m) => {
          const y = d.current !== "";
          !(m.ctrlKey || m.altKey || m.metaKey) &&
            m.key.length === 1 &&
            p(m.key),
            !(y && m.key === " ") &&
              Rj.includes(m.key) &&
              (x(), m.preventDefault());
        }),
      }),
    });
  });
ob.displayName = sb;
var ib = "SelectValue",
  ab = v.forwardRef((e, t) => {
    const {
        __scopeSelect: r,
        className: n,
        style: s,
        children: o,
        placeholder: i = "",
        ...a
      } = e,
      l = Fn(ib, r),
      { onValueNodeHasChildrenChange: c } = l,
      u = o !== void 0,
      d = Ne(t, l.onValueNodeChange);
    return (
      Je(() => {
        c(u);
      }, [c, u]),
      f.jsx(ue.span, {
        ...a,
        ref: d,
        style: { pointerEvents: "none" },
        children: Rb(l.value) ? f.jsx(f.Fragment, { children: i }) : o,
      })
    );
  });
ab.displayName = ib;
var Ij = "SelectIcon",
  lb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, children: n, ...s } = e;
    return f.jsx(ue.span, {
      "aria-hidden": !0,
      ...s,
      ref: t,
      children: n || "▼",
    });
  });
lb.displayName = Ij;
var Lj = "SelectPortal",
  cb = (e) => f.jsx(af, { asChild: !0, ...e });
cb.displayName = Lj;
var vs = "SelectContent",
  ub = v.forwardRef((e, t) => {
    const r = Fn(vs, e.__scopeSelect),
      [n, s] = v.useState();
    if (
      (Je(() => {
        s(new DocumentFragment());
      }, []),
      !r.open)
    ) {
      const o = n;
      return o
        ? bs.createPortal(
            f.jsx(db, {
              scope: e.__scopeSelect,
              children: f.jsx(Lc.Slot, {
                scope: e.__scopeSelect,
                children: f.jsx("div", { children: e.children }),
              }),
            }),
            o
          )
        : null;
    }
    return f.jsx(hb, { ...e, ref: t });
  });
ub.displayName = vs;
var Yt = 10,
  [db, Bn] = $o(vs),
  Dj = "SelectContentImpl",
  $j = Bi("SelectContent.RemoveScroll"),
  hb = v.forwardRef((e, t) => {
    const {
        __scopeSelect: r,
        position: n = "item-aligned",
        onCloseAutoFocus: s,
        onEscapeKeyDown: o,
        onPointerDownOutside: i,
        side: a,
        sideOffset: l,
        align: c,
        alignOffset: u,
        arrowPadding: d,
        collisionBoundary: p,
        collisionPadding: h,
        sticky: x,
        hideWhenDetached: m,
        avoidCollisions: y,
        ...w
      } = e,
      g = Fn(vs, r),
      [b, S] = v.useState(null),
      [_, k] = v.useState(null),
      E = Ne(t, (F) => S(F)),
      [C, N] = v.useState(null),
      [j, B] = v.useState(null),
      $ = Dc(r),
      [K, I] = v.useState(!1),
      z = v.useRef(!1);
    v.useEffect(() => {
      if (b) return VA(b);
    }, [b]),
      OA();
    const L = v.useCallback(
        (F) => {
          const [ie, ...xe] = $().map((ae) => ae.ref.current),
            [le] = xe.slice(-1),
            se = document.activeElement;
          for (const ae of F)
            if (
              ae === se ||
              (ae == null || ae.scrollIntoView({ block: "nearest" }),
              ae === ie && _ && (_.scrollTop = 0),
              ae === le && _ && (_.scrollTop = _.scrollHeight),
              ae == null || ae.focus(),
              document.activeElement !== se)
            )
              return;
        },
        [$, _]
      ),
      U = v.useCallback(() => L([C, b]), [L, C, b]);
    v.useEffect(() => {
      K && U();
    }, [K, U]);
    const { onOpenChange: R, triggerPointerDownPosRef: P } = g;
    v.useEffect(() => {
      if (b) {
        let F = { x: 0, y: 0 };
        const ie = (le) => {
            var se, ae;
            F = {
              x: Math.abs(
                Math.round(le.pageX) -
                  (((se = P.current) == null ? void 0 : se.x) ?? 0)
              ),
              y: Math.abs(
                Math.round(le.pageY) -
                  (((ae = P.current) == null ? void 0 : ae.y) ?? 0)
              ),
            };
          },
          xe = (le) => {
            F.x <= 10 && F.y <= 10
              ? le.preventDefault()
              : b.contains(le.target) || R(!1),
              document.removeEventListener("pointermove", ie),
              (P.current = null);
          };
        return (
          P.current !== null &&
            (document.addEventListener("pointermove", ie),
            document.addEventListener("pointerup", xe, {
              capture: !0,
              once: !0,
            })),
          () => {
            document.removeEventListener("pointermove", ie),
              document.removeEventListener("pointerup", xe, { capture: !0 });
          }
        );
      }
    }, [b, R, P]),
      v.useEffect(() => {
        const F = () => R(!1);
        return (
          window.addEventListener("blur", F),
          window.addEventListener("resize", F),
          () => {
            window.removeEventListener("blur", F),
              window.removeEventListener("resize", F);
          }
        );
      }, [R]);
    const [M, G] = Pb((F) => {
        const ie = $().filter((se) => !se.disabled),
          xe = ie.find((se) => se.ref.current === document.activeElement),
          le = Nb(ie, F, xe);
        le && setTimeout(() => le.ref.current.focus());
      }),
      W = v.useCallback(
        (F, ie, xe) => {
          const le = !z.current && !xe;
          ((g.value !== void 0 && g.value === ie) || le) &&
            (N(F), le && (z.current = !0));
        },
        [g.value]
      ),
      ee = v.useCallback(() => (b == null ? void 0 : b.focus()), [b]),
      Q = v.useCallback(
        (F, ie, xe) => {
          const le = !z.current && !xe;
          ((g.value !== void 0 && g.value === ie) || le) && B(F);
        },
        [g.value]
      ),
      me = n === "popper" ? nh : fb,
      be =
        me === nh
          ? {
              side: a,
              sideOffset: l,
              align: c,
              alignOffset: u,
              arrowPadding: d,
              collisionBoundary: p,
              collisionPadding: h,
              sticky: x,
              hideWhenDetached: m,
              avoidCollisions: y,
            }
          : {};
    return f.jsx(db, {
      scope: r,
      content: b,
      viewport: _,
      onViewportChange: k,
      itemRefCallback: W,
      selectedItem: C,
      onItemLeave: ee,
      itemTextRefCallback: Q,
      focusSelectedItem: U,
      selectedItemText: j,
      position: n,
      isPositioned: K,
      searchRef: M,
      children: f.jsx(rb, {
        as: $j,
        allowPinchZoom: !0,
        children: f.jsx(Kw, {
          asChild: !0,
          trapped: g.open,
          onMountAutoFocus: (F) => {
            F.preventDefault();
          },
          onUnmountAutoFocus: Z(s, (F) => {
            var ie;
            (ie = g.trigger) == null || ie.focus({ preventScroll: !0 }),
              F.preventDefault();
          }),
          children: f.jsx(mc, {
            asChild: !0,
            disableOutsidePointerEvents: !0,
            onEscapeKeyDown: o,
            onPointerDownOutside: i,
            onFocusOutside: (F) => F.preventDefault(),
            onDismiss: () => g.onOpenChange(!1),
            children: f.jsx(me, {
              role: "listbox",
              id: g.contentId,
              "data-state": g.open ? "open" : "closed",
              dir: g.dir,
              onContextMenu: (F) => F.preventDefault(),
              ...w,
              ...be,
              onPlaced: () => I(!0),
              ref: E,
              style: {
                display: "flex",
                flexDirection: "column",
                outline: "none",
                ...w.style,
              },
              onKeyDown: Z(w.onKeyDown, (F) => {
                const ie = F.ctrlKey || F.altKey || F.metaKey;
                if (
                  (F.key === "Tab" && F.preventDefault(),
                  !ie && F.key.length === 1 && G(F.key),
                  ["ArrowUp", "ArrowDown", "Home", "End"].includes(F.key))
                ) {
                  let le = $()
                    .filter((se) => !se.disabled)
                    .map((se) => se.ref.current);
                  if (
                    (["ArrowUp", "End"].includes(F.key) &&
                      (le = le.slice().reverse()),
                    ["ArrowUp", "ArrowDown"].includes(F.key))
                  ) {
                    const se = F.target,
                      ae = le.indexOf(se);
                    le = le.slice(ae + 1);
                  }
                  setTimeout(() => L(le)), F.preventDefault();
                }
              }),
            }),
          }),
        }),
      }),
    });
  });
hb.displayName = Dj;
var Mj = "SelectItemAlignedPosition",
  fb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, onPlaced: n, ...s } = e,
      o = Fn(vs, r),
      i = Bn(vs, r),
      [a, l] = v.useState(null),
      [c, u] = v.useState(null),
      d = Ne(t, (E) => u(E)),
      p = Dc(r),
      h = v.useRef(!1),
      x = v.useRef(!0),
      {
        viewport: m,
        selectedItem: y,
        selectedItemText: w,
        focusSelectedItem: g,
      } = i,
      b = v.useCallback(() => {
        if (o.trigger && o.valueNode && a && c && m && y && w) {
          const E = o.trigger.getBoundingClientRect(),
            C = c.getBoundingClientRect(),
            N = o.valueNode.getBoundingClientRect(),
            j = w.getBoundingClientRect();
          if (o.dir !== "rtl") {
            const se = j.left - C.left,
              ae = N.left - se,
              Be = E.left - ae,
              st = E.width + Be,
              ur = Math.max(st, C.width),
              Kt = window.innerWidth - Yt,
              dr = ag(ae, [Yt, Math.max(Yt, Kt - ur)]);
            (a.style.minWidth = st + "px"), (a.style.left = dr + "px");
          } else {
            const se = C.right - j.right,
              ae = window.innerWidth - N.right - se,
              Be = window.innerWidth - E.right - ae,
              st = E.width + Be,
              ur = Math.max(st, C.width),
              Kt = window.innerWidth - Yt,
              dr = ag(ae, [Yt, Math.max(Yt, Kt - ur)]);
            (a.style.minWidth = st + "px"), (a.style.right = dr + "px");
          }
          const B = p(),
            $ = window.innerHeight - Yt * 2,
            K = m.scrollHeight,
            I = window.getComputedStyle(c),
            z = parseInt(I.borderTopWidth, 10),
            L = parseInt(I.paddingTop, 10),
            U = parseInt(I.borderBottomWidth, 10),
            R = parseInt(I.paddingBottom, 10),
            P = z + L + K + R + U,
            M = Math.min(y.offsetHeight * 5, P),
            G = window.getComputedStyle(m),
            W = parseInt(G.paddingTop, 10),
            ee = parseInt(G.paddingBottom, 10),
            Q = E.top + E.height / 2 - Yt,
            me = $ - Q,
            be = y.offsetHeight / 2,
            F = y.offsetTop + be,
            ie = z + L + F,
            xe = P - ie;
          if (ie <= Q) {
            const se = B.length > 0 && y === B[B.length - 1].ref.current;
            a.style.bottom = "0px";
            const ae = c.clientHeight - m.offsetTop - m.offsetHeight,
              Be = Math.max(me, be + (se ? ee : 0) + ae + U),
              st = ie + Be;
            a.style.height = st + "px";
          } else {
            const se = B.length > 0 && y === B[0].ref.current;
            a.style.top = "0px";
            const Be = Math.max(Q, z + m.offsetTop + (se ? W : 0) + be) + xe;
            (a.style.height = Be + "px"), (m.scrollTop = ie - Q + m.offsetTop);
          }
          (a.style.margin = `${Yt}px 0`),
            (a.style.minHeight = M + "px"),
            (a.style.maxHeight = $ + "px"),
            n == null || n(),
            requestAnimationFrame(() => (h.current = !0));
        }
      }, [p, o.trigger, o.valueNode, a, c, m, y, w, o.dir, n]);
    Je(() => b(), [b]);
    const [S, _] = v.useState();
    Je(() => {
      c && _(window.getComputedStyle(c).zIndex);
    }, [c]);
    const k = v.useCallback(
      (E) => {
        E && x.current === !0 && (b(), g == null || g(), (x.current = !1));
      },
      [b, g]
    );
    return f.jsx(Fj, {
      scope: r,
      contentWrapper: a,
      shouldExpandOnScrollRef: h,
      onScrollButtonChange: k,
      children: f.jsx("div", {
        ref: l,
        style: {
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          zIndex: S,
        },
        children: f.jsx(ue.div, {
          ...s,
          ref: d,
          style: { boxSizing: "border-box", maxHeight: "100%", ...s.style },
        }),
      }),
    });
  });
fb.displayName = Mj;
var Uj = "SelectPopperPosition",
  nh = v.forwardRef((e, t) => {
    const {
        __scopeSelect: r,
        align: n = "start",
        collisionPadding: s = Yt,
        ...o
      } = e,
      i = $c(r);
    return f.jsx(ew, {
      ...i,
      ...o,
      ref: t,
      align: n,
      collisionPadding: s,
      style: {
        boxSizing: "border-box",
        ...o.style,
        "--radix-select-content-transform-origin":
          "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width":
          "var(--radix-popper-available-width)",
        "--radix-select-content-available-height":
          "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)",
      },
    });
  });
nh.displayName = Uj;
var [Fj, jf] = $o(vs, {}),
  sh = "SelectViewport",
  pb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, nonce: n, ...s } = e,
      o = Bn(sh, r),
      i = jf(sh, r),
      a = Ne(t, o.onViewportChange),
      l = v.useRef(0);
    return f.jsxs(f.Fragment, {
      children: [
        f.jsx("style", {
          dangerouslySetInnerHTML: {
            __html:
              "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}",
          },
          nonce: n,
        }),
        f.jsx(Lc.Slot, {
          scope: r,
          children: f.jsx(ue.div, {
            "data-radix-select-viewport": "",
            role: "presentation",
            ...s,
            ref: a,
            style: {
              position: "relative",
              flex: 1,
              overflow: "hidden auto",
              ...s.style,
            },
            onScroll: Z(s.onScroll, (c) => {
              const u = c.currentTarget,
                { contentWrapper: d, shouldExpandOnScrollRef: p } = i;
              if (p != null && p.current && d) {
                const h = Math.abs(l.current - u.scrollTop);
                if (h > 0) {
                  const x = window.innerHeight - Yt * 2,
                    m = parseFloat(d.style.minHeight),
                    y = parseFloat(d.style.height),
                    w = Math.max(m, y);
                  if (w < x) {
                    const g = w + h,
                      b = Math.min(x, g),
                      S = g - b;
                    (d.style.height = b + "px"),
                      d.style.bottom === "0px" &&
                        ((u.scrollTop = S > 0 ? S : 0),
                        (d.style.justifyContent = "flex-end"));
                  }
                }
              }
              l.current = u.scrollTop;
            }),
          }),
        }),
      ],
    });
  });
pb.displayName = sh;
var mb = "SelectGroup",
  [Bj, zj] = $o(mb),
  Hj = v.forwardRef((e, t) => {
    const { __scopeSelect: r, ...n } = e,
      s = ua();
    return f.jsx(Bj, {
      scope: r,
      id: s,
      children: f.jsx(ue.div, {
        role: "group",
        "aria-labelledby": s,
        ...n,
        ref: t,
      }),
    });
  });
Hj.displayName = mb;
var gb = "SelectLabel",
  vb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, ...n } = e,
      s = zj(gb, r);
    return f.jsx(ue.div, { id: s.id, ...n, ref: t });
  });
vb.displayName = gb;
var Xl = "SelectItem",
  [Wj, yb] = $o(Xl),
  wb = v.forwardRef((e, t) => {
    const {
        __scopeSelect: r,
        value: n,
        disabled: s = !1,
        textValue: o,
        ...i
      } = e,
      a = Fn(Xl, r),
      l = Bn(Xl, r),
      c = a.value === n,
      [u, d] = v.useState(o ?? ""),
      [p, h] = v.useState(!1),
      x = Ne(t, (g) => {
        var b;
        return (b = l.itemRefCallback) == null ? void 0 : b.call(l, g, n, s);
      }),
      m = ua(),
      y = v.useRef("touch"),
      w = () => {
        s || (a.onValueChange(n), a.onOpenChange(!1));
      };
    if (n === "")
      throw new Error(
        "A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder."
      );
    return f.jsx(Wj, {
      scope: r,
      value: n,
      disabled: s,
      textId: m,
      isSelected: c,
      onItemTextChange: v.useCallback((g) => {
        d((b) => b || ((g == null ? void 0 : g.textContent) ?? "").trim());
      }, []),
      children: f.jsx(Lc.ItemSlot, {
        scope: r,
        value: n,
        disabled: s,
        textValue: u,
        children: f.jsx(ue.div, {
          role: "option",
          "aria-labelledby": m,
          "data-highlighted": p ? "" : void 0,
          "aria-selected": c && p,
          "data-state": c ? "checked" : "unchecked",
          "aria-disabled": s || void 0,
          "data-disabled": s ? "" : void 0,
          tabIndex: s ? void 0 : -1,
          ...i,
          ref: x,
          onFocus: Z(i.onFocus, () => h(!0)),
          onBlur: Z(i.onBlur, () => h(!1)),
          onClick: Z(i.onClick, () => {
            y.current !== "mouse" && w();
          }),
          onPointerUp: Z(i.onPointerUp, () => {
            y.current === "mouse" && w();
          }),
          onPointerDown: Z(i.onPointerDown, (g) => {
            y.current = g.pointerType;
          }),
          onPointerMove: Z(i.onPointerMove, (g) => {
            var b;
            (y.current = g.pointerType),
              s
                ? (b = l.onItemLeave) == null || b.call(l)
                : y.current === "mouse" &&
                  g.currentTarget.focus({ preventScroll: !0 });
          }),
          onPointerLeave: Z(i.onPointerLeave, (g) => {
            var b;
            g.currentTarget === document.activeElement &&
              ((b = l.onItemLeave) == null || b.call(l));
          }),
          onKeyDown: Z(i.onKeyDown, (g) => {
            var S;
            (((S = l.searchRef) == null ? void 0 : S.current) !== "" &&
              g.key === " ") ||
              (Pj.includes(g.key) && w(), g.key === " " && g.preventDefault());
          }),
        }),
      }),
    });
  });
wb.displayName = Xl;
var ci = "SelectItemText",
  bb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, className: n, style: s, ...o } = e,
      i = Fn(ci, r),
      a = Bn(ci, r),
      l = yb(ci, r),
      c = Oj(ci, r),
      [u, d] = v.useState(null),
      p = Ne(
        t,
        (w) => d(w),
        l.onItemTextChange,
        (w) => {
          var g;
          return (g = a.itemTextRefCallback) == null
            ? void 0
            : g.call(a, w, l.value, l.disabled);
        }
      ),
      h = u == null ? void 0 : u.textContent,
      x = v.useMemo(
        () =>
          f.jsx(
            "option",
            { value: l.value, disabled: l.disabled, children: h },
            l.value
          ),
        [l.disabled, l.value, h]
      ),
      { onNativeOptionAdd: m, onNativeOptionRemove: y } = c;
    return (
      Je(() => (m(x), () => y(x)), [m, y, x]),
      f.jsxs(f.Fragment, {
        children: [
          f.jsx(ue.span, { id: l.textId, ...o, ref: p }),
          l.isSelected && i.valueNode && !i.valueNodeHasChildren
            ? bs.createPortal(o.children, i.valueNode)
            : null,
        ],
      })
    );
  });
bb.displayName = ci;
var xb = "SelectItemIndicator",
  Sb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, ...n } = e;
    return yb(xb, r).isSelected
      ? f.jsx(ue.span, { "aria-hidden": !0, ...n, ref: t })
      : null;
  });
Sb.displayName = xb;
var oh = "SelectScrollUpButton",
  _b = v.forwardRef((e, t) => {
    const r = Bn(oh, e.__scopeSelect),
      n = jf(oh, e.__scopeSelect),
      [s, o] = v.useState(!1),
      i = Ne(t, n.onScrollButtonChange);
    return (
      Je(() => {
        if (r.viewport && r.isPositioned) {
          let a = function () {
            const c = l.scrollTop > 0;
            o(c);
          };
          const l = r.viewport;
          return (
            a(),
            l.addEventListener("scroll", a),
            () => l.removeEventListener("scroll", a)
          );
        }
      }, [r.viewport, r.isPositioned]),
      s
        ? f.jsx(kb, {
            ...e,
            ref: i,
            onAutoScroll: () => {
              const { viewport: a, selectedItem: l } = r;
              a && l && (a.scrollTop = a.scrollTop - l.offsetHeight);
            },
          })
        : null
    );
  });
_b.displayName = oh;
var ih = "SelectScrollDownButton",
  Eb = v.forwardRef((e, t) => {
    const r = Bn(ih, e.__scopeSelect),
      n = jf(ih, e.__scopeSelect),
      [s, o] = v.useState(!1),
      i = Ne(t, n.onScrollButtonChange);
    return (
      Je(() => {
        if (r.viewport && r.isPositioned) {
          let a = function () {
            const c = l.scrollHeight - l.clientHeight,
              u = Math.ceil(l.scrollTop) < c;
            o(u);
          };
          const l = r.viewport;
          return (
            a(),
            l.addEventListener("scroll", a),
            () => l.removeEventListener("scroll", a)
          );
        }
      }, [r.viewport, r.isPositioned]),
      s
        ? f.jsx(kb, {
            ...e,
            ref: i,
            onAutoScroll: () => {
              const { viewport: a, selectedItem: l } = r;
              a && l && (a.scrollTop = a.scrollTop + l.offsetHeight);
            },
          })
        : null
    );
  });
Eb.displayName = ih;
var kb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, onAutoScroll: n, ...s } = e,
      o = Bn("SelectScrollButton", r),
      i = v.useRef(null),
      a = Dc(r),
      l = v.useCallback(() => {
        i.current !== null &&
          (window.clearInterval(i.current), (i.current = null));
      }, []);
    return (
      v.useEffect(() => () => l(), [l]),
      Je(() => {
        var u;
        const c = a().find((d) => d.ref.current === document.activeElement);
        (u = c == null ? void 0 : c.ref.current) == null ||
          u.scrollIntoView({ block: "nearest" });
      }, [a]),
      f.jsx(ue.div, {
        "aria-hidden": !0,
        ...s,
        ref: t,
        style: { flexShrink: 0, ...s.style },
        onPointerDown: Z(s.onPointerDown, () => {
          i.current === null && (i.current = window.setInterval(n, 50));
        }),
        onPointerMove: Z(s.onPointerMove, () => {
          var c;
          (c = o.onItemLeave) == null || c.call(o),
            i.current === null && (i.current = window.setInterval(n, 50));
        }),
        onPointerLeave: Z(s.onPointerLeave, () => {
          l();
        }),
      })
    );
  }),
  Vj = "SelectSeparator",
  Cb = v.forwardRef((e, t) => {
    const { __scopeSelect: r, ...n } = e;
    return f.jsx(ue.div, { "aria-hidden": !0, ...n, ref: t });
  });
Cb.displayName = Vj;
var ah = "SelectArrow",
  Kj = v.forwardRef((e, t) => {
    const { __scopeSelect: r, ...n } = e,
      s = $c(r),
      o = Fn(ah, r),
      i = Bn(ah, r);
    return o.open && i.position === "popper"
      ? f.jsx(tw, { ...s, ...n, ref: t })
      : null;
  });
Kj.displayName = ah;
var qj = "SelectBubbleInput",
  Tb = v.forwardRef(({ __scopeSelect: e, value: t, ...r }, n) => {
    const s = v.useRef(null),
      o = Ne(n, s),
      i = BA(t);
    return (
      v.useEffect(() => {
        const a = s.current;
        if (!a) return;
        const l = window.HTMLSelectElement.prototype,
          u = Object.getOwnPropertyDescriptor(l, "value").set;
        if (i !== t && u) {
          const d = new Event("change", { bubbles: !0 });
          u.call(a, t), a.dispatchEvent(d);
        }
      }, [i, t]),
      f.jsx(ue.select, {
        ...r,
        style: { ...Qy, ...r.style },
        ref: o,
        defaultValue: t,
      })
    );
  });
Tb.displayName = qj;
function Rb(e) {
  return e === "" || e === void 0;
}
function Pb(e) {
  const t = Vt(e),
    r = v.useRef(""),
    n = v.useRef(0),
    s = v.useCallback(
      (i) => {
        const a = r.current + i;
        t(a),
          (function l(c) {
            (r.current = c),
              window.clearTimeout(n.current),
              c !== "" && (n.current = window.setTimeout(() => l(""), 1e3));
          })(a);
      },
      [t]
    ),
    o = v.useCallback(() => {
      (r.current = ""), window.clearTimeout(n.current);
    }, []);
  return v.useEffect(() => () => window.clearTimeout(n.current), []), [r, s, o];
}
function Nb(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((c) => c === t[0]) ? t[0] : t,
    o = r ? e.indexOf(r) : -1;
  let i = Gj(e, Math.max(o, 0));
  s.length === 1 && (i = i.filter((c) => c !== r));
  const l = i.find((c) =>
    c.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return l !== r ? l : void 0;
}
function Gj(e, t) {
  return e.map((r, n) => e[(t + n) % e.length]);
}
var Jj = nb,
  Ab = ob,
  Qj = ab,
  Yj = lb,
  Xj = cb,
  jb = ub,
  Zj = pb,
  Ob = vb,
  Ib = wb,
  eO = bb,
  tO = Sb,
  Lb = _b,
  Db = Eb,
  $b = Cb;
const rO = Jj,
  nO = Qj,
  Mb = v.forwardRef(({ className: e, children: t, ...r }, n) =>
    f.jsxs(Ab, {
      ref: n,
      className: ge(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
        e
      ),
      ...r,
      children: [
        t,
        f.jsx(Yj, {
          asChild: !0,
          children: f.jsx(b0, { className: "h-4 w-4 opacity-50" }),
        }),
      ],
    })
  );
Mb.displayName = Ab.displayName;
const Ub = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(Lb, {
    ref: r,
    className: ge("flex cursor-default items-center justify-center py-1", e),
    ...t,
    children: f.jsx(K1, { className: "h-4 w-4" }),
  })
);
Ub.displayName = Lb.displayName;
const Fb = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(Db, {
    ref: r,
    className: ge("flex cursor-default items-center justify-center py-1", e),
    ...t,
    children: f.jsx(b0, { className: "h-4 w-4" }),
  })
);
Fb.displayName = Db.displayName;
const Bb = v.forwardRef(
  ({ className: e, children: t, position: r = "popper", ...n }, s) =>
    f.jsx(Xj, {
      children: f.jsxs(jb, {
        ref: s,
        className: ge(
          "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          r === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          e
        ),
        position: r,
        ...n,
        children: [
          f.jsx(Ub, {}),
          f.jsx(Zj, {
            className: ge(
              "p-1",
              r === "popper" &&
                "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
            ),
            children: t,
          }),
          f.jsx(Fb, {}),
        ],
      }),
    })
);
Bb.displayName = jb.displayName;
const sO = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(Ob, {
    ref: r,
    className: ge("py-1.5 pl-8 pr-2 text-sm font-semibold", e),
    ...t,
  })
);
sO.displayName = Ob.displayName;
const zb = v.forwardRef(({ className: e, children: t, ...r }, n) =>
  f.jsxs(Ib, {
    ref: n,
    className: ge(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      e
    ),
    ...r,
    children: [
      f.jsx("span", {
        className:
          "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
        children: f.jsx(tO, { children: f.jsx(V1, { className: "h-4 w-4" }) }),
      }),
      f.jsx(eO, { children: t }),
    ],
  })
);
zb.displayName = Ib.displayName;
const oO = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx($b, { ref: r, className: ge("-mx-1 my-1 h-px bg-muted", e), ...t })
);
oO.displayName = $b.displayName;
const iO = "kimchikimchikimchi",
  aO = () => {
    var Df, $f;
    const [e, t] = v.useState(
        () => sessionStorage.getItem("admin_auth") === "1"
      ),
      [r, n] = v.useState(""),
      [s, o] = v.useState(!1),
      [i, a] = v.useState(""),
      [l, c] = v.useState(null),
      [u, d] = v.useState(""),
      [p, h] = v.useState(null),
      [x, m] = v.useState(""),
      [y, w] = v.useState(null),
      [g, b] = v.useState([]),
      [S, _] = v.useState([]),
      [k, E] = v.useState([]),
      [C, N] = v.useState(!1),
      [j, B] = v.useState(!1),
      [$, K] = v.useState(!1),
      [I, z] = v.useState(!1),
      [L, U] = v.useState(!1),
      [R, P] = v.useState(!1),
      [M, G] = v.useState(""),
      [W, ee] = v.useState(""),
      [Q, me] = v.useState(!1),
      [be, F] = v.useState(null),
      [ie, xe] = v.useState(null),
      [le, se] = v.useState(null),
      [ae, Be] = v.useState([]),
      [st, ur] = v.useState(""),
      [Kt, dr] = v.useState(""),
      [qt, jr] = v.useState(!1),
      [_s, hr] = v.useState(!1),
      [Mo, Or] = v.useState(null),
      [Ir, Uc] = v.useState([]),
      [Qe, Lr] = v.useState(""),
      [Uo, pa] = v.useState(""),
      [zn, ma] = v.useState("image_input"),
      [Fo, Es] = v.useState('{"output_format": "webp"}'),
      [tn, Bo] = v.useState(!1);
    v.useEffect(() => {
      rn(), Fc(), ga(), zo(), ks(), Ho(), Hn(), fr(), Cs();
    }, []);
    const rn = async () => {
        const { data: T } = await re
          .from("bot_config")
          .select("*")
          .limit(1)
          .single();
        T && (a(T.system_prompt), c(T.id));
      },
      Fc = async () => {
        const { data: T } = await re
          .from("pfp_config")
          .select("*")
          .limit(1)
          .single();
        T && (d(T.system_prompt), h(T.id));
      },
      zo = async () => {
        const { data: T } = await re
          .from("reference_images")
          .select("*")
          .order("created_at", { ascending: !1 });
        T && b(T);
      },
      ks = async () => {
        const { data: T } = await re
          .from("pfp_reference_images")
          .select("*")
          .order("created_at", { ascending: !1 });
        T && _(T);
      },
      ga = async () => {
        const { data: T } = await re
          .from("chibi_config")
          .select("*")
          .limit(1)
          .single();
        T && (m(T.system_prompt), w(T.id));
      },
      Ho = async () => {
        const { data: T } = await re
          .from("chibi_reference_images")
          .select("*")
          .order("created_at", { ascending: !1 });
        T && E(T);
      },
      Hn = async () => {
        const { data: T } = await re
          .from("allowed_channels")
          .select("*")
          .order("created_at", { ascending: !1 });
        T && Be(T);
      },
      fr = async () => {
        const { data: T } = await re
          .from("wallet_tracker_config")
          .select("*")
          .limit(1)
          .single();
        T && (jr(T.enabled), Or(T.id));
      },
      Cs = async () => {
        const { data: T } = await re
          .from("replicate_models")
          .select("*")
          .order("created_at", { ascending: !0 });
        if (T) {
          Uc(T);
          const Y = T.find((Ae) => Ae.is_active);
          Y && !ie && xe(Y.id);
        }
      },
      X = async (T) => {
        Bo(!0),
          await re
            .from("replicate_models")
            .update({ is_active: !1 })
            .neq("id", T),
          await re
            .from("replicate_models")
            .update({ is_active: !0 })
            .eq("id", T),
          ce.success("Active model updated!"),
          await Cs(),
          Bo(!1);
      },
      fe = async () => {
        if (!Qe || !Uo) {
          ce.error("Name and Replicate model ID are required");
          return;
        }
        let T;
        try {
          T = JSON.parse(Fo);
        } catch {
          ce.error("Extra params must be valid JSON");
          return;
        }
        const { error: Y } = await re
          .from("replicate_models")
          .insert({
            name: Qe,
            replicate_model_id: Uo,
            image_field: zn,
            extra_params: T,
          });
        if (Y) {
          ce.error("Failed to add model: " + Y.message);
          return;
        }
        ce.success("Model added!"),
          Lr(""),
          pa(""),
          ma("image_input"),
          Es('{"output_format": "webp"}'),
          Cs();
      },
      ve = async (T) => {
        await re.from("replicate_models").delete().eq("id", T),
          ce.success("Model removed"),
          Cs();
      },
      xt = async () => {
        if (!Mo) return;
        hr(!0);
        const T = !qt,
          { error: Y } = await re
            .from("wallet_tracker_config")
            .update({ enabled: T })
            .eq("id", Mo);
        Y
          ? ce.error("Failed to toggle: " + Y.message)
          : (jr(T),
            ce.success(
              T ? "Wallet tracker enabled!" : "Wallet tracker disabled!"
            )),
          hr(!1);
      },
      St = async () => {
        hr(!0);
        try {
          const { data: T, error: Y } = await re.functions.invoke(
            "wallet-tracker"
          );
          Y
            ? ce.error("Poll failed: " + Y.message)
            : ce.success((T == null ? void 0 : T.message) || "Poll complete");
        } catch (T) {
          ce.error(T.message);
        }
        hr(!1);
      },
      pr = async () => {
        const T = parseInt(st);
        if (isNaN(T)) {
          ce.error("Channel ID must be a number");
          return;
        }
        const { error: Y } = await re
          .from("allowed_channels")
          .insert({ channel_id: T, channel_name: Kt || null });
        if (Y) {
          ce.error("Failed to add: " + Y.message);
          return;
        }
        ce.success("Channel added!"), ur(""), dr(""), Hn();
      },
      Dr = async (T) => {
        await re.from("allowed_channels").delete().eq("id", T),
          ce.success("Channel removed"),
          Hn();
      },
      _t = async () => {
        z(!0),
          l
            ? await re
                .from("bot_config")
                .update({ system_prompt: i })
                .eq("id", l)
            : await re.from("bot_config").insert({ system_prompt: i }),
          ce.success("System prompt saved!"),
          z(!1);
      },
      mr = async () => {
        U(!0),
          p
            ? await re
                .from("pfp_config")
                .update({ system_prompt: u })
                .eq("id", p)
            : await re.from("pfp_config").insert({ system_prompt: u }),
          ce.success("PFP prompt saved!"),
          U(!1);
      },
      cx = async () => {
        P(!0),
          y
            ? await re
                .from("chibi_config")
                .update({ system_prompt: x })
                .eq("id", y)
            : await re.from("chibi_config").insert({ system_prompt: x }),
          ce.success("Chibi prompt saved!"),
          P(!1);
      },
      ux = async (T) => {
        var nn;
        const Y = (nn = T.target.files) == null ? void 0 : nn[0];
        if (!Y) return;
        N(!0);
        const Ae = `ref-${Date.now()}-${Y.name}`,
          { error: Ce } = await re.storage
            .from("reference-images")
            .upload(Ae, Y);
        if (Ce) {
          ce.error("Upload failed: " + Ce.message), N(!1);
          return;
        }
        await re
          .from("reference_images")
          .insert({ storage_path: Ae, file_name: Y.name }),
          ce.success("Reference image uploaded!"),
          zo(),
          N(!1),
          (T.target.value = "");
      },
      dx = async (T) => {
        var nn;
        const Y = (nn = T.target.files) == null ? void 0 : nn[0];
        if (!Y) return;
        B(!0);
        const Ae = `pfp-ref-${Date.now()}-${Y.name}`,
          { error: Ce } = await re.storage
            .from("pfp-reference-images")
            .upload(Ae, Y);
        if (Ce) {
          ce.error("Upload failed: " + Ce.message), B(!1);
          return;
        }
        await re
          .from("pfp_reference_images")
          .insert({ storage_path: Ae, file_name: Y.name }),
          ce.success("PFP reference image uploaded!"),
          ks(),
          B(!1),
          (T.target.value = "");
      },
      hx = async (T, Y) => {
        await re.storage.from("reference-images").remove([Y]),
          await re.from("reference_images").delete().eq("id", T),
          ce.success("Reference image deleted"),
          zo();
      },
      fx = async (T, Y) => {
        await re.storage.from("pfp-reference-images").remove([Y]),
          await re.from("pfp_reference_images").delete().eq("id", T),
          ce.success("PFP reference image deleted"),
          ks();
      },
      px = async (T) => {
        const Y = Array.from(T.target.files || []);
        if (Y.length !== 0) {
          K(!0);
          try {
            for (const Ae of Y) {
              const Ce = `chibi-ref-${Date.now()}-${Ae.name}`,
                { error: nn } = await re.storage
                  .from("chibi-reference-images")
                  .upload(Ce, Ae);
              if (nn) throw nn;
              const { error: Mf } = await re
                .from("chibi_reference_images")
                .insert({ storage_path: Ce, file_name: Ae.name });
              if (Mf) throw Mf;
            }
            ce.success(
              `${Y.length} chibi reference image${
                Y.length > 1 ? "s" : ""
              } uploaded!`
            ),
              Ho();
          } catch (Ae) {
            ce.error("Upload failed: " + Ae.message);
          } finally {
            K(!1), (T.target.value = "");
          }
        }
      },
      mx = async (T, Y) => {
        await re.storage.from("chibi-reference-images").remove([Y]),
          await re.from("chibi_reference_images").delete().eq("id", T),
          ce.success("Chibi reference image deleted"),
          Ho();
      },
      [gx, vx] = v.useState({});
    v.useEffect(() => {
      const T = async () => {
        const Y = {};
        for (const Ae of g) {
          const { data: Ce } = await re.storage
            .from("reference-images")
            .createSignedUrl(Ae.storage_path, 3600);
          Ce != null && Ce.signedUrl && (Y[Ae.storage_path] = Ce.signedUrl);
        }
        for (const Ae of S) {
          const { data: Ce } = await re.storage
            .from("pfp-reference-images")
            .createSignedUrl(Ae.storage_path, 3600);
          Ce != null && Ce.signedUrl && (Y[Ae.storage_path] = Ce.signedUrl);
        }
        for (const Ae of k) {
          const { data: Ce } = await re.storage
            .from("chibi-reference-images")
            .createSignedUrl(Ae.storage_path, 3600);
          Ce != null && Ce.signedUrl && (Y[Ae.storage_path] = Ce.signedUrl);
        }
        vx(Y);
      };
      (g.length > 0 || S.length > 0 || k.length > 0) && T();
    }, [g, S, k]);
    const Bc = (T) => gx[T] || "",
      yx = async () => {
        if (!M) {
          ce.error("Enter the edge function URL first");
          return;
        }
        try {
          const Y = await (
            await fetch(
              `https://api.telegram.org/bot${prompt(
                "Enter your Telegram Bot Token:"
              )}/setWebhook?url=${encodeURIComponent(M)}`
            )
          ).json();
          Y.ok
            ? ce.success("Webhook set successfully!")
            : ce.error("Failed: " + Y.description);
        } catch {
          ce.error("Failed to set webhook");
        }
      },
      If = async () => {
        if (!W.trim()) {
          ce.error("Enter a test prompt first");
          return;
        }
        me(!0), F(null), se(null);
        try {
          const { data: T, error: Y } = await re.functions.invoke(
            "telegram-bot",
            {
              body: {
                test_generate: !0,
                prompt: W,
                ...(ie ? { model_id: ie } : {}),
              },
            }
          );
          Y
            ? se(Y.message)
            : T != null && T.image_url
            ? (F(T.image_url), ce.success("Test image generated!"))
            : T != null && T.error
            ? se(T.error)
            : se("Unexpected response");
        } catch (T) {
          se(T.message || "Unknown error");
        }
        me(!1);
      },
      Lf = () => {
        r === iO
          ? (t(!0), sessionStorage.setItem("admin_auth", "1"), o(!1))
          : o(!0);
      };
    return e
      ? f.jsx("div", {
          className: "min-h-screen bg-background p-4 md:p-8",
          children: f.jsxs("div", {
            className: "max-w-3xl mx-auto space-y-6",
            children: [
              f.jsx("h1", {
                className: "text-3xl font-display text-primary",
                children: "🤖 Bot Configuration",
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, { children: "System Prompt" }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx(fl, {
                        value: i,
                        onChange: (T) => a(T.target.value),
                        rows: 8,
                        placeholder:
                          "Enter the base system prompt for image generation...",
                        className: "font-mono text-sm",
                      }),
                      f.jsxs(lt, {
                        onClick: _t,
                        disabled: I,
                        children: [
                          I
                            ? f.jsx(on, { className: "animate-spin mr-2" })
                            : null,
                          "Save Prompt",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                className: "border-primary/30",
                children: [
                  f.jsx(Ct, {
                    children: f.jsxs(Tt, {
                      className: "flex items-center gap-2",
                      children: [
                        f.jsx(q1, { className: "w-5 h-5 text-primary" }),
                        "Replicate Model",
                      ],
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children:
                          "Select the active AI model for image generation. The active model will be used for all /imagine and /pfpme commands.",
                      }),
                      Ir.length > 0 &&
                        f.jsxs("div", {
                          className: "space-y-3",
                          children: [
                            f.jsx("label", {
                              className: "text-sm font-medium",
                              children: "Active Model",
                            }),
                            f.jsxs(rO, {
                              value:
                                ((Df = Ir.find((T) => T.is_active)) == null
                                  ? void 0
                                  : Df.id) || "",
                              onValueChange: (T) => X(T),
                              disabled: tn,
                              children: [
                                f.jsx(Mb, {
                                  children: f.jsx(nO, {
                                    placeholder: "Select a model...",
                                  }),
                                }),
                                f.jsx(Bb, {
                                  children: Ir.map((T) =>
                                    f.jsxs(
                                      zb,
                                      {
                                        value: T.id,
                                        children: [
                                          T.name,
                                          " — ",
                                          f.jsx("span", {
                                            className:
                                              "text-muted-foreground font-mono text-xs",
                                            children: T.replicate_model_id,
                                          }),
                                        ],
                                      },
                                      T.id
                                    )
                                  ),
                                }),
                              ],
                            }),
                            f.jsx("div", {
                              className: "space-y-2",
                              children: Ir.map((T) =>
                                f.jsxs(
                                  "div",
                                  {
                                    className: `flex items-center justify-between p-3 rounded-lg border ${
                                      T.is_active
                                        ? "border-primary bg-primary/5"
                                        : "border-border"
                                    }`,
                                    children: [
                                      f.jsxs("div", {
                                        children: [
                                          f.jsx("span", {
                                            className: "font-medium text-sm",
                                            children: T.name,
                                          }),
                                          f.jsx("span", {
                                            className:
                                              "ml-2 text-xs text-muted-foreground font-mono",
                                            children: T.replicate_model_id,
                                          }),
                                          T.is_active &&
                                            f.jsx("span", {
                                              className:
                                                "ml-2 text-xs text-primary font-semibold",
                                              children: "● Active",
                                            }),
                                        ],
                                      }),
                                      f.jsx("button", {
                                        onClick: () => ve(T.id),
                                        className:
                                          "text-destructive hover:text-destructive/80",
                                        children: f.jsx(Xo, {
                                          className: "w-4 h-4",
                                        }),
                                      }),
                                    ],
                                  },
                                  T.id
                                )
                              ),
                            }),
                          ],
                        }),
                      f.jsxs("div", {
                        className: "border-t border-border pt-4 space-y-3",
                        children: [
                          f.jsx("p", {
                            className: "text-sm font-medium",
                            children: "Add New Model",
                          }),
                          f.jsxs("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: [
                              f.jsx(it, {
                                value: Qe,
                                onChange: (T) => Lr(T.target.value),
                                placeholder: "Display name (e.g. FLUX 2 Pro)",
                              }),
                              f.jsx(it, {
                                value: Uo,
                                onChange: (T) => pa(T.target.value),
                                placeholder:
                                  "Replicate ID (e.g. black-forest-labs/flux-2-pro)",
                              }),
                            ],
                          }),
                          f.jsxs("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: [
                              f.jsx(it, {
                                value: zn,
                                onChange: (T) => ma(T.target.value),
                                placeholder:
                                  "Image field name (e.g. input_images)",
                              }),
                              f.jsx(it, {
                                value: Fo,
                                onChange: (T) => Es(T.target.value),
                                placeholder: "Extra params JSON",
                                className: "font-mono text-xs",
                              }),
                            ],
                          }),
                          f.jsxs(lt, {
                            onClick: fe,
                            size: "sm",
                            children: [
                              f.jsx(rm, { className: "w-4 h-4 mr-1" }),
                              " Add Model",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, {
                      children: "Reference Images (Kimchi Dog)",
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          f.jsx(it, {
                            type: "file",
                            accept: "image/*",
                            onChange: ux,
                            disabled: C,
                          }),
                          C &&
                            f.jsx(on, {
                              className: "animate-spin text-primary",
                            }),
                        ],
                      }),
                      f.jsx("div", {
                        className: "grid grid-cols-2 md:grid-cols-3 gap-4",
                        children: g.map((T) =>
                          f.jsxs(
                            "div",
                            {
                              className:
                                "relative group rounded-lg overflow-hidden border border-border",
                              children: [
                                f.jsx("img", {
                                  src: Bc(T.storage_path),
                                  alt: T.file_name || "Reference",
                                  className: "w-full h-32 object-cover",
                                }),
                                f.jsx("button", {
                                  onClick: () => hx(T.id, T.storage_path),
                                  className:
                                    "absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity",
                                  children: f.jsx(Xo, { className: "w-4 h-4" }),
                                }),
                                f.jsx("p", {
                                  className:
                                    "text-xs text-muted-foreground p-2 truncate",
                                  children: T.file_name,
                                }),
                              ],
                            },
                            T.id
                          )
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, {
                      children: "PFP System Prompt (/pfpme)",
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx(fl, {
                        value: u,
                        onChange: (T) => d(T.target.value),
                        rows: 8,
                        placeholder:
                          "Enter the system prompt for PFP generation...",
                        className: "font-mono text-sm",
                      }),
                      f.jsxs(lt, {
                        onClick: mr,
                        disabled: L,
                        children: [
                          L
                            ? f.jsx(on, { className: "animate-spin mr-2" })
                            : null,
                          "Save PFP Prompt",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, { children: "PFP Reference Images" }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          f.jsx(it, {
                            type: "file",
                            accept: "image/*",
                            onChange: dx,
                            disabled: j,
                          }),
                          j &&
                            f.jsx(on, {
                              className: "animate-spin text-primary",
                            }),
                        ],
                      }),
                      f.jsx("div", {
                        className: "grid grid-cols-2 md:grid-cols-3 gap-4",
                        children: S.map((T) =>
                          f.jsxs(
                            "div",
                            {
                              className:
                                "relative group rounded-lg overflow-hidden border border-border",
                              children: [
                                f.jsx("img", {
                                  src: Bc(T.storage_path),
                                  alt: T.file_name || "PFP Reference",
                                  className: "w-full h-32 object-cover",
                                }),
                                f.jsx("button", {
                                  onClick: () => fx(T.id, T.storage_path),
                                  className:
                                    "absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity",
                                  children: f.jsx(Xo, { className: "w-4 h-4" }),
                                }),
                                f.jsx("p", {
                                  className:
                                    "text-xs text-muted-foreground p-2 truncate",
                                  children: T.file_name,
                                }),
                              ],
                            },
                            T.id
                          )
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, {
                      children: "Chibi System Prompt (/chibme)",
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx(fl, {
                        value: x,
                        onChange: (T) => m(T.target.value),
                        rows: 8,
                        placeholder:
                          "Enter the system prompt for chibi generation...",
                        className: "font-mono text-sm",
                      }),
                      f.jsxs(lt, {
                        onClick: cx,
                        disabled: R,
                        children: [
                          R
                            ? f.jsx(on, { className: "animate-spin mr-2" })
                            : null,
                          "Save Chibi Prompt",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, { children: "Chibi Reference Images" }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          f.jsx(it, {
                            type: "file",
                            accept: "image/*",
                            multiple: !0,
                            onChange: px,
                            disabled: $,
                          }),
                          $ &&
                            f.jsx(on, {
                              className: "animate-spin text-primary",
                            }),
                        ],
                      }),
                      f.jsx("div", {
                        className: "grid grid-cols-2 md:grid-cols-3 gap-4",
                        children: k.map((T) =>
                          f.jsxs(
                            "div",
                            {
                              className:
                                "relative group rounded-lg overflow-hidden border border-border",
                              children: [
                                f.jsx("img", {
                                  src: Bc(T.storage_path),
                                  alt: T.file_name || "Chibi Reference",
                                  className: "w-full h-32 object-cover",
                                }),
                                f.jsx("button", {
                                  onClick: () => mx(T.id, T.storage_path),
                                  className:
                                    "absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity",
                                  children: f.jsx(Xo, { className: "w-4 h-4" }),
                                }),
                                f.jsx("p", {
                                  className:
                                    "text-xs text-muted-foreground p-2 truncate",
                                  children: T.file_name,
                                }),
                              ],
                            },
                            T.id
                          )
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                className: "border-primary/30",
                children: [
                  f.jsx(Ct, {
                    children: f.jsxs(Tt, {
                      className: "flex items-center gap-2",
                      children: [
                        f.jsx(nm, { className: "w-5 h-5 text-primary" }),
                        "Test Image Generation",
                      ],
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children:
                          "Test the generation pipeline using the current system prompt and reference images. Select a model to test with.",
                      }),
                      Ir.length > 0 &&
                        f.jsx("div", {
                          className: "flex gap-2 flex-wrap",
                          children: Ir.map((T) =>
                            f.jsx(
                              lt,
                              {
                                size: "sm",
                                variant: ie === T.id ? "default" : "outline",
                                onClick: () => xe(T.id),
                                children: T.name,
                              },
                              T.id
                            )
                          ),
                        }),
                      f.jsx(it, {
                        value: W,
                        onChange: (T) => ee(T.target.value),
                        placeholder: "e.g. kimchi riding a rocket to the moon",
                        onKeyDown: (T) => T.key === "Enter" && !Q && If(),
                      }),
                      f.jsx(lt, {
                        onClick: If,
                        disabled: Q,
                        children: Q
                          ? f.jsxs(f.Fragment, {
                              children: [
                                f.jsx(on, { className: "animate-spin mr-2" }),
                                "Generating with ",
                                (($f = Ir.find((T) => T.id === ie)) == null
                                  ? void 0
                                  : $f.name) || "active model",
                                "... (~30s)",
                              ],
                            })
                          : f.jsxs(f.Fragment, {
                              children: [
                                f.jsx(nm, { className: "mr-2 w-4 h-4" }),
                                "Generate Test Image",
                              ],
                            }),
                      }),
                      le &&
                        f.jsx("div", {
                          className:
                            "p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive",
                          children: le,
                        }),
                      be &&
                        f.jsxs("div", {
                          className: "space-y-2",
                          children: [
                            f.jsx("img", {
                              src: be,
                              alt: W,
                              className:
                                "w-full max-w-md rounded-xl border border-border shadow-lg",
                            }),
                            f.jsxs("p", {
                              className: "text-xs text-muted-foreground",
                              children: ["Prompt: ", W],
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, {
                      children: "Allowed Telegram Channels",
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children:
                          "Bot only responds in these group chats (and to @toadoshi in DMs). Add the chat ID of your Telegram group.",
                      }),
                      f.jsxs("div", {
                        className: "flex gap-2",
                        children: [
                          f.jsx(it, {
                            value: st,
                            onChange: (T) => ur(T.target.value),
                            placeholder:
                              "Channel/Group ID (e.g. -1001234567890)",
                            className: "flex-1",
                          }),
                          f.jsx(it, {
                            value: Kt,
                            onChange: (T) => dr(T.target.value),
                            placeholder: "Name (optional)",
                            className: "w-40",
                          }),
                          f.jsx(lt, {
                            onClick: pr,
                            size: "icon",
                            children: f.jsx(rm, { className: "w-4 h-4" }),
                          }),
                        ],
                      }),
                      ae.length > 0 &&
                        f.jsx("div", {
                          className: "space-y-2",
                          children: ae.map((T) =>
                            f.jsxs(
                              "div",
                              {
                                className:
                                  "flex items-center justify-between p-3 rounded-lg border border-border",
                                children: [
                                  f.jsxs("div", {
                                    children: [
                                      f.jsx("span", {
                                        className: "font-mono text-sm",
                                        children: T.channel_id,
                                      }),
                                      T.channel_name &&
                                        f.jsxs("span", {
                                          className:
                                            "ml-2 text-sm text-muted-foreground",
                                          children: ["(", T.channel_name, ")"],
                                        }),
                                    ],
                                  }),
                                  f.jsx("button", {
                                    onClick: () => Dr(T.id),
                                    className:
                                      "text-destructive hover:text-destructive/80",
                                    children: f.jsx(Xo, {
                                      className: "w-4 h-4",
                                    }),
                                  }),
                                ],
                              },
                              T.id
                            )
                          ),
                        }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                className: "border-primary/30",
                children: [
                  f.jsx(Ct, {
                    children: f.jsxs(Tt, {
                      className: "flex items-center gap-2",
                      children: [
                        f.jsx(H1, { className: "w-5 h-5 text-primary" }),
                        "Wallet Tracker",
                      ],
                    }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children:
                          "Toggle automatic wallet polling. When enabled, the tracker checks for new incoming transfers every minute.",
                      }),
                      f.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          f.jsxs(lt, {
                            onClick: xt,
                            disabled: _s,
                            variant: qt ? "destructive" : "default",
                            children: [
                              _s
                                ? f.jsx(on, { className: "animate-spin mr-2" })
                                : null,
                              qt ? "Disable Polling" : "Enable Polling",
                            ],
                          }),
                          f.jsx("span", {
                            className: `text-sm font-medium ${
                              qt ? "text-green-500" : "text-muted-foreground"
                            }`,
                            children: qt ? "● Active" : "○ Inactive",
                          }),
                        ],
                      }),
                      f.jsx(lt, {
                        onClick: St,
                        disabled: _s,
                        variant: "outline",
                        size: "sm",
                        children: "Run Manual Poll",
                      }),
                    ],
                  }),
                ],
              }),
              f.jsxs(kt, {
                children: [
                  f.jsx(Ct, {
                    children: f.jsx(Tt, { children: "Telegram Webhook" }),
                  }),
                  f.jsxs(Rt, {
                    className: "space-y-4",
                    children: [
                      f.jsx(it, {
                        value: M,
                        onChange: (T) => G(T.target.value),
                        placeholder:
                          "https://your-project.supabase.co/functions/v1/telegram-bot",
                      }),
                      f.jsx(lt, {
                        onClick: yx,
                        variant: "secondary",
                        children: "Set Webhook",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        })
      : f.jsx("div", {
          className:
            "min-h-screen bg-background flex items-center justify-center p-4",
          children: f.jsxs(kt, {
            className: "w-full max-w-sm",
            children: [
              f.jsxs(Ct, {
                className: "text-center",
                children: [
                  f.jsx(G1, {
                    className: "w-10 h-10 text-primary mx-auto mb-2",
                  }),
                  f.jsx(Tt, { children: "Admin Access" }),
                ],
              }),
              f.jsxs(Rt, {
                className: "space-y-4",
                children: [
                  f.jsx(it, {
                    type: "password",
                    value: r,
                    onChange: (T) => {
                      n(T.target.value), o(!1);
                    },
                    onKeyDown: (T) => T.key === "Enter" && Lf(),
                    placeholder: "Enter password",
                    autoFocus: !0,
                  }),
                  s &&
                    f.jsx("p", {
                      className: "text-sm text-destructive",
                      children: "Incorrect password",
                    }),
                  f.jsx(lt, {
                    onClick: Lf,
                    className: "w-full",
                    children: "Unlock",
                  }),
                ],
              }),
            ],
          }),
        });
  };
function lh({ className: e, ...t }) {
  return f.jsx("div", {
    className: ge("animate-pulse rounded-md bg-muted", e),
    ...t,
  });
}
function lO(e, t = 400) {
  return e.includes("/storage/v1/object/public/")
    ? e.replace(
        "/storage/v1/object/public/",
        "/storage/v1/render/image/public/"
      ) + `?width=${t}&height=${t}&resize=cover&quality=60`
    : e;
}
const cO = ({ src: e, alt: t, className: r, onClick: n }) => {
    const [s, o] = v.useState(!1),
      [i, a] = v.useState(!1);
    return f.jsxs("div", {
      className: "relative w-full aspect-square bg-muted",
      children: [
        !s && !i && f.jsx(lh, { className: "w-full h-full" }),
        i
          ? f.jsx("div", {
              className:
                "absolute inset-0 flex items-center justify-center text-muted-foreground text-xs",
              children: "Failed to load",
            })
          : f.jsx("img", {
              src: e,
              alt: t,
              className: `${r} ${
                s ? "opacity-100" : "opacity-0"
              } transition-opacity duration-300`,
              loading: "lazy",
              decoding: "async",
              onLoad: () => o(!0),
              onError: () => a(!0),
              onClick: n,
            }),
      ],
    });
  },
  uO = () => {
    const { t: e } = Ss(),
      [t, r] = v.useState([]),
      [n, s] = v.useState(!0),
      [o, i] = v.useState(""),
      [a, l] = v.useState(null),
      [c, u] = v.useState("meme");
    v.useEffect(() => {
      d();
    }, []);
    const d = async () => {
        s(!0);
        const { data: y } = await re
          .from("generated_images")
          .select("id, prompt, public_url, created_at, category")
          .order("created_at", { ascending: !1 });
        y && r(y), s(!1);
      },
      p = t
        .filter((y) => (y.category || "meme") === c)
        .filter((y) => y.prompt.toLowerCase().includes(o.toLowerCase())),
      h = t.filter((y) => (y.category || "meme") === "meme").length,
      x = t.filter((y) => (y.category || "meme") === "pfp").length,
      m = t.filter((y) => (y.category || "meme") === "chibi").length;
    return f.jsxs("div", {
      className: "min-h-screen bg-background",
      children: [
        f.jsx(Rw, {}),
        f.jsx("main", {
          className: "pt-20 pb-12 px-4",
          children: f.jsxs("div", {
            className: "container mx-auto max-w-6xl",
            children: [
              f.jsx("h1", {
                className:
                  "text-4xl font-display text-primary text-center mb-2",
                children: e("galleryTitle"),
              }),
              f.jsx("p", {
                className: "text-center text-muted-foreground mb-6",
                children: e("gallerySubtitle"),
              }),
              f.jsxs("div", {
                className: "flex justify-center gap-2 mb-6",
                children: [
                  f.jsxs("button", {
                    onClick: () => u("meme"),
                    className: `px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                      c === "meme"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`,
                    children: ["🎨 Memes (", h, ")"],
                  }),
                  f.jsxs("button", {
                    onClick: () => u("pfp"),
                    className: `px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                      c === "pfp"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`,
                    children: ["🌸 PFPs (", x, ")"],
                  }),
                  f.jsxs("button", {
                    onClick: () => u("chibi"),
                    className: `px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                      c === "chibi"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`,
                    children: ["✨ Chibis (", m, ")"],
                  }),
                ],
              }),
              f.jsxs("div", {
                className: "relative max-w-md mx-auto mb-10",
                children: [
                  f.jsx(Q1, {
                    className:
                      "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4",
                  }),
                  f.jsx(it, {
                    value: o,
                    onChange: (y) => i(y.target.value),
                    placeholder: e("gallerySearchPlaceholder"),
                    className: "pl-10",
                  }),
                ],
              }),
              n
                ? f.jsx("div", {
                    className:
                      "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
                    children: Array.from({ length: 8 }).map((y, w) =>
                      f.jsxs(
                        "div",
                        {
                          className:
                            "rounded-xl overflow-hidden border border-border bg-card",
                          children: [
                            f.jsx(lh, { className: "w-full aspect-square" }),
                            f.jsx("div", {
                              className: "p-3",
                              children: f.jsx(lh, { className: "h-3 w-3/4" }),
                            }),
                          ],
                        },
                        w
                      )
                    ),
                  })
                : p.length === 0
                ? f.jsx("p", {
                    className: "text-center text-muted-foreground py-20",
                    children:
                      t.length === 0 ? e("galleryEmpty") : e("galleryNoMatch"),
                  })
                : f.jsx("div", {
                    className:
                      "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
                    children: p.map((y) =>
                      f.jsxs(
                        "button",
                        {
                          onClick: () => l(y),
                          className:
                            "group rounded-xl overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow text-left",
                          children: [
                            f.jsx(cO, {
                              src: lO(y.public_url),
                              alt: y.prompt,
                              className:
                                "w-full h-full object-cover cursor-pointer",
                            }),
                            f.jsx("div", {
                              className: "p-3",
                              children: f.jsx("p", {
                                className:
                                  "text-xs text-muted-foreground line-clamp-2",
                                children: y.prompt,
                              }),
                            }),
                          ],
                        },
                        y.id
                      )
                    ),
                  }),
            ],
          }),
        }),
        a &&
          f.jsx("div", {
            className:
              "fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4",
            onClick: () => l(null),
            children: f.jsxs("div", {
              className:
                "relative bg-card rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl",
              onClick: (y) => y.stopPropagation(),
              children: [
                f.jsx("button", {
                  onClick: () => l(null),
                  className:
                    "absolute top-3 right-3 z-10 text-primary-foreground bg-primary/80 hover:bg-primary rounded-full p-2",
                  children: f.jsx(x0, { className: "w-5 h-5" }),
                }),
                f.jsx("img", {
                  src: a.public_url,
                  alt: a.prompt,
                  className: "w-full max-h-[70vh] object-contain bg-muted",
                }),
                f.jsxs("div", {
                  className: "p-6 space-y-2",
                  children: [
                    f.jsx("p", {
                      className: "text-sm text-foreground",
                      children: a.prompt,
                    }),
                    f.jsx("p", {
                      className: "text-xs text-muted-foreground",
                      children: new Date(a.created_at).toLocaleString(),
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  },
  dO = "/assets/doge-sprite-l33iYgUq.png",
  hO = "/assets/pipe-green--eE6bARP.png",
  fO = "/assets/pipe-blue-DESUhxLJ.png",
  pO = "/assets/game-bg-C53enH0f.jpeg",
  mO = "/assets/doge-sprite-l33iYgUq.png",
  yg = {
    doge: Object.assign(new Image(), { src: dO }),
    pipeTop: Object.assign(new Image(), { src: fO }),
    pipeBottom: Object.assign(new Image(), { src: hO }),
    bg: Object.assign(new Image(), { src: pO }),
    hero: Object.assign(new Image(), { src: mO }),
  },
  gO = 0.45,
  wg = -7,
  vO = 2.5,
  yO = 110,
  bg = 110,
  wO = 160,
  Kn = 52,
  ot = 36,
  bO = 0.5,
  xO = ({ onGameOver: e, onScoreChange: t, gameState: r, onStart: n }) => {
    const s = v.useRef(null),
      o = v.useRef(null),
      [i, a] = v.useState({ width: 320, height: 480 }),
      [l, c] = v.useState(!1),
      u = v.useRef({
        dogeY: 0,
        dogeVelocity: 0,
        pipes: [],
        frameCount: 0,
        score: 0,
        dogeRotation: 0,
      }),
      d = v.useRef(0),
      p = v.useRef(yg),
      h = v.useRef(0);
    v.useEffect(() => {
      const m = () => {
        const y = o.current;
        if (!y) return;
        const w = y.clientWidth;
        if (w === 0) return;
        const g = window.innerHeight - 100,
          b = Math.round(g * (320 / 480)),
          S = Math.min(w, b),
          _ = Math.round(S * (480 / 320));
        a({ width: S, height: _ });
      };
      return (
        requestAnimationFrame(m),
        window.addEventListener("resize", m),
        () => window.removeEventListener("resize", m)
      );
    }, []),
      v.useEffect(() => {
        const m = Object.values(yg),
          y = () =>
            m.every((g) => g.complete && g.naturalWidth > 0) ? (c(!0), !0) : !1;
        if (y()) return;
        const w = () => {
          y();
        };
        return (
          m.forEach((g) => g.addEventListener("load", w)),
          () => {
            m.forEach((g) => g.removeEventListener("load", w));
          }
        );
      }, []);
    const x = v.useCallback(() => {
      if (r === "menu") {
        n();
        return;
      }
      r === "playing" && (u.current.dogeVelocity = wg);
    }, [r, n]);
    return (
      v.useEffect(() => {
        const m = (y) => {
          (y.code === "Space" || y.code === "ArrowUp") &&
            (y.preventDefault(), x());
        };
        return (
          window.addEventListener("keydown", m),
          () => window.removeEventListener("keydown", m)
        );
      }, [x]),
      v.useEffect(() => {
        if (r === "playing") {
          const m = s.current;
          if (!m) return;
          (u.current = {
            dogeY: m.height / 2 - ot / 2,
            dogeVelocity: wg,
            pipes: [],
            frameCount: 0,
            score: 0,
            dogeRotation: 0,
          }),
            t(0);
        }
      }, [r, t]),
      v.useEffect(() => {
        const m = s.current;
        if (!m) return;
        const y = m.getContext("2d"),
          w = m.width,
          g = m.height,
          b = g,
          S = () => {
            const _ = u.current,
              k = p.current;
            if (
              (y.clearRect(0, 0, w, g),
              k.bg && k.bg.complete && k.bg.naturalWidth > 0)
            ) {
              const E = k.bg.naturalWidth / k.bg.naturalHeight,
                C = Math.ceil(g * E);
              r === "playing" && (h.current = (h.current + bO) % C);
              const N = -h.current;
              for (let j = N; j < w; j += C) y.drawImage(k.bg, j, 0, C, g);
            } else {
              const E = y.createLinearGradient(0, 0, 0, g);
              E.addColorStop(0, "#87CEEB"),
                E.addColorStop(1, "#E0F0FF"),
                (y.fillStyle = E),
                y.fillRect(0, 0, w, g);
            }
            if (r === "playing") {
              if (
                ((_.dogeVelocity += gO),
                (_.dogeY += _.dogeVelocity),
                (_.dogeRotation = Math.min(
                  Math.max(_.dogeVelocity * 3, -30),
                  70
                )),
                _.frameCount++,
                _.frameCount % yO === 0)
              ) {
                const E = bg + Math.random() * (wO - bg),
                  C = E / 2 + 40,
                  N = b - E / 2 - 40,
                  j = C + Math.random() * (N - C);
                _.pipes.push({ x: w, gapY: j, gapSize: E, scored: !1 });
              }
              for (let E = _.pipes.length - 1; E >= 0; E--) {
                if (((_.pipes[E].x -= vO), _.pipes[E].x + Kn < 0)) {
                  _.pipes.splice(E, 1);
                  continue;
                }
                const C = 60 + ot;
                !_.pipes[E].scored &&
                  _.pipes[E].x + Kn < C &&
                  ((_.pipes[E].scored = !0), _.score++, t(_.score));
                const N = 60 + ot * 0.1,
                  j = _.dogeY,
                  B = _.dogeY + ot,
                  $ = _.pipes[E].x,
                  K = _.pipes[E].x + Kn,
                  I = _.pipes[E].gapY - _.pipes[E].gapSize / 2,
                  z = _.pipes[E].gapY + _.pipes[E].gapSize / 2;
                if (60 + ot * 0.9 > $ && N < K && (j < I || B > z)) {
                  e(_.score);
                  return;
                }
              }
              if (_.dogeY < 0 || _.dogeY + ot > b) {
                e(_.score);
                return;
              }
            }
            for (const E of _.pipes) {
              const C = E.gapY - E.gapSize / 2,
                N = E.gapY + E.gapSize / 2;
              k.pipeTop
                ? y.drawImage(k.pipeTop, E.x, 0, Kn, C)
                : ((y.fillStyle = "#4488CC"), y.fillRect(E.x, 0, Kn, C));
              const j = b - N;
              k.pipeBottom
                ? y.drawImage(k.pipeBottom, E.x, N, Kn, j)
                : ((y.fillStyle = "#44AA44"), y.fillRect(E.x, N, Kn, j));
            }
            if (
              (r !== "menu" &&
                (k.doge
                  ? (y.save(),
                    y.translate(60 + ot / 2, _.dogeY + ot / 2),
                    y.rotate((_.dogeRotation * Math.PI) / 180),
                    y.drawImage(k.doge, -ot / 2, -ot / 2, ot, ot),
                    y.restore())
                  : ((y.fillStyle = "#D4A017"),
                    y.fillRect(60, _.dogeY, ot, ot))),
              r === "menu")
            ) {
              const E = Date.now() / 500;
              if (
                ((_.dogeY = g / 2 - ot / 2 + Math.sin(E) * 15),
                (y.fillStyle = "rgba(0,0,0,0.35)"),
                y.fillRect(0, 0, w, g),
                k.hero)
              ) {
                const C = w * 0.45,
                  N = (w - C) / 2,
                  j = g * 0.25,
                  B = Math.sin(E) * 6;
                y.drawImage(k.hero, N, j + B, C, C);
              }
              (y.fillStyle = "#FFFFFF"),
                (y.font = "bold 28px 'Fredoka One', cursive"),
                (y.textAlign = "center"),
                (y.shadowColor = "rgba(0,0,0,0.6)"),
                (y.shadowBlur = 8),
                y.fillText("Happy Doge", w / 2, g * 0.62),
                (y.font = "16px 'Nunito', sans-serif"),
                (y.shadowBlur = 4),
                y.fillText(
                  "Tap or press Space to start!",
                  w / 2,
                  g * 0.62 + 35
                ),
                (y.shadowBlur = 0);
            }
            d.current = requestAnimationFrame(S);
          };
        return (
          (d.current = requestAnimationFrame(S)),
          () => cancelAnimationFrame(d.current)
        );
      }, [r, e, t]),
      f.jsxs("div", {
        ref: o,
        className: "relative w-full",
        children: [
          !l &&
            f.jsx("div", {
              className:
                "absolute inset-0 flex items-center justify-center bg-muted rounded-xl z-10",
              children: f.jsx("span", {
                className: "font-display text-primary animate-pulse",
                children: "Loading...",
              }),
            }),
          f.jsx("canvas", {
            ref: s,
            width: i.width,
            height: i.height,
            className:
              "rounded-xl border-4 border-primary shadow-lg cursor-pointer touch-none",
            onPointerDown: (m) => {
              m.preventDefault(), x();
            },
          }),
        ],
      })
    );
  };
var $u = "rovingFocusGroup.onEntryFocus",
  SO = { bubbles: !1, cancelable: !0 },
  fa = "RovingFocusGroup",
  [ch, Hb, _O] = of(fa),
  [EO, Wb] = xs(fa, [_O]),
  [kO, CO] = EO(fa),
  Vb = v.forwardRef((e, t) =>
    f.jsx(ch.Provider, {
      scope: e.__scopeRovingFocusGroup,
      children: f.jsx(ch.Slot, {
        scope: e.__scopeRovingFocusGroup,
        children: f.jsx(TO, { ...e, ref: t }),
      }),
    })
  );
Vb.displayName = fa;
var TO = v.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: r,
        orientation: n,
        loop: s = !1,
        dir: o,
        currentTabStopId: i,
        defaultCurrentTabStopId: a,
        onCurrentTabStopIdChange: l,
        onEntryFocus: c,
        preventScrollOnEntryFocus: u = !1,
        ...d
      } = e,
      p = v.useRef(null),
      h = Ne(t, p),
      x = Af(o),
      [m, y] = zi({ prop: i, defaultProp: a ?? null, onChange: l, caller: fa }),
      [w, g] = v.useState(!1),
      b = Vt(c),
      S = Hb(r),
      _ = v.useRef(!1),
      [k, E] = v.useState(0);
    return (
      v.useEffect(() => {
        const C = p.current;
        if (C)
          return C.addEventListener($u, b), () => C.removeEventListener($u, b);
      }, [b]),
      f.jsx(kO, {
        scope: r,
        orientation: n,
        dir: x,
        loop: s,
        currentTabStopId: m,
        onItemFocus: v.useCallback((C) => y(C), [y]),
        onItemShiftTab: v.useCallback(() => g(!0), []),
        onFocusableItemAdd: v.useCallback(() => E((C) => C + 1), []),
        onFocusableItemRemove: v.useCallback(() => E((C) => C - 1), []),
        children: f.jsx(ue.div, {
          tabIndex: w || k === 0 ? -1 : 0,
          "data-orientation": n,
          ...d,
          ref: h,
          style: { outline: "none", ...e.style },
          onMouseDown: Z(e.onMouseDown, () => {
            _.current = !0;
          }),
          onFocus: Z(e.onFocus, (C) => {
            const N = !_.current;
            if (C.target === C.currentTarget && N && !w) {
              const j = new CustomEvent($u, SO);
              if ((C.currentTarget.dispatchEvent(j), !j.defaultPrevented)) {
                const B = S().filter((L) => L.focusable),
                  $ = B.find((L) => L.active),
                  K = B.find((L) => L.id === m),
                  z = [$, K, ...B].filter(Boolean).map((L) => L.ref.current);
                Gb(z, u);
              }
            }
            _.current = !1;
          }),
          onBlur: Z(e.onBlur, () => g(!1)),
        }),
      })
    );
  }),
  Kb = "RovingFocusGroupItem",
  qb = v.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: r,
        focusable: n = !0,
        active: s = !1,
        tabStopId: o,
        children: i,
        ...a
      } = e,
      l = ua(),
      c = o || l,
      u = CO(Kb, r),
      d = u.currentTabStopId === c,
      p = Hb(r),
      {
        onFocusableItemAdd: h,
        onFocusableItemRemove: x,
        currentTabStopId: m,
      } = u;
    return (
      v.useEffect(() => {
        if (n) return h(), () => x();
      }, [n, h, x]),
      f.jsx(ch.ItemSlot, {
        scope: r,
        id: c,
        focusable: n,
        active: s,
        children: f.jsx(ue.span, {
          tabIndex: d ? 0 : -1,
          "data-orientation": u.orientation,
          ...a,
          ref: t,
          onMouseDown: Z(e.onMouseDown, (y) => {
            n ? u.onItemFocus(c) : y.preventDefault();
          }),
          onFocus: Z(e.onFocus, () => u.onItemFocus(c)),
          onKeyDown: Z(e.onKeyDown, (y) => {
            if (y.key === "Tab" && y.shiftKey) {
              u.onItemShiftTab();
              return;
            }
            if (y.target !== y.currentTarget) return;
            const w = NO(y, u.orientation, u.dir);
            if (w !== void 0) {
              if (y.metaKey || y.ctrlKey || y.altKey || y.shiftKey) return;
              y.preventDefault();
              let b = p()
                .filter((S) => S.focusable)
                .map((S) => S.ref.current);
              if (w === "last") b.reverse();
              else if (w === "prev" || w === "next") {
                w === "prev" && b.reverse();
                const S = b.indexOf(y.currentTarget);
                b = u.loop ? AO(b, S + 1) : b.slice(S + 1);
              }
              setTimeout(() => Gb(b));
            }
          }),
          children:
            typeof i == "function"
              ? i({ isCurrentTabStop: d, hasTabStop: m != null })
              : i,
        }),
      })
    );
  });
qb.displayName = Kb;
var RO = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last",
};
function PO(e, t) {
  return t !== "rtl"
    ? e
    : e === "ArrowLeft"
    ? "ArrowRight"
    : e === "ArrowRight"
    ? "ArrowLeft"
    : e;
}
function NO(e, t, r) {
  const n = PO(e.key, r);
  if (
    !(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(n)) &&
    !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(n))
  )
    return RO[n];
}
function Gb(e, t = !1) {
  const r = document.activeElement;
  for (const n of e)
    if (
      n === r ||
      (n.focus({ preventScroll: t }), document.activeElement !== r)
    )
      return;
}
function AO(e, t) {
  return e.map((r, n) => e[(t + n) % e.length]);
}
var jO = Vb,
  OO = qb,
  Mc = "Tabs",
  [IO, qO] = xs(Mc, [Wb]),
  Jb = Wb(),
  [LO, Of] = IO(Mc),
  Qb = v.forwardRef((e, t) => {
    const {
        __scopeTabs: r,
        value: n,
        onValueChange: s,
        defaultValue: o,
        orientation: i = "horizontal",
        dir: a,
        activationMode: l = "automatic",
        ...c
      } = e,
      u = Af(a),
      [d, p] = zi({ prop: n, onChange: s, defaultProp: o ?? "", caller: Mc });
    return f.jsx(LO, {
      scope: r,
      baseId: ua(),
      value: d,
      onValueChange: p,
      orientation: i,
      dir: u,
      activationMode: l,
      children: f.jsx(ue.div, { dir: u, "data-orientation": i, ...c, ref: t }),
    });
  });
Qb.displayName = Mc;
var Yb = "TabsList",
  Xb = v.forwardRef((e, t) => {
    const { __scopeTabs: r, loop: n = !0, ...s } = e,
      o = Of(Yb, r),
      i = Jb(r);
    return f.jsx(jO, {
      asChild: !0,
      ...i,
      orientation: o.orientation,
      dir: o.dir,
      loop: n,
      children: f.jsx(ue.div, {
        role: "tablist",
        "aria-orientation": o.orientation,
        ...s,
        ref: t,
      }),
    });
  });
Xb.displayName = Yb;
var Zb = "TabsTrigger",
  ex = v.forwardRef((e, t) => {
    const { __scopeTabs: r, value: n, disabled: s = !1, ...o } = e,
      i = Of(Zb, r),
      a = Jb(r),
      l = nx(i.baseId, n),
      c = sx(i.baseId, n),
      u = n === i.value;
    return f.jsx(OO, {
      asChild: !0,
      ...a,
      focusable: !s,
      active: u,
      children: f.jsx(ue.button, {
        type: "button",
        role: "tab",
        "aria-selected": u,
        "aria-controls": c,
        "data-state": u ? "active" : "inactive",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        id: l,
        ...o,
        ref: t,
        onMouseDown: Z(e.onMouseDown, (d) => {
          !s && d.button === 0 && d.ctrlKey === !1
            ? i.onValueChange(n)
            : d.preventDefault();
        }),
        onKeyDown: Z(e.onKeyDown, (d) => {
          [" ", "Enter"].includes(d.key) && i.onValueChange(n);
        }),
        onFocus: Z(e.onFocus, () => {
          const d = i.activationMode !== "manual";
          !u && !s && d && i.onValueChange(n);
        }),
      }),
    });
  });
ex.displayName = Zb;
var tx = "TabsContent",
  rx = v.forwardRef((e, t) => {
    const { __scopeTabs: r, value: n, forceMount: s, children: o, ...i } = e,
      a = Of(tx, r),
      l = nx(a.baseId, n),
      c = sx(a.baseId, n),
      u = n === a.value,
      d = v.useRef(u);
    return (
      v.useEffect(() => {
        const p = requestAnimationFrame(() => (d.current = !1));
        return () => cancelAnimationFrame(p);
      }, []),
      f.jsx(gc, {
        present: s || u,
        children: ({ present: p }) =>
          f.jsx(ue.div, {
            "data-state": u ? "active" : "inactive",
            "data-orientation": a.orientation,
            role: "tabpanel",
            "aria-labelledby": l,
            hidden: !p,
            id: c,
            tabIndex: 0,
            ...i,
            ref: t,
            style: { ...e.style, animationDuration: d.current ? "0s" : void 0 },
            children: p && o,
          }),
      })
    );
  });
rx.displayName = tx;
function nx(e, t) {
  return `${e}-trigger-${t}`;
}
function sx(e, t) {
  return `${e}-content-${t}`;
}
var DO = Qb,
  ox = Xb,
  ix = ex,
  ax = rx;
const $O = DO,
  lx = v.forwardRef(({ className: e, ...t }, r) =>
    f.jsx(ox, {
      ref: r,
      className: ge(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        e
      ),
      ...t,
    })
  );
lx.displayName = ox.displayName;
const gl = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(ix, {
    ref: r,
    className: ge(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      e
    ),
    ...t,
  })
);
gl.displayName = ix.displayName;
const vl = v.forwardRef(({ className: e, ...t }, r) =>
  f.jsx(ax, {
    ref: r,
    className: ge(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      e
    ),
    ...t,
  })
);
vl.displayName = ax.displayName;
const MO = () => {
    const [e, t] = v.useState("menu"),
      [r, n] = v.useState(0),
      [s, o] = v.useState(0),
      [i, a] = v.useState(
        () => localStorage.getItem("happy_doge_username") || ""
      ),
      [l, c] = v.useState(!1),
      [u, d] = v.useState(!1),
      [p, h] = v.useState(null),
      [x, m] = v.useState(null),
      [y, w] = v.useState([]),
      [g, b] = v.useState([]),
      [S, _] = v.useState([]),
      k = XT(),
      { t: E, language: C } = Ss(),
      N = v.useCallback(async () => {
        const z = new Date(),
          L = new Date(z);
        L.setUTCHours(0, 0, 0, 0);
        const U = new Date(z),
          R = U.getUTCDay(),
          P = R === 0 ? 6 : R - 1;
        U.setUTCDate(U.getUTCDate() - P), U.setUTCHours(0, 0, 0, 0);
        const [M, G, W] = await Promise.all([
          re
            .from("game_scores")
            .select("*")
            .gte("created_at", L.toISOString())
            .order("score", { ascending: !1 })
            .limit(10),
          re
            .from("game_scores")
            .select("*")
            .gte("created_at", U.toISOString())
            .order("score", { ascending: !1 })
            .limit(10),
          re
            .from("game_scores")
            .select("*")
            .order("score", { ascending: !1 })
            .limit(10),
        ]);
        M.data && w(M.data), G.data && b(G.data), W.data && _(W.data);
      }, []);
    v.useEffect(() => {
      N();
    }, [N]);
    const j = v.useCallback((z) => {
        o(z), t("gameover"), d(!1);
        const L = localStorage.getItem("happy_doge_daily_best"),
          U = localStorage.getItem("happy_doge_daily_date"),
          R = new Date().toISOString().slice(0, 10),
          P = U === R && L ? parseInt(L, 10) : -1;
        h(P);
      }, []),
      B = v.useCallback(async () => {
        t("playing"), n(0);
        try {
          const L = await fetch(
            "https://xamawvtqkvikbtpdrypr.supabase.co/functions/v1/game-session",
            { method: "POST", headers: { "Content-Type": "application/json" } }
          );
          if (L.ok) {
            const U = await L.json();
            m(U.token);
          }
        } catch {}
      }, []),
      $ = p === null || p === -1 || s > p,
      K = async () => {
        const z = i.trim().replace(/^@/, "");
        if (!z || z.length < 2 || z.length > 32) {
          ii({
            title:
              C === "zh"
                ? "请输入有效的用户名"
                : "Please enter a valid username",
            variant: "destructive",
          });
          return;
        }
        c(!0);
        try {
          const U = await fetch(
            "https://xamawvtqkvikbtpdrypr.supabase.co/functions/v1/submit-score",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                telegram_username: z,
                score: s,
                game_token: x,
              }),
            }
          );
          if (U.status === 409) {
            const P = await U.json();
            ii({
              title:
                C === "zh"
                  ? "未超过今日最高分"
                  : "Didn't beat your daily best!",
              variant: "destructive",
            }),
              h(P.dailyBest ?? s);
            return;
          }
          if (!U.ok) throw new Error("Failed");
          localStorage.setItem("happy_doge_username", z);
          const R = new Date().toISOString().slice(0, 10);
          localStorage.setItem("happy_doge_daily_best", String(s)),
            localStorage.setItem("happy_doge_daily_date", R),
            h(s),
            d(!0),
            ii({ title: C === "zh" ? "分数已提交！" : "Score submitted!" }),
            N();
        } catch {
          ii({
            title:
              C === "zh" ? "提交失败，请重试" : "Failed to submit. Try again.",
            variant: "destructive",
          });
        } finally {
          c(!1);
        }
      },
      I = (z) =>
        f.jsx("div", {
          className: "space-y-1",
          children:
            z.length === 0
              ? f.jsx("p", {
                  className: "text-center text-muted-foreground text-sm py-4",
                  children: C === "zh" ? "暂无记录" : "No scores yet",
                })
              : z.map((L, U) =>
                  f.jsxs(
                    "div",
                    {
                      className:
                        "flex items-center justify-between px-3 py-2 rounded-lg bg-secondary/50",
                      children: [
                        f.jsxs("div", {
                          className: "flex items-center gap-2",
                          children: [
                            f.jsx("span", {
                              className: "font-display text-lg w-7 text-center",
                              children:
                                U === 0
                                  ? "🥇"
                                  : U === 1
                                  ? "🥈"
                                  : U === 2
                                  ? "🥉"
                                  : `${U + 1}`,
                            }),
                            f.jsxs("span", {
                              className: "font-semibold text-sm",
                              children: ["@", L.telegram_username],
                            }),
                          ],
                        }),
                        f.jsx("span", {
                          className: "font-display text-primary",
                          children: L.score,
                        }),
                      ],
                    },
                    L.id
                  )
                ),
        });
    return f.jsxs("div", {
      className: "min-h-screen bg-background flex flex-col items-center",
      children: [
        f.jsxs("div", {
          className: "w-full max-w-lg px-4 pt-2 flex items-center gap-3",
          children: [
            f.jsx(lt, {
              variant: "ghost",
              size: "icon",
              onClick: () => k("/"),
              children: f.jsx(W1, { className: "h-5 w-5" }),
            }),
            f.jsx("h1", {
              className: "font-display text-2xl text-primary",
              children: "🐕 Happy Doge",
            }),
          ],
        }),
        f.jsxs("div", {
          className: "relative mt-2 w-full max-w-lg px-4 flex justify-center",
          children: [
            f.jsx(xO, {
              gameState: e,
              onGameOver: j,
              onScoreChange: n,
              onStart: B,
            }),
            e === "playing" &&
              f.jsx("div", {
                className:
                  "absolute top-4 left-1/2 -translate-x-1/2 font-display text-4xl text-primary-foreground drop-shadow-lg",
                style: { textShadow: "2px 2px 4px rgba(0,0,0,0.5)" },
                children: r,
              }),
            e === "gameover" &&
              f.jsxs("div", {
                className:
                  "absolute inset-0 bg-foreground/60 rounded-xl flex flex-col items-center justify-center p-6",
                children: [
                  f.jsx("h2", {
                    className:
                      "font-display text-3xl text-primary-foreground mb-2",
                    children: C === "zh" ? "游戏结束" : "Game Over",
                  }),
                  f.jsx("p", {
                    className: "font-display text-5xl text-primary mb-4",
                    children: s,
                  }),
                  u
                    ? f.jsx("p", {
                        className: "text-primary-foreground text-sm",
                        children: C === "zh" ? "✅ 已保存！" : "✅ Saved!",
                      })
                    : $
                    ? f.jsxs("div", {
                        className: "w-full space-y-3",
                        children: [
                          f.jsx(it, {
                            placeholder:
                              C === "zh"
                                ? "输入 Telegram 用户名"
                                : "Telegram username",
                            value: i,
                            onChange: (z) => a(z.target.value),
                            maxLength: 33,
                            className:
                              "bg-background text-foreground text-center",
                          }),
                          f.jsx(lt, {
                            className: "w-full",
                            onClick: K,
                            disabled: l,
                            children: l
                              ? C === "zh"
                                ? "提交中..."
                                : "Submitting..."
                              : C === "zh"
                              ? "提交分数"
                              : "Submit Score",
                          }),
                        ],
                      })
                    : f.jsx("p", {
                        className: "text-primary-foreground/80 text-sm",
                        children:
                          C === "zh"
                            ? `今日最高: ${p} — 超过它才能提交！`
                            : `Daily best: ${p} — beat it to submit!`,
                      }),
                  f.jsx(lt, {
                    variant: "secondary",
                    className: "mt-3 w-full",
                    onClick: () => t("menu"),
                    children: C === "zh" ? "再玩一次" : "Play Again",
                  }),
                ],
              }),
          ],
        }),
        f.jsxs("div", {
          className: "w-full max-w-lg px-4 py-6",
          children: [
            f.jsxs("h2", {
              className:
                "font-display text-xl text-foreground mb-3 flex items-center gap-2",
              children: [
                f.jsx(sm, { className: "h-5 w-5 text-primary" }),
                C === "zh" ? "排行榜" : "Leaderboard",
              ],
            }),
            f.jsxs($O, {
              defaultValue: "daily",
              className: "w-full",
              children: [
                f.jsxs(lx, {
                  className: "w-full",
                  children: [
                    f.jsxs(gl, {
                      value: "daily",
                      className: "flex-1 gap-1",
                      children: [
                        f.jsx(Y1, { className: "h-3 w-3" }),
                        C === "zh" ? "今日" : "Today",
                      ],
                    }),
                    f.jsxs(gl, {
                      value: "weekly",
                      className: "flex-1 gap-1",
                      children: [
                        f.jsx(J1, { className: "h-3 w-3" }),
                        C === "zh" ? "本周" : "Week",
                      ],
                    }),
                    f.jsxs(gl, {
                      value: "alltime",
                      className: "flex-1 gap-1",
                      children: [
                        f.jsx(sm, { className: "h-3 w-3" }),
                        C === "zh" ? "全部" : "All Time",
                      ],
                    }),
                  ],
                }),
                f.jsx(vl, { value: "daily", children: I(y) }),
                f.jsx(vl, { value: "weekly", children: I(g) }),
                f.jsx(vl, { value: "alltime", children: I(S) }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  UO = new xT(),
  FO = () =>
    f.jsx(_T, {
      client: UO,
      children: f.jsx(bR, {
        children: f.jsxs(YC, {
          children: [
            f.jsx(OE, {}),
            f.jsx(dk, {}),
            f.jsx(vR, {
              children: f.jsxs(pR, {
                children: [
                  f.jsx($s, { path: "/", element: f.jsx(OR, {}) }),
                  f.jsx($s, { path: "/gallery", element: f.jsx(uO, {}) }),
                  f.jsx($s, { path: "/game", element: f.jsx(MO, {}) }),
                  f.jsx($s, {
                    path: "/admin/bot-config",
                    element: f.jsx(aO, {}),
                  }),
                  f.jsx($s, { path: "*", element: f.jsx(IR, {}) }),
                ],
              }),
            }),
          ],
        }),
      }),
    });
Hy(document.getElementById("root")).render(f.jsx(FO, {}));
