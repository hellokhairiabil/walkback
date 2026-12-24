/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ var Gl = 0,
  po = 1,
  kl = 2;
var Ii = 1,
  Vl = 2,
  Pi = 3,
  Hn = 0,
  Ce = 1,
  sn = 2,
  jn = 0,
  Li = 1,
  kr = 2,
  mo = 3,
  go = 4,
  Hl = 5;
var ti = 100,
  Wl = 101,
  Xl = 102,
  ql = 103,
  Yl = 104,
  Zl = 200,
  Jl = 201,
  $l = 202,
  Kl = 203,
  _o = 204,
  xo = 205,
  Ql = 206,
  jl = 207,
  tc = 208,
  ec = 209,
  nc = 210,
  ic = 211,
  sc = 212,
  rc = 213,
  ac = 214,
  $s = 0,
  Ks = 1,
  Qs = 2,
  yi = 3,
  js = 4,
  tr = 5,
  er = 6,
  nr = 7,
  vo = 0,
  oc = 1,
  lc = 2,
  fn = 0,
  yo = 1,
  Mo = 2,
  So = 3,
  Vr = 4,
  bo = 5,
  To = 6,
  Ao = 7;
var Eo = 300,
  ei = 301,
  Di = 302,
  Hr = 303,
  Wr = 304,
  Xi = 1e3,
  cn = 1001,
  ir = 1002,
  xe = 1003,
  cc = 1004;
var hs = 1005;
var Ee = 1006,
  Xr = 1007;
var pn = 1008;
var Ue = 1009,
  wo = 1010,
  Ro = 1011,
  Ni = 1012,
  qr = 1013,
  rn = 1014,
  Ze = 1015,
  an = 1016,
  Yr = 1017,
  Zr = 1018,
  ni = 1020,
  Co = 35902,
  Io = 35899,
  Po = 1021,
  Lo = 1022,
  Je = 1023,
  Tn = 1026,
  Rn = 1027,
  Jr = 1028,
  $r = 1029,
  Wn = 1030,
  Kr = 1031;
var Qr = 1033,
  us = 33776,
  ds = 33777,
  fs = 33778,
  ps = 33779,
  jr = 35840,
  ta = 35841,
  ea = 35842,
  na = 35843,
  ia = 36196,
  sa = 37492,
  ra = 37496,
  aa = 37488,
  oa = 37489,
  ms = 37490,
  la = 37491,
  ca = 37808,
  ha = 37809,
  ua = 37810,
  da = 37811,
  fa = 37812,
  pa = 37813,
  ma = 37814,
  ga = 37815,
  _a = 37816,
  xa = 37817,
  va = 37818,
  ya = 37819,
  Ma = 37820,
  Sa = 37821,
  ba = 36492,
  Ta = 36494,
  Aa = 36495,
  Ea = 36283,
  wa = 36284,
  gs = 36285,
  Ra = 36286;
var qi = 2300,
  sr = 2301,
  Ys = 2302,
  ro = 2303,
  ao = 2400,
  oo = 2401,
  lo = 2402;
var hc = 3200;
var Ca = 0,
  uc = 1,
  Cn = '',
  De = 'srgb',
  Yi = 'srgb-linear',
  Zi = 'linear',
  Yt = 'srgb';
var Zs = 7680;
var dc = 519,
  fc = 512,
  pc = 513,
  mc = 514,
  Do = 515,
  gc = 516,
  _c = 517,
  No = 518,
  Uo = 519,
  xc = 35044;
var Fo = '300 es',
  qe = 2e3,
  Mi = 2001;
function hh(i) {
  for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
  return !1;
}
function uh(i) {
  return ArrayBuffer.isView(i) && !(i instanceof DataView);
}
function Si(i) {
  return document.createElementNS('http://www.w3.org/1999/xhtml', i);
}
function vc() {
  let i = Si('canvas');
  return ((i.style.display = 'block'), i);
}
var dl = {},
  bi = null;
function Oo(...i) {
  let t = 'THREE.' + i.shift();
  bi ? bi('log', t, ...i) : console.log(t, ...i);
}
function yc(i) {
  let t = i[0];
  if (typeof t == 'string' && t.startsWith('TSL:')) {
    let e = i[1];
    e && e.isStackTrace
      ? (i[0] += ' ' + e.getLocation())
      : (i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.');
  }
  return i;
}
function Rt(...i) {
  i = yc(i);
  let t = 'THREE.' + i.shift();
  if (bi) bi('warn', t, ...i);
  else {
    let e = i[0];
    e && e.isStackTrace ? console.warn(e.getError(t)) : console.warn(t, ...i);
  }
}
function Ct(...i) {
  i = yc(i);
  let t = 'THREE.' + i.shift();
  if (bi) bi('error', t, ...i);
  else {
    let e = i[0];
    e && e.isStackTrace ? console.error(e.getError(t)) : console.error(t, ...i);
  }
}
function Wi(...i) {
  let t = i.join(' ');
  t in dl || ((dl[t] = !0), Rt(...i));
}
function Mc(i, t, e) {
  return new Promise(function (n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
var Sc = { [$s]: $s, [Qs]: er, [js]: js, [yi]: tr, [Ks]: Ks, [er]: Qs, [nr]: nr, [tr]: yi },
  hn = class {
    addEventListener(t, e) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      (n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e));
    }
    hasEventListener(t, e) {
      let n = this._listeners;
      return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1;
    }
    removeEventListener(t, e) {
      let n = this._listeners;
      if (n === void 0) return;
      let s = n[t];
      if (s !== void 0) {
        let r = s.indexOf(e);
        r !== -1 && s.splice(r, 1);
      }
    }
    dispatchEvent(t) {
      let e = this._listeners;
      if (e === void 0) return;
      let n = e[t.type];
      if (n !== void 0) {
        t.target = this;
        let s = n.slice(0);
        for (let r = 0, a = s.length; r < a; r++) s[r].call(this, t);
        t.target = null;
      }
    }
  },
  Te = [
    '00',
    '01',
    '02',
    '03',
    '04',
    '05',
    '06',
    '07',
    '08',
    '09',
    '0a',
    '0b',
    '0c',
    '0d',
    '0e',
    '0f',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '1a',
    '1b',
    '1c',
    '1d',
    '1e',
    '1f',
    '20',
    '21',
    '22',
    '23',
    '24',
    '25',
    '26',
    '27',
    '28',
    '29',
    '2a',
    '2b',
    '2c',
    '2d',
    '2e',
    '2f',
    '30',
    '31',
    '32',
    '33',
    '34',
    '35',
    '36',
    '37',
    '38',
    '39',
    '3a',
    '3b',
    '3c',
    '3d',
    '3e',
    '3f',
    '40',
    '41',
    '42',
    '43',
    '44',
    '45',
    '46',
    '47',
    '48',
    '49',
    '4a',
    '4b',
    '4c',
    '4d',
    '4e',
    '4f',
    '50',
    '51',
    '52',
    '53',
    '54',
    '55',
    '56',
    '57',
    '58',
    '59',
    '5a',
    '5b',
    '5c',
    '5d',
    '5e',
    '5f',
    '60',
    '61',
    '62',
    '63',
    '64',
    '65',
    '66',
    '67',
    '68',
    '69',
    '6a',
    '6b',
    '6c',
    '6d',
    '6e',
    '6f',
    '70',
    '71',
    '72',
    '73',
    '74',
    '75',
    '76',
    '77',
    '78',
    '79',
    '7a',
    '7b',
    '7c',
    '7d',
    '7e',
    '7f',
    '80',
    '81',
    '82',
    '83',
    '84',
    '85',
    '86',
    '87',
    '88',
    '89',
    '8a',
    '8b',
    '8c',
    '8d',
    '8e',
    '8f',
    '90',
    '91',
    '92',
    '93',
    '94',
    '95',
    '96',
    '97',
    '98',
    '99',
    '9a',
    '9b',
    '9c',
    '9d',
    '9e',
    '9f',
    'a0',
    'a1',
    'a2',
    'a3',
    'a4',
    'a5',
    'a6',
    'a7',
    'a8',
    'a9',
    'aa',
    'ab',
    'ac',
    'ad',
    'ae',
    'af',
    'b0',
    'b1',
    'b2',
    'b3',
    'b4',
    'b5',
    'b6',
    'b7',
    'b8',
    'b9',
    'ba',
    'bb',
    'bc',
    'bd',
    'be',
    'bf',
    'c0',
    'c1',
    'c2',
    'c3',
    'c4',
    'c5',
    'c6',
    'c7',
    'c8',
    'c9',
    'ca',
    'cb',
    'cc',
    'cd',
    'ce',
    'cf',
    'd0',
    'd1',
    'd2',
    'd3',
    'd4',
    'd5',
    'd6',
    'd7',
    'd8',
    'd9',
    'da',
    'db',
    'dc',
    'dd',
    'de',
    'df',
    'e0',
    'e1',
    'e2',
    'e3',
    'e4',
    'e5',
    'e6',
    'e7',
    'e8',
    'e9',
    'ea',
    'eb',
    'ec',
    'ed',
    'ee',
    'ef',
    'f0',
    'f1',
    'f2',
    'f3',
    'f4',
    'f5',
    'f6',
    'f7',
    'f8',
    'f9',
    'fa',
    'fb',
    'fc',
    'fd',
    'fe',
    'ff',
  ];
var Oa = Math.PI / 180,
  rr = 180 / Math.PI;
function _s() {
  let i = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0;
  return (
    Te[i & 255] +
    Te[(i >> 8) & 255] +
    Te[(i >> 16) & 255] +
    Te[(i >> 24) & 255] +
    '-' +
    Te[t & 255] +
    Te[(t >> 8) & 255] +
    '-' +
    Te[((t >> 16) & 15) | 64] +
    Te[(t >> 24) & 255] +
    '-' +
    Te[(e & 63) | 128] +
    Te[(e >> 8) & 255] +
    '-' +
    Te[(e >> 16) & 255] +
    Te[(e >> 24) & 255] +
    Te[n & 255] +
    Te[(n >> 8) & 255] +
    Te[(n >> 16) & 255] +
    Te[(n >> 24) & 255]
  ).toLowerCase();
}
function Wt(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function dh(i, t) {
  return ((i % t) + t) % t;
}
function Ba(i, t, e) {
  return (1 - e) * i + e * t;
}
function bc(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Bo(i) {
  switch (i.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function fh(i, t) {
  if (t.constructor === Float32Array) return i;
  let e = Bo(t);
  if (e === void 0) throw new Error('THREE.MathUtils: Invalid component type.');
  return Math.max(i / e, -1);
}
function ph(i, t) {
  if (t.constructor === Float32Array) return i;
  let e = Bo(t);
  if (e === void 0) throw new Error('THREE.MathUtils: Invalid component type.');
  return Math.round(i * e);
}
var Lt = class {
    static {
      this.prototype.isVector2 = !0;
    }
    constructor(t = 0, e = 0) {
      ((this.x = t), (this.y = e));
    }
    get width() {
      return this.x;
    }
    set width(t) {
      this.x = t;
    }
    get height() {
      return this.y;
    }
    set height(t) {
      this.y = t;
    }
    set(t, e) {
      return ((this.x = t), (this.y = e), this);
    }
    setScalar(t) {
      return ((this.x = t), (this.y = t), this);
    }
    setX(t) {
      return ((this.x = t), this);
    }
    setY(t) {
      return ((this.y = t), this);
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        default:
          throw new Error('THREE.Vector2: index is out of range: ' + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error('THREE.Vector2: index is out of range: ' + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), this);
    }
    add(t) {
      return ((this.x += t.x), (this.y += t.y), this);
    }
    addScalar(t) {
      return ((this.x += t), (this.y += t), this);
    }
    addVectors(t, e) {
      return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
    }
    addScaledVector(t, e) {
      return ((this.x += t.x * e), (this.y += t.y * e), this);
    }
    sub(t) {
      return ((this.x -= t.x), (this.y -= t.y), this);
    }
    subScalar(t) {
      return ((this.x -= t), (this.y -= t), this);
    }
    subVectors(t, e) {
      return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
    }
    multiply(t) {
      return ((this.x *= t.x), (this.y *= t.y), this);
    }
    multiplyScalar(t) {
      return ((this.x *= t), (this.y *= t), this);
    }
    divide(t) {
      return ((this.x /= t.x), (this.y /= t.y), this);
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    applyMatrix3(t) {
      let e = this.x,
        n = this.y,
        s = t.elements;
      return ((this.x = s[0] * e + s[3] * n + s[6]), (this.y = s[1] * e + s[4] * n + s[7]), this);
    }
    min(t) {
      return ((this.x = Math.min(this.x, t.x)), (this.y = Math.min(this.y, t.y)), this);
    }
    max(t) {
      return ((this.x = Math.max(this.x, t.x)), (this.y = Math.max(this.y, t.y)), this);
    }
    clamp(t, e) {
      return ((this.x = Wt(this.x, t.x, e.x)), (this.y = Wt(this.y, t.y, e.y)), this);
    }
    clampScalar(t, e) {
      return ((this.x = Wt(this.x, t, e)), (this.y = Wt(this.y, t, e)), this);
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Wt(n, t, e));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), this);
    }
    dot(t) {
      return this.x * t.x + this.y * t.y;
    }
    cross(t) {
      return this.x * t.y - this.y * t.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(Wt(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x,
        n = this.y - t.y;
      return e * e + n * n;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return ((this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), this);
    }
    lerpVectors(t, e, n) {
      return ((this.x = t.x + (e.x - t.x) * n), (this.y = t.y + (e.y - t.y) * n), this);
    }
    equals(t) {
      return t.x === this.x && t.y === this.y;
    }
    fromArray(t, e = 0) {
      return ((this.x = t[e]), (this.y = t[e + 1]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.x), (t[e + 1] = this.y), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
    }
    rotateAround(t, e) {
      let n = Math.cos(e),
        s = Math.sin(e),
        r = this.x - t.x,
        a = this.y - t.y;
      return ((this.x = r * n - a * s + t.x), (this.y = r * s + a * n + t.y), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y);
    }
  },
  en = class {
    constructor(t = 0, e = 0, n = 0, s = 1) {
      ((this.isQuaternion = !0), (this._x = t), (this._y = e), (this._z = n), (this._w = s));
    }
    static slerpFlat(t, e, n, s, r, a, o) {
      let c = n[s + 0],
        l = n[s + 1],
        u = n[s + 2],
        p = n[s + 3],
        h = r[a + 0],
        f = r[a + 1],
        _ = r[a + 2],
        b = r[a + 3];
      if (p !== b || c !== h || l !== f || u !== _) {
        let m = c * h + l * f + u * _ + p * b;
        m < 0 && ((h = -h), (f = -f), (_ = -_), (b = -b), (m = -m));
        let d = 1 - o;
        if (m < 0.9995) {
          let v = Math.acos(m),
            E = Math.sin(v);
          ((d = Math.sin(d * v) / E),
            (o = Math.sin(o * v) / E),
            (c = c * d + h * o),
            (l = l * d + f * o),
            (u = u * d + _ * o),
            (p = p * d + b * o));
        } else {
          ((c = c * d + h * o), (l = l * d + f * o), (u = u * d + _ * o), (p = p * d + b * o));
          let v = 1 / Math.sqrt(c * c + l * l + u * u + p * p);
          ((c *= v), (l *= v), (u *= v), (p *= v));
        }
      }
      ((t[e] = c), (t[e + 1] = l), (t[e + 2] = u), (t[e + 3] = p));
    }
    static multiplyQuaternionsFlat(t, e, n, s, r, a) {
      let o = n[s],
        c = n[s + 1],
        l = n[s + 2],
        u = n[s + 3],
        p = r[a],
        h = r[a + 1],
        f = r[a + 2],
        _ = r[a + 3];
      return (
        (t[e] = o * _ + u * p + c * f - l * h),
        (t[e + 1] = c * _ + u * h + l * p - o * f),
        (t[e + 2] = l * _ + u * f + o * h - c * p),
        (t[e + 3] = u * _ - o * p - c * h - l * f),
        t
      );
    }
    get x() {
      return this._x;
    }
    set x(t) {
      ((this._x = t), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(t) {
      ((this._y = t), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(t) {
      ((this._z = t), this._onChangeCallback());
    }
    get w() {
      return this._w;
    }
    set w(t) {
      ((this._w = t), this._onChangeCallback());
    }
    set(t, e, n, s) {
      return ((this._x = t), (this._y = e), (this._z = n), (this._w = s), this._onChangeCallback(), this);
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t) {
      return ((this._x = t.x), (this._y = t.y), (this._z = t.z), (this._w = t.w), this._onChangeCallback(), this);
    }
    setFromEuler(t, e = !0) {
      let n = t._x,
        s = t._y,
        r = t._z,
        a = t._order,
        o = Math.cos,
        c = Math.sin,
        l = o(n / 2),
        u = o(s / 2),
        p = o(r / 2),
        h = c(n / 2),
        f = c(s / 2),
        _ = c(r / 2);
      switch (a) {
        case 'XYZ':
          ((this._x = h * u * p + l * f * _),
            (this._y = l * f * p - h * u * _),
            (this._z = l * u * _ + h * f * p),
            (this._w = l * u * p - h * f * _));
          break;
        case 'YXZ':
          ((this._x = h * u * p + l * f * _),
            (this._y = l * f * p - h * u * _),
            (this._z = l * u * _ - h * f * p),
            (this._w = l * u * p + h * f * _));
          break;
        case 'ZXY':
          ((this._x = h * u * p - l * f * _),
            (this._y = l * f * p + h * u * _),
            (this._z = l * u * _ + h * f * p),
            (this._w = l * u * p - h * f * _));
          break;
        case 'ZYX':
          ((this._x = h * u * p - l * f * _),
            (this._y = l * f * p + h * u * _),
            (this._z = l * u * _ - h * f * p),
            (this._w = l * u * p + h * f * _));
          break;
        case 'YZX':
          ((this._x = h * u * p + l * f * _),
            (this._y = l * f * p + h * u * _),
            (this._z = l * u * _ - h * f * p),
            (this._w = l * u * p - h * f * _));
          break;
        case 'XZY':
          ((this._x = h * u * p - l * f * _),
            (this._y = l * f * p - h * u * _),
            (this._z = l * u * _ + h * f * p),
            (this._w = l * u * p + h * f * _));
          break;
        default:
          Rt('Quaternion: .setFromEuler() encountered an unknown order: ' + a);
      }
      return (e === !0 && this._onChangeCallback(), this);
    }
    setFromAxisAngle(t, e) {
      let n = e / 2,
        s = Math.sin(n);
      return (
        (this._x = t.x * s),
        (this._y = t.y * s),
        (this._z = t.z * s),
        (this._w = Math.cos(n)),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(t) {
      let e = t.elements,
        n = e[0],
        s = e[4],
        r = e[8],
        a = e[1],
        o = e[5],
        c = e[9],
        l = e[2],
        u = e[6],
        p = e[10],
        h = n + o + p;
      if (h > 0) {
        let f = 0.5 / Math.sqrt(h + 1);
        ((this._w = 0.25 / f), (this._x = (u - c) * f), (this._y = (r - l) * f), (this._z = (a - s) * f));
      } else if (n > o && n > p) {
        let f = 2 * Math.sqrt(1 + n - o - p);
        ((this._w = (u - c) / f), (this._x = 0.25 * f), (this._y = (s + a) / f), (this._z = (r + l) / f));
      } else if (o > p) {
        let f = 2 * Math.sqrt(1 + o - n - p);
        ((this._w = (r - l) / f), (this._x = (s + a) / f), (this._y = 0.25 * f), (this._z = (c + u) / f));
      } else {
        let f = 2 * Math.sqrt(1 + p - n - o);
        ((this._w = (a - s) / f), (this._x = (r + l) / f), (this._y = (c + u) / f), (this._z = 0.25 * f));
      }
      return (this._onChangeCallback(), this);
    }
    setFromUnitVectors(t, e) {
      let n = t.dot(e) + 1;
      return (
        n < 1e-8
          ? ((n = 0),
            Math.abs(t.x) > Math.abs(t.z)
              ? ((this._x = -t.y), (this._y = t.x), (this._z = 0), (this._w = n))
              : ((this._x = 0), (this._y = -t.z), (this._z = t.y), (this._w = n)))
          : ((this._x = t.y * e.z - t.z * e.y),
            (this._y = t.z * e.x - t.x * e.z),
            (this._z = t.x * e.y - t.y * e.x),
            (this._w = n)),
        this.normalize()
      );
    }
    angleTo(t) {
      return 2 * Math.acos(Math.abs(Wt(this.dot(t), -1, 1)));
    }
    rotateTowards(t, e) {
      let n = this.angleTo(t);
      if (n === 0) return this;
      let s = Math.min(1, e / n);
      return (this.slerp(t, s), this);
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
    }
    dot(t) {
      return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
    }
    normalize() {
      let t = this.length();
      return (
        t === 0
          ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
          : ((t = 1 / t), (this._x = this._x * t), (this._y = this._y * t), (this._z = this._z * t), (this._w = this._w * t)),
        this._onChangeCallback(),
        this
      );
    }
    multiply(t) {
      return this.multiplyQuaternions(this, t);
    }
    premultiply(t) {
      return this.multiplyQuaternions(t, this);
    }
    multiplyQuaternions(t, e) {
      let n = t._x,
        s = t._y,
        r = t._z,
        a = t._w,
        o = e._x,
        c = e._y,
        l = e._z,
        u = e._w;
      return (
        (this._x = n * u + a * o + s * l - r * c),
        (this._y = s * u + a * c + r * o - n * l),
        (this._z = r * u + a * l + n * c - s * o),
        (this._w = a * u - n * o - s * c - r * l),
        this._onChangeCallback(),
        this
      );
    }
    slerp(t, e) {
      let n = t._x,
        s = t._y,
        r = t._z,
        a = t._w,
        o = this.dot(t);
      o < 0 && ((n = -n), (s = -s), (r = -r), (a = -a), (o = -o));
      let c = 1 - e;
      if (o < 0.9995) {
        let l = Math.acos(o),
          u = Math.sin(l);
        ((c = Math.sin(c * l) / u),
          (e = Math.sin(e * l) / u),
          (this._x = this._x * c + n * e),
          (this._y = this._y * c + s * e),
          (this._z = this._z * c + r * e),
          (this._w = this._w * c + a * e),
          this._onChangeCallback());
      } else
        ((this._x = this._x * c + n * e),
          (this._y = this._y * c + s * e),
          (this._z = this._z * c + r * e),
          (this._w = this._w * c + a * e),
          this.normalize());
      return this;
    }
    slerpQuaternions(t, e, n) {
      return this.copy(t).slerp(e, n);
    }
    random() {
      let t = 2 * Math.PI * Math.random(),
        e = 2 * Math.PI * Math.random(),
        n = Math.random(),
        s = Math.sqrt(1 - n),
        r = Math.sqrt(n);
      return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
    }
    fromArray(t, e = 0) {
      return ((this._x = t[e]), (this._y = t[e + 1]), (this._z = t[e + 2]), (this._w = t[e + 3]), this._onChangeCallback(), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this._x), (t[e + 1] = this._y), (t[e + 2] = this._z), (t[e + 3] = this._w), t);
    }
    fromBufferAttribute(t, e) {
      return (
        (this._x = t.getX(e)),
        (this._y = t.getY(e)),
        (this._z = t.getZ(e)),
        (this._w = t.getW(e)),
        this._onChangeCallback(),
        this
      );
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t) {
      return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._w);
    }
  },
  F = class {
    static {
      this.prototype.isVector3 = !0;
    }
    constructor(t = 0, e = 0, n = 0) {
      ((this.x = t), (this.y = e), (this.z = n));
    }
    set(t, e, n) {
      return (n === void 0 && (n = this.z), (this.x = t), (this.y = e), (this.z = n), this);
    }
    setScalar(t) {
      return ((this.x = t), (this.y = t), (this.z = t), this);
    }
    setX(t) {
      return ((this.x = t), this);
    }
    setY(t) {
      return ((this.y = t), this);
    }
    setZ(t) {
      return ((this.z = t), this);
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        case 2:
          this.z = e;
          break;
        default:
          throw new Error('THREE.Vector3: index is out of range: ' + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error('THREE.Vector3: index is out of range: ' + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
    }
    add(t) {
      return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
    }
    addScalar(t) {
      return ((this.x += t), (this.y += t), (this.z += t), this);
    }
    addVectors(t, e) {
      return ((this.x = t.x + e.x), (this.y = t.y + e.y), (this.z = t.z + e.z), this);
    }
    addScaledVector(t, e) {
      return ((this.x += t.x * e), (this.y += t.y * e), (this.z += t.z * e), this);
    }
    sub(t) {
      return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
    }
    subScalar(t) {
      return ((this.x -= t), (this.y -= t), (this.z -= t), this);
    }
    subVectors(t, e) {
      return ((this.x = t.x - e.x), (this.y = t.y - e.y), (this.z = t.z - e.z), this);
    }
    multiply(t) {
      return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
    }
    multiplyScalar(t) {
      return ((this.x *= t), (this.y *= t), (this.z *= t), this);
    }
    multiplyVectors(t, e) {
      return ((this.x = t.x * e.x), (this.y = t.y * e.y), (this.z = t.z * e.z), this);
    }
    applyEuler(t) {
      return this.applyQuaternion(fl.setFromEuler(t));
    }
    applyAxisAngle(t, e) {
      return this.applyQuaternion(fl.setFromAxisAngle(t, e));
    }
    applyMatrix3(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements;
      return (
        (this.x = r[0] * e + r[3] * n + r[6] * s),
        (this.y = r[1] * e + r[4] * n + r[7] * s),
        (this.z = r[2] * e + r[5] * n + r[8] * s),
        this
      );
    }
    applyNormalMatrix(t) {
      return this.applyMatrix3(t).normalize();
    }
    applyMatrix4(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements,
        a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
      return (
        (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a),
        (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a),
        (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a),
        this
      );
    }
    applyQuaternion(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.x,
        a = t.y,
        o = t.z,
        c = t.w,
        l = 2 * (a * s - o * n),
        u = 2 * (o * e - r * s),
        p = 2 * (r * n - a * e);
      return (
        (this.x = e + c * l + a * p - o * u),
        (this.y = n + c * u + o * l - r * p),
        (this.z = s + c * p + r * u - a * l),
        this
      );
    }
    project(t) {
      return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
    }
    unproject(t) {
      return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
    }
    transformDirection(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements;
      return (
        (this.x = r[0] * e + r[4] * n + r[8] * s),
        (this.y = r[1] * e + r[5] * n + r[9] * s),
        (this.z = r[2] * e + r[6] * n + r[10] * s),
        this.normalize()
      );
    }
    divide(t) {
      return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    min(t) {
      return ((this.x = Math.min(this.x, t.x)), (this.y = Math.min(this.y, t.y)), (this.z = Math.min(this.z, t.z)), this);
    }
    max(t) {
      return ((this.x = Math.max(this.x, t.x)), (this.y = Math.max(this.y, t.y)), (this.z = Math.max(this.z, t.z)), this);
    }
    clamp(t, e) {
      return ((this.x = Wt(this.x, t.x, e.x)), (this.y = Wt(this.y, t.y, e.y)), (this.z = Wt(this.z, t.z, e.z)), this);
    }
    clampScalar(t, e) {
      return ((this.x = Wt(this.x, t, e)), (this.y = Wt(this.y, t, e)), (this.z = Wt(this.z, t, e)), this);
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Wt(n, t, e));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return ((this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), (this.z += (t.z - this.z) * e), this);
    }
    lerpVectors(t, e, n) {
      return ((this.x = t.x + (e.x - t.x) * n), (this.y = t.y + (e.y - t.y) * n), (this.z = t.z + (e.z - t.z) * n), this);
    }
    cross(t) {
      return this.crossVectors(this, t);
    }
    crossVectors(t, e) {
      let n = t.x,
        s = t.y,
        r = t.z,
        a = e.x,
        o = e.y,
        c = e.z;
      return ((this.x = s * c - r * o), (this.y = r * a - n * c), (this.z = n * o - s * a), this);
    }
    projectOnVector(t) {
      let e = t.lengthSq();
      if (e === 0) return this.set(0, 0, 0);
      let n = t.dot(this) / e;
      return this.copy(t).multiplyScalar(n);
    }
    projectOnPlane(t) {
      return (za.copy(this).projectOnVector(t), this.sub(za));
    }
    reflect(t) {
      return this.sub(za.copy(t).multiplyScalar(2 * this.dot(t)));
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(Wt(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x,
        n = this.y - t.y,
        s = this.z - t.z;
      return e * e + n * n + s * s;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
    }
    setFromSpherical(t) {
      return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
    }
    setFromSphericalCoords(t, e, n) {
      let s = Math.sin(e) * t;
      return ((this.x = s * Math.sin(n)), (this.y = Math.cos(e) * t), (this.z = s * Math.cos(n)), this);
    }
    setFromCylindrical(t) {
      return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
    }
    setFromCylindricalCoords(t, e, n) {
      return ((this.x = t * Math.sin(e)), (this.y = n), (this.z = t * Math.cos(e)), this);
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
    }
    setFromMatrixScale(t) {
      let e = this.setFromMatrixColumn(t, 0).length(),
        n = this.setFromMatrixColumn(t, 1).length(),
        s = this.setFromMatrixColumn(t, 2).length();
      return ((this.x = e), (this.y = n), (this.z = s), this);
    }
    setFromMatrixColumn(t, e) {
      return this.fromArray(t.elements, e * 4);
    }
    setFromMatrix3Column(t, e) {
      return this.fromArray(t.elements, e * 3);
    }
    setFromEuler(t) {
      return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
    }
    setFromColor(t) {
      return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z;
    }
    fromArray(t, e = 0) {
      return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.x = t.getX(e)), (this.y = t.getY(e)), (this.z = t.getZ(e)), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
    }
    randomDirection() {
      let t = Math.random() * Math.PI * 2,
        e = Math.random() * 2 - 1,
        n = Math.sqrt(1 - e * e);
      return ((this.x = n * Math.cos(t)), (this.y = e), (this.z = n * Math.sin(t)), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z);
    }
  },
  za = new F(),
  fl = new en(),
  It = class {
    static {
      this.prototype.isMatrix3 = !0;
    }
    constructor(t, e, n, s, r, a, o, c, l) {
      ((this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]), t !== void 0 && this.set(t, e, n, s, r, a, o, c, l));
    }
    set(t, e, n, s, r, a, o, c, l) {
      let u = this.elements;
      return ((u[0] = t), (u[1] = s), (u[2] = o), (u[3] = e), (u[4] = r), (u[5] = c), (u[6] = n), (u[7] = a), (u[8] = l), this);
    }
    identity() {
      return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
    }
    copy(t) {
      let e = this.elements,
        n = t.elements;
      return (
        (e[0] = n[0]),
        (e[1] = n[1]),
        (e[2] = n[2]),
        (e[3] = n[3]),
        (e[4] = n[4]),
        (e[5] = n[5]),
        (e[6] = n[6]),
        (e[7] = n[7]),
        (e[8] = n[8]),
        this
      );
    }
    extractBasis(t, e, n) {
      return (t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this);
    }
    setFromMatrix4(t) {
      let e = t.elements;
      return (this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this);
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements,
        s = e.elements,
        r = this.elements,
        a = n[0],
        o = n[3],
        c = n[6],
        l = n[1],
        u = n[4],
        p = n[7],
        h = n[2],
        f = n[5],
        _ = n[8],
        b = s[0],
        m = s[3],
        d = s[6],
        v = s[1],
        E = s[4],
        S = s[7],
        w = s[2],
        T = s[5],
        g = s[8];
      return (
        (r[0] = a * b + o * v + c * w),
        (r[3] = a * m + o * E + c * T),
        (r[6] = a * d + o * S + c * g),
        (r[1] = l * b + u * v + p * w),
        (r[4] = l * m + u * E + p * T),
        (r[7] = l * d + u * S + p * g),
        (r[2] = h * b + f * v + _ * w),
        (r[5] = h * m + f * E + _ * T),
        (r[8] = h * d + f * S + _ * g),
        this
      );
    }
    multiplyScalar(t) {
      let e = this.elements;
      return (
        (e[0] *= t),
        (e[3] *= t),
        (e[6] *= t),
        (e[1] *= t),
        (e[4] *= t),
        (e[7] *= t),
        (e[2] *= t),
        (e[5] *= t),
        (e[8] *= t),
        this
      );
    }
    determinant() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        a = t[4],
        o = t[5],
        c = t[6],
        l = t[7],
        u = t[8];
      return e * a * u - e * o * l - n * r * u + n * o * c + s * r * l - s * a * c;
    }
    invert() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        a = t[4],
        o = t[5],
        c = t[6],
        l = t[7],
        u = t[8],
        p = u * a - o * l,
        h = o * c - u * r,
        f = l * r - a * c,
        _ = e * p + n * h + s * f;
      if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let b = 1 / _;
      return (
        (t[0] = p * b),
        (t[1] = (s * l - u * n) * b),
        (t[2] = (o * n - s * a) * b),
        (t[3] = h * b),
        (t[4] = (u * e - s * c) * b),
        (t[5] = (s * r - o * e) * b),
        (t[6] = f * b),
        (t[7] = (n * c - l * e) * b),
        (t[8] = (a * e - n * r) * b),
        this
      );
    }
    transpose() {
      let t,
        e = this.elements;
      return (
        (t = e[1]),
        (e[1] = e[3]),
        (e[3] = t),
        (t = e[2]),
        (e[2] = e[6]),
        (e[6] = t),
        (t = e[5]),
        (e[5] = e[7]),
        (e[7] = t),
        this
      );
    }
    getNormalMatrix(t) {
      return this.setFromMatrix4(t).invert().transpose();
    }
    transposeIntoArray(t) {
      let e = this.elements;
      return (
        (t[0] = e[0]),
        (t[1] = e[3]),
        (t[2] = e[6]),
        (t[3] = e[1]),
        (t[4] = e[4]),
        (t[5] = e[7]),
        (t[6] = e[2]),
        (t[7] = e[5]),
        (t[8] = e[8]),
        this
      );
    }
    setUvTransform(t, e, n, s, r, a, o) {
      let c = Math.cos(r),
        l = Math.sin(r);
      return (this.set(n * c, n * l, -n * (c * a + l * o) + a + t, -s * l, s * c, -s * (-l * a + c * o) + o + e, 0, 0, 1), this);
    }
    scale(t, e) {
      return (Wi('Matrix3: .scale() is deprecated. Use .makeScale() instead.'), this.premultiply(Ga.makeScale(t, e)), this);
    }
    rotate(t) {
      return (Wi('Matrix3: .rotate() is deprecated. Use .makeRotation() instead.'), this.premultiply(Ga.makeRotation(-t)), this);
    }
    translate(t, e) {
      return (
        Wi('Matrix3: .translate() is deprecated. Use .makeTranslation() instead.'),
        this.premultiply(Ga.makeTranslation(t, e)),
        this
      );
    }
    makeTranslation(t, e) {
      return (t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this);
    }
    makeRotation(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(e, -n, 0, n, e, 0, 0, 0, 1), this);
    }
    makeScale(t, e) {
      return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
    }
    equals(t) {
      let e = this.elements,
        n = t.elements;
      for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return (
        (t[e] = n[0]),
        (t[e + 1] = n[1]),
        (t[e + 2] = n[2]),
        (t[e + 3] = n[3]),
        (t[e + 4] = n[4]),
        (t[e + 5] = n[5]),
        (t[e + 6] = n[6]),
        (t[e + 7] = n[7]),
        (t[e + 8] = n[8]),
        t
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  Ga = new It(),
  pl = new It().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322),
  ml = new It().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function mh() {
  let i = {
      enabled: !0,
      workingColorSpace: Yi,
      spaces: {},
      convert: function (s, r, a) {
        return (
          this.enabled === !1 ||
            r === a ||
            !r ||
            !a ||
            (this.spaces[r].transfer === Yt && ((s.r = bn(s.r)), (s.g = bn(s.g)), (s.b = bn(s.b))),
            this.spaces[r].primaries !== this.spaces[a].primaries &&
              (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)),
            this.spaces[a].transfer === Yt && ((s.r = vi(s.r)), (s.g = vi(s.g)), (s.b = vi(s.b)))),
          s
        );
      },
      workingToColorSpace: function (s, r) {
        return this.convert(s, this.workingColorSpace, r);
      },
      colorSpaceToWorking: function (s, r) {
        return this.convert(s, r, this.workingColorSpace);
      },
      getPrimaries: function (s) {
        return this.spaces[s].primaries;
      },
      getTransfer: function (s) {
        return s === Cn ? Zi : this.spaces[s].transfer;
      },
      getToneMappingMode: function (s) {
        return this.spaces[s].outputColorSpaceConfig.toneMappingMode || 'standard';
      },
      getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
        return s.fromArray(this.spaces[r].luminanceCoefficients);
      },
      define: function (s) {
        Object.assign(this.spaces, s);
      },
      _getMatrix: function (s, r, a) {
        return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ);
      },
      _getDrawingBufferColorSpace: function (s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    e = [0.2126, 0.7152, 0.0722],
    n = [0.3127, 0.329];
  return (
    i.define({
      [Yi]: {
        primaries: t,
        whitePoint: n,
        transfer: Zi,
        toXYZ: pl,
        fromXYZ: ml,
        luminanceCoefficients: e,
        workingColorSpaceConfig: { unpackColorSpace: De },
        outputColorSpaceConfig: { drawingBufferColorSpace: De },
      },
      [De]: {
        primaries: t,
        whitePoint: n,
        transfer: Yt,
        toXYZ: pl,
        fromXYZ: ml,
        luminanceCoefficients: e,
        outputColorSpaceConfig: { drawingBufferColorSpace: De },
      },
    }),
    i
  );
}
var Ht = mh();
function bn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function vi(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
var si,
  ar = class {
    static getDataURL(t, e = 'image/png') {
      if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > 'u') return t.src;
      let n;
      if (t instanceof HTMLCanvasElement) n = t;
      else {
        (si === void 0 && (si = Si('canvas')), (si.width = t.width), (si.height = t.height));
        let s = si.getContext('2d');
        (t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), (n = si));
      }
      return n.toDataURL(e);
    }
    static sRGBToLinear(t) {
      if (
        (typeof HTMLImageElement < 'u' && t instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < 'u' && t instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < 'u' && t instanceof ImageBitmap)
      ) {
        let e = Si('canvas');
        ((e.width = t.width), (e.height = t.height));
        let n = e.getContext('2d');
        n.drawImage(t, 0, 0, t.width, t.height);
        let s = n.getImageData(0, 0, t.width, t.height),
          r = s.data;
        for (let a = 0; a < r.length; a++) r[a] = bn(r[a] / 255) * 255;
        return (n.putImageData(s, 0, 0), e);
      } else if (t.data) {
        let e = t.data.slice(0);
        for (let n = 0; n < e.length; n++)
          e instanceof Uint8Array || e instanceof Uint8ClampedArray
            ? (e[n] = Math.floor(bn(e[n] / 255) * 255))
            : (e[n] = bn(e[n]));
        return { data: e, width: t.width, height: t.height };
      } else return (Rt('ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.'), t);
    }
  },
  gh = 0,
  Ti = class {
    constructor(t = null) {
      ((this.isTextureSource = !0),
        Object.defineProperty(this, 'id', { value: gh++ }),
        (this.uuid = _s()),
        (this.data = t),
        (this.dataReady = !0),
        (this.version = 0));
    }
    getSize(t) {
      let e = this.data;
      return (
        typeof HTMLVideoElement < 'u' && e instanceof HTMLVideoElement
          ? t.set(e.videoWidth, e.videoHeight, 0)
          : typeof VideoFrame < 'u' && e instanceof VideoFrame
            ? t.set(e.displayWidth, e.displayHeight, 0)
            : e !== null
              ? t.set(e.width || 0, e.height || 0, e.depth || 0)
              : t.set(0, 0, 0),
        t
      );
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == 'string';
      if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
      let n = { uuid: this.uuid, url: '' },
        s = this.data;
      if (s !== null) {
        let r;
        if (Array.isArray(s)) {
          r = [];
          for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(ka(s[a].image)) : r.push(ka(s[a]));
        } else r = ka(s);
        n.url = r;
      }
      return (e || (t.images[this.uuid] = n), n);
    }
  };
function ka(i) {
  return (typeof HTMLImageElement < 'u' && i instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < 'u' && i instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < 'u' && i instanceof ImageBitmap)
    ? ar.getDataURL(i)
    : i.data
      ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name }
      : (Rt('Texture: Unable to serialize Texture.'), {});
}
var _h = 0,
  Va = new F(),
  we = class i extends hn {
    constructor(
      t = i.DEFAULT_IMAGE,
      e = i.DEFAULT_MAPPING,
      n = cn,
      s = cn,
      r = Ee,
      a = pn,
      o = Je,
      c = Ue,
      l = i.DEFAULT_ANISOTROPY,
      u = Cn,
    ) {
      (super(),
        (this.isTexture = !0),
        Object.defineProperty(this, 'id', { value: _h++ }),
        (this.uuid = _s()),
        (this.name = ''),
        (this.source = new Ti(t)),
        (this.mipmaps = []),
        (this.mapping = e),
        (this.channel = 0),
        (this.wrapS = n),
        (this.wrapT = s),
        (this.magFilter = r),
        (this.minFilter = a),
        (this.anisotropy = l),
        (this.format = o),
        (this.internalFormat = null),
        (this.type = c),
        (this.offset = new Lt(0, 0)),
        (this.repeat = new Lt(1, 1)),
        (this.center = new Lt(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new It()),
        (this.generateMipmaps = !0),
        (this.mipmapsAutoUpdate = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = u),
        (this.userData = {}),
        (this.updateRanges = []),
        (this.version = 0),
        (this.onUpdate = null),
        (this.renderTarget = null),
        (this.isRenderTargetTexture = !1),
        (this.isArrayTexture = !!(t && t.depth && t.depth > 1)),
        (this.pmremVersion = 0),
        (this.isPMREMTexture = !1),
        (this.normalized = !1));
    }
    get width() {
      return this.source.getSize(Va).x;
    }
    get height() {
      return this.source.getSize(Va).y;
    }
    get depth() {
      return this.source.getSize(Va).z;
    }
    get image() {
      return this.source.data;
    }
    set image(t) {
      this.source.data = t;
    }
    updateMatrix() {
      this.matrix.setUvTransform(
        this.offset.x,
        this.offset.y,
        this.repeat.x,
        this.repeat.y,
        this.rotation,
        this.center.x,
        this.center.y,
      );
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.source = t.source),
        (this.mipmaps = t.mipmaps.slice(0)),
        (this.mapping = t.mapping),
        (this.channel = t.channel),
        (this.wrapS = t.wrapS),
        (this.wrapT = t.wrapT),
        (this.magFilter = t.magFilter),
        (this.minFilter = t.minFilter),
        (this.anisotropy = t.anisotropy),
        (this.format = t.format),
        (this.internalFormat = t.internalFormat),
        (this.type = t.type),
        (this.normalized = t.normalized),
        this.offset.copy(t.offset),
        this.repeat.copy(t.repeat),
        this.center.copy(t.center),
        (this.rotation = t.rotation),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this.matrix.copy(t.matrix),
        (this.generateMipmaps = t.generateMipmaps),
        (this.mipmapsAutoUpdate = t.mipmapsAutoUpdate),
        (this.premultiplyAlpha = t.premultiplyAlpha),
        (this.flipY = t.flipY),
        (this.unpackAlignment = t.unpackAlignment),
        (this.colorSpace = t.colorSpace),
        (this.renderTarget = t.renderTarget),
        (this.isRenderTargetTexture = t.isRenderTargetTexture),
        (this.isPMREMTexture = t.isPMREMTexture),
        (this.isArrayTexture = t.isArrayTexture),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        (this.needsUpdate = !0),
        this
      );
    }
    setValues(t) {
      for (let e in t) {
        let n = t[e];
        if (n === void 0) {
          Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);
          continue;
        }
        let s = this[e];
        if (s === void 0) {
          Rt(`Texture.setValues(): property '${e}' does not exist.`);
          continue;
        }
        (s && n && s.isVector2 && n.isVector2) || (s && n && s.isVector3 && n.isVector3) || (s && n && s.isMatrix3 && n.isMatrix3)
          ? s.copy(n)
          : (this[e] = n);
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == 'string';
      if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
      let n = {
        metadata: { version: 4.7, type: 'Texture', generator: 'Texture.toJSON' },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(t).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        normalized: this.normalized,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        mipmapsAutoUpdate: this.mipmapsAutoUpdate,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment,
      };
      return (Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n);
    }
    dispose() {
      this.dispatchEvent({ type: 'dispose' });
    }
    transformUv(t) {
      if (this.mapping !== Eo) return t;
      if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
        switch (this.wrapS) {
          case Xi:
            t.x = t.x - Math.floor(t.x);
            break;
          case cn:
            t.x = t.x < 0 ? 0 : 1;
            break;
          case ir:
            Math.abs(Math.floor(t.x) % 2) === 1 ? (t.x = Math.ceil(t.x) - t.x) : (t.x = t.x - Math.floor(t.x));
            break;
        }
      if (t.y < 0 || t.y > 1)
        switch (this.wrapT) {
          case Xi:
            t.y = t.y - Math.floor(t.y);
            break;
          case cn:
            t.y = t.y < 0 ? 0 : 1;
            break;
          case ir:
            Math.abs(Math.floor(t.y) % 2) === 1 ? (t.y = Math.ceil(t.y) - t.y) : (t.y = t.y - Math.floor(t.y));
            break;
        }
      return (this.flipY && (t.y = 1 - t.y), t);
    }
    set needsUpdate(t) {
      t === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(t) {
      t === !0 && this.pmremVersion++;
    }
  };
we.DEFAULT_IMAGE = null;
we.DEFAULT_MAPPING = Eo;
we.DEFAULT_ANISOTROPY = 1;
var se = class {
    static {
      this.prototype.isVector4 = !0;
    }
    constructor(t = 0, e = 0, n = 0, s = 1) {
      ((this.x = t), (this.y = e), (this.z = n), (this.w = s));
    }
    get width() {
      return this.z;
    }
    set width(t) {
      this.z = t;
    }
    get height() {
      return this.w;
    }
    set height(t) {
      this.w = t;
    }
    set(t, e, n, s) {
      return ((this.x = t), (this.y = e), (this.z = n), (this.w = s), this);
    }
    setScalar(t) {
      return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
    }
    setX(t) {
      return ((this.x = t), this);
    }
    setY(t) {
      return ((this.y = t), this);
    }
    setZ(t) {
      return ((this.z = t), this);
    }
    setW(t) {
      return ((this.w = t), this);
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        case 2:
          this.z = e;
          break;
        case 3:
          this.w = e;
          break;
        default:
          throw new Error('THREE.Vector4: index is out of range: ' + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error('THREE.Vector4: index is out of range: ' + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), (this.z = t.z), (this.w = t.w !== void 0 ? t.w : 1), this);
    }
    add(t) {
      return ((this.x += t.x), (this.y += t.y), (this.z += t.z), (this.w += t.w), this);
    }
    addScalar(t) {
      return ((this.x += t), (this.y += t), (this.z += t), (this.w += t), this);
    }
    addVectors(t, e) {
      return ((this.x = t.x + e.x), (this.y = t.y + e.y), (this.z = t.z + e.z), (this.w = t.w + e.w), this);
    }
    addScaledVector(t, e) {
      return ((this.x += t.x * e), (this.y += t.y * e), (this.z += t.z * e), (this.w += t.w * e), this);
    }
    sub(t) {
      return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), (this.w -= t.w), this);
    }
    subScalar(t) {
      return ((this.x -= t), (this.y -= t), (this.z -= t), (this.w -= t), this);
    }
    subVectors(t, e) {
      return ((this.x = t.x - e.x), (this.y = t.y - e.y), (this.z = t.z - e.z), (this.w = t.w - e.w), this);
    }
    multiply(t) {
      return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), (this.w *= t.w), this);
    }
    multiplyScalar(t) {
      return ((this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t), this);
    }
    applyMatrix4(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = this.w,
        a = t.elements;
      return (
        (this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r),
        (this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r),
        (this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r),
        (this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r),
        this
      );
    }
    divide(t) {
      return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), (this.w /= t.w), this);
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    setAxisAngleFromQuaternion(t) {
      this.w = 2 * Math.acos(t.w);
      let e = Math.sqrt(1 - t.w * t.w);
      return (
        e < 1e-4 ? ((this.x = 1), (this.y = 0), (this.z = 0)) : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
        this
      );
    }
    setAxisAngleFromRotationMatrix(t) {
      let e,
        n,
        s,
        r,
        c = t.elements,
        l = c[0],
        u = c[4],
        p = c[8],
        h = c[1],
        f = c[5],
        _ = c[9],
        b = c[2],
        m = c[6],
        d = c[10];
      if (Math.abs(u - h) < 0.01 && Math.abs(p - b) < 0.01 && Math.abs(_ - m) < 0.01) {
        if (Math.abs(u + h) < 0.1 && Math.abs(p + b) < 0.1 && Math.abs(_ + m) < 0.1 && Math.abs(l + f + d - 3) < 0.1)
          return (this.set(1, 0, 0, 0), this);
        e = Math.PI;
        let E = (l + 1) / 2,
          S = (f + 1) / 2,
          w = (d + 1) / 2,
          T = (u + h) / 4,
          g = (p + b) / 4,
          M = (_ + m) / 4;
        return (
          E > S && E > w
            ? E < 0.01
              ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
              : ((n = Math.sqrt(E)), (s = T / n), (r = g / n))
            : S > w
              ? S < 0.01
                ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                : ((s = Math.sqrt(S)), (n = T / s), (r = M / s))
              : w < 0.01
                ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                : ((r = Math.sqrt(w)), (n = g / r), (s = M / r)),
          this.set(n, s, r, e),
          this
        );
      }
      let v = Math.sqrt((m - _) * (m - _) + (p - b) * (p - b) + (h - u) * (h - u));
      return (
        Math.abs(v) < 0.001 && (v = 1),
        (this.x = (m - _) / v),
        (this.y = (p - b) / v),
        (this.z = (h - u) / v),
        (this.w = Math.acos((l + f + d - 1) / 2)),
        this
      );
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), (this.w = e[15]), this);
    }
    min(t) {
      return (
        (this.x = Math.min(this.x, t.x)),
        (this.y = Math.min(this.y, t.y)),
        (this.z = Math.min(this.z, t.z)),
        (this.w = Math.min(this.w, t.w)),
        this
      );
    }
    max(t) {
      return (
        (this.x = Math.max(this.x, t.x)),
        (this.y = Math.max(this.y, t.y)),
        (this.z = Math.max(this.z, t.z)),
        (this.w = Math.max(this.w, t.w)),
        this
      );
    }
    clamp(t, e) {
      return (
        (this.x = Wt(this.x, t.x, e.x)),
        (this.y = Wt(this.y, t.y, e.y)),
        (this.z = Wt(this.z, t.z, e.z)),
        (this.w = Wt(this.w, t.w, e.w)),
        this
      );
    }
    clampScalar(t, e) {
      return (
        (this.x = Wt(this.x, t, e)),
        (this.y = Wt(this.y, t, e)),
        (this.z = Wt(this.z, t, e)),
        (this.w = Wt(this.w, t, e)),
        this
      );
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Wt(n, t, e));
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        (this.w = Math.floor(this.w)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        (this.w = Math.ceil(this.w)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        (this.w = Math.round(this.w)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        (this.w = Math.trunc(this.w)),
        this
      );
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return (
        (this.x += (t.x - this.x) * e),
        (this.y += (t.y - this.y) * e),
        (this.z += (t.z - this.z) * e),
        (this.w += (t.w - this.w) * e),
        this
      );
    }
    lerpVectors(t, e, n) {
      return (
        (this.x = t.x + (e.x - t.x) * n),
        (this.y = t.y + (e.y - t.y) * n),
        (this.z = t.z + (e.z - t.z) * n),
        (this.w = t.w + (e.w - t.w) * n),
        this
      );
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
    }
    fromArray(t, e = 0) {
      return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), (this.w = t[e + 3]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), (t[e + 3] = this.w), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.x = t.getX(e)), (this.y = t.getY(e)), (this.z = t.getZ(e)), (this.w = t.getW(e)), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), (this.w = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z, yield this.w);
    }
  },
  or = class extends hn {
    constructor(t = 1, e = 1, n = {}) {
      (super(),
        (n = Object.assign(
          {
            generateMipmaps: !1,
            internalFormat: null,
            minFilter: Ee,
            depthBuffer: !0,
            stencilBuffer: !1,
            resolveColorBuffer: !0,
            resolveDepthBuffer: !0,
            resolveStencilBuffer: !0,
            storeMultisampledColorBuffer: !0,
            storeMultisampledDepthBuffer: !0,
            storeMultisampledStencilBuffer: !0,
            depthTexture: null,
            samples: 0,
            count: 1,
            depth: 1,
            multiview: !1,
            useArrayDepthTexture: !1,
          },
          n,
        )),
        (this.isRenderTarget = !0),
        (this.width = t),
        (this.height = e),
        (this.depth = n.depth),
        (this.scissor = new se(0, 0, t, e)),
        (this.scissorTest = !1),
        (this.viewport = new se(0, 0, t, e)),
        (this.textures = []));
      let s = n.count;
      for (let r = 0; r < s; r++)
        ((this.textures[r] = new we({ width: t, height: e, depth: n.depth })),
          (this.textures[r].isRenderTargetTexture = !0),
          (this.textures[r].renderTarget = this));
      (this._setTextureOptions(n),
        (this.depthBuffer = n.depthBuffer),
        (this.stencilBuffer = n.stencilBuffer),
        (this.resolveColorBuffer = n.resolveColorBuffer),
        (this.resolveDepthBuffer = n.resolveDepthBuffer),
        (this.resolveStencilBuffer = n.resolveStencilBuffer),
        (this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer),
        (this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer),
        (this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer),
        (this._depthTexture = null),
        (this.depthTexture = n.depthTexture),
        (this.samples = n.samples),
        (this.multiview = n.multiview),
        (this.useArrayDepthTexture = n.useArrayDepthTexture));
    }
    _setTextureOptions(t = {}) {
      let e = { minFilter: Ee, generateMipmaps: !1, flipY: !1, internalFormat: null };
      (t.mapping !== void 0 && (e.mapping = t.mapping),
        t.wrapS !== void 0 && (e.wrapS = t.wrapS),
        t.wrapT !== void 0 && (e.wrapT = t.wrapT),
        t.wrapR !== void 0 && (e.wrapR = t.wrapR),
        t.magFilter !== void 0 && (e.magFilter = t.magFilter),
        t.minFilter !== void 0 && (e.minFilter = t.minFilter),
        t.format !== void 0 && (e.format = t.format),
        t.type !== void 0 && (e.type = t.type),
        t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy),
        t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
        t.flipY !== void 0 && (e.flipY = t.flipY),
        t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps),
        t.mipmapsAutoUpdate !== void 0 && (e.mipmapsAutoUpdate = t.mipmapsAutoUpdate),
        t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat));
      for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(t) {
      this.textures[0] = t;
    }
    set depthTexture(t) {
      (this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null),
        t !== null && t.renderTarget === null && (t.renderTarget = this),
        (this._depthTexture = t));
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(t, e, n = 1) {
      if (this.width !== t || this.height !== e || this.depth !== n) {
        ((this.width = t), (this.height = e), (this.depth = n));
        for (let s = 0, r = this.textures.length; s < r; s++)
          ((this.textures[s].image.width = t),
            (this.textures[s].image.height = e),
            (this.textures[s].image.depth = n),
            this.textures[s].isData3DTexture !== !0 && (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1));
        this.dispose();
      }
      (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.width = t.width),
        (this.height = t.height),
        (this.depth = t.depth),
        this.scissor.copy(t.scissor),
        (this.scissorTest = t.scissorTest),
        this.viewport.copy(t.viewport),
        (this.textures.length = 0));
      for (let e = 0, n = t.textures.length; e < n; e++) {
        ((this.textures[e] = t.textures[e].clone()),
          (this.textures[e].isRenderTargetTexture = !0),
          (this.textures[e].renderTarget = this));
        let s = Object.assign({}, t.textures[e].image);
        this.textures[e].source = new Ti(s);
      }
      if (
        ((this.depthBuffer = t.depthBuffer),
        (this.stencilBuffer = t.stencilBuffer),
        (this.resolveColorBuffer = t.resolveColorBuffer),
        (this.resolveDepthBuffer = t.resolveDepthBuffer),
        (this.resolveStencilBuffer = t.resolveStencilBuffer),
        (this.storeMultisampledColorBuffer = t.storeMultisampledColorBuffer),
        (this.storeMultisampledDepthBuffer = t.storeMultisampledDepthBuffer),
        (this.storeMultisampledStencilBuffer = t.storeMultisampledStencilBuffer),
        t.depthTexture !== null)
      )
        if (t.depthTexture.renderTarget === t) {
          let e = t.depthTexture.clone();
          ((e.renderTarget = null), (this.depthTexture = e));
        } else this.depthTexture = t.depthTexture;
      else this.depthTexture = null;
      return (
        (this.samples = t.samples),
        (this.multiview = t.multiview),
        (this.useArrayDepthTexture = t.useArrayDepthTexture),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: 'dispose' });
    }
  },
  Be = class extends or {
    constructor(t = 1, e = 1, n = {}) {
      (super(t, e, n), (this.isWebGLRenderTarget = !0));
    }
  },
  Ji = class extends we {
    constructor(t = null, e = 1, n = 1, s = 1) {
      (super(null),
        (this.isDataArrayTexture = !0),
        (this.image = { data: t, width: e, height: n, depth: s }),
        (this.magFilter = xe),
        (this.minFilter = xe),
        (this.wrapR = cn),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1),
        (this.layerUpdates = new Set()));
    }
    copy(t) {
      return (super.copy(t), (this.wrapR = t.wrapR), this);
    }
    addLayerUpdate(t) {
      this.layerUpdates.add(t);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
var lr = class extends we {
  constructor(t = null, e = 1, n = 1, s = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: t, width: e, height: n, depth: s }),
      (this.magFilter = xe),
      (this.minFilter = xe),
      (this.wrapR = cn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
  copy(t) {
    return (super.copy(t), (this.wrapR = t.wrapR), this);
  }
};
var Kt = class i {
    static {
      this.prototype.isMatrix4 = !0;
    }
    constructor(t, e, n, s, r, a, o, c, l, u, p, h, f, _, b, m) {
      ((this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
        t !== void 0 && this.set(t, e, n, s, r, a, o, c, l, u, p, h, f, _, b, m));
    }
    set(t, e, n, s, r, a, o, c, l, u, p, h, f, _, b, m) {
      let d = this.elements;
      return (
        (d[0] = t),
        (d[4] = e),
        (d[8] = n),
        (d[12] = s),
        (d[1] = r),
        (d[5] = a),
        (d[9] = o),
        (d[13] = c),
        (d[2] = l),
        (d[6] = u),
        (d[10] = p),
        (d[14] = h),
        (d[3] = f),
        (d[7] = _),
        (d[11] = b),
        (d[15] = m),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    clone() {
      return new i().fromArray(this.elements);
    }
    copy(t) {
      let e = this.elements,
        n = t.elements;
      return (
        (e[0] = n[0]),
        (e[1] = n[1]),
        (e[2] = n[2]),
        (e[3] = n[3]),
        (e[4] = n[4]),
        (e[5] = n[5]),
        (e[6] = n[6]),
        (e[7] = n[7]),
        (e[8] = n[8]),
        (e[9] = n[9]),
        (e[10] = n[10]),
        (e[11] = n[11]),
        (e[12] = n[12]),
        (e[13] = n[13]),
        (e[14] = n[14]),
        (e[15] = n[15]),
        this
      );
    }
    copyPosition(t) {
      let e = this.elements,
        n = t.elements;
      return ((e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this);
    }
    setFromMatrix3(t) {
      let e = t.elements;
      return (this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this);
    }
    extractBasis(t, e, n) {
      return this.determinantAffine() === 0
        ? (t.set(1, 0, 0), e.set(0, 1, 0), n.set(0, 0, 1), this)
        : (t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
    }
    makeBasis(t, e, n) {
      return (this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this);
    }
    extractRotation(t) {
      if (t.determinantAffine() === 0) return this.identity();
      let e = this.elements,
        n = t.elements,
        s = 1 / ri.setFromMatrixColumn(t, 0).length(),
        r = 1 / ri.setFromMatrixColumn(t, 1).length(),
        a = 1 / ri.setFromMatrixColumn(t, 2).length();
      return (
        (e[0] = n[0] * s),
        (e[1] = n[1] * s),
        (e[2] = n[2] * s),
        (e[3] = 0),
        (e[4] = n[4] * r),
        (e[5] = n[5] * r),
        (e[6] = n[6] * r),
        (e[7] = 0),
        (e[8] = n[8] * a),
        (e[9] = n[9] * a),
        (e[10] = n[10] * a),
        (e[11] = 0),
        (e[12] = 0),
        (e[13] = 0),
        (e[14] = 0),
        (e[15] = 1),
        this
      );
    }
    makeRotationFromEuler(t) {
      let e = this.elements,
        n = t.x,
        s = t.y,
        r = t.z,
        a = Math.cos(n),
        o = Math.sin(n),
        c = Math.cos(s),
        l = Math.sin(s),
        u = Math.cos(r),
        p = Math.sin(r);
      if (t.order === 'XYZ') {
        let h = a * u,
          f = a * p,
          _ = o * u,
          b = o * p;
        ((e[0] = c * u),
          (e[4] = -c * p),
          (e[8] = l),
          (e[1] = f + _ * l),
          (e[5] = h - b * l),
          (e[9] = -o * c),
          (e[2] = b - h * l),
          (e[6] = _ + f * l),
          (e[10] = a * c));
      } else if (t.order === 'YXZ') {
        let h = c * u,
          f = c * p,
          _ = l * u,
          b = l * p;
        ((e[0] = h + b * o),
          (e[4] = _ * o - f),
          (e[8] = a * l),
          (e[1] = a * p),
          (e[5] = a * u),
          (e[9] = -o),
          (e[2] = f * o - _),
          (e[6] = b + h * o),
          (e[10] = a * c));
      } else if (t.order === 'ZXY') {
        let h = c * u,
          f = c * p,
          _ = l * u,
          b = l * p;
        ((e[0] = h - b * o),
          (e[4] = -a * p),
          (e[8] = _ + f * o),
          (e[1] = f + _ * o),
          (e[5] = a * u),
          (e[9] = b - h * o),
          (e[2] = -a * l),
          (e[6] = o),
          (e[10] = a * c));
      } else if (t.order === 'ZYX') {
        let h = a * u,
          f = a * p,
          _ = o * u,
          b = o * p;
        ((e[0] = c * u),
          (e[4] = _ * l - f),
          (e[8] = h * l + b),
          (e[1] = c * p),
          (e[5] = b * l + h),
          (e[9] = f * l - _),
          (e[2] = -l),
          (e[6] = o * c),
          (e[10] = a * c));
      } else if (t.order === 'YZX') {
        let h = a * c,
          f = a * l,
          _ = o * c,
          b = o * l;
        ((e[0] = c * u),
          (e[4] = b - h * p),
          (e[8] = _ * p + f),
          (e[1] = p),
          (e[5] = a * u),
          (e[9] = -o * u),
          (e[2] = -l * u),
          (e[6] = f * p + _),
          (e[10] = h - b * p));
      } else if (t.order === 'XZY') {
        let h = a * c,
          f = a * l,
          _ = o * c,
          b = o * l;
        ((e[0] = c * u),
          (e[4] = -p),
          (e[8] = l * u),
          (e[1] = h * p + b),
          (e[5] = a * u),
          (e[9] = f * p - _),
          (e[2] = _ * p - f),
          (e[6] = o * u),
          (e[10] = b * p + h));
      }
      return ((e[3] = 0), (e[7] = 0), (e[11] = 0), (e[12] = 0), (e[13] = 0), (e[14] = 0), (e[15] = 1), this);
    }
    makeRotationFromQuaternion(t) {
      return this.compose(xh, t, vh);
    }
    lookAt(t, e, n) {
      let s = this.elements;
      return (
        Fe.subVectors(t, e),
        Fe.lengthSq() === 0 && (Fe.z = 1),
        Fe.normalize(),
        Ln.crossVectors(n, Fe),
        Ln.lengthSq() === 0 && (Math.abs(n.z) === 1 ? (Fe.x += 1e-4) : (Fe.z += 1e-4), Fe.normalize(), Ln.crossVectors(n, Fe)),
        Ln.normalize(),
        Ts.crossVectors(Fe, Ln),
        (s[0] = Ln.x),
        (s[4] = Ts.x),
        (s[8] = Fe.x),
        (s[1] = Ln.y),
        (s[5] = Ts.y),
        (s[9] = Fe.y),
        (s[2] = Ln.z),
        (s[6] = Ts.z),
        (s[10] = Fe.z),
        this
      );
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements,
        s = e.elements,
        r = this.elements,
        a = n[0],
        o = n[4],
        c = n[8],
        l = n[12],
        u = n[1],
        p = n[5],
        h = n[9],
        f = n[13],
        _ = n[2],
        b = n[6],
        m = n[10],
        d = n[14],
        v = n[3],
        E = n[7],
        S = n[11],
        w = n[15],
        T = s[0],
        g = s[4],
        M = s[8],
        P = s[12],
        R = s[1],
        D = s[5],
        U = s[9],
        k = s[13],
        I = s[2],
        H = s[6],
        q = s[10],
        V = s[14],
        et = s[3],
        X = s[7],
        Q = s[11],
        j = s[15];
      return (
        (r[0] = a * T + o * R + c * I + l * et),
        (r[4] = a * g + o * D + c * H + l * X),
        (r[8] = a * M + o * U + c * q + l * Q),
        (r[12] = a * P + o * k + c * V + l * j),
        (r[1] = u * T + p * R + h * I + f * et),
        (r[5] = u * g + p * D + h * H + f * X),
        (r[9] = u * M + p * U + h * q + f * Q),
        (r[13] = u * P + p * k + h * V + f * j),
        (r[2] = _ * T + b * R + m * I + d * et),
        (r[6] = _ * g + b * D + m * H + d * X),
        (r[10] = _ * M + b * U + m * q + d * Q),
        (r[14] = _ * P + b * k + m * V + d * j),
        (r[3] = v * T + E * R + S * I + w * et),
        (r[7] = v * g + E * D + S * H + w * X),
        (r[11] = v * M + E * U + S * q + w * Q),
        (r[15] = v * P + E * k + S * V + w * j),
        this
      );
    }
    multiplyScalar(t) {
      let e = this.elements;
      return (
        (e[0] *= t),
        (e[4] *= t),
        (e[8] *= t),
        (e[12] *= t),
        (e[1] *= t),
        (e[5] *= t),
        (e[9] *= t),
        (e[13] *= t),
        (e[2] *= t),
        (e[6] *= t),
        (e[10] *= t),
        (e[14] *= t),
        (e[3] *= t),
        (e[7] *= t),
        (e[11] *= t),
        (e[15] *= t),
        this
      );
    }
    determinant() {
      let t = this.elements,
        e = t[0],
        n = t[4],
        s = t[8],
        r = t[12],
        a = t[1],
        o = t[5],
        c = t[9],
        l = t[13],
        u = t[2],
        p = t[6],
        h = t[10],
        f = t[14],
        _ = t[3],
        b = t[7],
        m = t[11],
        d = t[15],
        v = c * f - l * h,
        E = o * f - l * p,
        S = o * h - c * p,
        w = a * f - l * u,
        T = a * h - c * u,
        g = a * p - o * u;
      return (
        e * (b * v - m * E + d * S) - n * (_ * v - m * w + d * T) + s * (_ * E - b * w + d * g) - r * (_ * S - b * T + m * g)
      );
    }
    determinantAffine() {
      let t = this.elements,
        e = t[0],
        n = t[4],
        s = t[8],
        r = t[1],
        a = t[5],
        o = t[9],
        c = t[2],
        l = t[6],
        u = t[10];
      return e * (a * u - o * l) - n * (r * u - o * c) + s * (r * l - a * c);
    }
    transpose() {
      let t = this.elements,
        e;
      return (
        (e = t[1]),
        (t[1] = t[4]),
        (t[4] = e),
        (e = t[2]),
        (t[2] = t[8]),
        (t[8] = e),
        (e = t[6]),
        (t[6] = t[9]),
        (t[9] = e),
        (e = t[3]),
        (t[3] = t[12]),
        (t[12] = e),
        (e = t[7]),
        (t[7] = t[13]),
        (t[13] = e),
        (e = t[11]),
        (t[11] = t[14]),
        (t[14] = e),
        this
      );
    }
    setPosition(t, e, n) {
      let s = this.elements;
      return (t.isVector3 ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z)) : ((s[12] = t), (s[13] = e), (s[14] = n)), this);
    }
    invert() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        a = t[4],
        o = t[5],
        c = t[6],
        l = t[7],
        u = t[8],
        p = t[9],
        h = t[10],
        f = t[11],
        _ = t[12],
        b = t[13],
        m = t[14],
        d = t[15],
        v = e * o - n * a,
        E = e * c - s * a,
        S = e * l - r * a,
        w = n * c - s * o,
        T = n * l - r * o,
        g = s * l - r * c,
        M = u * b - p * _,
        P = u * m - h * _,
        R = u * d - f * _,
        D = p * m - h * b,
        U = p * d - f * b,
        k = h * d - f * m,
        I = v * k - E * U + S * D + w * R - T * P + g * M;
      if (I === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let H = 1 / I;
      return (
        (t[0] = (o * k - c * U + l * D) * H),
        (t[1] = (s * U - n * k - r * D) * H),
        (t[2] = (b * g - m * T + d * w) * H),
        (t[3] = (h * T - p * g - f * w) * H),
        (t[4] = (c * R - a * k - l * P) * H),
        (t[5] = (e * k - s * R + r * P) * H),
        (t[6] = (m * S - _ * g - d * E) * H),
        (t[7] = (u * g - h * S + f * E) * H),
        (t[8] = (a * U - o * R + l * M) * H),
        (t[9] = (n * R - e * U - r * M) * H),
        (t[10] = (_ * T - b * S + d * v) * H),
        (t[11] = (p * S - u * T - f * v) * H),
        (t[12] = (o * P - a * D - c * M) * H),
        (t[13] = (e * D - n * P + s * M) * H),
        (t[14] = (b * E - _ * w - m * v) * H),
        (t[15] = (u * w - p * E + h * v) * H),
        this
      );
    }
    scale(t) {
      let e = this.elements,
        n = t.x,
        s = t.y,
        r = t.z;
      return (
        (e[0] *= n),
        (e[4] *= s),
        (e[8] *= r),
        (e[1] *= n),
        (e[5] *= s),
        (e[9] *= r),
        (e[2] *= n),
        (e[6] *= s),
        (e[10] *= r),
        (e[3] *= n),
        (e[7] *= s),
        (e[11] *= r),
        this
      );
    }
    getMaxScaleOnAxis() {
      let t = this.elements,
        e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
        n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
        s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
      return Math.sqrt(Math.max(e, n, s));
    }
    makeTranslation(t, e, n) {
      return (
        t.isVector3
          ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
          : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
        this
      );
    }
    makeRotationX(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this);
    }
    makeRotationY(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this);
    }
    makeRotationZ(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    makeRotationAxis(t, e) {
      let n = Math.cos(e),
        s = Math.sin(e),
        r = 1 - n,
        a = t.x,
        o = t.y,
        c = t.z,
        l = r * a,
        u = r * o;
      return (
        this.set(
          l * a + n,
          l * o - s * c,
          l * c + s * o,
          0,
          l * o + s * c,
          u * o + n,
          u * c - s * a,
          0,
          l * c - s * o,
          u * c + s * a,
          r * c * c + n,
          0,
          0,
          0,
          0,
          1,
        ),
        this
      );
    }
    makeScale(t, e, n) {
      return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
    }
    makeShear(t, e, n, s, r, a) {
      return (this.set(1, n, r, 0, t, 1, a, 0, e, s, 1, 0, 0, 0, 0, 1), this);
    }
    compose(t, e, n) {
      let s = this.elements,
        r = e._x,
        a = e._y,
        o = e._z,
        c = e._w,
        l = r + r,
        u = a + a,
        p = o + o,
        h = r * l,
        f = r * u,
        _ = r * p,
        b = a * u,
        m = a * p,
        d = o * p,
        v = c * l,
        E = c * u,
        S = c * p,
        w = n.x,
        T = n.y,
        g = n.z;
      return (
        (s[0] = (1 - (b + d)) * w),
        (s[1] = (f + S) * w),
        (s[2] = (_ - E) * w),
        (s[3] = 0),
        (s[4] = (f - S) * T),
        (s[5] = (1 - (h + d)) * T),
        (s[6] = (m + v) * T),
        (s[7] = 0),
        (s[8] = (_ + E) * g),
        (s[9] = (m - v) * g),
        (s[10] = (1 - (h + b)) * g),
        (s[11] = 0),
        (s[12] = t.x),
        (s[13] = t.y),
        (s[14] = t.z),
        (s[15] = 1),
        this
      );
    }
    decompose(t, e, n) {
      let s = this.elements;
      ((t.x = s[12]), (t.y = s[13]), (t.z = s[14]));
      let r = this.determinantAffine();
      if (r === 0) return (n.set(1, 1, 1), e.identity(), this);
      let a = ri.set(s[0], s[1], s[2]).length(),
        o = ri.set(s[4], s[5], s[6]).length(),
        c = ri.set(s[8], s[9], s[10]).length();
      (r < 0 && (a = -a), Ke.copy(this));
      let l = 1 / a,
        u = 1 / o,
        p = 1 / c;
      return (
        (Ke.elements[0] *= l),
        (Ke.elements[1] *= l),
        (Ke.elements[2] *= l),
        (Ke.elements[4] *= u),
        (Ke.elements[5] *= u),
        (Ke.elements[6] *= u),
        (Ke.elements[8] *= p),
        (Ke.elements[9] *= p),
        (Ke.elements[10] *= p),
        e.setFromRotationMatrix(Ke),
        (n.x = a),
        (n.y = o),
        (n.z = c),
        this
      );
    }
    makePerspective(t, e, n, s, r, a, o = qe, c = !1) {
      let l = this.elements,
        u = (2 * r) / (e - t),
        p = (2 * r) / (n - s),
        h = (e + t) / (e - t),
        f = (n + s) / (n - s),
        _,
        b;
      if (c) ((_ = r / (a - r)), (b = (a * r) / (a - r)));
      else if (o === qe) ((_ = -(a + r) / (a - r)), (b = (-2 * a * r) / (a - r)));
      else if (o === Mi) ((_ = -a / (a - r)), (b = (-a * r) / (a - r)));
      else throw new Error('THREE.Matrix4.makePerspective(): Invalid coordinate system: ' + o);
      return (
        (l[0] = u),
        (l[4] = 0),
        (l[8] = h),
        (l[12] = 0),
        (l[1] = 0),
        (l[5] = p),
        (l[9] = f),
        (l[13] = 0),
        (l[2] = 0),
        (l[6] = 0),
        (l[10] = _),
        (l[14] = b),
        (l[3] = 0),
        (l[7] = 0),
        (l[11] = -1),
        (l[15] = 0),
        this
      );
    }
    makeOrthographic(t, e, n, s, r, a, o = qe, c = !1) {
      let l = this.elements,
        u = 2 / (e - t),
        p = 2 / (n - s),
        h = -(e + t) / (e - t),
        f = -(n + s) / (n - s),
        _,
        b;
      if (c) ((_ = 1 / (a - r)), (b = a / (a - r)));
      else if (o === qe) ((_ = -2 / (a - r)), (b = -(a + r) / (a - r)));
      else if (o === Mi) ((_ = -1 / (a - r)), (b = -r / (a - r)));
      else throw new Error('THREE.Matrix4.makeOrthographic(): Invalid coordinate system: ' + o);
      return (
        (l[0] = u),
        (l[4] = 0),
        (l[8] = 0),
        (l[12] = h),
        (l[1] = 0),
        (l[5] = p),
        (l[9] = 0),
        (l[13] = f),
        (l[2] = 0),
        (l[6] = 0),
        (l[10] = _),
        (l[14] = b),
        (l[3] = 0),
        (l[7] = 0),
        (l[11] = 0),
        (l[15] = 1),
        this
      );
    }
    equals(t) {
      let e = this.elements,
        n = t.elements;
      for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return (
        (t[e] = n[0]),
        (t[e + 1] = n[1]),
        (t[e + 2] = n[2]),
        (t[e + 3] = n[3]),
        (t[e + 4] = n[4]),
        (t[e + 5] = n[5]),
        (t[e + 6] = n[6]),
        (t[e + 7] = n[7]),
        (t[e + 8] = n[8]),
        (t[e + 9] = n[9]),
        (t[e + 10] = n[10]),
        (t[e + 11] = n[11]),
        (t[e + 12] = n[12]),
        (t[e + 13] = n[13]),
        (t[e + 14] = n[14]),
        (t[e + 15] = n[15]),
        t
      );
    }
  },
  ri = new F(),
  Ke = new Kt(),
  xh = new F(0, 0, 0),
  vh = new F(1, 1, 1),
  Ln = new F(),
  Ts = new F(),
  Fe = new F(),
  gl = new Kt(),
  _l = new en(),
  un = class i {
    constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) {
      ((this.isEuler = !0), (this._x = t), (this._y = e), (this._z = n), (this._order = s));
    }
    get x() {
      return this._x;
    }
    set x(t) {
      ((this._x = t), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(t) {
      ((this._y = t), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(t) {
      ((this._z = t), this._onChangeCallback());
    }
    get order() {
      return this._order;
    }
    set order(t) {
      ((this._order = t), this._onChangeCallback());
    }
    set(t, e, n, s = this._order) {
      return ((this._x = t), (this._y = e), (this._z = n), (this._order = s), this._onChangeCallback(), this);
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t) {
      return ((this._x = t._x), (this._y = t._y), (this._z = t._z), (this._order = t._order), this._onChangeCallback(), this);
    }
    setFromRotationMatrix(t, e = this._order, n = !0) {
      let s = t.elements,
        r = s[0],
        a = s[4],
        o = s[8],
        c = s[1],
        l = s[5],
        u = s[9],
        p = s[2],
        h = s[6],
        f = s[10];
      switch (e) {
        case 'XYZ':
          ((this._y = Math.asin(Wt(o, -1, 1))),
            Math.abs(o) < 0.9999999
              ? ((this._x = Math.atan2(-u, f)), (this._z = Math.atan2(-a, r)))
              : ((this._x = Math.atan2(h, l)), (this._z = 0)));
          break;
        case 'YXZ':
          ((this._x = Math.asin(-Wt(u, -1, 1))),
            Math.abs(u) < 0.9999999
              ? ((this._y = Math.atan2(o, f)), (this._z = Math.atan2(c, l)))
              : ((this._y = Math.atan2(-p, r)), (this._z = 0)));
          break;
        case 'ZXY':
          ((this._x = Math.asin(Wt(h, -1, 1))),
            Math.abs(h) < 0.9999999
              ? ((this._y = Math.atan2(-p, f)), (this._z = Math.atan2(-a, l)))
              : ((this._y = 0), (this._z = Math.atan2(c, r))));
          break;
        case 'ZYX':
          ((this._y = Math.asin(-Wt(p, -1, 1))),
            Math.abs(p) < 0.9999999
              ? ((this._x = Math.atan2(h, f)), (this._z = Math.atan2(c, r)))
              : ((this._x = 0), (this._z = Math.atan2(-a, l))));
          break;
        case 'YZX':
          ((this._z = Math.asin(Wt(c, -1, 1))),
            Math.abs(c) < 0.9999999
              ? ((this._x = Math.atan2(-u, l)), (this._y = Math.atan2(-p, r)))
              : ((this._x = 0), (this._y = Math.atan2(o, f))));
          break;
        case 'XZY':
          ((this._z = Math.asin(-Wt(a, -1, 1))),
            Math.abs(a) < 0.9999999
              ? ((this._x = Math.atan2(h, l)), (this._y = Math.atan2(o, r)))
              : ((this._x = Math.atan2(-u, f)), (this._y = 0)));
          break;
        default:
          Rt('Euler: .setFromRotationMatrix() encountered an unknown order: ' + e);
      }
      return ((this._order = e), n === !0 && this._onChangeCallback(), this);
    }
    setFromQuaternion(t, e, n) {
      return (gl.makeRotationFromQuaternion(t), this.setFromRotationMatrix(gl, e, n));
    }
    setFromVector3(t, e = this._order) {
      return this.set(t.x, t.y, t.z, e);
    }
    reorder(t) {
      return (_l.setFromEuler(this), this.setFromQuaternion(_l, t));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
    }
    fromArray(t) {
      return (
        (this._x = t[0]),
        (this._y = t[1]),
        (this._z = t[2]),
        t[3] !== void 0 && (this._order = t[3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this._x), (t[e + 1] = this._y), (t[e + 2] = this._z), (t[e + 3] = this._order), t);
    }
    _onChange(t) {
      return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._order);
    }
  };
un.DEFAULT_ORDER = 'XYZ';
var $i = class {
    constructor() {
      this.mask = 1;
    }
    set(t) {
      this.mask = ((1 << t) | 0) >>> 0;
    }
    enable(t) {
      this.mask |= (1 << t) | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t) {
      this.mask ^= (1 << t) | 0;
    }
    disable(t) {
      this.mask &= ~((1 << t) | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t) {
      return (this.mask & t.mask) !== 0;
    }
    isEnabled(t) {
      return (this.mask & ((1 << t) | 0)) !== 0;
    }
  },
  yh = 0,
  xl = new F(),
  ai = new en(),
  xn = new Kt(),
  As = new F(),
  Bi = new F(),
  Mh = new F(),
  Sh = new en(),
  vl = new F(1, 0, 0),
  yl = new F(0, 1, 0),
  Ml = new F(0, 0, 1),
  Sl = { type: 'added' },
  bh = { type: 'removed' },
  oi = { type: 'childadded', child: null },
  Ha = { type: 'childremoved', child: null },
  Me = class i extends hn {
    constructor() {
      (super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, 'id', { value: yh++ }),
        (this.uuid = _s()),
        (this.name = ''),
        (this.type = 'Object3D'),
        (this.parent = null),
        (this.children = []),
        (this.up = i.DEFAULT_UP.clone()));
      let t = new F(),
        e = new un(),
        n = new en(),
        s = new F(1, 1, 1);
      function r() {
        n.setFromEuler(e, !1);
      }
      function a() {
        e.setFromQuaternion(n, void 0, !1);
      }
      (e._onChange(r),
        n._onChange(a),
        Object.defineProperties(this, {
          position: { configurable: !0, enumerable: !0, value: t },
          rotation: { configurable: !0, enumerable: !0, value: e },
          quaternion: { configurable: !0, enumerable: !0, value: n },
          scale: { configurable: !0, enumerable: !0, value: s },
          modelViewMatrix: { value: new Kt() },
          normalMatrix: { value: new It() },
        }),
        (this.matrix = new Kt()),
        (this.matrixWorld = new Kt()),
        (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
        (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new $i()),
        (this.visible = !0),
        (this.castShadow = !1),
        (this.receiveShadow = !1),
        (this.frustumCulled = !0),
        (this.renderOrder = 0),
        (this.animations = []),
        (this.customDepthMaterial = void 0),
        (this.customDistanceMaterial = void 0),
        (this.static = !1),
        (this.userData = {}),
        (this.pivot = null));
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(t) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        this.matrix.premultiply(t),
        this.matrix.decompose(this.position, this.quaternion, this.scale),
        this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot));
    }
    applyQuaternion(t) {
      return (this.quaternion.premultiply(t), this);
    }
    setRotationFromAxisAngle(t, e) {
      this.quaternion.setFromAxisAngle(t, e);
    }
    setRotationFromEuler(t) {
      this.quaternion.setFromEuler(t, !0);
    }
    setRotationFromMatrix(t) {
      this.quaternion.setFromRotationMatrix(t);
    }
    setRotationFromQuaternion(t) {
      this.quaternion.copy(t);
    }
    rotateOnAxis(t, e) {
      return (ai.setFromAxisAngle(t, e), this.quaternion.multiply(ai), this);
    }
    rotateOnWorldAxis(t, e) {
      return (ai.setFromAxisAngle(t, e), this.quaternion.premultiply(ai), this);
    }
    rotateX(t) {
      return this.rotateOnAxis(vl, t);
    }
    rotateY(t) {
      return this.rotateOnAxis(yl, t);
    }
    rotateZ(t) {
      return this.rotateOnAxis(Ml, t);
    }
    translateOnAxis(t, e) {
      return (xl.copy(t).applyQuaternion(this.quaternion), this.position.add(xl.multiplyScalar(e)), this);
    }
    translateX(t) {
      return this.translateOnAxis(vl, t);
    }
    translateY(t) {
      return this.translateOnAxis(yl, t);
    }
    translateZ(t) {
      return this.translateOnAxis(Ml, t);
    }
    localToWorld(t) {
      return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld));
    }
    worldToLocal(t) {
      return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(xn.copy(this.matrixWorld).invert()));
    }
    lookAt(t, e, n) {
      t.isVector3 ? As.copy(t) : As.set(t, e, n);
      let s = this.parent;
      (this.updateWorldMatrix(!0, !1),
        Bi.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight ? xn.lookAt(Bi, As, this.up) : xn.lookAt(As, Bi, this.up),
        this.quaternion.setFromRotationMatrix(xn),
        s && (xn.extractRotation(s.matrixWorld), ai.setFromRotationMatrix(xn), this.quaternion.premultiply(ai.invert())));
    }
    add(t) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
        return this;
      }
      return t === this
        ? (Ct("Object3D.add: object can't be added as a child of itself.", t), this)
        : (t && t.isObject3D
            ? (t.removeFromParent(),
              (t.parent = this),
              this.children.push(t),
              t.dispatchEvent(Sl),
              (oi.child = t),
              this.dispatchEvent(oi),
              (oi.child = null))
            : Ct('Object3D.add: object not an instance of THREE.Object3D.', t),
          this);
    }
    remove(t) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      let e = this.children.indexOf(t);
      return (
        e !== -1 &&
          ((t.parent = null),
          this.children.splice(e, 1),
          t.dispatchEvent(bh),
          (Ha.child = t),
          this.dispatchEvent(Ha),
          (Ha.child = null)),
        this
      );
    }
    removeFromParent() {
      let t = this.parent;
      return (t !== null && t.remove(this), this);
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t) {
      return (
        this.updateWorldMatrix(!0, !1),
        xn.copy(this.matrixWorld).invert(),
        t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), xn.multiply(t.parent.matrixWorld)),
        t.applyMatrix4(xn),
        t.removeFromParent(),
        (t.parent = this),
        this.children.push(t),
        t.updateWorldMatrix(!1, !0),
        t.dispatchEvent(Sl),
        (oi.child = t),
        this.dispatchEvent(oi),
        (oi.child = null),
        this
      );
    }
    getObjectById(t) {
      return this.getObjectByProperty('id', t);
    }
    getObjectByName(t) {
      return this.getObjectByProperty('name', t);
    }
    getObjectByProperty(t, e) {
      if (this[t] === e) return this;
      for (let n = 0, s = this.children.length; n < s; n++) {
        let a = this.children[n].getObjectByProperty(t, e);
        if (a !== void 0) return a;
      }
    }
    getObjectsByProperty(t, e, n = []) {
      this[t] === e && n.push(this);
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(t, e, n);
      return n;
    }
    getWorldPosition(t) {
      return (this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld));
    }
    getWorldQuaternion(t) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Bi, t, Mh), t);
    }
    getWorldScale(t) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Bi, Sh, t), t);
    }
    getWorldDirection(t) {
      this.updateWorldMatrix(!0, !1);
      let e = this.matrixWorld.elements;
      return t.set(e[8], e[9], e[10]).normalize();
    }
    raycast() {}
    intersectsFrustum() {
      return !0;
    }
    traverse(t) {
      t(this);
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
    }
    traverseVisible(t) {
      if (this.visible === !1) return;
      t(this);
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
    }
    traverseAncestors(t) {
      let e = this.parent;
      e !== null && (t(e), e.traverseAncestors(t));
    }
    updateMatrix() {
      this.matrix.compose(this.position, this.quaternion, this.scale);
      let t = this.pivot;
      if (t !== null) {
        let e = t.x,
          n = t.y,
          s = t.z,
          r = this.matrix.elements;
        ((r[12] += e - r[0] * e - r[4] * n - r[8] * s),
          (r[13] += n - r[1] * e - r[5] * n - r[9] * s),
          (r[14] += s - r[2] * e - r[6] * n - r[10] * s));
      }
      this.matrixWorldNeedsUpdate = !0;
    }
    updateMatrixWorld(t) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || t) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (t = !0)));
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
    }
    updateWorldMatrix(t, e, n = !1) {
      let s = this.parent;
      if (
        (t === !0 && s !== null && s.updateWorldMatrix(!0, !1),
        this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || n) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (n = !0)),
        e === !0)
      ) {
        let r = this.children;
        for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(!1, !0, n);
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == 'string',
        n = {};
      e &&
        ((t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }),
        (n.metadata = { version: 4.7, type: 'Object', generator: 'Object3D.toJSON' }));
      let s = {};
      ((s.uuid = this.uuid),
        (s.type = this.type),
        (s.name = this.name),
        (s.castShadow = this.castShadow),
        (s.receiveShadow = this.receiveShadow),
        (s.visible = this.visible),
        (s.frustumCulled = this.frustumCulled),
        (s.renderOrder = this.renderOrder),
        (s.static = this.static),
        (s.matrixAutoUpdate = this.matrixAutoUpdate),
        Object.keys(this.userData).length > 0 && (s.userData = this.userData),
        (s.layers = this.layers.mask),
        (s.matrix = this.matrix.toArray()),
        (s.up = this.up.toArray()),
        this.pivot !== null && (s.pivot = this.pivot.toArray()),
        this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)),
        this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()),
        this.isInstancedMesh &&
          ((s.type = 'InstancedMesh'),
          (s.count = this.count),
          (s.instanceMatrix = this.instanceMatrix.toJSON()),
          this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())),
        this.isBatchedMesh &&
          ((s.type = 'BatchedMesh'),
          (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
          (s.sortObjects = this.sortObjects),
          (s.drawRanges = this._drawRanges),
          (s.reservedRanges = this._reservedRanges),
          (s.geometryInfo = this._geometryInfo.map((o) => ({
            ...o,
            boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
            boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0,
          }))),
          (s.instanceInfo = this._instanceInfo.map((o) => ({ ...o }))),
          (s.availableInstanceIds = this._availableInstanceIds.slice()),
          (s.availableGeometryIds = this._availableGeometryIds.slice()),
          (s.nextIndexStart = this._nextIndexStart),
          (s.nextVertexStart = this._nextVertexStart),
          (s.geometryCount = this._geometryCount),
          (s.maxInstanceCount = this._maxInstanceCount),
          (s.maxVertexCount = this._maxVertexCount),
          (s.maxIndexCount = this._maxIndexCount),
          (s.geometryInitialized = this._geometryInitialized),
          (s.matricesTexture = this._matricesTexture.toJSON(t)),
          (s.indirectTexture = this._indirectTexture.toJSON(t)),
          this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)),
          this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
          this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON())));
      function r(o, c) {
        return (o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid);
      }
      if (this.isScene)
        (this.background &&
          (this.background.isColor
            ? (s.background = this.background.toJSON())
            : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)),
          this.environment &&
            this.environment.isTexture &&
            this.environment.isRenderTargetTexture !== !0 &&
            (s.environment = this.environment.toJSON(t).uuid));
      else if (this.isMesh || this.isLine || this.isPoints) {
        s.geometry = r(t.geometries, this.geometry);
        let o = this.geometry.parameters;
        if (o !== void 0 && o.shapes !== void 0) {
          let c = o.shapes;
          if (Array.isArray(c))
            for (let l = 0, u = c.length; l < u; l++) {
              let p = c[l];
              r(t.shapes, p);
            }
          else r(t.shapes, c);
        }
      }
      if (
        (this.isSkinnedMesh &&
          ((s.bindMode = this.bindMode),
          (s.bindMatrix = this.bindMatrix.toArray()),
          this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
        this.material !== void 0)
      )
        if (Array.isArray(this.material)) {
          let o = [];
          for (let c = 0, l = this.material.length; c < l; c++) o.push(r(t.materials, this.material[c]));
          s.material = o;
        } else s.material = r(t.materials, this.material);
      if (this.children.length > 0) {
        s.children = [];
        for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(t).object);
      }
      if (this.animations.length > 0) {
        s.animations = [];
        for (let o = 0; o < this.animations.length; o++) {
          let c = this.animations[o];
          s.animations.push(r(t.animations, c));
        }
      }
      if (e) {
        let o = a(t.geometries),
          c = a(t.materials),
          l = a(t.textures),
          u = a(t.images),
          p = a(t.shapes),
          h = a(t.skeletons),
          f = a(t.animations),
          _ = a(t.nodes);
        (o.length > 0 && (n.geometries = o),
          c.length > 0 && (n.materials = c),
          l.length > 0 && (n.textures = l),
          u.length > 0 && (n.images = u),
          p.length > 0 && (n.shapes = p),
          h.length > 0 && (n.skeletons = h),
          f.length > 0 && (n.animations = f),
          _.length > 0 && (n.nodes = _));
      }
      return ((n.object = s), n);
      function a(o) {
        let c = [];
        for (let l in o) {
          let u = o[l];
          (delete u.metadata, c.push(u));
        }
        return c;
      }
    }
    clone(t) {
      return new this.constructor().copy(this, t);
    }
    copy(t, e = !0) {
      if (
        ((this.name = t.name),
        this.up.copy(t.up),
        this.position.copy(t.position),
        (this.rotation.order = t.rotation.order),
        this.quaternion.copy(t.quaternion),
        this.scale.copy(t.scale),
        (this.pivot = t.pivot !== null ? t.pivot.clone() : null),
        this.matrix.copy(t.matrix),
        this.matrixWorld.copy(t.matrixWorld),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
        (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
        (this.layers.mask = t.layers.mask),
        (this.visible = t.visible),
        (this.castShadow = t.castShadow),
        (this.receiveShadow = t.receiveShadow),
        (this.frustumCulled = t.frustumCulled),
        (this.renderOrder = t.renderOrder),
        (this.static = t.static),
        (this.animations = t.animations.slice()),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        e === !0)
      )
        for (let n = 0; n < t.children.length; n++) {
          let s = t.children[n];
          this.add(s.clone());
        }
      return this;
    }
    dispose() {
      this.dispatchEvent({ type: 'dispose' });
    }
  };
Me.DEFAULT_UP = new F(0, 1, 0);
Me.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var Bn = class extends Me {
    constructor() {
      (super(), (this.isGroup = !0), (this.type = 'Group'));
    }
  },
  Th = { type: 'move' },
  Ai = class {
    constructor() {
      ((this._targetRay = null), (this._grip = null), (this._hand = null));
    }
    getHandSpace() {
      return (
        this._hand === null &&
          ((this._hand = new Bn()),
          (this._hand.matrixAutoUpdate = !1),
          (this._hand.visible = !1),
          (this._hand.joints = {}),
          (this._hand.inputState = { pinching: !1 })),
        this._hand
      );
    }
    getTargetRaySpace() {
      return (
        this._targetRay === null &&
          ((this._targetRay = new Bn()),
          (this._targetRay.matrixAutoUpdate = !1),
          (this._targetRay.visible = !1),
          (this._targetRay.hasLinearVelocity = !1),
          (this._targetRay.linearVelocity = new F()),
          (this._targetRay.hasAngularVelocity = !1),
          (this._targetRay.angularVelocity = new F())),
        this._targetRay
      );
    }
    getGripSpace() {
      return (
        this._grip === null &&
          ((this._grip = new Bn()),
          (this._grip.matrixAutoUpdate = !1),
          (this._grip.visible = !1),
          (this._grip.hasLinearVelocity = !1),
          (this._grip.linearVelocity = new F()),
          (this._grip.hasAngularVelocity = !1),
          (this._grip.angularVelocity = new F()),
          (this._grip.eventsEnabled = !1)),
        this._grip
      );
    }
    dispatchEvent(t) {
      return (
        this._targetRay !== null && this._targetRay.dispatchEvent(t),
        this._grip !== null && this._grip.dispatchEvent(t),
        this._hand !== null && this._hand.dispatchEvent(t),
        this
      );
    }
    connect(t) {
      if (t && t.hand) {
        let e = this._hand;
        if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
      }
      return (this.dispatchEvent({ type: 'connected', data: t }), this);
    }
    disconnect(t) {
      return (
        this.dispatchEvent({ type: 'disconnected', data: t }),
        this._targetRay !== null && (this._targetRay.visible = !1),
        this._grip !== null && (this._grip.visible = !1),
        this._hand !== null && (this._hand.visible = !1),
        this
      );
    }
    update(t, e, n) {
      let s = null,
        r = null,
        a = null,
        o = this._targetRay,
        c = this._grip,
        l = this._hand;
      if (t && e.session.visibilityState !== 'visible-blurred') {
        if (l && t.hand) {
          a = !0;
          for (let b of t.hand.values()) {
            let m = e.getJointPose(b, n),
              d = this._getHandJoint(l, b);
            (m !== null &&
              (d.matrix.fromArray(m.transform.matrix),
              d.matrix.decompose(d.position, d.quaternion, d.scale),
              (d.matrixWorldNeedsUpdate = !0),
              (d.jointRadius = m.radius)),
              (d.visible = m !== null));
          }
          let u = l.joints['index-finger-tip'],
            p = l.joints['thumb-tip'],
            h = u.position.distanceTo(p.position),
            f = 0.02,
            _ = 0.005;
          l.inputState.pinching && h > f + _
            ? ((l.inputState.pinching = !1), this.dispatchEvent({ type: 'pinchend', handedness: t.handedness, target: this }))
            : !l.inputState.pinching &&
              h <= f - _ &&
              ((l.inputState.pinching = !0), this.dispatchEvent({ type: 'pinchstart', handedness: t.handedness, target: this }));
        } else
          c !== null &&
            t.gripSpace &&
            ((r = e.getPose(t.gripSpace, n)),
            r !== null &&
              (c.matrix.fromArray(r.transform.matrix),
              c.matrix.decompose(c.position, c.quaternion, c.scale),
              (c.matrixWorldNeedsUpdate = !0),
              r.linearVelocity
                ? ((c.hasLinearVelocity = !0), c.linearVelocity.copy(r.linearVelocity))
                : (c.hasLinearVelocity = !1),
              r.angularVelocity
                ? ((c.hasAngularVelocity = !0), c.angularVelocity.copy(r.angularVelocity))
                : (c.hasAngularVelocity = !1),
              c.eventsEnabled && c.dispatchEvent({ type: 'gripUpdated', data: t, target: this })));
        o !== null &&
          ((s = e.getPose(t.targetRaySpace, n)),
          s === null && r !== null && (s = r),
          s !== null &&
            (o.matrix.fromArray(s.transform.matrix),
            o.matrix.decompose(o.position, o.quaternion, o.scale),
            (o.matrixWorldNeedsUpdate = !0),
            s.linearVelocity ? ((o.hasLinearVelocity = !0), o.linearVelocity.copy(s.linearVelocity)) : (o.hasLinearVelocity = !1),
            s.angularVelocity
              ? ((o.hasAngularVelocity = !0), o.angularVelocity.copy(s.angularVelocity))
              : (o.hasAngularVelocity = !1),
            this.dispatchEvent(Th)));
      }
      return (
        o !== null && (o.visible = s !== null),
        c !== null && (c.visible = r !== null),
        l !== null && (l.visible = a !== null),
        this
      );
    }
    _getHandJoint(t, e) {
      if (t.joints[e.jointName] === void 0) {
        let n = new Bn();
        ((n.matrixAutoUpdate = !1), (n.visible = !1), (t.joints[e.jointName] = n), t.add(n));
      }
      return t.joints[e.jointName];
    }
  },
  Tc = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  Dn = { h: 0, s: 0, l: 0 },
  Es = { h: 0, s: 0, l: 0 };
function Wa(i, t, e) {
  return (
    e < 0 && (e += 1),
    e > 1 && (e -= 1),
    e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i
  );
}
var zt = class {
    constructor(t, e, n) {
      return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(t, e, n));
    }
    set(t, e, n) {
      if (e === void 0 && n === void 0) {
        let s = t;
        s && s.isColor ? this.copy(s) : typeof s == 'number' ? this.setHex(s) : typeof s == 'string' && this.setStyle(s);
      } else this.setRGB(t, e, n);
      return this;
    }
    setScalar(t) {
      return ((this.r = t), (this.g = t), (this.b = t), this);
    }
    setHex(t, e = De) {
      return (
        (t = Math.floor(t)),
        (this.r = ((t >> 16) & 255) / 255),
        (this.g = ((t >> 8) & 255) / 255),
        (this.b = (t & 255) / 255),
        Ht.colorSpaceToWorking(this, e),
        this
      );
    }
    setRGB(t, e, n, s = Ht.workingColorSpace) {
      return ((this.r = t), (this.g = e), (this.b = n), Ht.colorSpaceToWorking(this, s), this);
    }
    setHSL(t, e, n, s = Ht.workingColorSpace) {
      if (((t = dh(t, 1)), (e = Wt(e, 0, 1)), (n = Wt(n, 0, 1)), e === 0)) this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
          a = 2 * n - r;
        ((this.r = Wa(a, r, t + 1 / 3)), (this.g = Wa(a, r, t)), (this.b = Wa(a, r, t - 1 / 3)));
      }
      return (Ht.colorSpaceToWorking(this, s), this);
    }
    setStyle(t, e = De) {
      function n(r) {
        r !== void 0 && parseFloat(r) < 1 && Rt('Color: Alpha component of ' + t + ' will be ignored.');
      }
      let s;
      if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
        let r,
          a = s[1],
          o = s[2];
        switch (a) {
          case 'rgb':
          case 'rgba':
            if ((r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)))
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(255, parseInt(r[1], 10)) / 255,
                  Math.min(255, parseInt(r[2], 10)) / 255,
                  Math.min(255, parseInt(r[3], 10)) / 255,
                  e,
                )
              );
            if (
              (r =
                /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  o,
                ))
            )
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(100, parseFloat(r[1])) / 100,
                  Math.min(100, parseFloat(r[2])) / 100,
                  Math.min(100, parseFloat(r[3])) / 100,
                  e,
                )
              );
            break;
          case 'hsl':
          case 'hsla':
            if (
              (r =
                /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                  o,
                ))
            )
              return (n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e));
            break;
          default:
            Rt('Color: Unknown color model ' + t);
        }
      } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
        let r = s[1],
          a = r.length;
        if (a === 3)
          return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
        if (a === 6) return this.setHex(parseInt(r, 16), e);
        Rt('Color: Invalid hex color ' + t);
      } else if (t && t.length > 0) return this.setColorName(t, e);
      return this;
    }
    setColorName(t, e = De) {
      let n = Tc[t.toLowerCase()];
      return (n !== void 0 ? this.setHex(n, e) : Rt('Color: Unknown color ' + t), this);
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t) {
      return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
    }
    copySRGBToLinear(t) {
      return ((this.r = bn(t.r)), (this.g = bn(t.g)), (this.b = bn(t.b)), this);
    }
    copyLinearToSRGB(t) {
      return ((this.r = vi(t.r)), (this.g = vi(t.g)), (this.b = vi(t.b)), this);
    }
    convertSRGBToLinear() {
      return (this.copySRGBToLinear(this), this);
    }
    convertLinearToSRGB() {
      return (this.copyLinearToSRGB(this), this);
    }
    getHex(t = De) {
      return (
        Ht.workingToColorSpace(Ae.copy(this), t),
        Math.round(Wt(Ae.r * 255, 0, 255)) * 65536 + Math.round(Wt(Ae.g * 255, 0, 255)) * 256 + Math.round(Wt(Ae.b * 255, 0, 255))
      );
    }
    getHexString(t = De) {
      return ('000000' + this.getHex(t).toString(16)).slice(-6);
    }
    getHSL(t, e = Ht.workingColorSpace) {
      Ht.workingToColorSpace(Ae.copy(this), e);
      let n = Ae.r,
        s = Ae.g,
        r = Ae.b,
        a = Math.max(n, s, r),
        o = Math.min(n, s, r),
        c,
        l,
        u = (o + a) / 2;
      if (o === a) ((c = 0), (l = 0));
      else {
        let p = a - o;
        switch (((l = u <= 0.5 ? p / (a + o) : p / (2 - a - o)), a)) {
          case n:
            c = (s - r) / p + (s < r ? 6 : 0);
            break;
          case s:
            c = (r - n) / p + 2;
            break;
          case r:
            c = (n - s) / p + 4;
            break;
        }
        c /= 6;
      }
      return ((t.h = c), (t.s = l), (t.l = u), t);
    }
    getRGB(t, e = Ht.workingColorSpace) {
      return (Ht.workingToColorSpace(Ae.copy(this), e), (t.r = Ae.r), (t.g = Ae.g), (t.b = Ae.b), t);
    }
    getStyle(t = De) {
      Ht.workingToColorSpace(Ae.copy(this), t);
      let e = Ae.r,
        n = Ae.g,
        s = Ae.b;
      return t !== De
        ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
        : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
    }
    offsetHSL(t, e, n) {
      return (this.getHSL(Dn), this.setHSL(Dn.h + t, Dn.s + e, Dn.l + n));
    }
    add(t) {
      return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
    }
    addColors(t, e) {
      return ((this.r = t.r + e.r), (this.g = t.g + e.g), (this.b = t.b + e.b), this);
    }
    addScalar(t) {
      return ((this.r += t), (this.g += t), (this.b += t), this);
    }
    sub(t) {
      return (
        (this.r = Math.max(0, this.r - t.r)),
        (this.g = Math.max(0, this.g - t.g)),
        (this.b = Math.max(0, this.b - t.b)),
        this
      );
    }
    multiply(t) {
      return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
    }
    multiplyScalar(t) {
      return ((this.r *= t), (this.g *= t), (this.b *= t), this);
    }
    lerp(t, e) {
      return ((this.r += (t.r - this.r) * e), (this.g += (t.g - this.g) * e), (this.b += (t.b - this.b) * e), this);
    }
    lerpColors(t, e, n) {
      return ((this.r = t.r + (e.r - t.r) * n), (this.g = t.g + (e.g - t.g) * n), (this.b = t.b + (e.b - t.b) * n), this);
    }
    lerpHSL(t, e) {
      (this.getHSL(Dn), t.getHSL(Es));
      let n = Ba(Dn.h, Es.h, e),
        s = Ba(Dn.s, Es.s, e),
        r = Ba(Dn.l, Es.l, e);
      return (this.setHSL(n, s, r), this);
    }
    setFromVector3(t) {
      return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
    }
    applyMatrix3(t) {
      let e = this.r,
        n = this.g,
        s = this.b,
        r = t.elements;
      return (
        (this.r = r[0] * e + r[3] * n + r[6] * s),
        (this.g = r[1] * e + r[4] * n + r[7] * s),
        (this.b = r[2] * e + r[5] * n + r[8] * s),
        this
      );
    }
    equals(t) {
      return t.r === this.r && t.g === this.g && t.b === this.b;
    }
    fromArray(t, e = 0) {
      return ((this.r = t[e]), (this.g = t[e + 1]), (this.b = t[e + 2]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.r = t.getX(e)), (this.g = t.getY(e)), (this.b = t.getZ(e)), this);
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      (yield this.r, yield this.g, yield this.b);
    }
  },
  Ae = new zt();
zt.NAMES = Tc;
var cr = class extends Me {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = 'Scene'),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new un()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new un()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < 'u' && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent('observe', { detail: this })));
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        (this.background = t.background !== null ? t.background.clone() : null),
        (this.environment = t.environment !== null ? t.environment.clone() : null),
        (this.fog = t.fog !== null ? t.fog.clone() : null),
        (this.backgroundBlurriness = t.backgroundBlurriness),
        (this.backgroundIntensity = t.backgroundIntensity),
        this.backgroundRotation.copy(t.backgroundRotation),
        (this.environmentIntensity = t.environmentIntensity),
        this.environmentRotation.copy(t.environmentRotation),
        (this.overrideMaterial = t.overrideMaterial !== null ? t.overrideMaterial.clone() : null),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        this.fog !== null && (e.object.fog = this.fog.toJSON()),
        (e.object.backgroundBlurriness = this.backgroundBlurriness),
        (e.object.backgroundIntensity = this.backgroundIntensity),
        (e.object.backgroundRotation = this.backgroundRotation.toArray()),
        (e.object.environmentIntensity = this.environmentIntensity),
        (e.object.environmentRotation = this.environmentRotation.toArray()),
        e
      );
    }
  },
  Qe = new F(),
  vn = new F(),
  Xa = new F(),
  yn = new F(),
  li = new F(),
  ci = new F(),
  bl = new F(),
  qa = new F(),
  Ya = new F(),
  Za = new F(),
  Ja = new se(),
  $a = new se(),
  Ka = new se(),
  On = class i {
    constructor(t = new F(), e = new F(), n = new F()) {
      ((this.a = t), (this.b = e), (this.c = n));
    }
    static getNormal(t, e, n, s) {
      (s.subVectors(n, e), Qe.subVectors(t, e), s.cross(Qe));
      let r = s.lengthSq();
      return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
    }
    static getBarycoord(t, e, n, s, r) {
      (Qe.subVectors(s, e), vn.subVectors(n, e), Xa.subVectors(t, e));
      let a = Qe.dot(Qe),
        o = Qe.dot(vn),
        c = Qe.dot(Xa),
        l = vn.dot(vn),
        u = vn.dot(Xa),
        p = a * l - o * o;
      if (p === 0) return (r.set(0, 0, 0), null);
      let h = 1 / p,
        f = (l * c - o * u) * h,
        _ = (a * u - o * c) * h;
      return r.set(1 - f - _, _, f);
    }
    static containsPoint(t, e, n, s) {
      return this.getBarycoord(t, e, n, s, yn) === null ? !1 : yn.x >= 0 && yn.y >= 0 && yn.x + yn.y <= 1;
    }
    static getInterpolation(t, e, n, s, r, a, o, c) {
      return this.getBarycoord(t, e, n, s, yn) === null
        ? ((c.x = 0), (c.y = 0), 'z' in c && (c.z = 0), 'w' in c && (c.w = 0), null)
        : (c.setScalar(0), c.addScaledVector(r, yn.x), c.addScaledVector(a, yn.y), c.addScaledVector(o, yn.z), c);
    }
    static getInterpolatedAttribute(t, e, n, s, r, a) {
      return (
        Ja.setScalar(0),
        $a.setScalar(0),
        Ka.setScalar(0),
        Ja.fromBufferAttribute(t, e),
        $a.fromBufferAttribute(t, n),
        Ka.fromBufferAttribute(t, s),
        a.setScalar(0),
        a.addScaledVector(Ja, r.x),
        a.addScaledVector($a, r.y),
        a.addScaledVector(Ka, r.z),
        a
      );
    }
    static isFrontFacing(t, e, n, s) {
      return (Qe.subVectors(n, e), vn.subVectors(t, e), Qe.cross(vn).dot(s) < 0);
    }
    set(t, e, n) {
      return (this.a.copy(t), this.b.copy(e), this.c.copy(n), this);
    }
    setFromPointsAndIndices(t, e, n, s) {
      return (this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this);
    }
    setFromAttributeAndIndices(t, e, n, s) {
      return (this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
    }
    getArea() {
      return (Qe.subVectors(this.c, this.b), vn.subVectors(this.a, this.b), Qe.cross(vn).length() * 0.5);
    }
    getMidpoint(t) {
      return t
        .addVectors(this.a, this.b)
        .add(this.c)
        .multiplyScalar(1 / 3);
    }
    getNormal(t) {
      return i.getNormal(this.a, this.b, this.c, t);
    }
    getPlane(t) {
      return t.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t, e) {
      return i.getBarycoord(t, this.a, this.b, this.c, e);
    }
    getInterpolation(t, e, n, s, r) {
      return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
    }
    containsPoint(t) {
      return i.containsPoint(t, this.a, this.b, this.c);
    }
    isFrontFacing(t) {
      return i.isFrontFacing(this.a, this.b, this.c, t);
    }
    intersectsBox(t) {
      return t.intersectsTriangle(this);
    }
    closestPointToPoint(t, e) {
      let n = this.a,
        s = this.b,
        r = this.c,
        a,
        o;
      (li.subVectors(s, n), ci.subVectors(r, n), qa.subVectors(t, n));
      let c = li.dot(qa),
        l = ci.dot(qa);
      if (c <= 0 && l <= 0) return e.copy(n);
      Ya.subVectors(t, s);
      let u = li.dot(Ya),
        p = ci.dot(Ya);
      if (u >= 0 && p <= u) return e.copy(s);
      let h = c * p - u * l;
      if (h <= 0 && c >= 0 && u <= 0 && c - u > 0) return ((a = c / (c - u)), e.copy(n).addScaledVector(li, a));
      Za.subVectors(t, r);
      let f = li.dot(Za),
        _ = ci.dot(Za);
      if (_ >= 0 && f <= _) return e.copy(r);
      let b = f * l - c * _;
      if (b <= 0 && l >= 0 && _ <= 0) return ((o = l / (l - _)), e.copy(n).addScaledVector(ci, o));
      let m = u * _ - f * p;
      if (m <= 0 && p - u >= 0 && f - _ >= 0)
        return (bl.subVectors(r, s), (o = (p - u) / (p - u + (f - _))), e.copy(s).addScaledVector(bl, o));
      let d = 1 / (m + b + h);
      return ((a = b * d), (o = h * d), e.copy(n).addScaledVector(li, a).addScaledVector(ci, o));
    }
    equals(t) {
      return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
    }
  },
  dn = class {
    constructor(t = new F(1 / 0, 1 / 0, 1 / 0), e = new F(-1 / 0, -1 / 0, -1 / 0)) {
      ((this.isBox3 = !0), (this.min = t), (this.max = e));
    }
    set(t, e) {
      return (this.min.copy(t), this.max.copy(e), this);
    }
    setFromArray(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(je.fromArray(t, e));
      return this;
    }
    setFromBufferAttribute(t) {
      this.makeEmpty();
      for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(je.fromBufferAttribute(t, e));
      return this;
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
      return this;
    }
    setFromCenterAndSize(t, e) {
      let n = je.copy(e).multiplyScalar(0.5);
      return (this.min.copy(t).sub(n), this.max.copy(t).add(n), this);
    }
    setFromObject(t, e = !1) {
      return (this.makeEmpty(), this.expandByObject(t, e));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (this.min.copy(t.min), this.max.copy(t.max), this);
    }
    makeEmpty() {
      return ((this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this);
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
      return (this.min.min(t), this.max.max(t), this);
    }
    expandByVector(t) {
      return (this.min.sub(t), this.max.add(t), this);
    }
    expandByScalar(t) {
      return (this.min.addScalar(-t), this.max.addScalar(t), this);
    }
    expandByObject(t, e = !1) {
      t.updateWorldMatrix(!1, !1);
      let n = t.geometry;
      if (n !== void 0) {
        let r = n.getAttribute('position');
        if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0 && t.isBatchedMesh !== !0)
          for (let a = 0, o = r.count; a < o; a++)
            (t.isMesh === !0 ? t.getVertexPosition(a, je) : je.fromBufferAttribute(r, a),
              je.applyMatrix4(t.matrixWorld),
              this.expandByPoint(je));
        else
          (t.boundingBox !== void 0
            ? (t.boundingBox === null && t.computeBoundingBox(), ws.copy(t.boundingBox))
            : (n.boundingBox === null && n.computeBoundingBox(), ws.copy(n.boundingBox)),
            ws.applyMatrix4(t.matrixWorld),
            this.union(ws));
      }
      let s = t.children;
      for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], e);
      return this;
    }
    containsPoint(t) {
      return (
        t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z
      );
    }
    containsBox(t) {
      return (
        this.min.x <= t.min.x &&
        t.max.x <= this.max.x &&
        this.min.y <= t.min.y &&
        t.max.y <= this.max.y &&
        this.min.z <= t.min.z &&
        t.max.z <= this.max.z
      );
    }
    getParameter(t, e) {
      return e.set(
        (t.x - this.min.x) / (this.max.x - this.min.x),
        (t.y - this.min.y) / (this.max.y - this.min.y),
        (t.z - this.min.z) / (this.max.z - this.min.z),
      );
    }
    intersectsBox(t) {
      return (
        t.max.x >= this.min.x &&
        t.min.x <= this.max.x &&
        t.max.y >= this.min.y &&
        t.min.y <= this.max.y &&
        t.max.z >= this.min.z &&
        t.min.z <= this.max.z
      );
    }
    intersectsSphere(t) {
      return (this.clampPoint(t.center, je), je.distanceToSquared(t.center) <= t.radius * t.radius);
    }
    intersectsPlane(t) {
      let e, n;
      return (
        t.normal.x > 0
          ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
          : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
        t.normal.y > 0
          ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
          : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
        t.normal.z > 0
          ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
          : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
        e <= -t.constant && n >= -t.constant
      );
    }
    intersectsTriangle(t) {
      if (this.isEmpty()) return !1;
      (this.getCenter(zi),
        Rs.subVectors(this.max, zi),
        hi.subVectors(t.a, zi),
        ui.subVectors(t.b, zi),
        di.subVectors(t.c, zi),
        Nn.subVectors(ui, hi),
        Un.subVectors(di, ui),
        Zn.subVectors(hi, di));
      let e = [
        0,
        -Nn.z,
        Nn.y,
        0,
        -Un.z,
        Un.y,
        0,
        -Zn.z,
        Zn.y,
        Nn.z,
        0,
        -Nn.x,
        Un.z,
        0,
        -Un.x,
        Zn.z,
        0,
        -Zn.x,
        -Nn.y,
        Nn.x,
        0,
        -Un.y,
        Un.x,
        0,
        -Zn.y,
        Zn.x,
        0,
      ];
      return !Qa(e, hi, ui, di, Rs) || ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Qa(e, hi, ui, di, Rs))
        ? !1
        : (Cs.crossVectors(Nn, Un), (e = [Cs.x, Cs.y, Cs.z]), Qa(e, hi, ui, di, Rs));
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
      return this.clampPoint(t, je).distanceTo(t);
    }
    getBoundingSphere(t) {
      return (this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), (t.radius = this.getSize(je).length() * 0.5)), t);
    }
    intersect(t) {
      return (this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this);
    }
    union(t) {
      return (this.min.min(t.min), this.max.max(t.max), this);
    }
    applyMatrix4(t) {
      return this.isEmpty()
        ? this
        : (Mn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
          Mn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
          Mn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
          Mn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
          Mn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
          Mn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
          Mn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
          Mn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
          this.setFromPoints(Mn),
          this);
    }
    translate(t) {
      return (this.min.add(t), this.max.add(t), this);
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max);
    }
    toJSON() {
      return { min: this.min.toArray(), max: this.max.toArray() };
    }
    fromJSON(t) {
      return (this.min.fromArray(t.min), this.max.fromArray(t.max), this);
    }
  },
  Mn = [new F(), new F(), new F(), new F(), new F(), new F(), new F(), new F()],
  je = new F(),
  ws = new dn(),
  hi = new F(),
  ui = new F(),
  di = new F(),
  Nn = new F(),
  Un = new F(),
  Zn = new F(),
  zi = new F(),
  Rs = new F(),
  Cs = new F(),
  Jn = new F();
function Qa(i, t, e, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    Jn.fromArray(i, r);
    let o = s.x * Math.abs(Jn.x) + s.y * Math.abs(Jn.y) + s.z * Math.abs(Jn.z),
      c = t.dot(Jn),
      l = e.dot(Jn),
      u = n.dot(Jn);
    if (Math.max(-Math.max(c, l, u), Math.min(c, l, u)) > o) return !1;
  }
  return !0;
}
var ce = new F(),
  Is = new Lt(),
  Ah = 0,
  Ye = class extends hn {
    constructor(t, e, n = !1) {
      if ((super(), Array.isArray(t))) throw new TypeError('THREE.BufferAttribute: array should be a Typed Array.');
      ((this.isBufferAttribute = !0),
        Object.defineProperty(this, 'id', { value: Ah++ }),
        (this.name = ''),
        (this.array = t),
        (this.itemSize = e),
        (this.count = t !== void 0 ? t.length / e : 0),
        (this.normalized = n),
        (this.usage = xc),
        (this.updateRanges = []),
        (this.gpuType = Ze),
        (this.version = 0),
        (this._normalizationScale = t !== void 0 ? Bo(t) : void 0));
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setUsage(t) {
      return ((this.usage = t), this);
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.array = new t.array.constructor(t.array)),
        (this.itemSize = t.itemSize),
        (this.count = t.count),
        (this.normalized = t.normalized),
        (this.usage = t.usage),
        (this.gpuType = t.gpuType),
        (this._normalizationScale = t._normalizationScale),
        this
      );
    }
    copyAt(t, e, n) {
      ((t *= this.itemSize), (n *= e.itemSize));
      for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[n + s];
      return this;
    }
    copyArray(t) {
      return (this.array.set(t), this);
    }
    applyMatrix3(t) {
      if (this.itemSize === 2)
        for (let e = 0, n = this.count; e < n; e++)
          (Is.fromBufferAttribute(this, e), Is.applyMatrix3(t), this.setXY(e, Is.x, Is.y));
      else if (this.itemSize === 3)
        for (let e = 0, n = this.count; e < n; e++)
          (ce.fromBufferAttribute(this, e), ce.applyMatrix3(t), this.setXYZ(e, ce.x, ce.y, ce.z));
      return this;
    }
    applyMatrix4(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (ce.fromBufferAttribute(this, e), ce.applyMatrix4(t), this.setXYZ(e, ce.x, ce.y, ce.z));
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (ce.fromBufferAttribute(this, e), ce.applyNormalMatrix(t), this.setXYZ(e, ce.x, ce.y, ce.z));
      return this;
    }
    transformDirection(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (ce.fromBufferAttribute(this, e), ce.transformDirection(t), this.setXYZ(e, ce.x, ce.y, ce.z));
      return this;
    }
    set(t, e = 0) {
      return (this.array.set(t, e), this);
    }
    getComponent(t, e) {
      let n = this.array[t * this.itemSize + e];
      return (this.normalized && (n = this._denormalize(n)), n);
    }
    setComponent(t, e, n) {
      return (this.normalized && (n = this._normalize(n)), (this.array[t * this.itemSize + e] = n), this);
    }
    getX(t) {
      let e = this.array[t * this.itemSize];
      return (this.normalized && (e = this._denormalize(e)), e);
    }
    setX(t, e) {
      return (this.normalized && (e = this._normalize(e)), (this.array[t * this.itemSize] = e), this);
    }
    getY(t) {
      let e = this.array[t * this.itemSize + 1];
      return (this.normalized && (e = this._denormalize(e)), e);
    }
    setY(t, e) {
      return (this.normalized && (e = this._normalize(e)), (this.array[t * this.itemSize + 1] = e), this);
    }
    getZ(t) {
      let e = this.array[t * this.itemSize + 2];
      return (this.normalized && (e = this._denormalize(e)), e);
    }
    setZ(t, e) {
      return (this.normalized && (e = this._normalize(e)), (this.array[t * this.itemSize + 2] = e), this);
    }
    getW(t) {
      let e = this.array[t * this.itemSize + 3];
      return (this.normalized && (e = this._denormalize(e)), e);
    }
    setW(t, e) {
      return (this.normalized && (e = this._normalize(e)), (this.array[t * this.itemSize + 3] = e), this);
    }
    setXY(t, e, n) {
      return (
        (t *= this.itemSize),
        this.normalized && ((e = this._normalize(e)), (n = this._normalize(n))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        this
      );
    }
    setXYZ(t, e, n, s) {
      return (
        (t *= this.itemSize),
        this.normalized && ((e = this._normalize(e)), (n = this._normalize(n)), (s = this._normalize(s))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        (this.array[t + 2] = s),
        this
      );
    }
    setXYZW(t, e, n, s, r) {
      return (
        (t *= this.itemSize),
        this.normalized &&
          ((e = this._normalize(e)), (n = this._normalize(n)), (s = this._normalize(s)), (r = this._normalize(r))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        (this.array[t + 2] = s),
        (this.array[t + 3] = r),
        this
      );
    }
    onUpload(t) {
      return ((this.onUploadCallback = t), this);
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let t = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized,
      };
      return ((t.name = this.name), (t.usage = this.usage), (t.gpuType = this.gpuType), t);
    }
    dispose() {
      this.dispatchEvent({ type: 'dispose' });
    }
    _denormalize(t) {
      let e = this._normalizationScale;
      return e !== void 0 ? Math.max(t / e, -1) : fh(t, this.array);
    }
    _normalize(t) {
      let e = this._normalizationScale;
      return e !== void 0 ? Math.round(t * e) : ph(t, this.array);
    }
  };
var Ki = class extends Ye {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var Qi = class extends Ye {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var Zt = class extends Ye {
    constructor(t, e, n) {
      super(new Float32Array(t), e, n);
    }
  },
  Eh = new dn(),
  Gi = new F(),
  ja = new F(),
  An = class {
    constructor(t = new F(), e = -1) {
      ((this.isSphere = !0), (this.center = t), (this.radius = e));
    }
    set(t, e) {
      return (this.center.copy(t), (this.radius = e), this);
    }
    setFromPoints(t, e) {
      let n = this.center;
      e !== void 0 ? n.copy(e) : Eh.setFromPoints(t).getCenter(n);
      let s = 0;
      for (let r = 0, a = t.length; r < a; r++) s = Math.max(s, n.distanceToSquared(t[r]));
      return ((this.radius = Math.sqrt(s)), this);
    }
    copy(t) {
      return (this.center.copy(t.center), (this.radius = t.radius), this);
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return (this.center.set(0, 0, 0), (this.radius = -1), this);
    }
    containsPoint(t) {
      return t.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t) {
      return t.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t) {
      let e = this.radius + t.radius;
      return t.center.distanceToSquared(this.center) <= e * e;
    }
    intersectsBox(t) {
      return t.intersectsSphere(this);
    }
    intersectsPlane(t) {
      return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t, e) {
      let n = this.center.distanceToSquared(t);
      return (
        e.copy(t),
        n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)),
        e
      );
    }
    getBoundingBox(t) {
      return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
    }
    applyMatrix4(t) {
      return (this.center.applyMatrix4(t), (this.radius = this.radius * t.getMaxScaleOnAxis()), this);
    }
    translate(t) {
      return (this.center.add(t), this);
    }
    expandByPoint(t) {
      if (this.isEmpty()) return (this.center.copy(t), (this.radius = 0), this);
      Gi.subVectors(t, this.center);
      let e = Gi.lengthSq();
      if (e > this.radius * this.radius) {
        let n = Math.sqrt(e),
          s = (n - this.radius) * 0.5;
        (this.center.addScaledVector(Gi, s / n), (this.radius += s));
      }
      return this;
    }
    union(t) {
      return t.isEmpty()
        ? this
        : this.isEmpty()
          ? (this.copy(t), this)
          : (this.center.equals(t.center) === !0
              ? (this.radius = Math.max(this.radius, t.radius))
              : (ja.subVectors(t.center, this.center).setLength(t.radius),
                this.expandByPoint(Gi.copy(t.center).add(ja)),
                this.expandByPoint(Gi.copy(t.center).sub(ja))),
            this);
    }
    equals(t) {
      return t.center.equals(this.center) && t.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(t) {
      return ((this.radius = t.radius), this.center.fromArray(t.center), this);
    }
  },
  wh = 0,
  Xe = new Kt(),
  to = new Me(),
  fi = new F(),
  Oe = new dn(),
  ki = new dn(),
  _e = new F(),
  Re = class i extends hn {
    constructor() {
      (super(),
        (this.isBufferGeometry = !0),
        Object.defineProperty(this, 'id', { value: wh++ }),
        (this.uuid = _s()),
        (this.name = ''),
        (this.type = 'BufferGeometry'),
        (this.index = null),
        (this.indirect = null),
        (this.indirectOffset = 0),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.morphTargetsRelative = !1),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null),
        (this.drawRange = { start: 0, count: 1 / 0 }),
        (this.userData = {}),
        (this._transformed = !1));
    }
    getIndex() {
      return this.index;
    }
    setIndex(t) {
      return (Array.isArray(t) ? (this.index = new (hh(t) ? Qi : Ki)(t, 1)) : (this.index = t), this);
    }
    setIndirect(t, e = 0) {
      return ((this.indirect = t), (this.indirectOffset = e), this);
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(t) {
      return this.attributes[t];
    }
    setAttribute(t, e) {
      return ((this.attributes[t] = e), this);
    }
    deleteAttribute(t) {
      return (delete this.attributes[t], this);
    }
    hasAttribute(t) {
      return this.attributes[t] !== void 0;
    }
    addGroup(t, e, n = 0) {
      this.groups.push({ start: t, count: e, materialIndex: n });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t, e) {
      ((this.drawRange.start = t), (this.drawRange.count = e));
    }
    applyMatrix4(t) {
      let e = this.attributes.position;
      e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
      let n = this.attributes.normal;
      if (n !== void 0) {
        let r = new It().getNormalMatrix(t);
        (n.applyNormalMatrix(r), (n.needsUpdate = !0));
      }
      let s = this.attributes.tangent;
      return (
        s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
        this.boundingBox !== null && this.computeBoundingBox(),
        this.boundingSphere !== null && this.computeBoundingSphere(),
        (this._transformed = !0),
        this
      );
    }
    applyQuaternion(t) {
      return (Xe.makeRotationFromQuaternion(t), this.applyMatrix4(Xe), this);
    }
    rotateX(t) {
      return (Xe.makeRotationX(t), this.applyMatrix4(Xe), this);
    }
    rotateY(t) {
      return (Xe.makeRotationY(t), this.applyMatrix4(Xe), this);
    }
    rotateZ(t) {
      return (Xe.makeRotationZ(t), this.applyMatrix4(Xe), this);
    }
    translate(t, e, n) {
      return (Xe.makeTranslation(t, e, n), this.applyMatrix4(Xe), this);
    }
    scale(t, e, n) {
      return (Xe.makeScale(t, e, n), this.applyMatrix4(Xe), this);
    }
    lookAt(t) {
      return (to.lookAt(t), to.updateMatrix(), this.applyMatrix4(to.matrix), this);
    }
    center() {
      return (this.computeBoundingBox(), this.boundingBox.getCenter(fi).negate(), this.translate(fi.x, fi.y, fi.z), this);
    }
    setFromPoints(t) {
      let e = this.getAttribute('position');
      if (e === void 0) {
        let n = [];
        for (let s = 0, r = t.length; s < r; s++) {
          let a = t[s];
          n.push(a.x, a.y, a.z || 0);
        }
        this.setAttribute('position', new Zt(n, 3));
      } else {
        let n = Math.min(t.length, e.count);
        for (let s = 0; s < n; s++) {
          let r = t[s];
          e.setXYZ(s, r.x, r.y, r.z || 0);
        }
        (t.length > e.count &&
          Rt('BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.'),
          (e.needsUpdate = !0));
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new dn());
      let t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        (Ct('BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.', this),
          this.boundingBox.set(new F(-1 / 0, -1 / 0, -1 / 0), new F(1 / 0, 1 / 0, 1 / 0)));
        return;
      }
      if (t !== void 0) {
        if ((this.boundingBox.setFromBufferAttribute(t), e))
          for (let n = 0, s = e.length; n < s; n++) {
            let r = e[n];
            (Oe.setFromBufferAttribute(r),
              this.morphTargetsRelative
                ? (_e.addVectors(this.boundingBox.min, Oe.min),
                  this.boundingBox.expandByPoint(_e),
                  _e.addVectors(this.boundingBox.max, Oe.max),
                  this.boundingBox.expandByPoint(_e))
                : (this.boundingBox.expandByPoint(Oe.min), this.boundingBox.expandByPoint(Oe.max)));
          }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
        Ct(
          'BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
          this,
        );
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new An());
      let t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        (Ct('BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.', this),
          this.boundingSphere.set(new F(), 1 / 0));
        return;
      }
      if (t) {
        let n = this.boundingSphere.center;
        if ((Oe.setFromBufferAttribute(t), e))
          for (let r = 0, a = e.length; r < a; r++) {
            let o = e[r];
            (ki.setFromBufferAttribute(o),
              this.morphTargetsRelative
                ? (_e.addVectors(Oe.min, ki.min), Oe.expandByPoint(_e), _e.addVectors(Oe.max, ki.max), Oe.expandByPoint(_e))
                : (Oe.expandByPoint(ki.min), Oe.expandByPoint(ki.max)));
          }
        Oe.getCenter(n);
        let s = 0;
        for (let r = 0, a = t.count; r < a; r++) (_e.fromBufferAttribute(t, r), (s = Math.max(s, n.distanceToSquared(_e))));
        if (e)
          for (let r = 0, a = e.length; r < a; r++) {
            let o = e[r],
              c = this.morphTargetsRelative;
            for (let l = 0, u = o.count; l < u; l++)
              (_e.fromBufferAttribute(o, l),
                c && (fi.fromBufferAttribute(t, l), _e.add(fi)),
                (s = Math.max(s, n.distanceToSquared(_e))));
          }
        ((this.boundingSphere.radius = Math.sqrt(s)),
          isNaN(this.boundingSphere.radius) &&
            Ct(
              'BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
              this,
            ));
      }
    }
    computeTangents() {
      let t = this.index,
        e = this.attributes;
      if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
        Ct('BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)');
        return;
      }
      let n = e.position,
        s = e.normal,
        r = e.uv,
        a = this.getAttribute('tangent');
      (a === void 0 || a.count !== n.count) && ((a = new Ye(new Float32Array(4 * n.count), 4)), this.setAttribute('tangent', a));
      let o = [],
        c = [],
        l = new Uint8Array(n.count);
      for (let P = 0; P < n.count; P++) ((o[P] = new F()), (c[P] = new F()));
      let u = new F(),
        p = new F(),
        h = new F(),
        f = new Lt(),
        _ = new Lt(),
        b = new Lt(),
        m = new F(),
        d = new F();
      function v(P, R, D) {
        ((l[P] = l[R] = l[D] = 1),
          u.fromBufferAttribute(n, P),
          p.fromBufferAttribute(n, R),
          h.fromBufferAttribute(n, D),
          f.fromBufferAttribute(r, P),
          _.fromBufferAttribute(r, R),
          b.fromBufferAttribute(r, D),
          p.sub(u),
          h.sub(u),
          _.sub(f),
          b.sub(f));
        let U = 1 / (_.x * b.y - b.x * _.y);
        isFinite(U) &&
          (m.copy(p).multiplyScalar(b.y).addScaledVector(h, -_.y).multiplyScalar(U),
          d.copy(h).multiplyScalar(_.x).addScaledVector(p, -b.x).multiplyScalar(U),
          o[P].add(m),
          o[R].add(m),
          o[D].add(m),
          c[P].add(d),
          c[R].add(d),
          c[D].add(d));
      }
      let E = this.groups;
      E.length === 0 && (E = [{ start: 0, count: t.count }]);
      for (let P = 0, R = E.length; P < R; ++P) {
        let D = E[P],
          U = D.start,
          k = D.count;
        for (let I = U, H = U + k; I < H; I += 3) v(t.getX(I + 0), t.getX(I + 1), t.getX(I + 2));
      }
      let S = new F(),
        w = new F(),
        T = new F(),
        g = new F();
      function M(P) {
        (T.fromBufferAttribute(s, P), g.copy(T));
        let R = o[P];
        (S.copy(R), S.sub(T.multiplyScalar(T.dot(R))).normalize(), w.crossVectors(g, R));
        let U = w.dot(c[P]) < 0 ? -1 : 1;
        a.setXYZW(P, S.x, S.y, S.z, U);
      }
      for (let P = 0, R = n.count; P < R; ++P) l[P] && M(P);
      this._transformed = !0;
    }
    computeVertexNormals() {
      let t = this.index,
        e = this.getAttribute('position');
      if (e !== void 0) {
        let n = this.getAttribute('normal');
        if (n === void 0 || n.count !== e.count) ((n = new Ye(new Float32Array(e.count * 3), 3)), this.setAttribute('normal', n));
        else for (let h = 0, f = n.count; h < f; h++) n.setXYZ(h, 0, 0, 0);
        let s = new F(),
          r = new F(),
          a = new F(),
          o = new F(),
          c = new F(),
          l = new F(),
          u = new F(),
          p = new F();
        if (t)
          for (let h = 0, f = t.count; h < f; h += 3) {
            let _ = t.getX(h + 0),
              b = t.getX(h + 1),
              m = t.getX(h + 2);
            (s.fromBufferAttribute(e, _),
              r.fromBufferAttribute(e, b),
              a.fromBufferAttribute(e, m),
              u.subVectors(a, r),
              p.subVectors(s, r),
              u.cross(p),
              o.fromBufferAttribute(n, _),
              c.fromBufferAttribute(n, b),
              l.fromBufferAttribute(n, m),
              o.add(u),
              c.add(u),
              l.add(u),
              n.setXYZ(_, o.x, o.y, o.z),
              n.setXYZ(b, c.x, c.y, c.z),
              n.setXYZ(m, l.x, l.y, l.z));
          }
        else
          for (let h = 0, f = e.count; h < f; h += 3)
            (s.fromBufferAttribute(e, h + 0),
              r.fromBufferAttribute(e, h + 1),
              a.fromBufferAttribute(e, h + 2),
              u.subVectors(a, r),
              p.subVectors(s, r),
              u.cross(p),
              n.setXYZ(h + 0, u.x, u.y, u.z),
              n.setXYZ(h + 1, u.x, u.y, u.z),
              n.setXYZ(h + 2, u.x, u.y, u.z));
        (this.normalizeNormals(), (n.needsUpdate = !0));
      }
    }
    normalizeNormals() {
      let t = this.attributes.normal;
      for (let e = 0, n = t.count; e < n; e++) (_e.fromBufferAttribute(t, e), _e.normalize(), t.setXYZ(e, _e.x, _e.y, _e.z));
    }
    toNonIndexed() {
      function t(o, c) {
        let l = o.array,
          u = o.itemSize,
          p = o.normalized,
          h = new l.constructor(c.length * u),
          f = 0,
          _ = 0;
        for (let b = 0, m = c.length; b < m; b++) {
          o.isInterleavedBufferAttribute ? (f = c[b] * o.data.stride + o.offset) : (f = c[b] * u);
          for (let d = 0; d < u; d++) h[_++] = l[f++];
        }
        return new Ye(h, u, p);
      }
      if (this.index === null) return (Rt('BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.'), this);
      let e = new i(),
        n = this.index.array,
        s = this.attributes;
      for (let o in s) {
        let c = s[o],
          l = t(c, n);
        e.setAttribute(o, l);
      }
      let r = this.morphAttributes;
      for (let o in r) {
        let c = [],
          l = r[o];
        for (let u = 0, p = l.length; u < p; u++) {
          let h = l[u],
            f = t(h, n);
          c.push(f);
        }
        e.morphAttributes[o] = c;
      }
      e.morphTargetsRelative = this.morphTargetsRelative;
      let a = this.groups;
      for (let o = 0, c = a.length; o < c; o++) {
        let l = a[o];
        e.addGroup(l.start, l.count, l.materialIndex);
      }
      return e;
    }
    toJSON() {
      let t = { metadata: { version: 4.7, type: 'BufferGeometry', generator: 'BufferGeometry.toJSON' } };
      if (
        ((t.uuid = this.uuid),
        (t.type = this.parameters !== void 0 && this._transformed === !0 ? 'BufferGeometry' : this.type),
        (t.name = this.name),
        Object.keys(this.userData).length > 0 && (t.userData = this.userData),
        this.parameters !== void 0 && this._transformed !== !0)
      ) {
        let c = this.parameters;
        for (let l in c) c[l] !== void 0 && (t[l] = c[l]);
        return t;
      }
      t.data = { attributes: {} };
      let e = this.index;
      e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
      let n = this.attributes;
      for (let c in n) {
        let l = n[c];
        t.data.attributes[c] = l.toJSON(t.data);
      }
      let s = {},
        r = !1;
      for (let c in this.morphAttributes) {
        let l = this.morphAttributes[c],
          u = [];
        for (let p = 0, h = l.length; p < h; p++) {
          let f = l[p];
          u.push(f.toJSON(t.data));
        }
        u.length > 0 && ((s[c] = u), (r = !0));
      }
      r && ((t.data.morphAttributes = s), (t.data.morphTargetsRelative = this.morphTargetsRelative));
      let a = this.groups;
      a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
      let o = this.boundingSphere;
      return (o !== null && (t.data.boundingSphere = o.toJSON()), t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.index = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null));
      let e = {};
      this.name = t.name;
      let n = t.index;
      n !== null && this.setIndex(n.clone());
      let s = t.attributes;
      for (let l in s) {
        let u = s[l];
        this.setAttribute(l, u.clone(e));
      }
      let r = t.morphAttributes;
      for (let l in r) {
        let u = [],
          p = r[l];
        for (let h = 0, f = p.length; h < f; h++) u.push(p[h].clone(e));
        this.morphAttributes[l] = u;
      }
      this.morphTargetsRelative = t.morphTargetsRelative;
      let a = t.groups;
      for (let l = 0, u = a.length; l < u; l++) {
        let p = a[l];
        this.addGroup(p.start, p.count, p.materialIndex);
      }
      let o = t.boundingBox;
      o !== null && (this.boundingBox = o.clone());
      let c = t.boundingSphere;
      return (
        c !== null && (this.boundingSphere = c.clone()),
        (this.drawRange.start = t.drawRange.start),
        (this.drawRange.count = t.drawRange.count),
        (this.userData = t.userData),
        (this._transformed = t._transformed),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: 'dispose' });
    }
  };
var eo = new F(),
  Rh = new F(),
  Ch = new It(),
  tn = class {
    constructor(t = new F(1, 0, 0), e = 0) {
      ((this.isPlane = !0), (this.normal = t), (this.constant = e));
    }
    set(t, e) {
      return (this.normal.copy(t), (this.constant = e), this);
    }
    setComponents(t, e, n, s) {
      return (this.normal.set(t, e, n), (this.constant = s), this);
    }
    setFromNormalAndCoplanarPoint(t, e) {
      return (this.normal.copy(t), (this.constant = -e.dot(this.normal)), this);
    }
    setFromCoplanarPoints(t, e, n) {
      let s = eo.subVectors(n, e).cross(Rh.subVectors(t, e)).normalize();
      return (this.setFromNormalAndCoplanarPoint(s, t), this);
    }
    copy(t) {
      return (this.normal.copy(t.normal), (this.constant = t.constant), this);
    }
    normalize() {
      let t = 1 / this.normal.length();
      return (this.normal.multiplyScalar(t), (this.constant *= t), this);
    }
    negate() {
      return ((this.constant *= -1), this.normal.negate(), this);
    }
    distanceToPoint(t) {
      return this.normal.dot(t) + this.constant;
    }
    distanceToSphere(t) {
      return this.distanceToPoint(t.center) - t.radius;
    }
    projectPoint(t, e) {
      return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
    }
    intersectLine(t, e, n = !0) {
      let s = t.delta(eo),
        r = this.normal.dot(s);
      if (r === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
      let a = -(t.start.dot(this.normal) + this.constant) / r;
      return n === !0 && (a < 0 || a > 1) ? null : e.copy(t.start).addScaledVector(s, a);
    }
    intersectsLine(t) {
      let e = this.distanceToPoint(t.start),
        n = this.distanceToPoint(t.end);
      return (e < 0 && n > 0) || (n < 0 && e > 0);
    }
    intersectsBox(t) {
      return t.intersectsPlane(this);
    }
    intersectsSphere(t) {
      return t.intersectsPlane(this);
    }
    coplanarPoint(t) {
      return t.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t, e) {
      let n = e || Ch.getNormalMatrix(t),
        s = this.coplanarPoint(eo).applyMatrix4(t),
        r = this.normal.applyMatrix3(n).normalize();
      return ((this.constant = -s.dot(r)), this);
    }
    translate(t) {
      return ((this.constant -= t.dot(this.normal)), this);
    }
    equals(t) {
      return t.normal.equals(this.normal) && t.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { normal: this.normal.toArray(), constant: this.constant };
    }
    fromJSON(t) {
      return (this.normal.fromArray(t.normal), (this.constant = t.constant), this);
    }
  },
  Ih = 0,
  En = class extends hn {
    constructor() {
      (super(),
        (this.isMaterial = !0),
        Object.defineProperty(this, 'id', { value: Ih++ }),
        (this.uuid = _s()),
        (this.name = ''),
        (this.type = 'Material'),
        (this.blending = Li),
        (this.side = Hn),
        (this.vertexColors = !1),
        (this.opacity = 1),
        (this.transparent = !1),
        (this.alphaHash = !1),
        (this.blendSrc = _o),
        (this.blendDst = xo),
        (this.blendEquation = ti),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.blendColor = new zt(0, 0, 0)),
        (this.blendAlpha = 0),
        (this.depthFunc = yi),
        (this.depthTest = !0),
        (this.depthWrite = !0),
        (this.stencilWriteMask = 255),
        (this.stencilFunc = dc),
        (this.stencilRef = 0),
        (this.stencilFuncMask = 255),
        (this.stencilFail = Zs),
        (this.stencilZFail = Zs),
        (this.stencilZPass = Zs),
        (this.stencilWrite = !1),
        (this.clippingPlanes = null),
        (this.clipIntersection = !1),
        (this.clipShadows = !1),
        (this.shadowSide = null),
        (this.colorWrite = !0),
        (this.precision = null),
        (this.polygonOffset = !1),
        (this.polygonOffsetFactor = 0),
        (this.polygonOffsetUnits = 0),
        (this.dithering = !1),
        (this.alphaToCoverage = !1),
        (this.premultipliedAlpha = !1),
        (this.forceSinglePass = !1),
        (this.allowOverride = !0),
        (this.visible = !0),
        (this.toneMapped = !0),
        (this.userData = {}),
        (this.version = 0),
        (this._alphaTest = 0));
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t) {
      (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t) {
      if (t !== void 0)
        for (let e in t) {
          let n = t[e];
          if (n === void 0) {
            Rt(`Material: parameter '${e}' has value of undefined.`);
            continue;
          }
          let s = this[e];
          if (s === void 0) {
            Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);
            continue;
          }
          s && s.isColor
            ? s.set(n)
            : (s && s.isVector2 && n && n.isVector2) ||
                (s && s.isEuler && n && n.isEuler) ||
                (s && s.isVector3 && n && n.isVector3)
              ? s.copy(n)
              : (this[e] = n);
        }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == 'string';
      e && (t = { textures: {}, images: {} });
      let n = { metadata: { version: 4.7, type: 'Material', generator: 'Material.toJSON' } };
      ((n.uuid = this.uuid),
        (n.type = this.type),
        (n.blending = this.blending),
        (n.side = this.side),
        (n.shadowSide = this.shadowSide),
        (n.vertexColors = this.vertexColors),
        (n.opacity = this.opacity),
        (n.transparent = this.transparent),
        (n.blendSrc = this.blendSrc),
        (n.blendDst = this.blendDst),
        (n.blendEquation = this.blendEquation),
        (n.blendSrcAlpha = this.blendSrcAlpha),
        (n.blendDstAlpha = this.blendDstAlpha),
        (n.blendEquationAlpha = this.blendEquationAlpha),
        (n.blendColor = this.blendColor.getHex()),
        (n.blendAlpha = this.blendAlpha),
        (n.depthFunc = this.depthFunc),
        (n.depthTest = this.depthTest),
        (n.depthWrite = this.depthWrite),
        (n.colorWrite = this.colorWrite),
        (n.clipIntersection = this.clipIntersection),
        (n.clipShadows = this.clipShadows),
        (n.stencilWriteMask = this.stencilWriteMask),
        (n.stencilFunc = this.stencilFunc),
        (n.stencilRef = this.stencilRef),
        (n.stencilFuncMask = this.stencilFuncMask),
        (n.stencilFail = this.stencilFail),
        (n.stencilZFail = this.stencilZFail),
        (n.stencilZPass = this.stencilZPass),
        (n.stencilWrite = this.stencilWrite),
        (n.polygonOffset = this.polygonOffset),
        (n.polygonOffsetFactor = this.polygonOffsetFactor),
        (n.polygonOffsetUnits = this.polygonOffsetUnits),
        (n.dithering = this.dithering),
        (n.alphaTest = this.alphaTest),
        (n.alphaHash = this.alphaHash),
        (n.alphaToCoverage = this.alphaToCoverage),
        (n.premultipliedAlpha = this.premultipliedAlpha),
        (n.forceSinglePass = this.forceSinglePass),
        (n.allowOverride = this.allowOverride),
        (n.visible = this.visible),
        (n.toneMapped = this.toneMapped),
        (n.name = this.name),
        this.color && this.color.isColor && (n.color = this.color.getHex()),
        this.roughness !== void 0 && (n.roughness = this.roughness),
        this.metalness !== void 0 && (n.metalness = this.metalness),
        this.sheen !== void 0 && (n.sheen = this.sheen),
        this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()),
        this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
        this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()),
        this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity),
        this.specular && this.specular.isColor && (n.specular = this.specular.getHex()),
        this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
        this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()),
        this.shininess !== void 0 && (n.shininess = this.shininess),
        this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
        this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
        this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness),
        this.diffuseRoughnessMap &&
          this.diffuseRoughnessMap.isTexture &&
          (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(t).uuid),
        this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
        this.clearcoatRoughnessMap &&
          this.clearcoatRoughnessMap.isTexture &&
          (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
        this.clearcoatNormalMap &&
          this.clearcoatNormalMap.isTexture &&
          ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
          (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
        this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid),
        this.sheenRoughnessMap &&
          this.sheenRoughnessMap.isTexture &&
          (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
        this.dispersion !== void 0 && (n.dispersion = this.dispersion),
        this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity),
        this.iridescence !== void 0 && (n.iridescence = this.iridescence),
        this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
        this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum),
        this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum),
        this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
        this.iridescenceThicknessMap &&
          this.iridescenceThicknessMap.isTexture &&
          (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid),
        this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
        this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
        this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
        this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
        this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid),
        this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid),
        this.lightMap &&
          this.lightMap.isTexture &&
          ((n.lightMap = this.lightMap.toJSON(t).uuid), (n.lightMapIntensity = this.lightMapIntensity)),
        this.aoMap && this.aoMap.isTexture && ((n.aoMap = this.aoMap.toJSON(t).uuid), (n.aoMapIntensity = this.aoMapIntensity)),
        this.bumpMap && this.bumpMap.isTexture && ((n.bumpMap = this.bumpMap.toJSON(t).uuid), (n.bumpScale = this.bumpScale)),
        this.normalMap &&
          this.normalMap.isTexture &&
          ((n.normalMap = this.normalMap.toJSON(t).uuid),
          (n.normalMapType = this.normalMapType),
          (n.normalScale = this.normalScale.toArray())),
        this.displacementMap &&
          this.displacementMap.isTexture &&
          ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
          (n.displacementScale = this.displacementScale),
          (n.displacementBias = this.displacementBias)),
        this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
        this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
        this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
        this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid),
        this.specularIntensityMap &&
          this.specularIntensityMap.isTexture &&
          (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
        this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
        this.envMap &&
          this.envMap.isTexture &&
          ((n.envMap = this.envMap.toJSON(t).uuid), this.combine !== void 0 && (n.combine = this.combine)),
        this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
        this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity),
        this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
        this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio),
        this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid),
        this.transmission !== void 0 && (n.transmission = this.transmission),
        this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
        this.thickness !== void 0 && (n.thickness = this.thickness),
        this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
        this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance),
        this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
        this.size !== void 0 && (n.size = this.size),
        this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
        Array.isArray(this.clippingPlanes) &&
          this.clippingPlanes.length > 0 &&
          (n.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())),
        this.rotation !== void 0 && (n.rotation = this.rotation),
        this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking),
        this.linewidth !== void 0 && (n.linewidth = this.linewidth),
        this.linecap !== void 0 && (n.linecap = this.linecap),
        this.linejoin !== void 0 && (n.linejoin = this.linejoin),
        this.dashSize !== void 0 && (n.dashSize = this.dashSize),
        this.gapSize !== void 0 && (n.gapSize = this.gapSize),
        this.scale !== void 0 && (n.scale = this.scale),
        this.wireframe !== void 0 && (n.wireframe = this.wireframe),
        this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth),
        this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap),
        this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin),
        this.flatShading !== void 0 && (n.flatShading = this.flatShading),
        this.fog !== void 0 && (n.fog = this.fog),
        Object.keys(this.userData).length > 0 && (n.userData = this.userData));
      function s(r) {
        let a = [];
        for (let o in r) {
          let c = r[o];
          (delete c.metadata, a.push(c));
        }
        return a;
      }
      if (e) {
        let r = s(t.textures),
          a = s(t.images);
        (r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a));
      }
      return n;
    }
    fromJSON(t, e) {
      if (
        (t.uuid !== void 0 && (this.uuid = t.uuid),
        t.name !== void 0 && (this.name = t.name),
        t.color !== void 0 && this.color !== void 0 && this.color.setHex(t.color),
        t.roughness !== void 0 && (this.roughness = t.roughness),
        t.metalness !== void 0 && (this.metalness = t.metalness),
        t.sheen !== void 0 && (this.sheen = t.sheen),
        t.sheenColor !== void 0 && (this.sheenColor = new zt().setHex(t.sheenColor)),
        t.sheenRoughness !== void 0 && (this.sheenRoughness = t.sheenRoughness),
        t.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(t.emissive),
        t.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(t.specular),
        t.specularIntensity !== void 0 && (this.specularIntensity = t.specularIntensity),
        t.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(t.specularColor),
        t.shininess !== void 0 && (this.shininess = t.shininess),
        t.clearcoat !== void 0 && (this.clearcoat = t.clearcoat),
        t.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = t.clearcoatRoughness),
        t.diffuseRoughness !== void 0 && (this.diffuseRoughness = t.diffuseRoughness),
        t.dispersion !== void 0 && (this.dispersion = t.dispersion),
        t.retroreflectivity !== void 0 && (this.retroreflectivity = t.retroreflectivity),
        t.iridescence !== void 0 && (this.iridescence = t.iridescence),
        t.iridescenceIOR !== void 0 && (this.iridescenceIOR = t.iridescenceIOR),
        t.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = t.iridescenceThicknessMinimum),
        t.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = t.iridescenceThicknessMaximum),
        t.iridescenceThicknessRange !== void 0 &&
          ((this.iridescenceThicknessMinimum = t.iridescenceThicknessRange[0]),
          (this.iridescenceThicknessMaximum = t.iridescenceThicknessRange[1])),
        t.transmission !== void 0 && (this.transmission = t.transmission),
        t.thickness !== void 0 && (this.thickness = t.thickness),
        t.attenuationDistance !== void 0 && (this.attenuationDistance = t.attenuationDistance),
        t.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(t.attenuationColor),
        t.anisotropy !== void 0 && (this.anisotropy = t.anisotropy),
        t.anisotropyRotation !== void 0 && (this.anisotropyRotation = t.anisotropyRotation),
        t.fog !== void 0 && (this.fog = t.fog),
        t.flatShading !== void 0 && (this.flatShading = t.flatShading),
        t.blending !== void 0 && (this.blending = t.blending),
        t.combine !== void 0 && (this.combine = t.combine),
        t.side !== void 0 && (this.side = t.side),
        t.shadowSide !== void 0 && (this.shadowSide = t.shadowSide),
        t.opacity !== void 0 && (this.opacity = t.opacity),
        t.transparent !== void 0 && (this.transparent = t.transparent),
        t.alphaTest !== void 0 && (this.alphaTest = t.alphaTest),
        t.alphaHash !== void 0 && (this.alphaHash = t.alphaHash),
        t.depthFunc !== void 0 && (this.depthFunc = t.depthFunc),
        t.depthTest !== void 0 && (this.depthTest = t.depthTest),
        t.depthWrite !== void 0 && (this.depthWrite = t.depthWrite),
        t.colorWrite !== void 0 && (this.colorWrite = t.colorWrite),
        t.clippingPlanes !== void 0 && (this.clippingPlanes = t.clippingPlanes.map((n) => new tn().fromJSON(n))),
        t.clipIntersection !== void 0 && (this.clipIntersection = t.clipIntersection),
        t.clipShadows !== void 0 && (this.clipShadows = t.clipShadows),
        t.depthPacking !== void 0 && (this.depthPacking = t.depthPacking),
        t.blendSrc !== void 0 && (this.blendSrc = t.blendSrc),
        t.blendDst !== void 0 && (this.blendDst = t.blendDst),
        t.blendEquation !== void 0 && (this.blendEquation = t.blendEquation),
        t.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = t.blendSrcAlpha),
        t.blendDstAlpha !== void 0 && (this.blendDstAlpha = t.blendDstAlpha),
        t.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = t.blendEquationAlpha),
        t.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(t.blendColor),
        t.blendAlpha !== void 0 && (this.blendAlpha = t.blendAlpha),
        t.stencilWriteMask !== void 0 && (this.stencilWriteMask = t.stencilWriteMask),
        t.stencilFunc !== void 0 && (this.stencilFunc = t.stencilFunc),
        t.stencilRef !== void 0 && (this.stencilRef = t.stencilRef),
        t.stencilFuncMask !== void 0 && (this.stencilFuncMask = t.stencilFuncMask),
        t.stencilFail !== void 0 && (this.stencilFail = t.stencilFail),
        t.stencilZFail !== void 0 && (this.stencilZFail = t.stencilZFail),
        t.stencilZPass !== void 0 && (this.stencilZPass = t.stencilZPass),
        t.stencilWrite !== void 0 && (this.stencilWrite = t.stencilWrite),
        t.wireframe !== void 0 && (this.wireframe = t.wireframe),
        t.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = t.wireframeLinewidth),
        t.wireframeLinecap !== void 0 && (this.wireframeLinecap = t.wireframeLinecap),
        t.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = t.wireframeLinejoin),
        t.rotation !== void 0 && (this.rotation = t.rotation),
        t.linewidth !== void 0 && (this.linewidth = t.linewidth),
        t.linecap !== void 0 && (this.linecap = t.linecap),
        t.linejoin !== void 0 && (this.linejoin = t.linejoin),
        t.dashSize !== void 0 && (this.dashSize = t.dashSize),
        t.gapSize !== void 0 && (this.gapSize = t.gapSize),
        t.scale !== void 0 && (this.scale = t.scale),
        t.polygonOffset !== void 0 && (this.polygonOffset = t.polygonOffset),
        t.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = t.polygonOffsetFactor),
        t.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = t.polygonOffsetUnits),
        t.dithering !== void 0 && (this.dithering = t.dithering),
        t.alphaToCoverage !== void 0 && (this.alphaToCoverage = t.alphaToCoverage),
        t.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = t.premultipliedAlpha),
        t.forceSinglePass !== void 0 && (this.forceSinglePass = t.forceSinglePass),
        t.allowOverride !== void 0 && (this.allowOverride = t.allowOverride),
        t.visible !== void 0 && (this.visible = t.visible),
        t.toneMapped !== void 0 && (this.toneMapped = t.toneMapped),
        t.userData !== void 0 && (this.userData = t.userData),
        t.vertexColors !== void 0 &&
          (typeof t.vertexColors == 'number' ? (this.vertexColors = t.vertexColors > 0) : (this.vertexColors = t.vertexColors)),
        t.size !== void 0 && (this.size = t.size),
        t.sizeAttenuation !== void 0 && (this.sizeAttenuation = t.sizeAttenuation),
        t.map !== void 0 && (this.map = e[t.map] || null),
        t.matcap !== void 0 && (this.matcap = e[t.matcap] || null),
        t.alphaMap !== void 0 && (this.alphaMap = e[t.alphaMap] || null),
        t.bumpMap !== void 0 && (this.bumpMap = e[t.bumpMap] || null),
        t.bumpScale !== void 0 && (this.bumpScale = t.bumpScale),
        t.normalMap !== void 0 && (this.normalMap = e[t.normalMap] || null),
        t.normalMapType !== void 0 && (this.normalMapType = t.normalMapType),
        t.normalScale !== void 0)
      ) {
        let n = t.normalScale;
        (Array.isArray(n) === !1 && (n = [n, n]), (this.normalScale = new Lt().fromArray(n)));
      }
      return (
        t.displacementMap !== void 0 && (this.displacementMap = e[t.displacementMap] || null),
        t.displacementScale !== void 0 && (this.displacementScale = t.displacementScale),
        t.displacementBias !== void 0 && (this.displacementBias = t.displacementBias),
        t.roughnessMap !== void 0 && (this.roughnessMap = e[t.roughnessMap] || null),
        t.metalnessMap !== void 0 && (this.metalnessMap = e[t.metalnessMap] || null),
        t.emissiveMap !== void 0 && (this.emissiveMap = e[t.emissiveMap] || null),
        t.emissiveIntensity !== void 0 && (this.emissiveIntensity = t.emissiveIntensity),
        t.specularMap !== void 0 && (this.specularMap = e[t.specularMap] || null),
        t.specularIntensityMap !== void 0 && (this.specularIntensityMap = e[t.specularIntensityMap] || null),
        t.specularColorMap !== void 0 && (this.specularColorMap = e[t.specularColorMap] || null),
        t.envMap !== void 0 && (this.envMap = e[t.envMap] || null),
        t.envMapRotation !== void 0 && this.envMapRotation.fromArray(t.envMapRotation),
        t.envMapIntensity !== void 0 && (this.envMapIntensity = t.envMapIntensity),
        t.reflectivity !== void 0 && (this.reflectivity = t.reflectivity),
        t.refractionRatio !== void 0 && (this.refractionRatio = t.refractionRatio),
        t.lightMap !== void 0 && (this.lightMap = e[t.lightMap] || null),
        t.lightMapIntensity !== void 0 && (this.lightMapIntensity = t.lightMapIntensity),
        t.aoMap !== void 0 && (this.aoMap = e[t.aoMap] || null),
        t.aoMapIntensity !== void 0 && (this.aoMapIntensity = t.aoMapIntensity),
        t.gradientMap !== void 0 && (this.gradientMap = e[t.gradientMap] || null),
        t.clearcoatMap !== void 0 && (this.clearcoatMap = e[t.clearcoatMap] || null),
        t.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = e[t.clearcoatRoughnessMap] || null),
        t.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = e[t.clearcoatNormalMap] || null),
        t.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Lt().fromArray(t.clearcoatNormalScale)),
        t.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = e[t.diffuseRoughnessMap] || null),
        t.iridescenceMap !== void 0 && (this.iridescenceMap = e[t.iridescenceMap] || null),
        t.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = e[t.iridescenceThicknessMap] || null),
        t.transmissionMap !== void 0 && (this.transmissionMap = e[t.transmissionMap] || null),
        t.thicknessMap !== void 0 && (this.thicknessMap = e[t.thicknessMap] || null),
        t.anisotropyMap !== void 0 && (this.anisotropyMap = e[t.anisotropyMap] || null),
        t.sheenColorMap !== void 0 && (this.sheenColorMap = e[t.sheenColorMap] || null),
        t.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = e[t.sheenRoughnessMap] || null),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.name = t.name),
        (this.blending = t.blending),
        (this.side = t.side),
        (this.vertexColors = t.vertexColors),
        (this.opacity = t.opacity),
        (this.transparent = t.transparent),
        (this.blendSrc = t.blendSrc),
        (this.blendDst = t.blendDst),
        (this.blendEquation = t.blendEquation),
        (this.blendSrcAlpha = t.blendSrcAlpha),
        (this.blendDstAlpha = t.blendDstAlpha),
        (this.blendEquationAlpha = t.blendEquationAlpha),
        this.blendColor.copy(t.blendColor),
        (this.blendAlpha = t.blendAlpha),
        (this.depthFunc = t.depthFunc),
        (this.depthTest = t.depthTest),
        (this.depthWrite = t.depthWrite),
        (this.stencilWriteMask = t.stencilWriteMask),
        (this.stencilFunc = t.stencilFunc),
        (this.stencilRef = t.stencilRef),
        (this.stencilFuncMask = t.stencilFuncMask),
        (this.stencilFail = t.stencilFail),
        (this.stencilZFail = t.stencilZFail),
        (this.stencilZPass = t.stencilZPass),
        (this.stencilWrite = t.stencilWrite));
      let e = t.clippingPlanes,
        n = null;
      if (e !== null) {
        let s = e.length;
        n = new Array(s);
        for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
      }
      return (
        (this.clippingPlanes = n),
        (this.clipIntersection = t.clipIntersection),
        (this.clipShadows = t.clipShadows),
        (this.shadowSide = t.shadowSide),
        (this.colorWrite = t.colorWrite),
        (this.precision = t.precision),
        (this.polygonOffset = t.polygonOffset),
        (this.polygonOffsetFactor = t.polygonOffsetFactor),
        (this.polygonOffsetUnits = t.polygonOffsetUnits),
        (this.dithering = t.dithering),
        (this.alphaTest = t.alphaTest),
        (this.alphaHash = t.alphaHash),
        (this.alphaToCoverage = t.alphaToCoverage),
        (this.premultipliedAlpha = t.premultipliedAlpha),
        (this.forceSinglePass = t.forceSinglePass),
        (this.allowOverride = t.allowOverride),
        (this.visible = t.visible),
        (this.toneMapped = t.toneMapped),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: 'dispose' });
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
  };
var Sn = new F(),
  no = new F(),
  Ps = new F(),
  Ls = new F(),
  ji = class {
    constructor(t = new F(), e = new F(0, 0, -1)) {
      ((this.origin = t), (this.direction = e));
    }
    set(t, e) {
      return (this.origin.copy(t), this.direction.copy(e), this);
    }
    copy(t) {
      return (this.origin.copy(t.origin), this.direction.copy(t.direction), this);
    }
    at(t, e) {
      return e.copy(this.origin).addScaledVector(this.direction, t);
    }
    lookAt(t) {
      return (this.direction.copy(t).sub(this.origin).normalize(), this);
    }
    recast(t) {
      return (this.origin.copy(this.at(t, Sn)), this);
    }
    closestPointToPoint(t, e) {
      e.subVectors(t, this.origin);
      let n = e.dot(this.direction);
      return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(t) {
      return Math.sqrt(this.distanceSqToPoint(t));
    }
    distanceSqToPoint(t) {
      let e = Sn.subVectors(t, this.origin).dot(this.direction);
      return e < 0
        ? this.origin.distanceToSquared(t)
        : (Sn.copy(this.origin).addScaledVector(this.direction, e), Sn.distanceToSquared(t));
    }
    distanceSqToSegment(t, e, n, s) {
      (no.copy(t).add(e).multiplyScalar(0.5), Ps.copy(e).sub(t).normalize(), Ls.copy(this.origin).sub(no));
      let r = t.distanceTo(e) * 0.5,
        a = -this.direction.dot(Ps),
        o = Ls.dot(this.direction),
        c = -Ls.dot(Ps),
        l = Ls.lengthSq(),
        u = Math.abs(1 - a * a),
        p,
        h,
        f,
        _;
      if (u > 0)
        if (((p = a * c - o), (h = a * o - c), (_ = r * u), p >= 0))
          if (h >= -_)
            if (h <= _) {
              let b = 1 / u;
              ((p *= b), (h *= b), (f = p * (p + a * h + 2 * o) + h * (a * p + h + 2 * c) + l));
            } else ((h = r), (p = Math.max(0, -(a * h + o))), (f = -p * p + h * (h + 2 * c) + l));
          else ((h = -r), (p = Math.max(0, -(a * h + o))), (f = -p * p + h * (h + 2 * c) + l));
        else
          h <= -_
            ? ((p = Math.max(0, -(-a * r + o))),
              (h = p > 0 ? -r : Math.min(Math.max(-r, -c), r)),
              (f = -p * p + h * (h + 2 * c) + l))
            : h <= _
              ? ((p = 0), (h = Math.min(Math.max(-r, -c), r)), (f = h * (h + 2 * c) + l))
              : ((p = Math.max(0, -(a * r + o))),
                (h = p > 0 ? r : Math.min(Math.max(-r, -c), r)),
                (f = -p * p + h * (h + 2 * c) + l));
      else ((h = a > 0 ? -r : r), (p = Math.max(0, -(a * h + o))), (f = -p * p + h * (h + 2 * c) + l));
      return (n && n.copy(this.origin).addScaledVector(this.direction, p), s && s.copy(no).addScaledVector(Ps, h), f);
    }
    intersectSphere(t, e) {
      if (t.radius < 0) return null;
      Sn.subVectors(t.center, this.origin);
      let n = Sn.dot(this.direction),
        s = Sn.dot(Sn) - n * n,
        r = t.radius * t.radius;
      if (s > r) return null;
      let a = Math.sqrt(r - s),
        o = n - a,
        c = n + a;
      return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
    }
    intersectsSphere(t) {
      return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
    }
    distanceToPlane(t) {
      let e = t.normal.dot(this.direction);
      if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(t.normal) + t.constant) / e;
      return n >= 0 ? n : null;
    }
    intersectPlane(t, e) {
      let n = this.distanceToPlane(t);
      return n === null ? null : this.at(n, e);
    }
    intersectsPlane(t) {
      let e = t.distanceToPoint(this.origin);
      return e === 0 || t.normal.dot(this.direction) * e < 0;
    }
    intersectBox(t, e) {
      let n,
        s,
        r,
        a,
        o,
        c,
        l = 1 / this.direction.x,
        u = 1 / this.direction.y,
        p = 1 / this.direction.z,
        h = this.origin;
      return (
        l >= 0 ? ((n = (t.min.x - h.x) * l), (s = (t.max.x - h.x) * l)) : ((n = (t.max.x - h.x) * l), (s = (t.min.x - h.x) * l)),
        u >= 0 ? ((r = (t.min.y - h.y) * u), (a = (t.max.y - h.y) * u)) : ((r = (t.max.y - h.y) * u), (a = (t.min.y - h.y) * u)),
        n > a ||
        r > s ||
        ((r > n || isNaN(n)) && (n = r),
        (a < s || isNaN(s)) && (s = a),
        p >= 0 ? ((o = (t.min.z - h.z) * p), (c = (t.max.z - h.z) * p)) : ((o = (t.max.z - h.z) * p), (c = (t.min.z - h.z) * p)),
        n > c || o > s) ||
        ((o > n || n !== n) && (n = o), (c < s || s !== s) && (s = c), s < 0)
          ? null
          : this.at(n >= 0 ? n : s, e)
      );
    }
    intersectsBox(t) {
      return this.intersectBox(t, Sn) !== null;
    }
    intersectTriangle(t, e, n, s, r) {
      let a = this.origin,
        o = this.direction,
        c = o.x,
        l = o.y,
        u = o.z,
        p = t.x - a.x,
        h = t.y - a.y,
        f = t.z - a.z,
        _ = e.x - a.x,
        b = e.y - a.y,
        m = e.z - a.z,
        d = n.x - a.x,
        v = n.y - a.y,
        E = n.z - a.z,
        S = Math.abs(c),
        w = Math.abs(l),
        T = Math.abs(u),
        g,
        M,
        P,
        R,
        D,
        U,
        k,
        I,
        H,
        q,
        V,
        et;
      if (
        (S >= w && S >= T
          ? ((P = c),
            (U = p),
            (H = _),
            (et = d),
            c >= 0
              ? ((g = l), (M = u), (R = h), (D = f), (k = b), (I = m), (q = v), (V = E))
              : ((g = u), (M = l), (R = f), (D = h), (k = m), (I = b), (q = E), (V = v)))
          : w >= T
            ? ((P = l),
              (U = h),
              (H = b),
              (et = v),
              l >= 0
                ? ((g = u), (M = c), (R = f), (D = p), (k = m), (I = _), (q = E), (V = d))
                : ((g = c), (M = u), (R = p), (D = f), (k = _), (I = m), (q = d), (V = E)))
            : ((P = u),
              (U = f),
              (H = m),
              (et = E),
              u >= 0
                ? ((g = c), (M = l), (R = p), (D = h), (k = _), (I = b), (q = d), (V = v))
                : ((g = l), (M = c), (R = h), (D = p), (k = b), (I = _), (q = v), (V = d))),
        P === 0)
      )
        return null;
      let X = g / P,
        Q = M / P,
        j = 1 / P,
        Mt = R - X * U,
        Dt = D - Q * U,
        J = k - X * H,
        pt = I - Q * H,
        xt = q - X * et,
        At = V - Q * et,
        mt = xt * pt - At * J,
        Ut = Mt * At - Dt * xt,
        oe = J * Dt - pt * Mt;
      if (s) {
        if (mt < 0 || Ut < 0 || oe < 0) return null;
      } else if ((mt < 0 || Ut < 0 || oe < 0) && (mt > 0 || Ut > 0 || oe > 0)) return null;
      let wt = mt + Ut + oe;
      if (wt === 0) return null;
      let Jt = j * (mt * U + Ut * H + oe * et);
      return (wt > 0 ? Jt < 0 : Jt > 0) ? null : this.at(Jt / wt, r);
    }
    applyMatrix4(t) {
      return (this.origin.applyMatrix4(t), this.direction.transformDirection(t), this);
    }
    equals(t) {
      return t.origin.equals(this.origin) && t.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  ts = class extends En {
    constructor(t) {
      (super(),
        (this.isMeshBasicMaterial = !0),
        (this.type = 'MeshBasicMaterial'),
        (this.color = new zt(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new un()),
        (this.combine = vo),
        (this.reflectivity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = 'round'),
        (this.wireframeLinejoin = 'round'),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        this.color.copy(t.color),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        (this.specularMap = t.specularMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.combine = t.combine),
        (this.reflectivity = t.reflectivity),
        (this.refractionRatio = t.refractionRatio),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.fog = t.fog),
        this
      );
    }
  },
  Tl = new Kt(),
  $n = new ji(),
  Ds = new An(),
  Al = new F(),
  Ns = new F(),
  Us = new F(),
  Fs = new F(),
  io = new F(),
  Os = new F(),
  El = new F(),
  Bs = new F(),
  ze = class extends Me {
    constructor(t = new Re(), e = new ts()) {
      (super(),
        (this.isMesh = !0),
        (this.type = 'Mesh'),
        (this.geometry = t),
        (this.material = e),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        (this.count = 1),
        this.updateMorphTargets());
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.morphTargetInfluences !== void 0
          ? (this.morphTargetInfluences = t.morphTargetInfluences.slice())
          : (this.morphTargetInfluences = void 0),
        t.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(t.material) ? t.material.slice() : t.material),
        (this.geometry = t.geometry),
        this
      );
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        n = Object.keys(e);
      if (n.length > 0) {
        let s = e[n[0]];
        if (s !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[o] = r));
          }
        }
      }
    }
    getVertexPosition(t, e) {
      let n = this.geometry,
        s = n.attributes.position,
        r = n.morphAttributes.position,
        a = n.morphTargetsRelative;
      e.fromBufferAttribute(s, t);
      let o = this.morphTargetInfluences;
      if (r && o) {
        Os.set(0, 0, 0);
        for (let c = 0, l = r.length; c < l; c++) {
          let u = o[c],
            p = r[c];
          u !== 0 && (io.fromBufferAttribute(p, t), a ? Os.addScaledVector(io, u) : Os.addScaledVector(io.sub(e), u));
        }
        e.add(Os);
      }
      return e;
    }
    intersectsFrustum(t) {
      return t.intersectsObject(this);
    }
    raycast(t, e) {
      let n = this.geometry,
        s = this.material,
        r = this.matrixWorld;
      s !== void 0 &&
        (n.boundingSphere === null && n.computeBoundingSphere(),
        Ds.copy(n.boundingSphere),
        Ds.applyMatrix4(r),
        $n.copy(t.ray).recast(t.near),
        !(
          Ds.containsPoint($n.origin) === !1 &&
          ($n.intersectSphere(Ds, Al) === null || $n.origin.distanceToSquared(Al) > (t.far - t.near) ** 2)
        ) &&
          (Tl.copy(r).invert(),
          $n.copy(t.ray).applyMatrix4(Tl),
          !(n.boundingBox !== null && $n.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, $n)));
    }
    _computeIntersections(t, e, n) {
      let s,
        r = this.geometry,
        a = this.material,
        o = r.index,
        c = r.attributes.position,
        l = r.attributes.uv,
        u = r.attributes.uv1,
        p = r.attributes.normal,
        h = r.groups,
        f = r.drawRange;
      if (o !== null)
        if (Array.isArray(a))
          for (let _ = 0, b = h.length; _ < b; _++) {
            let m = h[_],
              d = a[m.materialIndex],
              v = Math.max(m.start, f.start),
              E = Math.min(o.count, Math.min(m.start + m.count, f.start + f.count));
            for (let S = v, w = E; S < w; S += 3) {
              let T = o.getX(S),
                g = o.getX(S + 1),
                M = o.getX(S + 2);
              ((s = zs(this, d, t, n, l, u, p, T, g, M)),
                s && ((s.faceIndex = Math.floor(S / 3)), (s.face.materialIndex = m.materialIndex), e.push(s)));
            }
          }
        else {
          let _ = Math.max(0, f.start),
            b = Math.min(o.count, f.start + f.count);
          for (let m = _, d = b; m < d; m += 3) {
            let v = o.getX(m),
              E = o.getX(m + 1),
              S = o.getX(m + 2);
            ((s = zs(this, a, t, n, l, u, p, v, E, S)), s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
          }
        }
      else if (c !== void 0)
        if (Array.isArray(a))
          for (let _ = 0, b = h.length; _ < b; _++) {
            let m = h[_],
              d = a[m.materialIndex],
              v = Math.max(m.start, f.start),
              E = Math.min(c.count, Math.min(m.start + m.count, f.start + f.count));
            for (let S = v, w = E; S < w; S += 3) {
              let T = S,
                g = S + 1,
                M = S + 2;
              ((s = zs(this, d, t, n, l, u, p, T, g, M)),
                s && ((s.faceIndex = Math.floor(S / 3)), (s.face.materialIndex = m.materialIndex), e.push(s)));
            }
          }
        else {
          let _ = Math.max(0, f.start),
            b = Math.min(c.count, f.start + f.count);
          for (let m = _, d = b; m < d; m += 3) {
            let v = m,
              E = m + 1,
              S = m + 2;
            ((s = zs(this, a, t, n, l, u, p, v, E, S)), s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
          }
        }
    }
  };
function Ph(i, t, e, n, s, r, a, o) {
  let c;
  if (
    (t.side === Ce ? (c = n.intersectTriangle(a, r, s, !0, o)) : (c = n.intersectTriangle(s, r, a, t.side === Hn, o)), c === null)
  )
    return null;
  (Bs.copy(o), Bs.applyMatrix4(i.matrixWorld));
  let l = e.ray.origin.distanceTo(Bs);
  return l < e.near || l > e.far ? null : { distance: l, point: Bs.clone(), object: i };
}
function zs(i, t, e, n, s, r, a, o, c, l) {
  (i.getVertexPosition(o, Ns), i.getVertexPosition(c, Us), i.getVertexPosition(l, Fs));
  let u = Ph(i, t, e, n, Ns, Us, Fs, El);
  if (u) {
    let p = new F();
    (On.getBarycoord(El, Ns, Us, Fs, p),
      s && (u.uv = On.getInterpolatedAttribute(s, o, c, l, p, new Lt())),
      r && (u.uv1 = On.getInterpolatedAttribute(r, o, c, l, p, new Lt())),
      a &&
        ((u.normal = On.getInterpolatedAttribute(a, o, c, l, p, new F())),
        u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1)));
    let h = { a: o, b: c, c: l, normal: new F(), materialIndex: 0 };
    (On.getNormal(Ns, Us, Fs, h.normal), (u.face = h), (u.barycoord = p));
  }
  return u;
}
var Ei = class extends we {
  constructor(t = null, e = 1, n = 1, s, r, a, o, c, l = xe, u = xe, p, h) {
    (super(null, a, o, c, l, u, s, r, p, h),
      (this.isDataTexture = !0),
      (this.image = { data: t, width: e, height: n }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
};
var es = class extends Ye {
    constructor(t, e, n, s = 1) {
      (super(t, e, n), (this.isInstancedBufferAttribute = !0), (this.meshPerAttribute = s));
    }
    copy(t) {
      return (super.copy(t), (this.meshPerAttribute = t.meshPerAttribute), this);
    }
    toJSON() {
      let t = super.toJSON();
      return ((t.meshPerAttribute = this.meshPerAttribute), (t.isInstancedBufferAttribute = !0), t);
    }
  },
  pi = new Kt(),
  wl = new Kt(),
  Gs = [],
  Rl = new dn(),
  Lh = new Kt(),
  Vi = new ze(),
  Hi = new An(),
  hr = class extends ze {
    constructor(t, e, n) {
      (super(t, e),
        (this.isInstancedMesh = !0),
        (this.instanceMatrix = new es(new Float32Array(n * 16), 16)),
        (this.instanceColor = null),
        (this.morphTexture = null),
        (this.count = n),
        (this.boundingBox = null),
        (this.boundingSphere = null));
      for (let s = 0; s < n; s++) this.setMatrixAt(s, Lh);
    }
    computeBoundingBox() {
      let t = this.geometry,
        e = this.count;
      (this.boundingBox === null && (this.boundingBox = new dn()),
        t.boundingBox === null && t.computeBoundingBox(),
        this.boundingBox.makeEmpty());
      for (let n = 0; n < e; n++) (this.getMatrixAt(n, pi), Rl.copy(t.boundingBox).applyMatrix4(pi), this.boundingBox.union(Rl));
    }
    computeBoundingSphere() {
      let t = this.geometry,
        e = this.count;
      (this.boundingSphere === null && (this.boundingSphere = new An()),
        t.boundingSphere === null && t.computeBoundingSphere(),
        this.boundingSphere.makeEmpty());
      for (let n = 0; n < e; n++)
        (this.getMatrixAt(n, pi), Hi.copy(t.boundingSphere).applyMatrix4(pi), this.boundingSphere.union(Hi));
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        this.instanceMatrix.copy(t.instanceMatrix),
        (this.morphTexture = t.morphTexture !== null ? t.morphTexture.clone() : null),
        (this.instanceColor = t.instanceColor !== null ? t.instanceColor.clone() : null),
        (this.count = t.count),
        (this.boundingBox = t.boundingBox !== null ? t.boundingBox.clone() : null),
        (this.boundingSphere = t.boundingSphere !== null ? t.boundingSphere.clone() : null),
        this
      );
    }
    getColorAt(t, e) {
      return this.instanceColor === null ? e.setRGB(1, 1, 1) : e.fromArray(this.instanceColor.array, t * 3);
    }
    getMatrixAt(t, e) {
      return e.fromArray(this.instanceMatrix.array, t * 16);
    }
    getMorphAt(t, e) {
      let n = e.morphTargetInfluences,
        s = this.morphTexture.source.data.data,
        r = n.length + 1,
        a = t * r + 1;
      for (let o = 0; o < n.length; o++) n[o] = s[a + o];
    }
    raycast(t, e) {
      let n = this.matrixWorld,
        s = this.count;
      if (
        ((Vi.geometry = this.geometry),
        (Vi.material = this.material),
        Vi.material !== void 0 &&
          (this.boundingSphere === null && this.computeBoundingSphere(),
          Hi.copy(this.boundingSphere),
          Hi.applyMatrix4(n),
          t.ray.intersectsSphere(Hi) !== !1))
      )
        for (let r = 0; r < s; r++) {
          (this.getMatrixAt(r, pi), wl.multiplyMatrices(n, pi), (Vi.matrixWorld = wl), Vi.raycast(t, Gs));
          for (let a = 0, o = Gs.length; a < o; a++) {
            let c = Gs[a];
            ((c.instanceId = r), (c.object = this), e.push(c));
          }
          Gs.length = 0;
        }
    }
    setColorAt(t, e) {
      return (
        this.instanceColor === null && (this.instanceColor = new es(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)),
        e.toArray(this.instanceColor.array, t * 3),
        this
      );
    }
    setMatrixAt(t, e) {
      return (e.toArray(this.instanceMatrix.array, t * 16), this);
    }
    setMorphAt(t, e) {
      let n = e.morphTargetInfluences,
        s = n.length + 1;
      this.morphTexture === null && (this.morphTexture = new Ei(new Float32Array(s * this.count), s, this.count, Jr, Ze));
      let r = this.morphTexture.source.data.data,
        a = 0;
      for (let l = 0; l < n.length; l++) a += n[l];
      let o = this.geometry.morphTargetsRelative ? 1 : 1 - a,
        c = s * t;
      return ((r[c] = o), r.set(n, c + 1), this);
    }
    updateMorphTargets() {}
    dispose() {
      (super.dispose(),
        this.instanceMatrix.dispose(),
        this.instanceColor !== null && this.instanceColor.dispose(),
        this.morphTexture !== null && (this.morphTexture.dispose(), (this.morphTexture = null)));
    }
  },
  Kn = new An(),
  Dh = new Lt(0.5, 0.5),
  ks = new F(),
  zn = class {
    constructor(t = new tn(), e = new tn(), n = new tn(), s = new tn(), r = new tn(), a = new tn()) {
      this.planes = [t, e, n, s, r, a];
    }
    set(t, e, n, s, r, a) {
      let o = this.planes;
      return (o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this);
    }
    copy(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
      return this;
    }
    setFromProjectionMatrix(t, e = qe, n = !1) {
      let s = this.planes,
        r = t.elements,
        a = r[0],
        o = r[1],
        c = r[2],
        l = r[3],
        u = r[4],
        p = r[5],
        h = r[6],
        f = r[7],
        _ = r[8],
        b = r[9],
        m = r[10],
        d = r[11],
        v = r[12],
        E = r[13],
        S = r[14],
        w = r[15];
      if (
        (s[0].setComponents(l - a, f - u, d - _, w - v).normalize(),
        s[1].setComponents(l + a, f + u, d + _, w + v).normalize(),
        s[2].setComponents(l + o, f + p, d + b, w + E).normalize(),
        s[3].setComponents(l - o, f - p, d - b, w - E).normalize(),
        n)
      )
        (s[4].setComponents(c, h, m, S).normalize(), s[5].setComponents(l - c, f - h, d - m, w - S).normalize());
      else if ((s[4].setComponents(l - c, f - h, d - m, w - S).normalize(), e === qe))
        s[5].setComponents(l + c, f + h, d + m, w + S).normalize();
      else if (e === Mi) s[5].setComponents(c, h, m, S).normalize();
      else throw new Error('THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: ' + e);
      return this;
    }
    intersectsObject(t) {
      if (t.boundingSphere !== void 0)
        (t.boundingSphere === null && t.computeBoundingSphere(), Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
      else {
        let e = t.geometry;
        (e.boundingSphere === null && e.computeBoundingSphere(), Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
      }
      return this.intersectsSphere(Kn);
    }
    intersectsSprite(t) {
      Kn.center.set(0, 0, 0);
      let e = Dh.distanceTo(t.center);
      return ((Kn.radius = 0.7071067811865476 + e), Kn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Kn));
    }
    intersectsSphere(t) {
      let e = this.planes,
        n = t.center,
        s = -t.radius;
      for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
      return !0;
    }
    intersectsBox(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) {
        let s = e[n];
        if (
          ((ks.x = s.normal.x > 0 ? t.max.x : t.min.x),
          (ks.y = s.normal.y > 0 ? t.max.y : t.min.y),
          (ks.z = s.normal.z > 0 ? t.max.z : t.min.z),
          s.distanceToPoint(ks) < 0)
        )
          return !1;
      }
      return !0;
    }
    containsPoint(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
      return !0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Cl = new Kt(),
  ur = class i {
    constructor() {
      ((this.coordinateSystem = qe), (this._frustums = []), (this._count = 0));
    }
    setFromArrayCamera(t) {
      let e = t.cameras,
        n = this._frustums;
      for (let s = 0; s < e.length; s++) {
        let r = e[s];
        (Cl.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse),
          n[s] === void 0 && (n[s] = new zn()),
          n[s].setFromProjectionMatrix(Cl, r.coordinateSystem, r.reversedDepth));
      }
      return ((this._count = e.length), this);
    }
    getFrustum(t) {
      return this._frustums[t];
    }
    intersectsObject(t) {
      let e = this._frustums;
      for (let n = 0; n < this._count; n++) if (e[n].intersectsObject(t)) return !0;
      return !1;
    }
    intersectsSprite(t) {
      let e = this._frustums;
      for (let n = 0; n < this._count; n++) if (e[n].intersectsSprite(t)) return !0;
      return !1;
    }
    intersectsSphere(t) {
      let e = this._frustums;
      for (let n = 0; n < this._count; n++) if (e[n].intersectsSphere(t)) return !0;
      return !1;
    }
    intersectsBox(t) {
      let e = this._frustums;
      for (let n = 0; n < this._count; n++) if (e[n].intersectsBox(t)) return !0;
      return !1;
    }
    containsPoint(t) {
      let e = this._frustums;
      for (let n = 0; n < this._count; n++) if (e[n].containsPoint(t)) return !0;
      return !1;
    }
    copy(t) {
      this.coordinateSystem = t.coordinateSystem;
      let e = this._frustums,
        n = t._frustums;
      for (let s = 0; s < t._count; s++) (e[s] === void 0 && (e[s] = new zn()), e[s].copy(n[s]));
      return ((this._count = t._count), this);
    }
    clone() {
      return new i().copy(this);
    }
  };
var dr = class extends En {
    constructor(t) {
      (super(),
        (this.isPointsMaterial = !0),
        (this.type = 'PointsMaterial'),
        (this.color = new zt(16777215)),
        (this.map = null),
        (this.alphaMap = null),
        (this.size = 1),
        (this.sizeAttenuation = !0),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        this.color.copy(t.color),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.size = t.size),
        (this.sizeAttenuation = t.sizeAttenuation),
        (this.fog = t.fog),
        this
      );
    }
  },
  Il = new Kt(),
  co = new ji(),
  Vs = new An(),
  Hs = new F(),
  fr = class extends Me {
    constructor(t = new Re(), e = new dr()) {
      (super(),
        (this.isPoints = !0),
        (this.type = 'Points'),
        (this.geometry = t),
        (this.material = e),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        this.updateMorphTargets());
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.morphTargetInfluences !== void 0
          ? (this.morphTargetInfluences = t.morphTargetInfluences.slice())
          : (this.morphTargetInfluences = void 0),
        t.morphTargetDictionary !== void 0
          ? (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary))
          : (this.morphTargetDictionary = void 0),
        (this.material = Array.isArray(t.material) ? t.material.slice() : t.material),
        (this.geometry = t.geometry),
        this
      );
    }
    intersectsFrustum(t) {
      return t.intersectsObject(this);
    }
    raycast(t, e) {
      let n = this.geometry,
        s = this.matrixWorld,
        r = t.params.Points.threshold,
        a = n.drawRange;
      if (
        (n.boundingSphere === null && n.computeBoundingSphere(),
        Vs.copy(n.boundingSphere),
        Vs.applyMatrix4(s),
        (Vs.radius += r),
        t.ray.intersectsSphere(Vs) === !1)
      )
        return;
      (Il.copy(s).invert(), co.copy(t.ray).applyMatrix4(Il));
      let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
        c = o * o,
        l = n.index,
        p = n.attributes.position;
      if (l !== null) {
        let h = Math.max(0, a.start),
          f = Math.min(l.count, a.start + a.count);
        for (let _ = h, b = f; _ < b; _++) {
          let m = l.getX(_);
          (Hs.fromBufferAttribute(p, m), Pl(Hs, m, c, s, t, e, this));
        }
      } else {
        let h = Math.max(0, a.start),
          f = Math.min(p.count, a.start + a.count);
        for (let _ = h, b = f; _ < b; _++) (Hs.fromBufferAttribute(p, _), Pl(Hs, _, c, s, t, e, this));
      }
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        n = Object.keys(e);
      if (n.length > 0) {
        let s = e[n[0]];
        if (s !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let r = 0, a = s.length; r < a; r++) {
            let o = s[r].name || String(r);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[o] = r));
          }
        }
      }
    }
  };
function Pl(i, t, e, n, s, r, a) {
  let o = co.distanceSqToPoint(i);
  if (o < e) {
    let c = new F();
    (co.closestPointToPoint(i, c), c.applyMatrix4(n));
    let l = s.ray.origin.distanceTo(c);
    if (l < s.near || l > s.far) return;
    r.push({
      distance: l,
      distanceToRay: Math.sqrt(o),
      point: c,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a,
    });
  }
}
var ns = class extends we {
    constructor(t = [], e = ei, n, s, r, a, o, c, l, u) {
      (super(t, e, n, s, r, a, o, c, l, u), (this.isCubeTexture = !0), (this.flipY = !1));
    }
    get images() {
      return this.image;
    }
    set images(t) {
      this.image = t;
    }
  },
  pr = class extends we {
    constructor(t, e, n, s, r, a, o, c, l) {
      (super(t, e, n, s, r, a, o, c, l), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
    }
  };
var wn = class extends we {
    constructor(t, e, n = rn, s, r, a, o = xe, c = xe, l, u = Tn, p = 1) {
      if (u !== Tn && u !== Rn)
        throw new Error('THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat');
      let h = { width: t, height: e, depth: p };
      (super(h, s, r, a, o, c, u, n, l),
        (this.isDepthTexture = !0),
        (this.flipY = !1),
        (this.generateMipmaps = !1),
        (this.compareFunction = null));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.source = new Ti(Object.assign({}, t.image))),
        (this.compareFunction = t.compareFunction),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return ((e.compareFunction = this.compareFunction), e);
    }
  },
  is = class extends wn {
    constructor(t, e = rn, n = ei, s, r, a = xe, o = xe, c, l = Tn) {
      let u = { width: t, height: t, depth: 1 },
        p = [u, u, u, u, u, u];
      (super(t, t, e, n, s, r, a, o, c, l), (this.image = p), (this.isCubeDepthTexture = !0), (this.isCubeTexture = !0));
    }
    get images() {
      return this.image;
    }
    set images(t) {
      this.image = t;
    }
  },
  ss = class extends we {
    constructor(t = null) {
      (super(), (this.sourceTexture = t), (this.isExternalTexture = !0));
    }
    copy(t) {
      return (super.copy(t), (this.sourceTexture = t.sourceTexture), this);
    }
  },
  Qn = class i extends Re {
    constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
      (super(),
        (this.type = 'BoxGeometry'),
        (this.parameters = { width: t, height: e, depth: n, widthSegments: s, heightSegments: r, depthSegments: a }));
      let o = this;
      ((s = Math.floor(s)), (r = Math.floor(r)), (a = Math.floor(a)));
      let c = [],
        l = [],
        u = [],
        p = [],
        h = 0,
        f = 0;
      (_('z', 'y', 'x', -1, -1, n, e, t, a, r, 0),
        _('z', 'y', 'x', 1, -1, n, e, -t, a, r, 1),
        _('x', 'z', 'y', 1, 1, t, n, e, s, a, 2),
        _('x', 'z', 'y', 1, -1, t, n, -e, s, a, 3),
        _('x', 'y', 'z', 1, -1, t, e, n, s, r, 4),
        _('x', 'y', 'z', -1, -1, t, e, -n, s, r, 5),
        this.setIndex(c),
        this.setAttribute('position', new Zt(l, 3)),
        this.setAttribute('normal', new Zt(u, 3)),
        this.setAttribute('uv', new Zt(p, 2)));
      function _(b, m, d, v, E, S, w, T, g, M, P) {
        let R = S / g,
          D = w / M,
          U = S / 2,
          k = w / 2,
          I = T / 2,
          H = g + 1,
          q = M + 1,
          V = 0,
          et = 0,
          X = new F();
        for (let Q = 0; Q < q; Q++) {
          let j = Q * D - k;
          for (let Mt = 0; Mt < H; Mt++) {
            let Dt = Mt * R - U;
            ((X[b] = Dt * v),
              (X[m] = j * E),
              (X[d] = I),
              l.push(X.x, X.y, X.z),
              (X[b] = 0),
              (X[m] = 0),
              (X[d] = T > 0 ? 1 : -1),
              u.push(X.x, X.y, X.z),
              p.push(Mt / g),
              p.push(1 - Q / M),
              (V += 1));
          }
        }
        for (let Q = 0; Q < M; Q++)
          for (let j = 0; j < g; j++) {
            let Mt = h + j + H * Q,
              Dt = h + j + H * (Q + 1),
              J = h + (j + 1) + H * (Q + 1),
              pt = h + (j + 1) + H * Q;
            (c.push(Mt, Dt, pt), c.push(Dt, J, pt), (et += 6));
          }
        (o.addGroup(f, et, P), (f += et), (h += V));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
    }
  },
  mr = class i extends Re {
    constructor(t = 1, e = 1, n = 4, s = 8, r = 1) {
      (super(),
        (this.type = 'CapsuleGeometry'),
        (this.parameters = { radius: t, height: e, capSegments: n, radialSegments: s, heightSegments: r }),
        (e = Math.max(0, e)),
        (n = Math.max(1, Math.floor(n))),
        (s = Math.max(3, Math.floor(s))),
        (r = Math.max(1, Math.floor(r))));
      let a = [],
        o = [],
        c = [],
        l = [],
        u = e / 2,
        p = (Math.PI / 2) * t,
        h = e,
        f = 2 * p + h,
        _ = n * 2 + r,
        b = s + 1,
        m = new F(),
        d = new F();
      for (let v = 0; v <= _; v++) {
        let E = 0,
          S = 0,
          w = 0,
          T = 0;
        if (v <= n) {
          let P = v / n,
            R = (P * Math.PI) / 2;
          ((S = -u - t * Math.cos(R)), (w = t * Math.sin(R)), (T = -t * Math.cos(R)), (E = P * p));
        } else if (v <= n + r) {
          let P = (v - n) / r;
          ((S = -u + P * e), (w = t), (T = 0), (E = p + P * h));
        } else {
          let P = (v - n - r) / n,
            R = (P * Math.PI) / 2;
          ((S = u + t * Math.sin(R)), (w = t * Math.cos(R)), (T = t * Math.sin(R)), (E = p + h + P * p));
        }
        let g = Math.max(0, Math.min(1, E / f)),
          M = 0;
        v === 0 ? (M = 0.5 / s) : v === _ && (M = -0.5 / s);
        for (let P = 0; P <= s; P++) {
          let R = P / s,
            D = R * Math.PI * 2,
            U = Math.sin(D),
            k = Math.cos(D);
          ((d.x = -w * k),
            (d.y = S),
            (d.z = w * U),
            o.push(d.x, d.y, d.z),
            m.set(-w * k, T, w * U),
            m.normalize(),
            c.push(m.x, m.y, m.z),
            l.push(R + M, g));
        }
        if (v > 0) {
          let P = (v - 1) * b;
          for (let R = 0; R < s; R++) {
            let D = P + R,
              U = P + R + 1,
              k = v * b + R,
              I = v * b + R + 1;
            (a.push(D, U, k), a.push(U, I, k));
          }
        }
      }
      (this.setIndex(a),
        this.setAttribute('position', new Zt(o, 3)),
        this.setAttribute('normal', new Zt(c, 3)),
        this.setAttribute('uv', new Zt(l, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.radius, t.height, t.capSegments, t.radialSegments, t.heightSegments);
    }
  },
  gr = class i extends Re {
    constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
      (super(),
        (this.type = 'CircleGeometry'),
        (this.parameters = { radius: t, segments: e, thetaStart: n, thetaLength: s }),
        (e = Math.max(3, e)));
      let r = [],
        a = [],
        o = [],
        c = [],
        l = new F(),
        u = new Lt();
      (a.push(0, 0, 0), o.push(0, 0, 1), c.push(0.5, 0.5));
      for (let p = 0, h = 3; p <= e; p++, h += 3) {
        let f = n + (p / e) * s;
        ((l.x = t * Math.cos(f)),
          (l.y = t * Math.sin(f)),
          a.push(l.x, l.y, l.z),
          o.push(0, 0, 1),
          (u.x = (a[h] / t + 1) / 2),
          (u.y = (a[h + 1] / t + 1) / 2),
          c.push(u.x, u.y));
      }
      for (let p = 1; p <= e; p++) r.push(p, p + 1, 0);
      (this.setIndex(r),
        this.setAttribute('position', new Zt(a, 3)),
        this.setAttribute('normal', new Zt(o, 3)),
        this.setAttribute('uv', new Zt(c, 2)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.radius, t.segments, t.thetaStart, t.thetaLength);
    }
  },
  rs = class i extends Re {
    constructor(t = 1, e = 1, n = 1, s = 32, r = 1, a = !1, o = 0, c = Math.PI * 2) {
      (super(),
        (this.type = 'CylinderGeometry'),
        (this.parameters = {
          radiusTop: t,
          radiusBottom: e,
          height: n,
          radialSegments: s,
          heightSegments: r,
          openEnded: a,
          thetaStart: o,
          thetaLength: c,
        }));
      let l = this;
      ((s = Math.floor(s)), (r = Math.floor(r)));
      let u = [],
        p = [],
        h = [],
        f = [],
        _ = 0,
        b = [],
        m = n / 2,
        d = 0;
      (v(),
        a === !1 && (t > 0 && E(!0), e > 0 && E(!1)),
        this.setIndex(u),
        this.setAttribute('position', new Zt(p, 3)),
        this.setAttribute('normal', new Zt(h, 3)),
        this.setAttribute('uv', new Zt(f, 2)));
      function v() {
        let S = new F(),
          w = new F(),
          T = 0,
          g = (e - t) / n;
        for (let M = 0; M <= r; M++) {
          let P = [],
            R = M / r,
            D = R * (e - t) + t;
          for (let U = 0; U <= s; U++) {
            let k = U / s,
              I = k * c + o,
              H = Math.sin(I),
              q = Math.cos(I);
            ((w.x = D * H),
              (w.y = -R * n + m),
              (w.z = D * q),
              p.push(w.x, w.y, w.z),
              S.set(H, g, q).normalize(),
              h.push(S.x, S.y, S.z),
              f.push(k, 1 - R),
              P.push(_++));
          }
          b.push(P);
        }
        for (let M = 0; M < s; M++)
          for (let P = 0; P < r; P++) {
            let R = b[P][M],
              D = b[P + 1][M],
              U = b[P + 1][M + 1],
              k = b[P][M + 1];
            ((t > 0 || P !== 0) && (u.push(R, D, k), (T += 3)), (e > 0 || P !== r - 1) && (u.push(D, U, k), (T += 3)));
          }
        (l.addGroup(d, T, 0), (d += T));
      }
      function E(S) {
        let w = _,
          T = new Lt(),
          g = new F(),
          M = 0,
          P = S === !0 ? t : e,
          R = S === !0 ? 1 : -1;
        for (let U = 1; U <= s; U++) (p.push(0, m * R, 0), h.push(0, R, 0), f.push(0.5, 0.5), _++);
        let D = _;
        for (let U = 0; U <= s; U++) {
          let I = (U / s) * c + o,
            H = Math.cos(I),
            q = Math.sin(I);
          ((g.x = P * q),
            (g.y = m * R),
            (g.z = P * H),
            p.push(g.x, g.y, g.z),
            h.push(0, R, 0),
            (T.x = H * 0.5 + 0.5),
            (T.y = q * 0.5 * R + 0.5),
            f.push(T.x, T.y),
            _++);
        }
        for (let U = 0; U < s; U++) {
          let k = w + U,
            I = D + U;
          (S === !0 ? u.push(I, I + 1, k) : u.push(I + 1, I, k), (M += 3));
        }
        (l.addGroup(d, M, S === !0 ? 1 : 2), (d += M));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(
        t.radiusTop,
        t.radiusBottom,
        t.height,
        t.radialSegments,
        t.heightSegments,
        t.openEnded,
        t.thetaStart,
        t.thetaLength,
      );
    }
  },
  _r = class i extends rs {
    constructor(t = 1, e = 1, n = 32, s = 1, r = !1, a = 0, o = Math.PI * 2) {
      (super(0, t, e, n, s, r, a, o),
        (this.type = 'ConeGeometry'),
        (this.parameters = {
          radius: t,
          height: e,
          radialSegments: n,
          heightSegments: s,
          openEnded: r,
          thetaStart: a,
          thetaLength: o,
        }));
    }
    static fromJSON(t) {
      return new i(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
    }
  },
  xr = class i extends Re {
    constructor(t = [], e = [], n = 1, s = 0) {
      (super(), (this.type = 'PolyhedronGeometry'), (this.parameters = { vertices: t, indices: e, radius: n, detail: s }));
      let r = [],
        a = [];
      (o(s),
        l(n),
        u(),
        this.setAttribute('position', new Zt(r, 3)),
        this.setAttribute('normal', new Zt(r.slice(), 3)),
        this.setAttribute('uv', new Zt(a, 2)),
        s === 0 ? this.computeVertexNormals() : this.normalizeNormals());
      function o(v) {
        let E = new F(),
          S = new F(),
          w = new F();
        for (let T = 0; T < e.length; T += 3) (f(e[T + 0], E), f(e[T + 1], S), f(e[T + 2], w), c(E, S, w, v));
      }
      function c(v, E, S, w) {
        let T = w + 1,
          g = [];
        for (let M = 0; M <= T; M++) {
          g[M] = [];
          let P = v.clone().lerp(S, M / T),
            R = E.clone().lerp(S, M / T),
            D = T - M;
          for (let U = 0; U <= D; U++) U === 0 && M === T ? (g[M][U] = P) : (g[M][U] = P.clone().lerp(R, U / D));
        }
        for (let M = 0; M < T; M++)
          for (let P = 0; P < 2 * (T - M) - 1; P++) {
            let R = Math.floor(P / 2);
            P % 2 === 0 ? (h(g[M][R + 1]), h(g[M + 1][R]), h(g[M][R])) : (h(g[M][R + 1]), h(g[M + 1][R + 1]), h(g[M + 1][R]));
          }
      }
      function l(v) {
        let E = new F();
        for (let S = 0; S < r.length; S += 3)
          ((E.x = r[S + 0]),
            (E.y = r[S + 1]),
            (E.z = r[S + 2]),
            E.normalize().multiplyScalar(v),
            (r[S + 0] = E.x),
            (r[S + 1] = E.y),
            (r[S + 2] = E.z));
      }
      function u() {
        let v = new F();
        for (let E = 0; E < r.length; E += 3) {
          ((v.x = r[E + 0]), (v.y = r[E + 1]), (v.z = r[E + 2]));
          let S = m(v) / 2 / Math.PI + 0.5,
            w = d(v) / Math.PI + 0.5;
          a.push(S, 1 - w);
        }
        (_(), p());
      }
      function p() {
        for (let v = 0; v < a.length; v += 6) {
          let E = a[v + 0],
            S = a[v + 2],
            w = a[v + 4],
            T = Math.max(E, S, w),
            g = Math.min(E, S, w);
          T > 0.9 && g < 0.1 && (E < 0.2 && (a[v + 0] += 1), S < 0.2 && (a[v + 2] += 1), w < 0.2 && (a[v + 4] += 1));
        }
      }
      function h(v) {
        r.push(v.x, v.y, v.z);
      }
      function f(v, E) {
        let S = v * 3;
        ((E.x = t[S + 0]), (E.y = t[S + 1]), (E.z = t[S + 2]));
      }
      function _() {
        let v = new F(),
          E = new F(),
          S = new F(),
          w = new F(),
          T = new Lt(),
          g = new Lt(),
          M = new Lt();
        for (let P = 0, R = 0; P < r.length; P += 9, R += 6) {
          (v.set(r[P + 0], r[P + 1], r[P + 2]),
            E.set(r[P + 3], r[P + 4], r[P + 5]),
            S.set(r[P + 6], r[P + 7], r[P + 8]),
            T.set(a[R + 0], a[R + 1]),
            g.set(a[R + 2], a[R + 3]),
            M.set(a[R + 4], a[R + 5]),
            w.copy(v).add(E).add(S).divideScalar(3));
          let D = m(w);
          (b(T, R + 0, v, D), b(g, R + 2, E, D), b(M, R + 4, S, D));
        }
      }
      function b(v, E, S, w) {
        (w < 0 && v.x === 1 && (a[E] = v.x - 1), S.x === 0 && S.z === 0 && (a[E] = w / 2 / Math.PI + 0.5));
      }
      function m(v) {
        return Math.atan2(v.z, -v.x);
      }
      function d(v) {
        return Math.atan2(-v.y, Math.sqrt(v.x * v.x + v.z * v.z));
      }
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.vertices, t.indices, t.radius, t.detail);
    }
  };
var vr = class i extends xr {
    constructor(t = 1, e = 0) {
      let n = (1 + Math.sqrt(5)) / 2,
        s = [
          -1,
          n,
          0,
          1,
          n,
          0,
          -1,
          -n,
          0,
          1,
          -n,
          0,
          0,
          -1,
          n,
          0,
          1,
          n,
          0,
          -1,
          -n,
          0,
          1,
          -n,
          n,
          0,
          -1,
          n,
          0,
          1,
          -n,
          0,
          -1,
          -n,
          0,
          1,
        ],
        r = [
          0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
          2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
        ];
      (super(s, r, t, e), (this.type = 'IcosahedronGeometry'), (this.parameters = { radius: t, detail: e }));
    }
    static fromJSON(t) {
      return new i(t.radius, t.detail);
    }
  },
  yr = class i extends Re {
    constructor(t = [new Lt(0, -0.5), new Lt(0.5, 0), new Lt(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
      (super(),
        (this.type = 'LatheGeometry'),
        (this.parameters = { points: t, segments: e, phiStart: n, phiLength: s }),
        (e = Math.floor(e)),
        (s = Wt(s, 0, Math.PI * 2)));
      let r = [],
        a = [],
        o = [],
        c = [],
        l = [],
        u = 1 / e,
        p = new F(),
        h = new Lt(),
        f = new F(),
        _ = new F(),
        b = new F(),
        m = 0,
        d = 0;
      for (let v = 0; v <= t.length - 1; v++)
        switch (v) {
          case 0:
            ((m = t[v + 1].x - t[v].x),
              (d = t[v + 1].y - t[v].y),
              (f.x = d * 1),
              (f.y = -m),
              (f.z = d * 0),
              b.copy(f),
              f.normalize(),
              c.push(f.x, f.y, f.z));
            break;
          case t.length - 1:
            (b.normalize(), c.push(b.x, b.y, b.z));
            break;
          default:
            ((m = t[v + 1].x - t[v].x),
              (d = t[v + 1].y - t[v].y),
              (f.x = d * 1),
              (f.y = -m),
              (f.z = d * 0),
              _.copy(f),
              (f.x += b.x),
              (f.y += b.y),
              (f.z += b.z),
              f.normalize(),
              c.push(f.x, f.y, f.z),
              b.copy(_));
        }
      for (let v = 0; v <= e; v++) {
        let E = n + v * u * s,
          S = Math.sin(E),
          w = Math.cos(E);
        for (let T = 0; T <= t.length - 1; T++) {
          ((p.x = t[T].x * S),
            (p.y = t[T].y),
            (p.z = t[T].x * w),
            a.push(p.x, p.y, p.z),
            (h.x = v / e),
            (h.y = T / (t.length - 1)),
            o.push(h.x, h.y));
          let g = c[3 * T + 0] * S,
            M = c[3 * T + 1],
            P = c[3 * T + 0] * w;
          l.push(g, M, P);
        }
      }
      for (let v = 0; v < e; v++)
        for (let E = 0; E < t.length - 1; E++) {
          let S = E + v * t.length,
            w = S,
            T = S + t.length,
            g = S + t.length + 1,
            M = S + 1;
          (r.push(w, T, M), r.push(g, M, T));
        }
      (this.setIndex(r),
        this.setAttribute('position', new Zt(a, 3)),
        this.setAttribute('uv', new Zt(o, 2)),
        this.setAttribute('normal', new Zt(l, 3)));
    }
    copy(t) {
      return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
    }
    static fromJSON(t) {
      return new i(t.points, t.segments, t.phiStart, t.phiLength);
    }
  };
var wi = class i extends Re {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    (super(), (this.type = 'PlaneGeometry'), (this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s }));
    let r = t / 2,
      a = e / 2,
      o = Math.floor(n),
      c = Math.floor(s),
      l = o + 1,
      u = c + 1,
      p = t / o,
      h = e / c,
      f = [],
      _ = [],
      b = [],
      m = [];
    for (let d = 0; d < u; d++) {
      let v = d * h - a;
      for (let E = 0; E < l; E++) {
        let S = E * p - r;
        (_.push(S, -v, 0), b.push(0, 0, 1), m.push(E / o), m.push(1 - d / c));
      }
    }
    for (let d = 0; d < c; d++)
      for (let v = 0; v < o; v++) {
        let E = v + l * d,
          S = v + l * (d + 1),
          w = v + 1 + l * (d + 1),
          T = v + 1 + l * d;
        (f.push(E, S, T), f.push(S, w, T));
      }
    (this.setIndex(f),
      this.setAttribute('position', new Zt(_, 3)),
      this.setAttribute('normal', new Zt(b, 3)),
      this.setAttribute('uv', new Zt(m, 2)));
  }
  copy(t) {
    return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
  }
  static fromJSON(t) {
    return new i(t.width, t.height, t.widthSegments, t.heightSegments);
  }
};
var Mr = class i extends Re {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    (super(),
      (this.type = 'SphereGeometry'),
      (this.parameters = {
        radius: t,
        widthSegments: e,
        heightSegments: n,
        phiStart: s,
        phiLength: r,
        thetaStart: a,
        thetaLength: o,
      }),
      (e = Math.max(3, Math.floor(e))),
      (n = Math.max(2, Math.floor(n))));
    let c = Math.min(a + o, Math.PI),
      l = 0,
      u = [],
      p = new F(),
      h = new F(),
      f = [],
      _ = [],
      b = [],
      m = [];
    for (let d = 0; d <= n; d++) {
      let v = [],
        E = d / n,
        S = a + E * o,
        w = t * Math.cos(S),
        T = Math.sqrt(t * t - w * w),
        g = 0;
      d === 0 && a === 0 ? (g = 0.5 / e) : d === n && c === Math.PI && (g = -0.5 / e);
      for (let M = 0; M <= e; M++) {
        let P = M / e,
          R = s + P * r;
        ((p.x = -T * Math.cos(R)),
          (p.y = w),
          (p.z = T * Math.sin(R)),
          _.push(p.x, p.y, p.z),
          h.copy(p).normalize(),
          b.push(h.x, h.y, h.z),
          m.push(P + g, 1 - E),
          v.push(l++));
      }
      u.push(v);
    }
    for (let d = 0; d < n; d++)
      for (let v = 0; v < e; v++) {
        let E = u[d][v + 1],
          S = u[d][v],
          w = u[d + 1][v],
          T = u[d + 1][v + 1];
        ((d !== 0 || a > 0) && f.push(E, S, T), (d !== n - 1 || c < Math.PI) && f.push(S, w, T));
      }
    (this.setIndex(f),
      this.setAttribute('position', new Zt(_, 3)),
      this.setAttribute('normal', new Zt(b, 3)),
      this.setAttribute('uv', new Zt(m, 2)));
  }
  copy(t) {
    return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
  }
  static fromJSON(t) {
    return new i(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
};
function ii(i) {
  let t = {};
  for (let e in i) {
    t[e] = {};
    for (let n in i[e]) {
      let s = i[e][n];
      if (Ll(s))
        s.isRenderTargetTexture
          ? (Rt('UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().'),
            (t[e][n] = null))
          : (t[e][n] = s.clone());
      else if (Array.isArray(s))
        if (Ll(s[0])) {
          let r = [];
          for (let a = 0, o = s.length; a < o; a++) r[a] = s[a].clone();
          t[e][n] = r;
        } else t[e][n] = s.slice();
      else t[e][n] = s;
    }
  }
  return t;
}
function Ie(i) {
  let t = {};
  for (let e = 0; e < i.length; e++) {
    let n = ii(i[e]);
    for (let s in n) t[s] = n[s];
  }
  return t;
}
function Ll(i) {
  return (
    i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion)
  );
}
function Nh(i) {
  let t = [];
  for (let e = 0; e < i.length; e++) t.push(i[e].clone());
  return t;
}
function zo(i) {
  let t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : Ht.workingColorSpace;
}
var Go = { clone: ii, merge: Ie },
  Uh = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  Fh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
  nn = class extends En {
    constructor(t) {
      (super(),
        (this.isShaderMaterial = !0),
        (this.type = 'ShaderMaterial'),
        (this.defines = {}),
        (this.uniforms = {}),
        (this.uniformsGroups = []),
        (this.vertexShader = Uh),
        (this.fragmentShader = Fh),
        (this.linewidth = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.fog = !1),
        (this.lights = !1),
        (this.clipping = !1),
        (this.forceSinglePass = !0),
        (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
        (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
        (this.index0AttributeName = void 0),
        (this.uniformsNeedUpdate = !1),
        (this.glslVersion = null),
        t !== void 0 && this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.fragmentShader = t.fragmentShader),
        (this.vertexShader = t.vertexShader),
        (this.uniforms = ii(t.uniforms)),
        (this.uniformsGroups = Nh(t.uniformsGroups)),
        (this.defines = Object.assign({}, t.defines)),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.fog = t.fog),
        (this.lights = t.lights),
        (this.clipping = t.clipping),
        (this.extensions = Object.assign({}, t.extensions)),
        (this.glslVersion = t.glslVersion),
        (this.defaultAttributeValues = Object.assign({}, t.defaultAttributeValues)),
        (this.index0AttributeName = t.index0AttributeName),
        (this.uniformsNeedUpdate = t.uniformsNeedUpdate),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
      for (let s in this.uniforms) {
        let a = this.uniforms[s].value;
        a && a.isTexture
          ? (e.uniforms[s] = { type: 't', value: a.toJSON(t).uuid })
          : a && a.isColor
            ? (e.uniforms[s] = { type: 'c', value: a.getHex() })
            : a && a.isVector2
              ? (e.uniforms[s] = { type: 'v2', value: a.toArray() })
              : a && a.isVector3
                ? (e.uniforms[s] = { type: 'v3', value: a.toArray() })
                : a && a.isVector4
                  ? (e.uniforms[s] = { type: 'v4', value: a.toArray() })
                  : a && a.isMatrix3
                    ? (e.uniforms[s] = { type: 'm3', value: a.toArray() })
                    : a && a.isMatrix4
                      ? (e.uniforms[s] = { type: 'm4', value: a.toArray() })
                      : (e.uniforms[s] = { value: a });
      }
      (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
        (e.vertexShader = this.vertexShader),
        (e.fragmentShader = this.fragmentShader),
        (e.lights = this.lights),
        (e.clipping = this.clipping));
      let n = {};
      for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
      return (Object.keys(n).length > 0 && (e.extensions = n), e);
    }
    fromJSON(t, e) {
      if ((super.fromJSON(t, e), t.uniforms !== void 0))
        for (let n in t.uniforms) {
          let s = t.uniforms[n];
          switch (((this.uniforms[n] = {}), s.type)) {
            case 't':
              this.uniforms[n].value = e[s.value] || null;
              break;
            case 'c':
              this.uniforms[n].value = new zt().setHex(s.value);
              break;
            case 'v2':
              this.uniforms[n].value = new Lt().fromArray(s.value);
              break;
            case 'v3':
              this.uniforms[n].value = new F().fromArray(s.value);
              break;
            case 'v4':
              this.uniforms[n].value = new se().fromArray(s.value);
              break;
            case 'm3':
              this.uniforms[n].value = new It().fromArray(s.value);
              break;
            case 'm4':
              this.uniforms[n].value = new Kt().fromArray(s.value);
              break;
            default:
              this.uniforms[n].value = s.value;
          }
        }
      if (
        (t.defines !== void 0 && (this.defines = t.defines),
        t.vertexShader !== void 0 && (this.vertexShader = t.vertexShader),
        t.fragmentShader !== void 0 && (this.fragmentShader = t.fragmentShader),
        t.glslVersion !== void 0 && (this.glslVersion = t.glslVersion),
        t.extensions !== void 0)
      )
        for (let n in t.extensions) this.extensions[n] = t.extensions[n];
      return (t.lights !== void 0 && (this.lights = t.lights), t.clipping !== void 0 && (this.clipping = t.clipping), this);
    }
  },
  Sr = class extends nn {
    constructor(t) {
      (super(t), (this.isRawShaderMaterial = !0), (this.type = 'RawShaderMaterial'));
    }
  },
  br = class extends En {
    constructor(t) {
      (super(),
        (this.isMeshStandardMaterial = !0),
        (this.type = 'MeshStandardMaterial'),
        (this.defines = { STANDARD: '' }),
        (this.color = new zt(16777215)),
        (this.roughness = 1),
        (this.metalness = 0),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new zt(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = Ca),
        (this.normalScale = new Lt(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.roughnessMap = null),
        (this.metalnessMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new un()),
        (this.envMapIntensity = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = 'round'),
        (this.wireframeLinejoin = 'round'),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.defines = { STANDARD: '' }),
        this.color.copy(t.color),
        (this.roughness = t.roughness),
        (this.metalness = t.metalness),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        this.emissive.copy(t.emissive),
        (this.emissiveMap = t.emissiveMap),
        (this.emissiveIntensity = t.emissiveIntensity),
        (this.bumpMap = t.bumpMap),
        (this.bumpScale = t.bumpScale),
        (this.normalMap = t.normalMap),
        (this.normalMapType = t.normalMapType),
        this.normalScale.copy(t.normalScale),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.roughnessMap = t.roughnessMap),
        (this.metalnessMap = t.metalnessMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.envMapIntensity = t.envMapIntensity),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.flatShading = t.flatShading),
        (this.fog = t.fog),
        this
      );
    }
  };
var Tr = class extends En {
    constructor(t) {
      (super(),
        (this.isMeshDepthMaterial = !0),
        (this.type = 'MeshDepthMaterial'),
        (this.depthPacking = hc),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.depthPacking = t.depthPacking),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        this
      );
    }
  },
  Ar = class extends En {
    constructor(t) {
      (super(),
        (this.isMeshDistanceMaterial = !0),
        (this.type = 'MeshDistanceMaterial'),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        this
      );
    }
  };
function mi(i, t) {
  return !i || i.constructor === t ? i : typeof t.BYTES_PER_ELEMENT == 'number' ? new t(i) : Array.prototype.slice.call(i);
}
function Ws(i) {
  return i !== void 0 && i.inTangents !== void 0 && i.outTangents !== void 0;
}
var Gn = class {
    constructor(t, e, n, s) {
      ((this.parameterPositions = t),
        (this._cachedIndex = 0),
        (this.resultBuffer = s !== void 0 ? s : new e.constructor(n)),
        (this.sampleValues = e),
        (this.valueSize = n),
        (this.settings = null),
        (this.DefaultSettings_ = {}));
    }
    evaluate(t) {
      let e = this.parameterPositions,
        n = this._cachedIndex,
        s = e[n],
        r = e[n - 1];
      n: {
        t: {
          let a;
          e: {
            i: if (!(t < s)) {
              for (let o = n + 2; ;) {
                if (s === void 0) {
                  if (t < r) break i;
                  return ((n = e.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
                }
                if (n === o) break;
                if (((r = s), (s = e[++n]), t < s)) break t;
              }
              a = e.length;
              break e;
            }
            if (!(t >= r)) {
              let o = e[1];
              t < o && ((n = 2), (r = o));
              for (let c = n - 2; ;) {
                if (r === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                if (n === c) break;
                if (((s = r), (r = e[--n - 1]), t >= r)) break t;
              }
              ((a = n), (n = 0));
              break e;
            }
            break n;
          }
          for (; n < a;) {
            let o = (n + a) >>> 1;
            t < e[o] ? (a = o) : (n = o + 1);
          }
          if (((s = e[n]), (r = e[n - 1]), r === void 0)) return ((this._cachedIndex = 0), this.copySampleValue_(0));
          if (s === void 0) return ((n = e.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
        }
        ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
      }
      return this.interpolate_(n, r, t, s);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t) {
      let e = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        r = t * s;
      for (let a = 0; a !== s; ++a) e[a] = n[r + a];
      return e;
    }
    interpolate_() {
      throw new Error('THREE.Interpolant: Call to abstract method.');
    }
    intervalChanged_() {}
  },
  Er = class extends Gn {
    constructor(t, e, n, s) {
      (super(t, e, n, s),
        (this._weightPrev = -0),
        (this._offsetPrev = -0),
        (this._weightNext = -0),
        (this._offsetNext = -0),
        (this.DefaultSettings_ = { endingStart: ao, endingEnd: ao }));
    }
    intervalChanged_(t, e, n) {
      let s = this.parameterPositions,
        r = t - 2,
        a = t + 1,
        o = s[r],
        c = s[a];
      if (o === void 0)
        switch (this.getSettings_().endingStart) {
          case oo:
            ((r = t), (o = 2 * e - n));
            break;
          case lo:
            ((r = s.length - 2), (o = e + s[r] - s[r + 1]));
            break;
          default:
            ((r = t), (o = n));
        }
      if (c === void 0)
        switch (this.getSettings_().endingEnd) {
          case oo:
            ((a = t), (c = 2 * n - e));
            break;
          case lo:
            ((a = 1), (c = n + s[1] - s[0]));
            break;
          default:
            ((a = t - 1), (c = e));
        }
      let l = (n - e) * 0.5,
        u = this.valueSize;
      ((this._weightPrev = l / (e - o)),
        (this._weightNext = l / (c - n)),
        (this._offsetPrev = r * u),
        (this._offsetNext = a * u));
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = t * o,
        l = c - o,
        u = this._offsetPrev,
        p = this._offsetNext,
        h = this._weightPrev,
        f = this._weightNext,
        _ = (n - e) / (s - e),
        b = _ * _,
        m = b * _,
        d = -h * m + 2 * h * b - h * _,
        v = (1 + h) * m + (-1.5 - 2 * h) * b + (-0.5 + h) * _ + 1,
        E = (-1 - f) * m + (1.5 + f) * b + 0.5 * _,
        S = f * m - f * b;
      for (let w = 0; w !== o; ++w) r[w] = d * a[u + w] + v * a[l + w] + E * a[c + w] + S * a[p + w];
      return r;
    }
  },
  wr = class extends Gn {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = t * o,
        l = c - o,
        u = (n - e) / (s - e),
        p = 1 - u;
      for (let h = 0; h !== o; ++h) r[h] = a[l + h] * p + a[c + h] * u;
      return r;
    }
  },
  Rr = class extends Gn {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t) {
      return this.copySampleValue_(t - 1);
    }
  },
  Cr = class extends Gn {
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = t * o,
        l = c - o,
        u = this.inTangents,
        p = this.outTangents;
      if (!u || !p) {
        let _ = (n - e) / (s - e),
          b = 1 - _;
        for (let m = 0; m !== o; ++m) r[m] = a[l + m] * b + a[c + m] * _;
        return r;
      }
      let h = o * 2,
        f = t - 1;
      for (let _ = 0; _ !== o; ++_) {
        let b = a[l + _],
          m = a[c + _],
          d = f * h + _ * 2,
          v = p[d],
          E = p[d + 1],
          S = t * h + _ * 2,
          w = u[S],
          T = u[S + 1],
          g = Bh(n, e, v, w, s);
        r[_] = Ac(g, b, E, T, m);
      }
      return r;
    }
  };
function Ac(i, t, e, n, s) {
  let r = 1 - i;
  return r * r * r * t + 3 * r * r * i * e + 3 * r * i * i * n + i * i * i * s;
}
function Oh(i, t, e, n, s) {
  let r = 1 - i;
  return 3 * r * r * (e - t) + 6 * r * i * (n - e) + 3 * i * i * (s - n);
}
function Bh(i, t, e, n, s) {
  let r = (i - t) / (s - t);
  for (let a = 0; a < 8; a++) {
    let o = Ac(r, t, e, n, s) - i;
    if (Math.abs(o) < 1e-10) break;
    let c = Oh(r, t, e, n, s);
    if (Math.abs(c) < 1e-10) break;
    r = Math.max(0, Math.min(1, r - o / c));
  }
  return r;
}
var Ge = class {
  constructor(t, e, n, s) {
    if (t === void 0) throw new Error('THREE.KeyframeTrack: track name is undefined');
    if (e === void 0 || e.length === 0) throw new Error('THREE.KeyframeTrack: no keyframes in track named ' + t);
    ((this.name = t),
      (this.times = mi(e, this.TimeBufferType)),
      (this.values = mi(n, this.ValueBufferType)),
      this.setInterpolation(s || this.DefaultInterpolation));
  }
  static toJSON(t) {
    let e = t.constructor,
      n;
    if (e.toJSON !== this.toJSON) n = e.toJSON(t);
    else {
      n = { name: t.name, times: mi(t.times, Array), values: mi(t.values, Array) };
      let s = t.getInterpolation();
      (s !== t.DefaultInterpolation && (n.interpolation = s),
        Ws(t.settings) &&
          (n.settings = { inTangents: mi(t.settings.inTangents, Array), outTangents: mi(t.settings.outTangents, Array) }));
    }
    return ((n.type = t.ValueTypeName), n);
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new Rr(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new wr(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new Er(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodBezier(t) {
    let e = new Cr(this.times, this.values, this.getValueSize(), t);
    return (this.settings && ((e.inTangents = this.settings.inTangents), (e.outTangents = this.settings.outTangents)), e);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case qi:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case sr:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case Ys:
        e = this.InterpolantFactoryMethodSmooth;
        break;
      case ro:
        e = this.InterpolantFactoryMethodBezier;
        break;
    }
    if (e === void 0) {
      let n = 'unsupported interpolation for ' + this.ValueTypeName + ' keyframe track named ' + this.name;
      if (this.createInterpolant === void 0)
        if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
        else throw new Error(n);
      return (Rt('KeyframeTrack:', n), this);
    }
    return ((this.createInterpolant = e), this);
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return qi;
      case this.InterpolantFactoryMethodLinear:
        return sr;
      case this.InterpolantFactoryMethodSmooth:
        return Ys;
      case this.InterpolantFactoryMethodBezier:
        return ro;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      let e = this.times;
      for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
      Ws(this.settings) && (Dl(this.settings.inTangents, t), Dl(this.settings.outTangents, t));
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      let e = this.times;
      for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
      Ws(this.settings) && (Nl(this.settings.inTangents, t), Nl(this.settings.outTangents, t));
    }
    return this;
  }
  trim(t, e) {
    let n = this.times,
      s = n.length,
      r = 0,
      a = s - 1;
    for (; r !== s && n[r] < t;) ++r;
    for (; a !== -1 && n[a] > e;) --a;
    if ((++a, r !== 0 || a !== s)) {
      r >= a && ((a = Math.max(a, 1)), (r = a - 1));
      let o = this.getValueSize();
      ((this.times = n.slice(r, a)), (this.values = this.values.slice(r * o, a * o)));
    }
    return this;
  }
  validate() {
    let t = !0,
      e = this.getValueSize();
    e - Math.floor(e) !== 0 && (Ct('KeyframeTrack: Invalid value size in track.', this), (t = !1));
    let n = this.times,
      s = this.values,
      r = n.length;
    r === 0 && (Ct('KeyframeTrack: Track is empty.', this), (t = !1));
    let a = null;
    for (let o = 0; o !== r; o++) {
      let c = n[o];
      if (typeof c == 'number' && isNaN(c)) {
        (Ct('KeyframeTrack: Time is not a valid number.', this, o, c), (t = !1));
        break;
      }
      if (a !== null && a > c) {
        (Ct('KeyframeTrack: Out of order keys.', this, o, c, a), (t = !1));
        break;
      }
      a = c;
    }
    if (s !== void 0 && uh(s))
      for (let o = 0, c = s.length; o !== c; ++o) {
        let l = s[o];
        if (isNaN(l)) {
          (Ct('KeyframeTrack: Value is not a valid number.', this, o, l), (t = !1));
          break;
        }
      }
    return t;
  }
  optimize() {
    let t = this.times.slice(),
      e = this.values.slice(),
      n = this.getValueSize(),
      s = this.getInterpolation() === Ys,
      r = t.length - 1,
      a = 1;
    for (let o = 1; o < r; ++o) {
      let c = !1,
        l = t[o],
        u = t[o + 1];
      if (l !== u && (o !== 1 || l !== t[0]))
        if (s) c = !0;
        else {
          let p = o * n,
            h = p - n,
            f = p + n;
          for (let _ = 0; _ !== n; ++_) {
            let b = e[p + _];
            if (b !== e[h + _] || b !== e[f + _]) {
              c = !0;
              break;
            }
          }
        }
      if (c) {
        if (o !== a) {
          t[a] = t[o];
          let p = o * n,
            h = a * n;
          for (let f = 0; f !== n; ++f) e[h + f] = e[p + f];
        }
        ++a;
      }
    }
    if (r > 0) {
      t[a] = t[r];
      for (let o = r * n, c = a * n, l = 0; l !== n; ++l) e[c + l] = e[o + l];
      ++a;
    }
    return (
      a !== t.length ? ((this.times = t.slice(0, a)), (this.values = e.slice(0, a * n))) : ((this.times = t), (this.values = e)),
      this
    );
  }
  clone() {
    let t = this.times.slice(),
      e = this.values.slice(),
      n = this.constructor,
      s = new n(this.name, t, e);
    return (
      (s.createInterpolant = this.createInterpolant),
      Ws(this.settings) &&
        (s.settings = { inTangents: this.settings.inTangents.slice(), outTangents: this.settings.outTangents.slice() }),
      s
    );
  }
};
function Dl(i, t) {
  for (let e = 0, n = i.length; e !== n; e += 2) i[e] += t;
}
function Nl(i, t) {
  for (let e = 0, n = i.length; e !== n; e += 2) i[e] *= t;
}
Ge.prototype.ValueTypeName = '';
Ge.prototype.TimeBufferType = Float32Array;
Ge.prototype.ValueBufferType = Float32Array;
Ge.prototype.DefaultInterpolation = sr;
var kn = class extends Ge {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
kn.prototype.ValueTypeName = 'bool';
kn.prototype.ValueBufferType = Array;
kn.prototype.DefaultInterpolation = qi;
kn.prototype.InterpolantFactoryMethodLinear = void 0;
kn.prototype.InterpolantFactoryMethodSmooth = void 0;
var Ir = class extends Ge {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Ir.prototype.ValueTypeName = 'color';
var Pr = class extends Ge {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Pr.prototype.ValueTypeName = 'number';
var Lr = class extends Gn {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        a = this.sampleValues,
        o = this.valueSize,
        c = (n - e) / (s - e),
        l = t * o;
      for (let u = l + o; l !== u; l += 4) en.slerpFlat(r, 0, a, l - o, a, l, c);
      return r;
    }
  },
  as = class extends Ge {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    InterpolantFactoryMethodLinear(t) {
      return new Lr(this.times, this.values, this.getValueSize(), t);
    }
  };
as.prototype.ValueTypeName = 'quaternion';
as.prototype.InterpolantFactoryMethodSmooth = void 0;
var Vn = class extends Ge {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
Vn.prototype.ValueTypeName = 'string';
Vn.prototype.ValueBufferType = Array;
Vn.prototype.DefaultInterpolation = qi;
Vn.prototype.InterpolantFactoryMethodLinear = void 0;
Vn.prototype.InterpolantFactoryMethodSmooth = void 0;
var Dr = class extends Ge {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Dr.prototype.ValueTypeName = 'vector';
var Js = {
  enabled: !1,
  files: {},
  add: function (i, t) {
    this.enabled !== !1 && (Ul(i) || (this.files[i] = t));
  },
  get: function (i) {
    if (this.enabled !== !1 && !Ul(i)) return this.files[i];
  },
  remove: function (i) {
    delete this.files[i];
  },
  clear: function () {
    this.files = {};
  },
};
function Ul(i) {
  try {
    let t = i.slice(i.indexOf(':') + 1);
    return new URL(t).protocol === 'blob:';
  } catch {
    return !1;
  }
}
var Nr = class {
    constructor(t, e, n) {
      let s = this,
        r = !1,
        a = 0,
        o = 0,
        c,
        l = [];
      ((this.onStart = void 0),
        (this.onLoad = t),
        (this.onProgress = e),
        (this.onError = n),
        (this._abortController = null),
        (this.itemStart = function (u) {
          (o++, r === !1 && s.onStart !== void 0 && s.onStart(u, a, o), (r = !0));
        }),
        (this.itemEnd = function (u) {
          (a++, s.onProgress !== void 0 && s.onProgress(u, a, o), a === o && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
        }),
        (this.itemError = function (u) {
          s.onError !== void 0 && s.onError(u);
        }),
        (this.resolveURL = function (u) {
          return ((u = u.normalize('NFC')), c ? c(u) : u);
        }),
        (this.setURLModifier = function (u) {
          return ((c = u), this);
        }),
        (this.addHandler = function (u, p) {
          return (l.push(u, p), this);
        }),
        (this.removeHandler = function (u) {
          let p = l.indexOf(u);
          return (p !== -1 && l.splice(p, 2), this);
        }),
        (this.getHandler = function (u) {
          for (let p = 0, h = l.length; p < h; p += 2) {
            let f = l[p],
              _ = l[p + 1];
            if ((f.global && (f.lastIndex = 0), f.test(u))) return _;
          }
          return null;
        }),
        (this.abort = function () {
          return (this.abortController.abort(), (this._abortController = null), this);
        }));
    }
    get abortController() {
      return (this._abortController || (this._abortController = new AbortController()), this._abortController);
    }
  },
  Ec = new Nr(),
  Ri = class {
    constructor(t) {
      ((this.manager = t !== void 0 ? t : Ec),
        (this.crossOrigin = 'anonymous'),
        (this.withCredentials = !1),
        (this.path = ''),
        (this.resourcePath = ''),
        (this.requestHeader = {}),
        (this.priority = 'auto'),
        (this.cache = 'default'),
        typeof __THREE_DEVTOOLS__ < 'u' && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent('observe', { detail: this })));
    }
    load() {}
    loadAsync(t, e) {
      let n = this;
      return new Promise(function (s, r) {
        n.load(t, s, e, r);
      });
    }
    parse() {}
    setCrossOrigin(t) {
      return ((this.crossOrigin = t), this);
    }
    setWithCredentials(t) {
      return ((this.withCredentials = t), this);
    }
    setPath(t) {
      return ((this.path = t), this);
    }
    setResourcePath(t) {
      return ((this.resourcePath = t), this);
    }
    setRequestHeader(t) {
      return ((this.requestHeader = t), this);
    }
    setPriority(t) {
      return ((this.priority = t), this);
    }
    setCache(t) {
      return ((this.cache = t), this);
    }
    abort() {
      return this;
    }
  };
Ri.DEFAULT_MATERIAL_NAME = '__DEFAULT';
var gi = new WeakMap(),
  Ur = class extends Ri {
    constructor(t) {
      super(t);
    }
    load(t, e, n, s) {
      (this.path !== void 0 && (t = this.path + t), (t = this.manager.resolveURL(t)));
      let r = this,
        a = Js.get(`image:${t}`);
      if (a !== void 0) {
        if (a.complete === !0)
          (r.manager.itemStart(t),
            setTimeout(function () {
              (e && e(a), r.manager.itemEnd(t));
            }, 0));
        else {
          let p = gi.get(a);
          (p === void 0 && ((p = []), gi.set(a, p)), p.push({ onLoad: e, onError: s }));
        }
        return a;
      }
      let o = Si('img');
      function c() {
        (u(), e && e(this));
        let p = gi.get(this) || [];
        for (let h = 0; h < p.length; h++) {
          let f = p[h];
          f.onLoad && f.onLoad(this);
        }
        (gi.delete(this), r.manager.itemEnd(t));
      }
      function l(p) {
        (u(), s && s(p), Js.remove(`image:${t}`));
        let h = gi.get(this) || [];
        for (let f = 0; f < h.length; f++) {
          let _ = h[f];
          _.onError && _.onError(p);
        }
        (gi.delete(this), r.manager.itemError(t), r.manager.itemEnd(t));
      }
      function u() {
        (o.removeEventListener('load', c, !1), o.removeEventListener('error', l, !1));
      }
      return (
        o.addEventListener('load', c, !1),
        o.addEventListener('error', l, !1),
        t.slice(0, 5) !== 'data:' && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin),
        Js.add(`image:${t}`, o),
        r.manager.itemStart(t),
        (o.fetchPriority = this.priority),
        (o.src = t),
        o
      );
    }
  };
var Fr = class extends Ri {
    constructor(t) {
      super(t);
    }
    load(t, e, n, s) {
      let r = new we(),
        a = new Ur(this.manager);
      return (
        a.setPriority(this.priority),
        a.setCache(this.cache),
        a.setCrossOrigin(this.crossOrigin),
        a.setPath(this.path),
        a.load(
          t,
          function (o) {
            ((r.image = o), (r.needsUpdate = !0), e !== void 0 && e(r));
          },
          n,
          s,
        ),
        r
      );
    }
  },
  os = class extends Me {
    static registerNode(t) {
      this.prototype._lightNode = t;
    }
    constructor(t, e = 1) {
      (super(), (this.isLight = !0), (this.type = 'Light'), (this.color = new zt(t)), (this.intensity = e));
    }
    copy(t, e) {
      return (super.copy(t, e), this.color.copy(t.color), (this.intensity = t.intensity), this);
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return ((e.object.color = this.color.getHex()), (e.object.intensity = this.intensity), e);
    }
  },
  Or = class extends os {
    constructor(t, e, n) {
      (super(t, n),
        (this.isHemisphereLight = !0),
        (this.type = 'HemisphereLight'),
        this.position.copy(Me.DEFAULT_UP),
        this.updateMatrix(),
        (this.groundColor = new zt(e)));
    }
    copy(t, e) {
      return (super.copy(t, e), this.groundColor.copy(t.groundColor), this);
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return ((e.object.groundColor = this.groundColor.getHex()), e);
    }
  },
  so = new Kt(),
  Fl = new F(),
  Ol = new F(),
  Br = class {
    constructor(t) {
      ((this.camera = t),
        (this.intensity = 1),
        (this.bias = 0),
        (this.biasNode = null),
        (this.normalBias = 0),
        (this.radius = 1),
        (this.blurSamples = 8),
        (this.mapSize = new Lt(512, 512)),
        (this.mapType = Ue),
        (this.map = null),
        (this.mapPass = null),
        (this.matrix = new Kt()),
        (this.autoUpdate = !0),
        (this.needsUpdate = !1),
        (this._frustum = new zn()),
        (this._frameExtents = new Lt(1, 1)),
        (this._viewportCount = 1),
        (this._viewports = [new se(0, 0, 1, 1)]));
    }
    getViewportCount() {
      return this._viewportCount;
    }
    getCamera() {
      return this.camera;
    }
    getFrustum() {
      return this._frustum;
    }
    updateMatrices(t) {
      let e = this.camera;
      (Fl.setFromMatrixPosition(t.matrixWorld),
        e.position.copy(Fl),
        Ol.setFromMatrixPosition(t.target.matrixWorld),
        e.lookAt(Ol),
        e.updateMatrixWorld(),
        this._updateMatrix(e, this.matrix, this._frustum));
    }
    _updateMatrix(t, e, n, s) {
      (so.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse),
        n.setFromProjectionMatrix(so, t.coordinateSystem, t.reversedDepth));
      let r = this._frameExtents,
        a = s ? s.z / r.x : 1,
        o = s ? s.w / r.y : 1,
        c = s ? s.x / r.x : 0,
        l = s ? s.y / r.y : 0;
      (t.coordinateSystem === Mi || t.reversedDepth
        ? e.set(0.5 * a, 0, 0, 0.5 * a + c, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 1, 0, 0, 0, 0, 1)
        : e.set(0.5 * a, 0, 0, 0.5 * a + c, 0, 0.5 * o, 0, 0.5 * o + l, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
        e.multiply(so));
    }
    getViewport(t) {
      return this._viewports[t];
    }
    getFrameExtents() {
      return this._frameExtents;
    }
    dispose() {
      (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
    }
    copy(t) {
      return (
        (this.camera = t.camera.clone()),
        (this.intensity = t.intensity),
        (this.bias = t.bias),
        (this.radius = t.radius),
        (this.autoUpdate = t.autoUpdate),
        (this.needsUpdate = t.needsUpdate),
        (this.normalBias = t.normalBias),
        (this.blurSamples = t.blurSamples),
        this.mapSize.copy(t.mapSize),
        (this.mapType = t.mapType),
        (this.biasNode = t.biasNode),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      let t = {};
      return (
        (t.intensity = this.intensity),
        (t.bias = this.bias),
        (t.normalBias = this.normalBias),
        (t.radius = this.radius),
        (t.blurSamples = this.blurSamples),
        (t.mapSize = this.mapSize.toArray()),
        (t.mapType = this.mapType),
        (t.camera = this.camera.toJSON(!1).object),
        delete t.camera.matrix,
        t
      );
    }
  },
  Xs = new F(),
  qs = new en(),
  ln = new F(),
  ls = class extends Me {
    constructor() {
      (super(),
        (this.isCamera = !0),
        (this.type = 'Camera'),
        (this.matrixWorldInverse = new Kt()),
        (this.projectionMatrix = new Kt()),
        (this.projectionMatrixInverse = new Kt()),
        (this.coordinateSystem = qe),
        (this._reversedDepth = !1));
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        this.matrixWorldInverse.copy(t.matrixWorldInverse),
        this.projectionMatrix.copy(t.projectionMatrix),
        this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
        (this.coordinateSystem = t.coordinateSystem),
        this
      );
    }
    getWorldDirection(t) {
      return super.getWorldDirection(t).negate();
    }
    updateMatrixWorld(t) {
      (super.updateMatrixWorld(t),
        this.matrixWorld.decompose(Xs, qs, ln),
        ln.x === 1 && ln.y === 1 && ln.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(Xs, qs, ln.set(1, 1, 1)).invert());
    }
    updateWorldMatrix(t, e, n = !1) {
      (super.updateWorldMatrix(t, e, n),
        this.matrixWorld.decompose(Xs, qs, ln),
        ln.x === 1 && ln.y === 1 && ln.z === 1
          ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
          : this.matrixWorldInverse.compose(Xs, qs, ln.set(1, 1, 1)).invert());
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Fn = new F(),
  Bl = new Lt(),
  zl = new Lt(),
  Ne = class extends ls {
    constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
      (super(),
        (this.isPerspectiveCamera = !0),
        (this.type = 'PerspectiveCamera'),
        (this.fov = t),
        (this.zoom = 1),
        (this.near = n),
        (this.far = s),
        (this.focus = 10),
        (this.aspect = e),
        (this.view = null),
        (this.filmGauge = 35),
        (this.filmOffset = 0),
        this.updateProjectionMatrix());
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        (this.fov = t.fov),
        (this.zoom = t.zoom),
        (this.near = t.near),
        (this.far = t.far),
        (this.focus = t.focus),
        (this.aspect = t.aspect),
        (this.view = t.view === null ? null : Object.assign({}, t.view)),
        (this.filmGauge = t.filmGauge),
        (this.filmOffset = t.filmOffset),
        this
      );
    }
    setFocalLength(t) {
      let e = (0.5 * this.getFilmHeight()) / t;
      ((this.fov = rr * 2 * Math.atan(e)), this.updateProjectionMatrix());
    }
    getFocalLength() {
      let t = Math.tan(Oa * 0.5 * this.fov);
      return (0.5 * this.getFilmHeight()) / t;
    }
    getEffectiveFOV() {
      return rr * 2 * Math.atan(Math.tan(Oa * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t, e, n) {
      (Fn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        e.set(Fn.x, Fn.y).multiplyScalar(-t / Fn.z),
        Fn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        n.set(Fn.x, Fn.y).multiplyScalar(-t / Fn.z));
    }
    getViewSize(t, e) {
      return (this.getViewBounds(t, Bl, zl), e.subVectors(zl, Bl));
    }
    setViewOffset(t, e, n, s, r, a) {
      ((this.aspect = t / e),
        this.view === null &&
          (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
        (this.view.enabled = !0),
        (this.view.fullWidth = t),
        (this.view.fullHeight = e),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = a),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let t = this.near,
        e = (t * Math.tan(Oa * 0.5 * this.fov)) / this.zoom,
        n = 2 * e,
        s = this.aspect * n,
        r = -0.5 * s,
        a = this.view;
      if (this.view !== null && this.view.enabled) {
        let c = a.fullWidth,
          l = a.fullHeight;
        ((r += (a.offsetX * s) / c), (e -= (a.offsetY * n) / l), (s *= a.width / c), (n *= a.height / l));
      }
      let o = this.filmOffset;
      (o !== 0 && (r += (t * o) / this.getFilmWidth()),
        this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem, this.reversedDepth),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        (e.object.fov = this.fov),
        (e.object.zoom = this.zoom),
        (e.object.near = this.near),
        (e.object.far = this.far),
        (e.object.focus = this.focus),
        (e.object.aspect = this.aspect),
        this.view !== null && (e.object.view = Object.assign({}, this.view)),
        (e.object.filmGauge = this.filmGauge),
        (e.object.filmOffset = this.filmOffset),
        e
      );
    }
  };
var cs = class extends ls {
    constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
      (super(),
        (this.isOrthographicCamera = !0),
        (this.type = 'OrthographicCamera'),
        (this.zoom = 1),
        (this.view = null),
        (this.left = t),
        (this.right = e),
        (this.top = n),
        (this.bottom = s),
        (this.near = r),
        (this.far = a),
        this.updateProjectionMatrix());
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        (this.left = t.left),
        (this.right = t.right),
        (this.top = t.top),
        (this.bottom = t.bottom),
        (this.near = t.near),
        (this.far = t.far),
        (this.zoom = t.zoom),
        (this.view = t.view === null ? null : Object.assign({}, t.view)),
        this
      );
    }
    setViewOffset(t, e, n, s, r, a) {
      (this.view === null &&
        (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
        (this.view.enabled = !0),
        (this.view.fullWidth = t),
        (this.view.fullHeight = e),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = a),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let t = (this.right - this.left) / (2 * this.zoom),
        e = (this.top - this.bottom) / (2 * this.zoom),
        n = (this.right + this.left) / 2,
        s = (this.top + this.bottom) / 2,
        r = n - t,
        a = n + t,
        o = s + e,
        c = s - e;
      if (this.view !== null && this.view.enabled) {
        let l = (this.right - this.left) / this.view.fullWidth / this.zoom,
          u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
        ((r += l * this.view.offsetX),
          (a = r + l * this.view.width),
          (o -= u * this.view.offsetY),
          (c = o - u * this.view.height));
      }
      (this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem, this.reversedDepth),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        (e.object.zoom = this.zoom),
        (e.object.left = this.left),
        (e.object.right = this.right),
        (e.object.top = this.top),
        (e.object.bottom = this.bottom),
        (e.object.near = this.near),
        (e.object.far = this.far),
        this.view !== null && (e.object.view = Object.assign({}, this.view)),
        e
      );
    }
  },
  ho = class extends Br {
    constructor() {
      (super(new cs(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
    }
  },
  zr = class extends os {
    constructor(t, e) {
      (super(t, e),
        (this.isDirectionalLight = !0),
        (this.type = 'DirectionalLight'),
        this.position.copy(Me.DEFAULT_UP),
        this.updateMatrix(),
        (this.target = new Me()),
        (this.shadow = new ho()));
    }
    dispose() {
      (super.dispose(), this.shadow.dispose());
    }
    copy(t) {
      return (super.copy(t), (this.target = t.target.clone()), (this.shadow = t.shadow.clone()), this);
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return ((e.object.shadow = this.shadow.toJSON()), (e.object.target = this.target.uuid), e);
    }
  };
var _i = -90,
  xi = 1,
  Ci = class extends Me {
    constructor(t, e, n) {
      (super(),
        (this.type = 'CubeCamera'),
        (this.renderTarget = n),
        (this.coordinateSystem = null),
        (this.activeMipmapLevel = 0));
      let s = new Ne(_i, xi, t, e);
      ((s.layers = this.layers), this.add(s));
      let r = new Ne(_i, xi, t, e);
      ((r.layers = this.layers), this.add(r));
      let a = new Ne(_i, xi, t, e);
      ((a.layers = this.layers), this.add(a));
      let o = new Ne(_i, xi, t, e);
      ((o.layers = this.layers), this.add(o));
      let c = new Ne(_i, xi, t, e);
      ((c.layers = this.layers), this.add(c));
      let l = new Ne(_i, xi, t, e);
      ((l.layers = this.layers), this.add(l));
    }
    updateCoordinateSystem() {
      let t = this.coordinateSystem,
        e = this.children.concat(),
        [n, s, r, a, o, c] = e;
      for (let l of e) this.remove(l);
      if (t === qe)
        (n.up.set(0, 1, 0),
          n.lookAt(1, 0, 0),
          s.up.set(0, 1, 0),
          s.lookAt(-1, 0, 0),
          r.up.set(0, 0, -1),
          r.lookAt(0, 1, 0),
          a.up.set(0, 0, 1),
          a.lookAt(0, -1, 0),
          o.up.set(0, 1, 0),
          o.lookAt(0, 0, 1),
          c.up.set(0, 1, 0),
          c.lookAt(0, 0, -1));
      else if (t === Mi)
        (n.up.set(0, -1, 0),
          n.lookAt(-1, 0, 0),
          s.up.set(0, -1, 0),
          s.lookAt(1, 0, 0),
          r.up.set(0, 0, 1),
          r.lookAt(0, 1, 0),
          a.up.set(0, 0, -1),
          a.lookAt(0, -1, 0),
          o.up.set(0, -1, 0),
          o.lookAt(0, 0, 1),
          c.up.set(0, -1, 0),
          c.lookAt(0, 0, -1));
      else throw new Error('THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: ' + t);
      for (let l of e) (this.add(l), l.updateMatrixWorld());
    }
    update(t, e) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: n, activeMipmapLevel: s } = this;
      this.coordinateSystem !== t.coordinateSystem &&
        ((this.coordinateSystem = t.coordinateSystem), this.updateCoordinateSystem());
      let [r, a, o, c, l, u] = this.children,
        p = t.getRenderTarget(),
        h = t.getActiveCubeFace(),
        f = t.getActiveMipmapLevel(),
        _ = t.xr.enabled;
      t.xr.enabled = !1;
      let b = n.texture.mipmapsAutoUpdate;
      n.texture.mipmapsAutoUpdate = !1;
      let m = !1;
      (t.isWebGLRenderer === !0 ? (m = t.state.buffers.depth.getReversed()) : (m = t.reversedDepthBuffer),
        t.setRenderTarget(n, 0, s),
        m && t.autoClear === !1 && t.clearDepth(),
        t.render(e, r),
        t.setRenderTarget(n, 1, s),
        m && t.autoClear === !1 && t.clearDepth(),
        t.render(e, a),
        t.setRenderTarget(n, 2, s),
        m && t.autoClear === !1 && t.clearDepth(),
        t.render(e, o),
        t.setRenderTarget(n, 3, s),
        m && t.autoClear === !1 && t.clearDepth(),
        t.render(e, c),
        t.setRenderTarget(n, 4, s),
        m && t.autoClear === !1 && t.clearDepth(),
        t.render(e, l),
        (n.texture.mipmapsAutoUpdate = b),
        t.setRenderTarget(n, 5, s),
        m && t.autoClear === !1 && t.clearDepth(),
        t.render(e, u),
        t.setRenderTarget(p, h, f),
        (t.xr.enabled = _),
        (n.texture.needsPMREMUpdate = !0));
    }
  },
  Gr = class extends Ne {
    constructor(t = []) {
      (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = t), (this.perCameraFrustumCulled = !1));
    }
  };
var ko = '\\[\\]\\.:\\/',
  zh = new RegExp('[' + ko + ']', 'g'),
  Vo = '[^' + ko + ']',
  Gh = '[^' + ko.replace('\\.', '') + ']',
  kh = /((?:WC+[\/:])*)/.source.replace('WC', Vo),
  Vh = /(WCOD+)?/.source.replace('WCOD', Gh),
  Hh = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace('WC', Vo),
  Wh = /\.(WC+)(?:\[(.+)\])?/.source.replace('WC', Vo),
  Xh = new RegExp('^' + kh + Vh + Hh + Wh + '$'),
  qh = ['material', 'materials', 'bones', 'map'],
  uo = class {
    constructor(t, e, n) {
      let s = n || ee.parseTrackName(e);
      ((this._targetGroup = t), (this._bindings = t.subscribe_(e, s)));
    }
    getValue(t, e) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_,
        s = this._bindings[n];
      s !== void 0 && s.getValue(t, e);
    }
    setValue(t, e) {
      let n = this._bindings;
      for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(t, e);
    }
    bind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
    }
    unbind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
    }
  },
  ee = class i {
    constructor(t, e, n) {
      ((this.path = e),
        (this.parsedPath = n || i.parseTrackName(e)),
        (this.node = i.findNode(t, this.parsedPath.nodeName)),
        (this.rootNode = t),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
    static create(t, e, n) {
      return t && t.isAnimationObjectGroup ? new i.Composite(t, e, n) : new i(t, e, n);
    }
    static sanitizeNodeName(t) {
      return t.replace(/\s/g, '_').replace(zh, '');
    }
    static parseTrackName(t) {
      let e = Xh.exec(t);
      if (e === null) throw new Error('THREE.PropertyBinding: Cannot parse trackName: ' + t);
      let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] },
        s = n.nodeName && n.nodeName.lastIndexOf('.');
      if (s !== void 0 && s !== -1) {
        let r = n.nodeName.substring(s + 1);
        qh.indexOf(r) !== -1 && ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
      }
      if (n.propertyName === null || n.propertyName.length === 0)
        throw new Error('THREE.PropertyBinding: can not parse propertyName from trackName: ' + t);
      return n;
    }
    static findNode(t, e) {
      if (e === void 0 || e === '' || e === '.' || e === -1 || e === t.name || e === t.uuid) return t;
      if (t.skeleton) {
        let n = t.skeleton.getBoneByName(e);
        if (n !== void 0) return n;
      }
      if (t.children) {
        let n = function (r) {
            for (let a = 0; a < r.length; a++) {
              let o = r[a];
              if (o.name === e || o.uuid === e) return o;
              let c = n(o.children);
              if (c) return c;
            }
            return null;
          },
          s = n(t.children);
        if (s) return s;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(t, e) {
      t[e] = this.targetObject[this.propertyName];
    }
    _getValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
    }
    _getValue_arrayElement(t, e) {
      t[e] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t, e) {
      this.resolvedProperty.toArray(t, e);
    }
    _setValue_direct(t, e) {
      this.targetObject[this.propertyName] = t[e];
    }
    _setValue_direct_setNeedsUpdate(t, e) {
      ((this.targetObject[this.propertyName] = t[e]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
      ((this.targetObject[this.propertyName] = t[e]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    }
    _setValue_array_setNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e];
    }
    _setValue_arrayElement_setNeedsUpdate(t, e) {
      ((this.resolvedProperty[this.propertyIndex] = t[e]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
      ((this.resolvedProperty[this.propertyIndex] = t[e]), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_fromArray(t, e) {
      this.resolvedProperty.fromArray(t, e);
    }
    _setValue_fromArray_setNeedsUpdate(t, e) {
      (this.resolvedProperty.fromArray(t, e), (this.targetObject.needsUpdate = !0));
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
      (this.resolvedProperty.fromArray(t, e), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _getValue_unbound(t, e) {
      (this.bind(), this.getValue(t, e));
    }
    _setValue_unbound(t, e) {
      (this.bind(), this.setValue(t, e));
    }
    bind() {
      let t = this.node,
        e = this.parsedPath,
        n = e.objectName,
        s = e.propertyName,
        r = e.propertyIndex;
      if (
        (t || ((t = i.findNode(this.rootNode, e.nodeName)), (this.node = t)),
        (this.getValue = this._getValue_unavailable),
        (this.setValue = this._setValue_unavailable),
        !t)
      ) {
        Rt('PropertyBinding: No target node found for track: ' + this.path + '.');
        return;
      }
      if (n) {
        let l = e.objectIndex;
        switch (n) {
          case 'materials':
            if (!t.material) {
              Ct('PropertyBinding: Can not bind to material as node does not have a material.', this);
              return;
            }
            if (!t.material.materials) {
              Ct('PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.', this);
              return;
            }
            t = t.material.materials;
            break;
          case 'bones':
            if (!t.skeleton) {
              Ct('PropertyBinding: Can not bind to bones as node does not have a skeleton.', this);
              return;
            }
            t = t.skeleton.bones;
            for (let u = 0; u < t.length; u++)
              if (t[u].name === l) {
                l = u;
                break;
              }
            break;
          case 'map':
            if ('map' in t) {
              t = t.map;
              break;
            }
            if (!t.material) {
              Ct('PropertyBinding: Can not bind to material as node does not have a material.', this);
              return;
            }
            if (!t.material.map) {
              Ct('PropertyBinding: Can not bind to material.map as node.material does not have a map.', this);
              return;
            }
            t = t.material.map;
            break;
          default:
            if (t[n] === void 0) {
              Ct('PropertyBinding: Can not bind to objectName of node undefined.', this);
              return;
            }
            t = t[n];
        }
        if (l !== void 0) {
          if (t[l] === void 0) {
            Ct('PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.', this, t);
            return;
          }
          t = t[l];
        }
      }
      let a = t[s];
      if (a === void 0) {
        let l = e.nodeName;
        Ct('PropertyBinding: Trying to update property for track: ' + l + '.' + s + " but it wasn't found.", t);
        return;
      }
      let o = this.Versioning.None;
      ((this.targetObject = t),
        t.isMaterial === !0
          ? (o = this.Versioning.NeedsUpdate)
          : t.isObject3D === !0 && (o = this.Versioning.MatrixWorldNeedsUpdate));
      let c = this.BindingType.Direct;
      if (r !== void 0) {
        if (s === 'morphTargetInfluences') {
          if (!t.geometry) {
            Ct('PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.', this);
            return;
          }
          if (!t.geometry.morphAttributes) {
            Ct(
              'PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.',
              this,
            );
            return;
          }
          t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
        }
        ((c = this.BindingType.ArrayElement), (this.resolvedProperty = a), (this.propertyIndex = r));
      } else
        a.fromArray !== void 0 && a.toArray !== void 0
          ? ((c = this.BindingType.HasFromToArray), (this.resolvedProperty = a))
          : Array.isArray(a)
            ? ((c = this.BindingType.EntireArray), (this.resolvedProperty = a))
            : (this.propertyName = s);
      ((this.getValue = this.GetterByBindingType[c]), (this.setValue = this.SetterByBindingTypeAndVersioning[c][o]));
    }
    unbind() {
      ((this.node = null), (this.getValue = this._getValue_unbound), (this.setValue = this._setValue_unbound));
    }
  };
ee.Composite = uo;
ee.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
ee.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
ee.prototype.GetterByBindingType = [
  ee.prototype._getValue_direct,
  ee.prototype._getValue_array,
  ee.prototype._getValue_arrayElement,
  ee.prototype._getValue_toArray,
];
ee.prototype.SetterByBindingTypeAndVersioning = [
  [
    ee.prototype._setValue_direct,
    ee.prototype._setValue_direct_setNeedsUpdate,
    ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    ee.prototype._setValue_array,
    ee.prototype._setValue_array_setNeedsUpdate,
    ee.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    ee.prototype._setValue_arrayElement,
    ee.prototype._setValue_arrayElement_setNeedsUpdate,
    ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    ee.prototype._setValue_fromArray,
    ee.prototype._setValue_fromArray_setNeedsUpdate,
    ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
var Um = new Float32Array(1);
var fo = class {
  static {
    this.prototype.isMatrix2 = !0;
  }
  constructor(t, e, n, s) {
    ((this.elements = [1, 0, 0, 1]), t !== void 0 && this.set(t, e, n, s));
  }
  identity() {
    return (this.set(1, 0, 0, 1), this);
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 4; n++) this.elements[n] = t[n + e];
    return this;
  }
  set(t, e, n, s) {
    let r = this.elements;
    return ((r[0] = t), (r[2] = e), (r[1] = n), (r[3] = s), this);
  }
};
function Ho(i, t, e, n) {
  let s = Yh(n);
  switch (e) {
    case Po:
      return i * t;
    case Jr:
      return ((i * t) / s.components) * s.byteLength;
    case $r:
      return ((i * t) / s.components) * s.byteLength;
    case Wn:
      return ((i * t * 2) / s.components) * s.byteLength;
    case Kr:
      return ((i * t * 2) / s.components) * s.byteLength;
    case Lo:
      return ((i * t * 3) / s.components) * s.byteLength;
    case Je:
      return ((i * t * 4) / s.components) * s.byteLength;
    case Qr:
      return ((i * t * 4) / s.components) * s.byteLength;
    case us:
    case ds:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case fs:
    case ps:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ta:
    case na:
      return (Math.max(i, 16) * Math.max(t, 8)) / 4;
    case jr:
    case ea:
      return (Math.max(i, 8) * Math.max(t, 8)) / 2;
    case ia:
    case sa:
    case aa:
    case oa:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case ra:
    case ms:
    case la:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ca:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ha:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case ua:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case da:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case fa:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case pa:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case ma:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case ga:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case _a:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case xa:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case va:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case ya:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case Ma:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Sa:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case ba:
    case Ta:
    case Aa:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    case Ea:
    case wa:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case gs:
    case Ra:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Yh(i) {
  switch (i) {
    case Ue:
    case wo:
      return { byteLength: 1, components: 1 };
    case Ni:
    case Ro:
    case an:
      return { byteLength: 2, components: 1 };
    case Yr:
    case Zr:
      return { byteLength: 2, components: 4 };
    case rn:
    case qr:
    case Ze:
      return { byteLength: 4, components: 1 };
    case Co:
    case Io:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < 'u' && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent('register', { detail: { revision: '187' } }));
typeof window < 'u' &&
  (window.__THREE__ ? Rt('WARNING: Multiple instances of Three.js being imported.') : (window.__THREE__ = '187'));
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ function Zc() {
  let i = null,
    t = !1,
    e = null,
    n = null;
  function s(r, a) {
    ((n = i.requestAnimationFrame(s)), e(r, a));
  }
  return {
    start: function () {
      t !== !0 && e !== null && i !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
    },
    stop: function () {
      (i !== null && i.cancelAnimationFrame(n), (t = !1));
    },
    setAnimationLoop: function (r) {
      e = r;
    },
    setContext: function (r) {
      i = r;
    },
  };
}
function Jh(i) {
  let t = new WeakMap();
  function e(o, c) {
    let l = o.array,
      u = o.usage,
      p = l.byteLength,
      h = i.createBuffer();
    (i.bindBuffer(c, h), i.bufferData(c, l, u), o.onUploadCallback());
    let f;
    if (l instanceof Float32Array) f = i.FLOAT;
    else if (typeof Float16Array < 'u' && l instanceof Float16Array) f = i.HALF_FLOAT;
    else if (l instanceof Uint16Array) o.isFloat16BufferAttribute ? (f = i.HALF_FLOAT) : (f = i.UNSIGNED_SHORT);
    else if (l instanceof Int16Array) f = i.SHORT;
    else if (l instanceof Uint32Array) f = i.UNSIGNED_INT;
    else if (l instanceof Int32Array) f = i.INT;
    else if (l instanceof Int8Array) f = i.BYTE;
    else if (l instanceof Uint8Array) f = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) f = i.UNSIGNED_BYTE;
    else throw new Error('THREE.WebGLAttributes: Unsupported buffer data format: ' + l);
    return { buffer: h, type: f, bytesPerElement: l.BYTES_PER_ELEMENT, version: o.version, size: p };
  }
  function n(o, c, l) {
    let u = c.array,
      p = c.updateRanges;
    if ((i.bindBuffer(l, o), p.length === 0)) i.bufferSubData(l, 0, u);
    else {
      p.sort((f, _) => f.start - _.start);
      let h = 0;
      for (let f = 1; f < p.length; f++) {
        let _ = p[h],
          b = p[f];
        b.start <= _.start + _.count + 1 ? (_.count = Math.max(_.count, b.start + b.count - _.start)) : (++h, (p[h] = b));
      }
      p.length = h + 1;
      for (let f = 0, _ = p.length; f < _; f++) {
        let b = p[f];
        i.bufferSubData(l, b.start * u.BYTES_PER_ELEMENT, u, b.start, b.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(o) {
    return (o.isInterleavedBufferAttribute && (o = o.data), t.get(o));
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let c = t.get(o);
    c && (i.deleteBuffer(c.buffer), t.delete(o));
  }
  function a(o, c) {
    if ((o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)) {
      let u = t.get(o);
      (!u || u.version < o.version) &&
        t.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let l = t.get(o);
    if (l === void 0) t.set(o, e(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (n(l.buffer, o, c), (l.version = o.version));
    }
  }
  return { get: s, remove: r, update: a };
}
var $h = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  Kh = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  Qh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  jh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  tu = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  eu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  nu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  iu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  su = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,
  ru = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  au = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  ou = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  lu = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  cu = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  hu = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  uu = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  du = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  fu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  pu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  mu = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,
  gu = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,
  _u = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,
  xu = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,
  vu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  yu = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,
  Mu = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  Su = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  bu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  Tu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  Au = 'gl_FragColor = linearToOutputTexel( gl_FragColor );',
  Eu = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  wu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,
  Ru = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,
  Cu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  Iu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  Pu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  Lu = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  Du = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  Nu = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  Uu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  Fu = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  Ou = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  Bu = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  zu = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  Gu = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,
  ku = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,
  Vu = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  Hu = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  Wu = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  Xu = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  qu = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  Yu = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  Zu = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  Ju = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  $u = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  Ku = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,
  Qu = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  ju = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  td = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  ed = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  nd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  id = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  sd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  rd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  ad = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  od = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  ld = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  cd = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  hd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  ud = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  dd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  fd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  pd = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  md = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  gd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  _d = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,
  xd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  vd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  yd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  Md = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  Sd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  bd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  Td = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,
  Ad = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  Ed = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  wd = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  Rd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Cd = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  Id = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  Pd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,
  Ld = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  Dd = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  Nd = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  Ud = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  Fd = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  Od = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  Bd = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  zd = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  Gd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  kd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  Vd = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  Hd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  Wd = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  Xd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  qd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  Yd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  Zd = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  Jd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  $d = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Kd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  Qd = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  jd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  tf = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  ef = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  nf = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  sf = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  rf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,
  af = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  of = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  lf = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  cf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  hf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  uf = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  df = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  ff = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  pf = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  mf = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  gf = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  _f = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  xf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  vf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  yf = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  Mf = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Sf = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  bf = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Tf = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  Af = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Ef = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  wf = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Rf = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Cf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  Bt = {
    alphahash_fragment: $h,
    alphahash_pars_fragment: Kh,
    alphamap_fragment: Qh,
    alphamap_pars_fragment: jh,
    alphatest_fragment: tu,
    alphatest_pars_fragment: eu,
    aomap_fragment: nu,
    aomap_pars_fragment: iu,
    batching_pars_vertex: su,
    batching_vertex: ru,
    begin_vertex: au,
    beginnormal_vertex: ou,
    bsdfs: lu,
    iridescence_fragment: cu,
    bumpmap_pars_fragment: hu,
    clipping_planes_fragment: uu,
    clipping_planes_pars_fragment: du,
    clipping_planes_pars_vertex: fu,
    clipping_planes_vertex: pu,
    color_fragment: mu,
    color_pars_fragment: gu,
    color_pars_vertex: _u,
    color_vertex: xu,
    common: vu,
    defaultnormal_vertex: yu,
    displacementmap_pars_vertex: Mu,
    displacementmap_vertex: Su,
    emissivemap_fragment: bu,
    emissivemap_pars_fragment: Tu,
    colorspace_fragment: Au,
    colorspace_pars_fragment: Eu,
    envmap_fragment: wu,
    envmap_common_pars_fragment: Ru,
    envmap_pars_fragment: Cu,
    envmap_pars_vertex: Iu,
    envmap_physical_pars_fragment: ku,
    envmap_vertex: Pu,
    fog_vertex: Lu,
    fog_pars_vertex: Du,
    fog_fragment: Nu,
    fog_pars_fragment: Uu,
    gradientmap_pars_fragment: Fu,
    lightmap_pars_fragment: Ou,
    lights_lambert_fragment: Bu,
    lights_lambert_pars_fragment: zu,
    lights_pars_begin: Gu,
    lights_toon_fragment: Vu,
    lights_toon_pars_fragment: Hu,
    lights_phong_fragment: Wu,
    lights_phong_pars_fragment: Xu,
    lights_physical_fragment: qu,
    lights_physical_pars_fragment: Yu,
    lights_fragment_begin: Zu,
    lights_fragment_maps: Ju,
    lights_fragment_end: $u,
    lightprobes_pars_fragment: Ku,
    logdepthbuf_fragment: Qu,
    logdepthbuf_pars_fragment: ju,
    logdepthbuf_pars_vertex: td,
    logdepthbuf_vertex: ed,
    map_fragment: nd,
    map_pars_fragment: id,
    map_particle_fragment: sd,
    map_particle_pars_fragment: rd,
    metalnessmap_fragment: ad,
    metalnessmap_pars_fragment: od,
    morphinstance_vertex: ld,
    morphcolor_vertex: cd,
    morphnormal_vertex: hd,
    morphtarget_pars_vertex: ud,
    morphtarget_vertex: dd,
    normal_fragment_begin: fd,
    normal_fragment_maps: pd,
    normal_pars_fragment: md,
    normal_pars_vertex: gd,
    normal_vertex: _d,
    normalmap_pars_fragment: xd,
    clearcoat_normal_fragment_begin: vd,
    clearcoat_normal_fragment_maps: yd,
    clearcoat_pars_fragment: Md,
    iridescence_pars_fragment: Sd,
    opaque_fragment: bd,
    packing: Td,
    premultiplied_alpha_fragment: Ad,
    project_vertex: Ed,
    dithering_fragment: wd,
    dithering_pars_fragment: Rd,
    roughnessmap_fragment: Cd,
    roughnessmap_pars_fragment: Id,
    shadowmap_pars_fragment: Pd,
    shadowmap_pars_vertex: Ld,
    shadowmap_vertex: Dd,
    shadowmask_pars_fragment: Nd,
    skinbase_vertex: Ud,
    skinning_pars_vertex: Fd,
    skinning_vertex: Od,
    skinnormal_vertex: Bd,
    specularmap_fragment: zd,
    specularmap_pars_fragment: Gd,
    tonemapping_fragment: kd,
    tonemapping_pars_fragment: Vd,
    transmission_fragment: Hd,
    transmission_pars_fragment: Wd,
    uv_pars_fragment: Xd,
    uv_pars_vertex: qd,
    uv_vertex: Yd,
    worldpos_vertex: Zd,
    background_vert: Jd,
    background_frag: $d,
    backgroundCube_vert: Kd,
    backgroundCube_frag: Qd,
    cube_vert: jd,
    cube_frag: tf,
    depth_vert: ef,
    depth_frag: nf,
    distance_vert: sf,
    distance_frag: rf,
    equirect_vert: af,
    equirect_frag: of,
    linedashed_vert: lf,
    linedashed_frag: cf,
    meshbasic_vert: hf,
    meshbasic_frag: uf,
    meshlambert_vert: df,
    meshlambert_frag: ff,
    meshmatcap_vert: pf,
    meshmatcap_frag: mf,
    meshnormal_vert: gf,
    meshnormal_frag: _f,
    meshphong_vert: xf,
    meshphong_frag: vf,
    meshphysical_vert: yf,
    meshphysical_frag: Mf,
    meshtoon_vert: Sf,
    meshtoon_frag: bf,
    points_vert: Tf,
    points_frag: Af,
    shadow_vert: Ef,
    shadow_frag: wf,
    sprite_vert: Rf,
    sprite_frag: Cf,
  },
  dt = {
    common: {
      diffuse: { value: new zt(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new It() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new It() },
      alphaTest: { value: 0 },
    },
    specularmap: { specularMap: { value: null }, specularMapTransform: { value: new It() } },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new It() },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
      dfgLUT: { value: null },
    },
    aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new It() } },
    lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new It() } },
    bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new It() }, bumpScale: { value: 1 } },
    normalmap: { normalMap: { value: null }, normalMapTransform: { value: new It() }, normalScale: { value: new Lt(1, 1) } },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new It() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new It() } },
    metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new It() } },
    roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new It() } },
    gradientmap: { gradientMap: { value: null } },
    fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new zt(16777215) } },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      sunLights: { value: [], properties: { direction: {}, color: {} } },
      sunLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      sunShadowMatrix: { value: [] },
      sunShadowCascade: { value: [] },
      directionalLights: { value: [], properties: { direction: {}, color: {} } },
      directionalLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} },
      },
      spotLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      spotLightMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
      rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
      ltc_1: { value: null },
      ltc_2: { value: null },
      probesSH: { value: [] },
      probesMin: { value: [] },
      probesMax: { value: [] },
      probesResolution: { value: [] },
    },
    points: {
      diffuse: { value: new zt(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new It() },
      alphaTest: { value: 0 },
      uvTransform: { value: new It() },
    },
    sprite: {
      diffuse: { value: new zt(16777215) },
      opacity: { value: 1 },
      center: { value: new Lt(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new It() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new It() },
      alphaTest: { value: 0 },
    },
  },
  gn = {
    basic: {
      uniforms: Ie([dt.common, dt.specularmap, dt.envmap, dt.aomap, dt.lightmap, dt.fog]),
      vertexShader: Bt.meshbasic_vert,
      fragmentShader: Bt.meshbasic_frag,
    },
    lambert: {
      uniforms: Ie([
        dt.common,
        dt.specularmap,
        dt.envmap,
        dt.aomap,
        dt.lightmap,
        dt.emissivemap,
        dt.bumpmap,
        dt.normalmap,
        dt.displacementmap,
        dt.fog,
        dt.lights,
        { emissive: { value: new zt(0) }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: Bt.meshlambert_vert,
      fragmentShader: Bt.meshlambert_frag,
    },
    phong: {
      uniforms: Ie([
        dt.common,
        dt.specularmap,
        dt.envmap,
        dt.aomap,
        dt.lightmap,
        dt.emissivemap,
        dt.bumpmap,
        dt.normalmap,
        dt.displacementmap,
        dt.fog,
        dt.lights,
        {
          emissive: { value: new zt(0) },
          specular: { value: new zt(1118481) },
          shininess: { value: 30 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: Bt.meshphong_vert,
      fragmentShader: Bt.meshphong_frag,
    },
    standard: {
      uniforms: Ie([
        dt.common,
        dt.envmap,
        dt.aomap,
        dt.lightmap,
        dt.emissivemap,
        dt.bumpmap,
        dt.normalmap,
        dt.displacementmap,
        dt.roughnessmap,
        dt.metalnessmap,
        dt.fog,
        dt.lights,
        { emissive: { value: new zt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: Bt.meshphysical_vert,
      fragmentShader: Bt.meshphysical_frag,
    },
    toon: {
      uniforms: Ie([
        dt.common,
        dt.aomap,
        dt.lightmap,
        dt.emissivemap,
        dt.bumpmap,
        dt.normalmap,
        dt.displacementmap,
        dt.gradientmap,
        dt.fog,
        dt.lights,
        { emissive: { value: new zt(0) } },
      ]),
      vertexShader: Bt.meshtoon_vert,
      fragmentShader: Bt.meshtoon_frag,
    },
    matcap: {
      uniforms: Ie([dt.common, dt.bumpmap, dt.normalmap, dt.displacementmap, dt.fog, { matcap: { value: null } }]),
      vertexShader: Bt.meshmatcap_vert,
      fragmentShader: Bt.meshmatcap_frag,
    },
    points: { uniforms: Ie([dt.points, dt.fog]), vertexShader: Bt.points_vert, fragmentShader: Bt.points_frag },
    dashed: {
      uniforms: Ie([dt.common, dt.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]),
      vertexShader: Bt.linedashed_vert,
      fragmentShader: Bt.linedashed_frag,
    },
    depth: { uniforms: Ie([dt.common, dt.displacementmap]), vertexShader: Bt.depth_vert, fragmentShader: Bt.depth_frag },
    normal: {
      uniforms: Ie([dt.common, dt.bumpmap, dt.normalmap, dt.displacementmap, { opacity: { value: 1 } }]),
      vertexShader: Bt.meshnormal_vert,
      fragmentShader: Bt.meshnormal_frag,
    },
    sprite: { uniforms: Ie([dt.sprite, dt.fog]), vertexShader: Bt.sprite_vert, fragmentShader: Bt.sprite_frag },
    background: {
      uniforms: { uvTransform: { value: new It() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
      vertexShader: Bt.background_vert,
      fragmentShader: Bt.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new It() },
      },
      vertexShader: Bt.backgroundCube_vert,
      fragmentShader: Bt.backgroundCube_frag,
    },
    cube: {
      uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
      vertexShader: Bt.cube_vert,
      fragmentShader: Bt.cube_frag,
    },
    equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Bt.equirect_vert, fragmentShader: Bt.equirect_frag },
    distance: {
      uniforms: Ie([
        dt.common,
        dt.displacementmap,
        { referencePosition: { value: new F() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
      ]),
      vertexShader: Bt.distance_vert,
      fragmentShader: Bt.distance_frag,
    },
    shadow: {
      uniforms: Ie([dt.lights, dt.fog, { color: { value: new zt(0) }, opacity: { value: 1 } }]),
      vertexShader: Bt.shadow_vert,
      fragmentShader: Bt.shadow_frag,
    },
  };
gn.physical = {
  uniforms: Ie([
    gn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new It() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new It() },
      clearcoatNormalScale: { value: new Lt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new It() },
      diffuseRoughness: { value: 0 },
      diffuseRoughnessMap: { value: null },
      diffuseRoughnessMapTransform: { value: new It() },
      dispersion: { value: 0 },
      retroreflectivity: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new It() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new It() },
      sheen: { value: 0 },
      sheenColor: { value: new zt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new It() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new It() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new It() },
      transmissionSamplerSize: { value: new Lt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new It() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new zt(0) },
      specularColor: { value: new zt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new It() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new It() },
      anisotropyVector: { value: new Lt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new It() },
    },
  ]),
  vertexShader: Bt.meshphysical_vert,
  fragmentShader: Bt.meshphysical_frag,
};
var Ia = { r: 0, b: 0, g: 0 },
  If = new Kt(),
  Jc = new It();
Jc.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Pf(i, t, e, n, s, r) {
  let a = new zt(0),
    o = s === !0 ? 0 : 1,
    c,
    l,
    u = null,
    p = 0,
    h = null;
  function f(v) {
    let E = v.isScene === !0 ? v.background : null;
    if (E && E.isTexture) {
      let S = v.backgroundBlurriness > 0;
      E = t.get(E, S);
    }
    return E;
  }
  function _(v) {
    let E = !1,
      S = f(v);
    S === null ? m(a, o) : S && S.isColor && (m(S, 1), (E = !0));
    let w = i.xr.getEnvironmentBlendMode();
    (w === 'additive' ? e.buffers.color.setClear(0, 0, 0, 1, r) : w === 'alpha-blend' && e.buffers.color.setClear(0, 0, 0, 0, r),
      (i.autoClear || E) &&
        (e.buffers.depth.setTest(!0),
        e.buffers.depth.setMask(!0),
        e.buffers.color.setMask(!0),
        i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
  }
  function b(v, E) {
    let S = f(E);
    S && S.isCubeTexture
      ? (l === void 0 &&
          ((l = new ze(
            new Qn(1, 1, 1),
            new nn({
              name: 'BackgroundCubeMaterial',
              uniforms: ii(gn.backgroundCube.uniforms),
              vertexShader: gn.backgroundCube.vertexShader,
              fragmentShader: gn.backgroundCube.fragmentShader,
              side: Ce,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          l.geometry.deleteAttribute('normal'),
          l.geometry.deleteAttribute('uv'),
          (l.onBeforeRender = function (w, T, g) {
            this.matrixWorld.copyPosition(g.matrixWorld);
          }),
          Object.defineProperty(l.material, 'envMap', {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          n.update(l)),
        (l.material.uniforms.envMap.value = S),
        (l.material.uniforms.backgroundBlurriness.value = E.backgroundBlurriness),
        (l.material.uniforms.backgroundIntensity.value = E.backgroundIntensity),
        l.material.uniforms.backgroundRotation.value.setFromMatrix4(If.makeRotationFromEuler(E.backgroundRotation)).transpose(),
        S.isRenderTargetTexture === !1 && l.material.uniforms.backgroundRotation.value.premultiply(Jc),
        (l.material.toneMapped = Ht.getTransfer(S.colorSpace) !== Yt),
        (u !== S || p !== S.version || h !== i.toneMapping) &&
          ((l.material.needsUpdate = !0), (u = S), (p = S.version), (h = i.toneMapping)),
        l.layers.enableAll(),
        v.unshift(l, l.geometry, l.material, 0, 0, null))
      : S &&
        S.isTexture &&
        (c === void 0 &&
          ((c = new ze(
            new wi(2, 2),
            new nn({
              name: 'BackgroundMaterial',
              uniforms: ii(gn.background.uniforms),
              vertexShader: gn.background.vertexShader,
              fragmentShader: gn.background.fragmentShader,
              side: Hn,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          c.geometry.deleteAttribute('normal'),
          Object.defineProperty(c.material, 'map', {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          n.update(c)),
        (c.material.uniforms.t2D.value = S),
        (c.material.uniforms.backgroundIntensity.value = E.backgroundIntensity),
        (c.material.toneMapped = Ht.getTransfer(S.colorSpace) !== Yt),
        S.matrixAutoUpdate === !0 && S.updateMatrix(),
        c.material.uniforms.uvTransform.value.copy(S.matrix),
        (u !== S || p !== S.version || h !== i.toneMapping) &&
          ((c.material.needsUpdate = !0), (u = S), (p = S.version), (h = i.toneMapping)),
        c.layers.enableAll(),
        v.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function m(v, E) {
    (v.getRGB(Ia, zo(i)), e.buffers.color.setClear(Ia.r, Ia.g, Ia.b, E, r));
  }
  function d() {
    (l !== void 0 && (l.geometry.dispose(), l.material.dispose(), (l = void 0)),
      c !== void 0 && (c.geometry.dispose(), c.material.dispose(), (c = void 0)));
  }
  return {
    getClearColor: function () {
      return a;
    },
    setClearColor: function (v, E = 1) {
      (a.set(v), (o = E), m(a, o));
    },
    getClearAlpha: function () {
      return o;
    },
    setClearAlpha: function (v) {
      ((o = v), m(a, o));
    },
    render: _,
    addToRenderList: b,
    dispose: d,
  };
}
function Lf(i, t) {
  let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    n = {},
    s = h(null),
    r = s,
    a = !1;
  function o(D, U, k, I, H) {
    let q = !1,
      V = p(D, I, k, U);
    (r !== V && ((r = V), l(r.object)),
      (q = f(D, I, k, H)),
      q && _(D, I, k, H),
      H !== null && t.update(H, i.ELEMENT_ARRAY_BUFFER),
      (q || a) && ((a = !1), S(D, U, k, I), H !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(H).buffer)));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(D) {
    return i.bindVertexArray(D);
  }
  function u(D) {
    return i.deleteVertexArray(D);
  }
  function p(D, U, k, I) {
    let H = I.wireframe === !0,
      q = n[U.id];
    q === void 0 && ((q = {}), (n[U.id] = q));
    let V = D.isInstancedMesh === !0 ? D.id : 0,
      et = q[V];
    et === void 0 && ((et = {}), (q[V] = et));
    let X = et[k.id];
    X === void 0 && ((X = {}), (et[k.id] = X));
    let Q = X[H];
    return (Q === void 0 && ((Q = h(c())), (X[H] = Q)), Q);
  }
  function h(D) {
    let U = [],
      k = [],
      I = [];
    for (let H = 0; H < e; H++) ((U[H] = 0), (k[H] = 0), (I[H] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: U,
      enabledAttributes: k,
      attributeDivisors: I,
      object: D,
      attributes: {},
      index: null,
    };
  }
  function f(D, U, k, I) {
    let H = r.attributes,
      q = U.attributes,
      V = 0,
      et = k.getAttributes();
    for (let X in et)
      if (et[X].location >= 0) {
        let j = H[X],
          Mt = q[X];
        if (
          (Mt === void 0 &&
            (X === 'instanceMatrix' && D.instanceMatrix && (Mt = D.instanceMatrix),
            X === 'instanceColor' && D.instanceColor && (Mt = D.instanceColor)),
          j === void 0 || j.attribute !== Mt || (Mt && j.data !== Mt.data))
        )
          return !0;
        V++;
      }
    return r.attributesNum !== V || r.index !== I;
  }
  function _(D, U, k, I) {
    let H = {},
      q = U.attributes,
      V = 0,
      et = k.getAttributes();
    for (let X in et)
      if (et[X].location >= 0) {
        let j = q[X];
        j === void 0 &&
          (X === 'instanceMatrix' && D.instanceMatrix && (j = D.instanceMatrix),
          X === 'instanceColor' && D.instanceColor && (j = D.instanceColor));
        let Mt = {};
        ((Mt.attribute = j), j && j.data && (Mt.data = j.data), (H[X] = Mt), V++);
      }
    ((r.attributes = H), (r.attributesNum = V), (r.index = I));
  }
  function b() {
    let D = r.newAttributes;
    for (let U = 0, k = D.length; U < k; U++) D[U] = 0;
  }
  function m(D) {
    d(D, 0);
  }
  function d(D, U) {
    let k = r.newAttributes,
      I = r.enabledAttributes,
      H = r.attributeDivisors;
    ((k[D] = 1),
      I[D] === 0 && (i.enableVertexAttribArray(D), (I[D] = 1)),
      H[D] !== U && (i.vertexAttribDivisor(D, U), (H[D] = U)));
  }
  function v() {
    let D = r.newAttributes,
      U = r.enabledAttributes;
    for (let k = 0, I = U.length; k < I; k++) U[k] !== D[k] && (i.disableVertexAttribArray(k), (U[k] = 0));
  }
  function E(D, U, k, I, H, q, V) {
    V === !0 ? i.vertexAttribIPointer(D, U, k, H, q) : i.vertexAttribPointer(D, U, k, I, H, q);
  }
  function S(D, U, k, I) {
    b();
    let H = I.attributes,
      q = k.getAttributes(),
      V = U.defaultAttributeValues;
    for (let et in q) {
      let X = q[et];
      if (X.location >= 0) {
        let Q = H[et];
        if (
          (Q === void 0 &&
            (et === 'instanceMatrix' && D.instanceMatrix && (Q = D.instanceMatrix),
            et === 'instanceColor' && D.instanceColor && (Q = D.instanceColor)),
          Q !== void 0)
        ) {
          let j = Q.normalized,
            Mt = Q.itemSize,
            Dt = t.get(Q);
          if (Dt === void 0) continue;
          let J = Dt.buffer,
            pt = Dt.type,
            xt = Dt.bytesPerElement,
            At = pt === i.INT || pt === i.UNSIGNED_INT || Q.gpuType === qr;
          if (Q.isInterleavedBufferAttribute) {
            let mt = Q.data,
              Ut = mt.isInterleavedBuffer === !0 ? mt.stride : mt.itemSize,
              oe = Q.offset;
            if (mt.isInstancedInterleavedBuffer || mt.isInstancedBufferAttribute) {
              for (let wt = 0; wt < X.locationSize; wt++) d(X.location + wt, mt.meshPerAttribute);
              D.isInstancedMesh !== !0 &&
                I._maxInstanceCount === void 0 &&
                (I._maxInstanceCount = mt.meshPerAttribute * mt.count);
            } else for (let wt = 0; wt < X.locationSize; wt++) m(X.location + wt);
            i.bindBuffer(i.ARRAY_BUFFER, J);
            for (let wt = 0; wt < X.locationSize; wt++)
              E(X.location + wt, Mt / X.locationSize, pt, j, Ut * xt, (oe + (Mt / X.locationSize) * wt) * xt, At);
          } else {
            if (Q.isInstancedBufferAttribute) {
              for (let mt = 0; mt < X.locationSize; mt++) d(X.location + mt, Q.meshPerAttribute);
              D.isInstancedMesh !== !0 && I._maxInstanceCount === void 0 && (I._maxInstanceCount = Q.meshPerAttribute * Q.count);
            } else for (let mt = 0; mt < X.locationSize; mt++) m(X.location + mt);
            i.bindBuffer(i.ARRAY_BUFFER, J);
            for (let mt = 0; mt < X.locationSize; mt++)
              E(X.location + mt, Mt / X.locationSize, pt, j, Mt * xt, (Mt / X.locationSize) * mt * xt, At);
          }
        } else if (V !== void 0) {
          let j = V[et];
          if (j !== void 0)
            switch (j.length) {
              case 2:
                i.vertexAttrib2fv(X.location, j);
                break;
              case 3:
                i.vertexAttrib3fv(X.location, j);
                break;
              case 4:
                i.vertexAttrib4fv(X.location, j);
                break;
              default:
                i.vertexAttrib1fv(X.location, j);
            }
        }
      }
    }
    v();
  }
  function w() {
    P();
    for (let D in n) {
      let U = n[D];
      for (let k in U) {
        let I = U[k];
        for (let H in I) {
          let q = I[H];
          for (let V in q) (u(q[V].object), delete q[V]);
          delete I[H];
        }
      }
      delete n[D];
    }
  }
  function T(D) {
    if (n[D.id] === void 0) return;
    let U = n[D.id];
    for (let k in U) {
      let I = U[k];
      for (let H in I) {
        let q = I[H];
        for (let V in q) (u(q[V].object), delete q[V]);
        delete I[H];
      }
    }
    delete n[D.id];
  }
  function g(D) {
    for (let U in n) {
      let k = n[U];
      for (let I in k) {
        let H = k[I];
        if (H[D.id] === void 0) continue;
        let q = H[D.id];
        for (let V in q) (u(q[V].object), delete q[V]);
        delete H[D.id];
      }
    }
  }
  function M(D) {
    for (let U in n) {
      let k = n[U],
        I = D.isInstancedMesh === !0 ? D.id : 0,
        H = k[I];
      if (H !== void 0) {
        for (let q in H) {
          let V = H[q];
          for (let et in V) (u(V[et].object), delete V[et]);
          delete H[q];
        }
        (delete k[I], Object.keys(k).length === 0 && delete n[U]);
      }
    }
  }
  function P() {
    (R(), (a = !0), r !== s && ((r = s), l(r.object)));
  }
  function R() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: R,
    dispose: w,
    releaseStatesOfGeometry: T,
    releaseStatesOfObject: M,
    releaseStatesOfProgram: g,
    initAttributes: b,
    enableAttribute: m,
    disableUnusedAttributes: v,
  };
}
function Df(i, t, e) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, l) {
    (i.drawArrays(n, c, l), e.update(l, n, 1));
  }
  function a(c, l, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, l, u), e.update(l, n, u));
  }
  function o(c, l, u) {
    if (u === 0) return;
    t.get('WEBGL_multi_draw').multiDrawArraysWEBGL(n, c, 0, l, 0, u);
    let h = 0;
    for (let f = 0; f < u; f++) h += l[f];
    e.update(h, n, 1);
  }
  ((this.setMode = s), (this.render = r), (this.renderInstances = a), (this.renderMultiDraw = o));
}
function Nf(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has('EXT_texture_filter_anisotropic') === !0) {
      let g = t.get('EXT_texture_filter_anisotropic');
      s = i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(g) {
    return !(g !== Je && n.convert(g) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(g) {
    let M = g === an && (t.has('EXT_color_buffer_half_float') || t.has('EXT_color_buffer_float'));
    return !(g !== Ue && g !== Ze && !M && n.convert(g) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function c(g) {
    if (g === 'highp') {
      if (
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0
      )
        return 'highp';
      g = 'mediump';
    }
    return g === 'mediump' &&
      i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 &&
      i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0
      ? 'mediump'
      : 'lowp';
  }
  let l = e.precision !== void 0 ? e.precision : 'highp',
    u = c(l);
  u !== l && (Rt('WebGLRenderer:', l, 'not supported, using', u, 'instead.'), (l = u));
  let p = e.reversedDepthBuffer === !0 && t.has('EXT_clip_control'),
    h = e.logarithmicDepthBuffer === !0 && p === !1;
  (e.reversedDepthBuffer === !0 &&
    p === !1 &&
    Rt(
      'WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.',
    ),
    e.logarithmicDepthBuffer === !0 &&
      p === !0 &&
      Rt('WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.'));
  let f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
    _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    b = i.getParameter(i.MAX_TEXTURE_SIZE),
    m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
    d = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    v = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
    E = i.getParameter(i.MAX_VARYING_VECTORS),
    S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
    w = i.getParameter(i.MAX_SAMPLES),
    T = i.getParameter(i.SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: l,
    logarithmicDepthBuffer: h,
    reversedDepthBuffer: p,
    maxTextures: f,
    maxVertexTextures: _,
    maxTextureSize: b,
    maxCubemapSize: m,
    maxAttributes: d,
    maxVertexUniforms: v,
    maxVaryings: E,
    maxFragmentUniforms: S,
    maxSamples: w,
    samples: T,
  };
}
function Uf(i) {
  let t = this,
    e = null,
    n = 0,
    s = !1,
    r = !1,
    a = new tn(),
    o = new It(),
    c = { value: null, needsUpdate: !1 };
  ((this.uniform = c),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (p, h) {
      let f = p.length !== 0 || h || n !== 0 || s;
      return ((s = h), (n = p.length), f);
    }),
    (this.beginShadows = function () {
      ((r = !0), u(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (p, h) {
      e = u(p, h, 0);
    }),
    (this.setState = function (p, h, f) {
      let _ = p.clippingPlanes,
        b = p.clipIntersection,
        m = p.clipShadows,
        d = i.get(p);
      if (!s || _ === null || _.length === 0 || (r && !m)) r ? u(null) : l();
      else {
        let v = r ? 0 : n,
          E = v * 4,
          S = d.clippingState || null;
        ((c.value = S), (S = u(_, h, E, f)));
        for (let w = 0; w !== E; ++w) S[w] = e[w];
        ((d.clippingState = S), (this.numIntersection = b ? this.numPlanes : 0), (this.numPlanes += v));
      }
    }));
  function l() {
    (c.value !== e && ((c.value = e), (c.needsUpdate = n > 0)), (t.numPlanes = n), (t.numIntersection = 0));
  }
  function u(p, h, f, _) {
    let b = p !== null ? p.length : 0,
      m = null;
    if (b !== 0) {
      if (((m = c.value), _ !== !0 || m === null)) {
        let d = f + b * 4,
          v = h.matrixWorldInverse;
        (o.getNormalMatrix(v), (m === null || m.length < d) && (m = new Float32Array(d)));
        for (let E = 0, S = f; E !== b; ++E, S += 4)
          (a.copy(p[E]).applyMatrix4(v, o), a.normal.toArray(m, S), (m[S + 3] = a.constant));
      }
      ((c.value = m), (c.needsUpdate = !0));
    }
    return ((t.numPlanes = b), (t.numIntersection = 0), m);
  }
}
var ys = class extends Be {
    constructor(t = 1, e = {}) {
      (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
      let n = { width: t, height: t, depth: 1 },
        s = [n, n, n, n, n, n];
      ((this.texture = new ns(s)), this._setTextureOptions(e), (this.texture.isRenderTargetTexture = !0));
    }
    fromEquirectangularTexture(t, e) {
      ((this.texture.type = e.type),
        (this.texture.colorSpace = e.colorSpace),
        (this.texture.generateMipmaps = e.generateMipmaps),
        (this.texture.minFilter = e.minFilter),
        (this.texture.magFilter = e.magFilter));
      let n = {
          uniforms: { tEquirect: { value: null } },
          vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
          fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
        },
        s = new Qn(5, 5, 5),
        r = new nn({
          name: 'CubemapFromEquirect',
          uniforms: ii(n.uniforms),
          vertexShader: n.vertexShader,
          fragmentShader: n.fragmentShader,
          side: Ce,
          blending: jn,
        });
      r.uniforms.tEquirect.value = e;
      let a = new ze(s, r),
        o = e.minFilter;
      return (
        e.minFilter === pn && (e.minFilter = Ee),
        new Ci(1, 10, this).update(t, a),
        (e.minFilter = o),
        a.geometry.dispose(),
        a.material.dispose(),
        this
      );
    }
    clear(t, e = !0, n = !0, s = !0) {
      let r = t.getRenderTarget();
      for (let a = 0; a < 6; a++) (t.setRenderTarget(this, a), t.clear(e, n, s));
      t.setRenderTarget(r);
    }
  },
  wc = 256,
  Ff = 3,
  Of = 20,
  $c = 256,
  Kc = 16,
  Bf = 3,
  zf = new F(),
  Gf = new zt(),
  La = class i {
    constructor(t) {
      ((this._renderer = t),
        (this._cubeSize = 0),
        (this._sourceTarget = null),
        (this._cubeCamera = new Ci(1, 10, null)),
        (this._boxMesh = new ze(new Qn(5, 5, 5), null)),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null),
        (this._blurMaterial = null),
        (this._ggxMaterial = null),
        (this._integrationMaterial = null));
    }
    fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
      let { size: a = 256, position: o = zf } = r,
        c = this._renderer;
      this._setSize(a);
      let l = this._allocateTarget(),
        u = this._getSourceTarget(!0);
      e > 0 && (u.texture.mipmapsAutoUpdate = !1);
      let p = c.autoClear,
        h = c.autoClearColor,
        f = c.autoClearDepth,
        _ = c.autoClearStencil,
        b = t.background;
      ((c.autoClear = !0),
        (c.autoClearColor = !0),
        (c.autoClearDepth = !0),
        (c.autoClearStencil = !0),
        b === null && (t.background = c.getClearColor(Gf)));
      let m = new Ci(n, s, u);
      return (
        m.position.copy(o),
        m.update(c, t),
        (c.autoClear = p),
        (c.autoClearColor = h),
        (c.autoClearDepth = f),
        (c.autoClearStencil = _),
        (t.background = b),
        e > 0 && ((u.texture.mipmapsAutoUpdate = !0), this._blur(l, e)),
        this._applyPMREM(l),
        l
      );
    }
    fromEquirectangular(t, e = null) {
      return this._fromTexture(t, e);
    }
    fromCubemap(t, e = null) {
      return this._fromTexture(t, e);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null && ((this._cubemapMaterial = Ic()), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null && ((this._equirectMaterial = Cc()), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      (this._sourceTarget !== null && this._sourceTarget.dispose(),
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose(),
        this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._ggxMaterial !== null && this._ggxMaterial.dispose(),
        this._integrationMaterial !== null && this._integrationMaterial.dispose(),
        this._boxMesh.geometry.dispose());
    }
    static lodToRoughness(t, e) {
      return e > 0 ? 1 - Math.sqrt(1 - t / e) : 0;
    }
    _setSize(t) {
      this._cubeSize = Math.max(wc, bc(t));
    }
    _fromTexture(t, e) {
      t.mapping === ei || t.mapping === Di
        ? this._setSize(t.image.length === 0 ? wc : t.image[0].width || t.image[0].image.width)
        : this._setSize(t.image.width / 4);
      let n = e || this._allocateTarget();
      return (this._textureToCubemap(t), this._applyPMREM(n), n);
    }
    _allocateTarget() {
      let t = this._cubeSize,
        e = Rc(t, !1, !1),
        n = Math.log2(t) - Ff;
      for (let s = 0; s <= n; s++) e.texture.mipmaps.push({ width: t >> s, height: t >> s });
      return ((e.texture.name = 'PMREM'), (e.texture.isPMREMTexture = !0), e);
    }
    _getSourceTarget(t = !1) {
      let e = this._cubeSize,
        n = this._sourceTarget;
      return (
        (n === null || n.width !== e || (t && n.depthBuffer === !1)) &&
          (n !== null && n.dispose(), (this._sourceTarget = Rc(e, !0, t))),
        this._sourceTarget
      );
    }
    _compileMaterial(t) {
      ((this._boxMesh.material = t), this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]));
    }
    _renderCube(t, e, n) {
      let s = this._boxMesh,
        r = this._cubeCamera;
      ((s.material = n), (r.renderTarget = t), (r.activeMipmapLevel = e));
      let a = t.width >> e;
      (t.viewport.set(0, 0, a, a), r.update(this._renderer, s), t.viewport.set(0, 0, t.width, t.height));
    }
    _textureToCubemap(t) {
      let e;
      (t.mapping === ei || t.mapping === Di
        ? (this._cubemapMaterial === null && (this._cubemapMaterial = Ic()),
          (e = this._cubemapMaterial),
          (e.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1))
        : (this._equirectMaterial === null && (this._equirectMaterial = Cc()), (e = this._equirectMaterial)),
        (e.uniforms.envMap.value = t),
        this._renderCube(this._getSourceTarget(), 0, e));
    }
    _applyPMREM(t) {
      this._ggxMaterial === null && ((this._ggxMaterial = kf()), (this._integrationMaterial = Vf()));
      let e = this._cubeSize,
        n = t.texture.mipmaps.length - 1,
        s = this._ggxMaterial.uniforms;
      s.envMap.value = this._sourceTarget.texture;
      let r = this._integrationMaterial.uniforms;
      ((r.envMap.value = this._sourceTarget.texture), (r.sourceLod.value = Math.log2(e / Kc)));
      for (let a = 0; a <= n; a++) {
        let o = i.lodToRoughness(a, n);
        if (a > n - Bf) ((r.roughness.value = o), this._renderCube(t, a, this._integrationMaterial));
        else {
          let c = o > 0 ? Math.log2(e) + 0.5 * Math.log2(6 / ($c * Math.pow(o, 4))) + 0.5 : 0;
          ((s.roughness.value = o), (s.lodBias.value = c), this._renderCube(t, a, this._ggxMaterial));
        }
      }
    }
    _blur(t, e) {
      this._blurMaterial === null && (this._blurMaterial = Hf());
      let n = this._blurMaterial,
        s = n.uniforms,
        r = this._sourceTarget;
      ((s.sigma.value = Math.min(e, Math.PI) / Math.SQRT2),
        (s.envMap.value = r.texture),
        this._renderCube(t, 0, n),
        (s.envMap.value = t.texture),
        this._renderCube(r, 0, n));
    }
  };
function Rc(i, t, e) {
  return new ys(i, { minFilter: pn, generateMipmaps: t, type: an, colorSpace: Yi, depthBuffer: e });
}
function Ms(i, t, e) {
  return new nn({
    name: i,
    uniforms: t,
    vertexShader: Bt.cube_vert,
    fragmentShader: e,
    side: Ce,
    blending: jn,
    depthTest: !1,
    depthWrite: !1,
  });
}
function kf() {
  return Ms(
    'PMREMGGXConvolution',
    { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } },
    `

		#define GGX_SAMPLES ${$c}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function Vf() {
  return Ms(
    'PMREMGGXIntegration',
    { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Kc } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function Hf() {
  return Ms(
    'PMREMSphericalGaussianBlur',
    { envMap: { value: null }, sigma: { value: 0 } },
    `

		#define SAMPLES ${Of}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`,
  );
}
function Cc() {
  return Ms(
    'PMREMEquirectangularToCubemap',
    { envMap: { value: null } },
    `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`,
  );
}
function Ic() {
  return Ms(
    'PMREMCubemapToCubemap',
    { envMap: { value: null }, flipEnvMap: { value: -1 } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`,
  );
}
function Wf(i) {
  let t = new WeakMap(),
    e = new WeakMap(),
    n = null;
  function s(h, f = !1) {
    return h == null ? null : f ? a(h) : r(h);
  }
  function r(h) {
    if (h && h.isTexture) {
      let f = h.mapping;
      if (f === Hr || f === Wr)
        if (t.has(h)) {
          let _ = t.get(h).texture;
          return o(_, h.mapping);
        } else {
          let _ = h.image;
          if (_ && _.height > 0) {
            let b = new ys(_.height);
            return (b.fromEquirectangularTexture(i, h), t.set(h, b), h.addEventListener('dispose', l), o(b.texture, h.mapping));
          } else return null;
        }
    }
    return h;
  }
  function a(h) {
    if (h && h.isTexture && h.isPMREMTexture !== !0) {
      let f = h.mapping,
        _ = f === Hr || f === Wr,
        b = f === ei || f === Di;
      if (_ || b) {
        let m = e.get(h),
          d = m !== void 0 ? m.texture.pmremVersion : 0;
        if (h.isRenderTargetTexture && h.pmremVersion !== d)
          return (
            n === null && (n = new La(i)),
            (m = _ ? n.fromEquirectangular(h, m) : n.fromCubemap(h, m)),
            (m.texture.pmremVersion = h.pmremVersion),
            e.set(h, m),
            m.texture
          );
        if (m !== void 0) return m.texture;
        {
          let v = h.image;
          return (_ && v && v.height > 0) || (b && v && c(v))
            ? (n === null && (n = new La(i)),
              (m = _ ? n.fromEquirectangular(h) : n.fromCubemap(h)),
              (m.texture.pmremVersion = h.pmremVersion),
              e.set(h, m),
              h.addEventListener('dispose', u),
              m.texture)
            : null;
        }
      }
    }
    return h;
  }
  function o(h, f) {
    return (f === Hr ? (h.mapping = ei) : f === Wr && (h.mapping = Di), h);
  }
  function c(h) {
    let f = 0,
      _ = 6;
    for (let b = 0; b < _; b++) h[b] !== void 0 && f++;
    return f === _;
  }
  function l(h) {
    let f = h.target;
    f.removeEventListener('dispose', l);
    let _ = t.get(f);
    _ !== void 0 && (t.delete(f), _.dispose());
  }
  function u(h) {
    let f = h.target;
    f.removeEventListener('dispose', u);
    let _ = e.get(f);
    _ !== void 0 && (e.delete(f), _.dispose());
  }
  function p() {
    ((t = new WeakMap()), (e = new WeakMap()), n !== null && (n.dispose(), (n = null)));
  }
  return { get: s, dispose: p };
}
function Xf(i) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s = i.getExtension(n);
    return ((t[n] = s), s);
  }
  return {
    has: function (n) {
      return e(n) !== null;
    },
    init: function () {
      (e('EXT_color_buffer_float'),
        e('WEBGL_clip_cull_distance'),
        e('OES_texture_float_linear'),
        e('EXT_color_buffer_half_float'),
        e('WEBGL_multisampled_render_to_texture'),
        e('WEBGL_render_shared_exponent'));
    },
    get: function (n) {
      let s = e(n);
      return (s === null && Wi('WebGLRenderer: ' + n + ' extension not supported.'), s);
    },
  };
}
function qf(i, t, e, n) {
  let s = {},
    r = new WeakMap(),
    a = new FinalizationRegistry((_) => delete s[_]);
  function o(_) {
    c(_.target);
  }
  function c(_) {
    _.index !== null && t.remove(_.index);
    for (let m in _.attributes) t.remove(_.attributes[m]);
    (_.removeEventListener('dispose', o), delete s[_.id], a.unregister(_));
    let b = r.get(_);
    (b && (t.remove(b), r.delete(_)),
      n.releaseStatesOfGeometry(_),
      _.isInstancedBufferGeometry === !0 && delete _._maxInstanceCount,
      e.memory.geometries--);
  }
  function l(_, b) {
    return (
      s[b.id] !== void 0 ||
        (b.addEventListener('dispose', o), (s[b.id] = new WeakRef(b)), a.register(b, b.id, b), e.memory.geometries++),
      b
    );
  }
  function u(_) {
    let b = _.attributes;
    for (let m in b) t.update(b[m], i.ARRAY_BUFFER);
  }
  function p(_) {
    let b = _.index,
      m = _.attributes.position,
      d = 0;
    if (m === void 0) return;
    let v = b !== null ? b.array.length : m.array.length / 3 - 1,
      E = m.count >= 65535 ? Qi : Ki,
      S = new E(Math.ceil(v / 3) * 6, 1),
      w = S.array;
    if (b !== null) {
      let g = b.array;
      d = b.version;
      for (let M = 0, P = 0; M < v; M += 3) {
        let R = g[M + 0],
          D = g[M + 1],
          U = g[M + 2];
        ((w[P++] = R), (w[P++] = D), (w[P++] = D), (w[P++] = U), (w[P++] = U), (w[P++] = R));
      }
    } else {
      d = m.version;
      for (let g = 0, M = 0; g < v; g += 3) {
        let P = g + 0,
          R = g + 1,
          D = g + 2;
        ((w[M++] = P), (w[M++] = R), (w[M++] = R), (w[M++] = D), (w[M++] = D), (w[M++] = P));
      }
    }
    S.version = d;
    let T = r.get(_);
    (T && t.remove(T), r.set(_, S));
  }
  function h(_) {
    let b = r.get(_);
    if (b) {
      let m = _.index;
      m !== null && b.version < m.version && p(_);
    } else p(_);
    return r.get(_);
  }
  function f() {
    for (let _ in s) {
      let b = s[_].deref();
      b !== void 0 && c(b);
    }
  }
  return { get: l, update: u, getWireframeAttribute: h, dispose: f };
}
function Yf(i, t, e) {
  let n;
  function s(p) {
    n = p;
  }
  let r, a;
  function o(p) {
    ((r = p.type), (a = p.bytesPerElement));
  }
  function c(p, h) {
    (i.drawElements(n, h, r, p * a), e.update(h, n, 1));
  }
  function l(p, h, f) {
    f !== 0 && (i.drawElementsInstanced(n, h, r, p * a, f), e.update(h, n, f));
  }
  function u(p, h, f) {
    if (f === 0) return;
    t.get('WEBGL_multi_draw').multiDrawElementsWEBGL(n, h, 0, r, p, 0, f);
    let b = 0;
    for (let m = 0; m < f; m++) b += h[m];
    e.update(b, n, 1);
  }
  ((this.setMode = s), (this.setIndex = o), (this.render = c), (this.renderInstances = l), (this.renderMultiDraw = u));
}
function Zf(i) {
  let t = { geometries: 0, textures: 0 },
    e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch ((e.calls++, a)) {
      case i.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i.LINES:
        e.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += o * r;
        break;
      case i.POINTS:
        e.points += o * r;
        break;
      default:
        Ct('WebGLInfo: Unknown draw mode:', a);
        break;
    }
  }
  function s() {
    ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
  }
  return { memory: t, render: e, programs: null, autoReset: !0, reset: s, update: n };
}
function Jf(i, t, e) {
  let n = new WeakMap(),
    s = new se();
  function r(a, o, c) {
    let l = a.morphTargetInfluences,
      u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
      p = u !== void 0 ? u.length : 0,
      h = n.get(o);
    if (h === void 0 || h.count !== p) {
      let P = function () {
        (g.dispose(), n.delete(o), o.removeEventListener('dispose', P));
      };
      h !== void 0 && h.texture.dispose();
      let f = o.morphAttributes.position !== void 0,
        _ = o.morphAttributes.normal !== void 0,
        b = o.morphAttributes.color !== void 0,
        m = o.morphAttributes.position || [],
        d = o.morphAttributes.normal || [],
        v = o.morphAttributes.color || [],
        E = 0;
      (f === !0 && (E = 1), _ === !0 && (E = 2), b === !0 && (E = 3));
      let S = o.attributes.position.count * E,
        w = 1;
      S > t.maxTextureSize && ((w = Math.ceil(S / t.maxTextureSize)), (S = t.maxTextureSize));
      let T = new Float32Array(S * w * 4 * p),
        g = new Ji(T, S, w, p);
      ((g.type = Ze), (g.needsUpdate = !0));
      let M = E * 4;
      for (let R = 0; R < p; R++) {
        let D = m[R],
          U = d[R],
          k = v[R],
          I = S * w * 4 * R;
        for (let H = 0; H < D.count; H++) {
          let q = H * M;
          (f === !0 &&
            (s.fromBufferAttribute(D, H), (T[I + q + 0] = s.x), (T[I + q + 1] = s.y), (T[I + q + 2] = s.z), (T[I + q + 3] = 0)),
            _ === !0 &&
              (s.fromBufferAttribute(U, H), (T[I + q + 4] = s.x), (T[I + q + 5] = s.y), (T[I + q + 6] = s.z), (T[I + q + 7] = 0)),
            b === !0 &&
              (s.fromBufferAttribute(k, H),
              (T[I + q + 8] = s.x),
              (T[I + q + 9] = s.y),
              (T[I + q + 10] = s.z),
              (T[I + q + 11] = k.itemSize === 4 ? s.w : 1)));
        }
      }
      ((h = { count: p, texture: g, size: new Lt(S, w) }), n.set(o, h), o.addEventListener('dispose', P));
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null) c.getUniforms().setValue(i, 'morphTexture', a.morphTexture, e);
    else {
      let f = 0;
      for (let b = 0; b < l.length; b++) f += l[b];
      let _ = o.morphTargetsRelative ? 1 : 1 - f;
      (c.getUniforms().setValue(i, 'morphTargetBaseInfluence', _), c.getUniforms().setValue(i, 'morphTargetInfluences', l));
    }
    (c.getUniforms().setValue(i, 'morphTargetsTexture', h.texture, e),
      c.getUniforms().setValue(i, 'morphTargetsTextureSize', h.size));
  }
  return { update: r };
}
function $f(i, t, e, n, s) {
  let r = new WeakMap();
  function a(l) {
    let u = s.render.frame,
      p = l.geometry,
      h = t.get(l, p);
    if (
      (r.get(h) !== u && (t.update(h), r.set(h, u)),
      l.isInstancedMesh &&
        (l.hasEventListener('dispose', c) === !1 && l.addEventListener('dispose', c),
        r.get(l) !== u &&
          (e.update(l.instanceMatrix, i.ARRAY_BUFFER),
          l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER),
          r.set(l, u))),
      l.isSkinnedMesh)
    ) {
      let f = l.skeleton;
      r.get(f) !== u && (f.update(), r.set(f, u));
    }
    return h;
  }
  function o() {
    r = new WeakMap();
  }
  function c(l) {
    let u = l.target;
    (u.removeEventListener('dispose', c),
      n.releaseStatesOfObject(u),
      e.remove(u.instanceMatrix),
      u.instanceColor !== null && e.remove(u.instanceColor));
  }
  return { update: a, dispose: o };
}
var Kf = {
  [yo]: 'LINEAR_TONE_MAPPING',
  [Mo]: 'REINHARD_TONE_MAPPING',
  [So]: 'CINEON_TONE_MAPPING',
  [Vr]: 'ACES_FILMIC_TONE_MAPPING',
  [To]: 'AGX_TONE_MAPPING',
  [Ao]: 'NEUTRAL_TONE_MAPPING',
  [bo]: 'CUSTOM_TONE_MAPPING',
};
function Qf(i, t, e, n, s, r) {
  let a = new Be(t, e, {
      type: i,
      depthBuffer: s,
      stencilBuffer: r,
      samples: n ? 4 : 0,
      storeMultisampledDepthBuffer: !1,
      storeMultisampledStencilBuffer: !1,
      resolveDepthBuffer: !1,
      resolveStencilBuffer: !1,
    }),
    o = null,
    c = null,
    l = null,
    u = new Re();
  (u.setAttribute('position', new Zt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), u.setAttribute('uv', new Zt([0, 2, 0, 0, 2, 0], 2)));
  let p = new Sr({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
      fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
      depthTest: !1,
      depthWrite: !1,
    }),
    h = new ze(u, p),
    f = new cs(-1, 1, 1, -1, 0, 1),
    _ = null,
    b = null,
    m = !1,
    d,
    v = null,
    E = [],
    S = !1;
  ((this.setSize = function (w, T) {
    (a.setSize(w, T), o !== null && o.setSize(w, T), c !== null && c.setSize(w, T));
    for (let g = 0; g < E.length; g++) {
      let M = E[g];
      M.setSize && M.setSize(w, T);
    }
  }),
    (this.setEffects = function (w) {
      ((E = w), (S = E.length > 0 && E[0].isRenderPass === !0));
      let T = a.width,
        g = a.height;
      E.length > 0 &&
        o === null &&
        ((o = new Be(T, g, { type: an, depthBuffer: !1, stencilBuffer: !1 })),
        (c = new Be(T, g, { type: an, depthBuffer: !1, stencilBuffer: !1 })));
      let M = s === !0 && E.some((P) => P.needsDepthTexture === !0);
      M !== (a.depthTexture !== null) &&
        (M === !0 && l === null && ((l = new wn(T, g)), r === !0 && ((l.format = Rn), (l.type = ni))),
        a.dispose(),
        (a.depthTexture = M ? l : null),
        (a.resolveDepthBuffer = M),
        (a.storeMultisampledDepthBuffer = M));
      for (let P = 0; P < E.length; P++) {
        let R = E[P];
        (R.setSize && R.setSize(T, g), M && R.needsDepthTexture === !0 && R.setDepthTexture && R.setDepthTexture(l));
      }
    }),
    (this.begin = function (w, T) {
      if (m || (w.toneMapping === fn && E.length === 0)) return !1;
      if (((v = T), T !== null)) {
        let g = T.width,
          M = T.height;
        (a.width !== g || a.height !== M) && this.setSize(g, M);
      }
      return (S === !1 && w.setRenderTarget(a), (d = w.toneMapping), (w.toneMapping = fn), !0);
    }),
    (this.hasRenderPass = function () {
      return S;
    }),
    (this.end = function (w, T) {
      ((w.toneMapping = d), (m = !0));
      let g = a,
        M = o;
      for (let P = 0; P < E.length; P++) {
        let R = E[P];
        R.enabled !== !1 && (R.render(w, M, g, T), R.needsSwap !== !1 && ((g = M), (M = M === o ? c : o)));
      }
      if (_ !== w.outputColorSpace || b !== w.toneMapping) {
        ((_ = w.outputColorSpace),
          (b = w.toneMapping),
          (p.defines = {}),
          Ht.getTransfer(_) === Yt && (p.defines.SRGB_TRANSFER = ''));
        let P = Kf[b];
        (P && (p.defines[P] = ''), (p.needsUpdate = !0));
      }
      ((p.uniforms.tDiffuse.value = g.texture), w.setRenderTarget(v), w.render(h, f), (v = null), (m = !1));
    }),
    (this.isCompositing = function () {
      return m;
    }),
    (this.dispose = function () {
      (a.dispose(), o !== null && o.dispose(), c !== null && c.dispose(), u.dispose(), p.dispose());
    }));
}
var Qc = new we(),
  jc = new wn(1, 1),
  th = new is(1),
  eh = new Ji(),
  nh = new lr(),
  ih = new ns(),
  Pc = [],
  Lc = [],
  Dc = new Float32Array(16),
  Nc = new Float32Array(9),
  Uc = new Float32Array(4);
function Fi(i, t, e) {
  let n = i[0];
  if (n <= 0 || n > 0) return i;
  let s = t * e,
    r = Pc[s];
  if ((r === void 0 && ((r = new Float32Array(s)), (Pc[s] = r)), t !== 0)) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a) ((o += e), i[a].toArray(r, o));
  }
  return r;
}
function de(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
  return !0;
}
function fe(i, t) {
  for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
}
function Da(i, t) {
  let e = Lc[t];
  e === void 0 && ((e = new Int32Array(t)), (Lc[t] = e));
  for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
  return e;
}
function jf(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
}
function tp(i, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (de(e, t)) return;
    (i.uniform2fv(this.addr, t), fe(e, t));
  }
}
function ep(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3f(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
      (i.uniform3f(this.addr, t.r, t.g, t.b), (e[0] = t.r), (e[1] = t.g), (e[2] = t.b));
  else {
    if (de(e, t)) return;
    (i.uniform3fv(this.addr, t), fe(e, t));
  }
}
function np(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z), (e[3] = t.w));
  else {
    if (de(e, t)) return;
    (i.uniform4fv(this.addr, t), fe(e, t));
  }
}
function ip(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (de(e, t)) return;
    (i.uniformMatrix2fv(this.addr, !1, t), fe(e, t));
  } else {
    if (de(e, n)) return;
    (Uc.set(n), i.uniformMatrix2fv(this.addr, !1, Uc), fe(e, n));
  }
}
function sp(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (de(e, t)) return;
    (i.uniformMatrix3fv(this.addr, !1, t), fe(e, t));
  } else {
    if (de(e, n)) return;
    (Nc.set(n), i.uniformMatrix3fv(this.addr, !1, Nc), fe(e, n));
  }
}
function rp(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (de(e, t)) return;
    (i.uniformMatrix4fv(this.addr, !1, t), fe(e, t));
  } else {
    if (de(e, n)) return;
    (Dc.set(n), i.uniformMatrix4fv(this.addr, !1, Dc), fe(e, n));
  }
}
function ap(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
}
function op(i, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (de(e, t)) return;
    (i.uniform2iv(this.addr, t), fe(e, t));
  }
}
function lp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3i(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
  else {
    if (de(e, t)) return;
    (i.uniform3iv(this.addr, t), fe(e, t));
  }
}
function cp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z), (e[3] = t.w));
  else {
    if (de(e, t)) return;
    (i.uniform4iv(this.addr, t), fe(e, t));
  }
}
function hp(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
}
function up(i, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (de(e, t)) return;
    (i.uniform2uiv(this.addr, t), fe(e, t));
  }
}
function dp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3ui(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
  else {
    if (de(e, t)) return;
    (i.uniform3uiv(this.addr, t), fe(e, t));
  }
}
function fp(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z), (e[3] = t.w));
  else {
    if (de(e, t)) return;
    (i.uniform4uiv(this.addr, t), fe(e, t));
  }
}
function Na(i) {
  return (i.version === 0 && ((i.compareFunction = Uo), (i.needsUpdate = !0)), i);
}
function pp(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_2D_SHADOW ? (r = Na(jc)) : (r = Qc), e.setTexture2D(t || r, s));
}
function mp(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTexture3D(t || nh, s));
}
function gp(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_CUBE_SHADOW ? (r = Na(th)) : (r = ih), e.setTextureCube(t || r, s));
}
function _p(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTexture2DArray(t || eh, s));
}
function xp(i) {
  switch (i) {
    case 5126:
      return jf;
    case 35664:
      return tp;
    case 35665:
      return ep;
    case 35666:
      return np;
    case 35674:
      return ip;
    case 35675:
      return sp;
    case 35676:
      return rp;
    case 5124:
    case 35670:
      return ap;
    case 35667:
    case 35671:
      return op;
    case 35668:
    case 35672:
      return lp;
    case 35669:
    case 35673:
      return cp;
    case 5125:
      return hp;
    case 36294:
      return up;
    case 36295:
      return dp;
    case 36296:
      return fp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return pp;
    case 35679:
    case 36299:
    case 36307:
      return mp;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return gp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return _p;
  }
}
function vp(i, t) {
  i.uniform1fv(this.addr, t);
}
function yp(i, t) {
  let e = Fi(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function Mp(i, t) {
  let e = Fi(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function Sp(i, t) {
  let e = Fi(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function bp(i, t) {
  let e = Fi(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Tp(i, t) {
  let e = Fi(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function Ap(i, t) {
  let e = Fi(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Ep(i, t) {
  i.uniform1iv(this.addr, t);
}
function wp(i, t) {
  i.uniform2iv(this.addr, t);
}
function Rp(i, t) {
  i.uniform3iv(this.addr, t);
}
function Cp(i, t) {
  i.uniform4iv(this.addr, t);
}
function Ip(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Pp(i, t) {
  i.uniform2uiv(this.addr, t);
}
function Lp(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Dp(i, t) {
  i.uniform4uiv(this.addr, t);
}
function Np(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = Da(e, s);
  de(n, r) || (i.uniform1iv(this.addr, r), fe(n, r));
  let a;
  this.type === i.SAMPLER_2D_SHADOW ? (a = Na(jc)) : (a = Qc);
  for (let o = 0; o !== s; ++o) e.setTexture2D(t[o] || a, r[o]);
}
function Up(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = Da(e, s);
  de(n, r) || (i.uniform1iv(this.addr, r), fe(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture3D(t[a] || nh, r[a]);
}
function Fp(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = Da(e, s);
  de(n, r) || (i.uniform1iv(this.addr, r), fe(n, r));
  let a;
  this.type === i.SAMPLER_CUBE_SHADOW ? (a = Na(th)) : (a = ih);
  for (let o = 0; o !== s; ++o) e.setTextureCube(t[o] || a, r[o]);
}
function Op(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = Da(e, s);
  de(n, r) || (i.uniform1iv(this.addr, r), fe(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2DArray(t[a] || eh, r[a]);
}
function Bp(i) {
  switch (i) {
    case 5126:
      return vp;
    case 35664:
      return yp;
    case 35665:
      return Mp;
    case 35666:
      return Sp;
    case 35674:
      return bp;
    case 35675:
      return Tp;
    case 35676:
      return Ap;
    case 5124:
    case 35670:
      return Ep;
    case 35667:
    case 35671:
      return wp;
    case 35668:
    case 35672:
      return Rp;
    case 35669:
    case 35673:
      return Cp;
    case 5125:
      return Ip;
    case 36294:
      return Pp;
    case 36295:
      return Lp;
    case 36296:
      return Dp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Np;
    case 35679:
    case 36299:
    case 36307:
      return Up;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Fp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Op;
  }
}
var qo = class {
    constructor(t, e, n) {
      ((this.id = t), (this.addr = n), (this.cache = []), (this.type = e.type), (this.setValue = xp(e.type)));
    }
  },
  Yo = class {
    constructor(t, e, n) {
      ((this.id = t),
        (this.addr = n),
        (this.cache = []),
        (this.type = e.type),
        (this.size = e.size),
        (this.setValue = Bp(e.type)));
    }
  },
  Zo = class {
    constructor(t) {
      ((this.id = t), (this.seq = []), (this.map = {}));
    }
    setValue(t, e, n) {
      let s = this.seq;
      for (let r = 0, a = s.length; r !== a; ++r) {
        let o = s[r];
        o.setValue(t, e[o.id], n);
      }
    }
  },
  Wo = /(\w+)(\])?(\[|\.)?/g;
function Fc(i, t) {
  (i.seq.push(t), (i.map[t.id] = t));
}
function zp(i, t, e) {
  let n = i.name,
    s = n.length;
  for (Wo.lastIndex = 0; ;) {
    let r = Wo.exec(n),
      a = Wo.lastIndex,
      o = r[1],
      c = r[2] === ']',
      l = r[3];
    if ((c && (o = o | 0), l === void 0 || (l === '[' && a + 2 === s))) {
      Fc(e, l === void 0 ? new qo(o, i, t) : new Yo(o, i, t));
      break;
    } else {
      let p = e.map[o];
      (p === void 0 && ((p = new Zo(o)), Fc(e, p)), (e = p));
    }
  }
}
var Ui = class {
  constructor(t, e) {
    ((this.seq = []), (this.map = {}));
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let a = 0; a < n; ++a) {
      let o = t.getActiveUniform(e, a),
        c = t.getUniformLocation(e, o.name);
      zp(o, c, this);
    }
    let s = [],
      r = [];
    for (let a of this.seq)
      a.type === t.SAMPLER_2D_SHADOW || a.type === t.SAMPLER_CUBE_SHADOW || a.type === t.SAMPLER_2D_ARRAY_SHADOW
        ? s.push(a)
        : r.push(a);
    s.length > 0 && (this.seq = s.concat(r));
  }
  setValue(t, e, n, s) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    let s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      let o = e[r],
        c = n[o.id];
      c.needsUpdate !== !1 && o.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      let a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
};
function Oc(i, t, e) {
  let n = i.createShader(t);
  return (i.shaderSource(n, e), i.compileShader(n), n);
}
var Gp = 37297,
  kp = 0;
function Vp(i, t) {
  let e = i.split(`
`),
    n = [],
    s = Math.max(t - 6, 0),
    r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === t ? '>' : ' '} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
var Bc = new It();
function Hp(i) {
  Ht._getMatrix(Bc, Ht.workingColorSpace, i);
  let t = `mat3( ${Bc.elements.map((e) => e.toFixed(4))} )`;
  switch (Ht.getTransfer(i)) {
    case Zi:
      return [t, 'LinearTransferOETF'];
    case Yt:
      return [t, 'sRGBTransferOETF'];
    default:
      return (Rt('WebGLProgram: Unsupported color space: ', i), [t, 'LinearTransferOETF']);
  }
}
function zc(i, t, e) {
  let n = i.getShaderParameter(t, i.COMPILE_STATUS),
    r = (i.getShaderInfoLog(t) || '').trim();
  if (n && r === '') return '';
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return (
      e.toUpperCase() +
      `

` +
      r +
      `

` +
      Vp(i.getShaderSource(t), o)
    );
  } else return r;
}
function Wp(i, t) {
  let e = Hp(t);
  return [`vec4 ${i}( vec4 value ) {`, `	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`, '}'].join(`
`);
}
var Xp = { [yo]: 'Linear', [Mo]: 'Reinhard', [So]: 'Cineon', [Vr]: 'ACESFilmic', [To]: 'AgX', [Ao]: 'Neutral', [bo]: 'Custom' };
function qp(i, t) {
  let e = Xp[t];
  return e === void 0
    ? (Rt('WebGLProgram: Unsupported toneMapping:', t), 'vec3 ' + i + '( vec3 color ) { return LinearToneMapping( color ); }')
    : 'vec3 ' + i + '( vec3 color ) { return ' + e + 'ToneMapping( color ); }';
}
var Pa = new F();
function Yp() {
  Ht.getLuminanceCoefficients(Pa);
  let i = Pa.x.toFixed(4),
    t = Pa.y.toFixed(4),
    e = Pa.z.toFixed(4);
  return [
    'float luminance( const in vec3 rgb ) {',
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    '	return dot( weights, rgb );',
    '}',
  ].join(`
`);
}
function Zp(i) {
  return [
    i.extensionClipCullDistance ? '#extension GL_ANGLE_clip_cull_distance : require' : '',
    i.extensionMultiDraw ? '#extension GL_ANGLE_multi_draw : require' : '',
  ].filter(vs).join(`
`);
}
function Jp(i) {
  let t = [];
  for (let e in i) {
    let n = i[e];
    n !== !1 && t.push('#define ' + e + ' ' + n);
  }
  return t.join(`
`);
}
function $p(i, t) {
  let e = {},
    n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i.getActiveAttrib(t, s),
      a = r.name,
      o = 1;
    (r.type === i.FLOAT_MAT2 && (o = 2),
      r.type === i.FLOAT_MAT3 && (o = 3),
      r.type === i.FLOAT_MAT4 && (o = 4),
      (e[a] = { type: r.type, location: i.getAttribLocation(t, a), locationSize: o }));
  }
  return e;
}
function vs(i) {
  return i !== '';
}
function Gc(i, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i
    .replace(/NUM_SUN_LIGHTS/g, t.numSunLights)
    .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
    .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
    .replace(/NUM_SUN_LIGHT_SHADOWS/g, t.numSunLightShadows)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows)
    .replace(/NUM_LIGHT_PROBE_GRIDS/g, t.numLightProbeGrids);
}
function kc(i, t) {
  return i
    .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var Kp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Jo(i) {
  return i.replace(Kp, Qp);
}
function Qp(i, t) {
  let e = Bt[t];
  if (e === void 0) throw new Error('THREE.WebGLProgram: Can not resolve #include <' + t + '>');
  return Jo(e);
}
var jp =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Vc(i) {
  return i.replace(jp, tm);
}
function tm(i, t, e, n) {
  let s = '';
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, '[ ' + r + ' ]').replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Hc(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return (
    i.precision === 'highp'
      ? (t += `
#define HIGH_PRECISION`)
      : i.precision === 'mediump'
        ? (t += `
#define MEDIUM_PRECISION`)
        : i.precision === 'lowp' &&
          (t += `
#define LOW_PRECISION`),
    t
  );
}
var em = { [Ii]: 'SHADOWMAP_TYPE_PCF', [Pi]: 'SHADOWMAP_TYPE_VSM' };
function nm(i) {
  return em[i.shadowMapType] || 'SHADOWMAP_TYPE_BASIC';
}
var im = { [Di]: 'ENVMAP_MODE_REFRACTION' };
function sm(i) {
  return i.envMap === !1 ? 'ENVMAP_MODE_REFLECTION' : im[i.envMapMode] || 'ENVMAP_MODE_REFLECTION';
}
var rm = { [vo]: 'ENVMAP_BLENDING_MULTIPLY', [oc]: 'ENVMAP_BLENDING_MIX', [lc]: 'ENVMAP_BLENDING_ADD' };
function am(i) {
  return i.envMap === !1 ? 'ENVMAP_BLENDING_NONE' : rm[i.combine] || 'ENVMAP_BLENDING_NONE';
}
function om(i, t, e, n) {
  let s = i.getContext(),
    r = e.defines,
    a = e.vertexShader,
    o = e.fragmentShader,
    c = nm(e),
    l = e.envMapPMREM === !0 ? 'ENVMAP_TYPE_PMREM' : 'ENVMAP_TYPE_CUBE',
    u = sm(e),
    p = am(e),
    h = Zp(e),
    f = Jp(r),
    _ = s.createProgram(),
    b,
    m,
    d = e.glslVersion
      ? '#version ' +
        e.glslVersion +
        `
`
      : '';
  (e.isRawShaderMaterial
    ? ((b = ['#define SHADER_TYPE ' + e.shaderType, '#define SHADER_NAME ' + e.shaderName, f].filter(vs).join(`
`)),
      b.length > 0 &&
        (b += `
`),
      (m = ['#define SHADER_TYPE ' + e.shaderType, '#define SHADER_NAME ' + e.shaderName, f].filter(vs).join(`
`)),
      m.length > 0 &&
        (m += `
`))
    : ((b = [
        Hc(e),
        '#define SHADER_TYPE ' + e.shaderType,
        '#define SHADER_NAME ' + e.shaderName,
        f,
        e.extensionClipCullDistance ? '#define USE_CLIP_DISTANCE' : '',
        e.batching ? '#define USE_BATCHING' : '',
        e.batchingColor ? '#define USE_BATCHING_COLOR' : '',
        e.instancing ? '#define USE_INSTANCING' : '',
        e.instancingColor ? '#define USE_INSTANCING_COLOR' : '',
        e.instancingMorph ? '#define USE_INSTANCING_MORPH' : '',
        e.useFog && e.fog ? '#define USE_FOG' : '',
        e.useFog && e.fogExp2 ? '#define FOG_EXP2' : '',
        e.map ? '#define USE_MAP' : '',
        e.envMap ? '#define USE_ENVMAP' : '',
        e.envMap ? '#define ' + u : '',
        e.lightMap ? '#define USE_LIGHTMAP' : '',
        e.aoMap ? '#define USE_AOMAP' : '',
        e.bumpMap ? '#define USE_BUMPMAP' : '',
        e.normalMap ? '#define USE_NORMALMAP' : '',
        e.normalMapObjectSpace ? '#define USE_NORMALMAP_OBJECTSPACE' : '',
        e.normalMapTangentSpace ? '#define USE_NORMALMAP_TANGENTSPACE' : '',
        e.displacementMap ? '#define USE_DISPLACEMENTMAP' : '',
        e.emissiveMap ? '#define USE_EMISSIVEMAP' : '',
        e.anisotropy ? '#define USE_ANISOTROPY' : '',
        e.anisotropyMap ? '#define USE_ANISOTROPYMAP' : '',
        e.clearcoatMap ? '#define USE_CLEARCOATMAP' : '',
        e.clearcoatRoughnessMap ? '#define USE_CLEARCOAT_ROUGHNESSMAP' : '',
        e.clearcoatNormalMap ? '#define USE_CLEARCOAT_NORMALMAP' : '',
        e.diffuseRoughnessMap ? '#define USE_DIFFUSE_ROUGHNESSMAP' : '',
        e.iridescenceMap ? '#define USE_IRIDESCENCEMAP' : '',
        e.iridescenceThicknessMap ? '#define USE_IRIDESCENCE_THICKNESSMAP' : '',
        e.specularMap ? '#define USE_SPECULARMAP' : '',
        e.specularColorMap ? '#define USE_SPECULAR_COLORMAP' : '',
        e.specularIntensityMap ? '#define USE_SPECULAR_INTENSITYMAP' : '',
        e.roughnessMap ? '#define USE_ROUGHNESSMAP' : '',
        e.metalnessMap ? '#define USE_METALNESSMAP' : '',
        e.alphaMap ? '#define USE_ALPHAMAP' : '',
        e.alphaHash ? '#define USE_ALPHAHASH' : '',
        e.transmission ? '#define USE_TRANSMISSION' : '',
        e.transmissionMap ? '#define USE_TRANSMISSIONMAP' : '',
        e.thicknessMap ? '#define USE_THICKNESSMAP' : '',
        e.sheenColorMap ? '#define USE_SHEEN_COLORMAP' : '',
        e.sheenRoughnessMap ? '#define USE_SHEEN_ROUGHNESSMAP' : '',
        e.mapUv ? '#define MAP_UV ' + e.mapUv : '',
        e.alphaMapUv ? '#define ALPHAMAP_UV ' + e.alphaMapUv : '',
        e.lightMapUv ? '#define LIGHTMAP_UV ' + e.lightMapUv : '',
        e.aoMapUv ? '#define AOMAP_UV ' + e.aoMapUv : '',
        e.emissiveMapUv ? '#define EMISSIVEMAP_UV ' + e.emissiveMapUv : '',
        e.bumpMapUv ? '#define BUMPMAP_UV ' + e.bumpMapUv : '',
        e.normalMapUv ? '#define NORMALMAP_UV ' + e.normalMapUv : '',
        e.displacementMapUv ? '#define DISPLACEMENTMAP_UV ' + e.displacementMapUv : '',
        e.metalnessMapUv ? '#define METALNESSMAP_UV ' + e.metalnessMapUv : '',
        e.roughnessMapUv ? '#define ROUGHNESSMAP_UV ' + e.roughnessMapUv : '',
        e.anisotropyMapUv ? '#define ANISOTROPYMAP_UV ' + e.anisotropyMapUv : '',
        e.clearcoatMapUv ? '#define CLEARCOATMAP_UV ' + e.clearcoatMapUv : '',
        e.clearcoatNormalMapUv ? '#define CLEARCOAT_NORMALMAP_UV ' + e.clearcoatNormalMapUv : '',
        e.clearcoatRoughnessMapUv ? '#define CLEARCOAT_ROUGHNESSMAP_UV ' + e.clearcoatRoughnessMapUv : '',
        e.diffuseRoughnessMapUv ? '#define DIFFUSE_ROUGHNESSMAP_UV ' + e.diffuseRoughnessMapUv : '',
        e.iridescenceMapUv ? '#define IRIDESCENCEMAP_UV ' + e.iridescenceMapUv : '',
        e.iridescenceThicknessMapUv ? '#define IRIDESCENCE_THICKNESSMAP_UV ' + e.iridescenceThicknessMapUv : '',
        e.sheenColorMapUv ? '#define SHEEN_COLORMAP_UV ' + e.sheenColorMapUv : '',
        e.sheenRoughnessMapUv ? '#define SHEEN_ROUGHNESSMAP_UV ' + e.sheenRoughnessMapUv : '',
        e.specularMapUv ? '#define SPECULARMAP_UV ' + e.specularMapUv : '',
        e.specularColorMapUv ? '#define SPECULAR_COLORMAP_UV ' + e.specularColorMapUv : '',
        e.specularIntensityMapUv ? '#define SPECULAR_INTENSITYMAP_UV ' + e.specularIntensityMapUv : '',
        e.transmissionMapUv ? '#define TRANSMISSIONMAP_UV ' + e.transmissionMapUv : '',
        e.thicknessMapUv ? '#define THICKNESSMAP_UV ' + e.thicknessMapUv : '',
        e.vertexTangents && e.flatShading === !1 ? '#define USE_TANGENT' : '',
        e.vertexNormals ? '#define HAS_NORMAL' : '',
        e.vertexColors ? '#define USE_COLOR' : '',
        e.vertexAlphas ? '#define USE_COLOR_ALPHA' : '',
        e.vertexUv1s ? '#define USE_UV1' : '',
        e.vertexUv2s ? '#define USE_UV2' : '',
        e.vertexUv3s ? '#define USE_UV3' : '',
        e.pointsUvs ? '#define USE_POINTS_UV' : '',
        e.flatShading ? '#define FLAT_SHADED' : '',
        e.skinning ? '#define USE_SKINNING' : '',
        e.morphTargets ? '#define USE_MORPHTARGETS' : '',
        e.morphNormals && e.flatShading === !1 ? '#define USE_MORPHNORMALS' : '',
        e.morphColors ? '#define USE_MORPHCOLORS' : '',
        e.morphTargetsCount > 0 ? '#define MORPHTARGETS_TEXTURE_STRIDE ' + e.morphTextureStride : '',
        e.morphTargetsCount > 0 ? '#define MORPHTARGETS_COUNT ' + e.morphTargetsCount : '',
        e.doubleSided ? '#define DOUBLE_SIDED' : '',
        e.flipSided ? '#define FLIP_SIDED' : '',
        e.shadowMapEnabled ? '#define USE_SHADOWMAP' : '',
        e.shadowMapEnabled ? '#define ' + c : '',
        e.sizeAttenuation ? '#define USE_SIZEATTENUATION' : '',
        e.numLightProbes > 0 ? '#define USE_LIGHT_PROBES' : '',
        e.logarithmicDepthBuffer ? '#define USE_LOGARITHMIC_DEPTH_BUFFER' : '',
        e.reversedDepthBuffer ? '#define USE_REVERSED_DEPTH_BUFFER' : '',
        'uniform mat4 modelMatrix;',
        'uniform mat4 modelViewMatrix;',
        'uniform mat4 projectionMatrix;',
        'uniform mat4 viewMatrix;',
        'uniform mat3 normalMatrix;',
        'uniform vec3 cameraPosition;',
        'uniform bool isOrthographic;',
        '#ifdef USE_INSTANCING',
        '	attribute mat4 instanceMatrix;',
        '#endif',
        '#ifdef USE_INSTANCING_COLOR',
        '	attribute vec3 instanceColor;',
        '#endif',
        '#ifdef USE_INSTANCING_MORPH',
        '	uniform sampler2D morphTexture;',
        '#endif',
        'attribute vec3 position;',
        'attribute vec3 normal;',
        'attribute vec2 uv;',
        '#ifdef USE_UV1',
        '	attribute vec2 uv1;',
        '#endif',
        '#ifdef USE_UV2',
        '	attribute vec2 uv2;',
        '#endif',
        '#ifdef USE_UV3',
        '	attribute vec2 uv3;',
        '#endif',
        '#ifdef USE_TANGENT',
        '	attribute vec4 tangent;',
        '#endif',
        '#if defined( USE_COLOR_ALPHA )',
        '	attribute vec4 color;',
        '#elif defined( USE_COLOR )',
        '	attribute vec3 color;',
        '#endif',
        '#ifdef USE_SKINNING',
        '	attribute vec4 skinIndex;',
        '	attribute vec4 skinWeight;',
        '#endif',
        `
`,
      ].filter(vs).join(`
`)),
      (m = [
        Hc(e),
        '#define SHADER_TYPE ' + e.shaderType,
        '#define SHADER_NAME ' + e.shaderName,
        f,
        e.useFog && e.fog ? '#define USE_FOG' : '',
        e.useFog && e.fogExp2 ? '#define FOG_EXP2' : '',
        e.alphaToCoverage ? '#define ALPHA_TO_COVERAGE' : '',
        e.map ? '#define USE_MAP' : '',
        e.matcap ? '#define USE_MATCAP' : '',
        e.envMap ? '#define USE_ENVMAP' : '',
        e.envMap ? '#define ' + l : '',
        e.envMap ? '#define ' + u : '',
        e.envMap ? '#define ' + p : '',
        e.envMapPMREM ? '#define ENVMAP_MAX_LOD ' + e.envMapMaxLod + '.0' : '',
        e.envMapPMREM ? '#define ENVMAP_SIZE ' + e.envMapSize + '.0' : '',
        e.lightMap ? '#define USE_LIGHTMAP' : '',
        e.aoMap ? '#define USE_AOMAP' : '',
        e.bumpMap ? '#define USE_BUMPMAP' : '',
        e.normalMap ? '#define USE_NORMALMAP' : '',
        e.normalMapObjectSpace ? '#define USE_NORMALMAP_OBJECTSPACE' : '',
        e.normalMapTangentSpace ? '#define USE_NORMALMAP_TANGENTSPACE' : '',
        e.packedNormalMap ? '#define USE_PACKED_NORMALMAP' : '',
        e.emissiveMap ? '#define USE_EMISSIVEMAP' : '',
        e.anisotropy ? '#define USE_ANISOTROPY' : '',
        e.anisotropyMap ? '#define USE_ANISOTROPYMAP' : '',
        e.clearcoat ? '#define USE_CLEARCOAT' : '',
        e.clearcoatMap ? '#define USE_CLEARCOATMAP' : '',
        e.clearcoatRoughnessMap ? '#define USE_CLEARCOAT_ROUGHNESSMAP' : '',
        e.clearcoatNormalMap ? '#define USE_CLEARCOAT_NORMALMAP' : '',
        e.diffuseRoughness ? '#define USE_DIFFUSE_ROUGHNESS' : '',
        e.diffuseRoughnessMap ? '#define USE_DIFFUSE_ROUGHNESSMAP' : '',
        e.dispersion ? '#define USE_DISPERSION' : '',
        e.retroreflection ? '#define USE_RETROREFLECTION' : '',
        e.iridescence ? '#define USE_IRIDESCENCE' : '',
        e.iridescenceMap ? '#define USE_IRIDESCENCEMAP' : '',
        e.iridescenceThicknessMap ? '#define USE_IRIDESCENCE_THICKNESSMAP' : '',
        e.specularMap ? '#define USE_SPECULARMAP' : '',
        e.specularColorMap ? '#define USE_SPECULAR_COLORMAP' : '',
        e.specularIntensityMap ? '#define USE_SPECULAR_INTENSITYMAP' : '',
        e.roughnessMap ? '#define USE_ROUGHNESSMAP' : '',
        e.metalnessMap ? '#define USE_METALNESSMAP' : '',
        e.alphaMap ? '#define USE_ALPHAMAP' : '',
        e.alphaTest ? '#define USE_ALPHATEST' : '',
        e.alphaHash ? '#define USE_ALPHAHASH' : '',
        e.sheen ? '#define USE_SHEEN' : '',
        e.sheenColorMap ? '#define USE_SHEEN_COLORMAP' : '',
        e.sheenRoughnessMap ? '#define USE_SHEEN_ROUGHNESSMAP' : '',
        e.transmission ? '#define USE_TRANSMISSION' : '',
        e.transmissionMap ? '#define USE_TRANSMISSIONMAP' : '',
        e.thicknessMap ? '#define USE_THICKNESSMAP' : '',
        e.vertexTangents && e.flatShading === !1 ? '#define USE_TANGENT' : '',
        e.vertexColors || e.instancingColor ? '#define USE_COLOR' : '',
        e.vertexAlphas || e.batchingColor ? '#define USE_COLOR_ALPHA' : '',
        e.vertexUv1s ? '#define USE_UV1' : '',
        e.vertexUv2s ? '#define USE_UV2' : '',
        e.vertexUv3s ? '#define USE_UV3' : '',
        e.pointsUvs ? '#define USE_POINTS_UV' : '',
        e.gradientMap ? '#define USE_GRADIENTMAP' : '',
        e.flatShading ? '#define FLAT_SHADED' : '',
        e.doubleSided ? '#define DOUBLE_SIDED' : '',
        e.flipSided ? '#define FLIP_SIDED' : '',
        e.shadowMapEnabled ? '#define USE_SHADOWMAP' : '',
        e.shadowMapEnabled ? '#define ' + c : '',
        e.premultipliedAlpha ? '#define PREMULTIPLIED_ALPHA' : '',
        e.numLightProbes > 0 ? '#define USE_LIGHT_PROBES' : '',
        e.decodeVideoTexture ? '#define DECODE_VIDEO_TEXTURE' : '',
        e.decodeVideoTextureEmissive ? '#define DECODE_VIDEO_TEXTURE_EMISSIVE' : '',
        e.logarithmicDepthBuffer ? '#define USE_LOGARITHMIC_DEPTH_BUFFER' : '',
        e.reversedDepthBuffer ? '#define USE_REVERSED_DEPTH_BUFFER' : '',
        'uniform mat4 viewMatrix;',
        'uniform vec3 cameraPosition;',
        'uniform bool isOrthographic;',
        e.toneMapping !== fn ? '#define TONE_MAPPING' : '',
        e.toneMapping !== fn ? Bt.tonemapping_pars_fragment : '',
        e.toneMapping !== fn ? qp('toneMapping', e.toneMapping) : '',
        e.dithering ? '#define DITHERING' : '',
        e.opaque ? '#define OPAQUE' : '',
        Bt.colorspace_pars_fragment,
        Wp('linearToOutputTexel', e.outputColorSpace),
        Yp(),
        e.useDepthPacking ? '#define DEPTH_PACKING ' + e.depthPacking : '',
        `
`,
      ].filter(vs).join(`
`))),
    (a = Jo(a)),
    (a = Gc(a, e)),
    (a = kc(a, e)),
    (o = Jo(o)),
    (o = Gc(o, e)),
    (o = kc(o, e)),
    (a = Vc(a)),
    (o = Vc(o)),
    e.isRawShaderMaterial !== !0 &&
      ((d = `#version 300 es
`),
      (b =
        [h, '#define attribute in', '#define varying out', '#define texture2D texture'].join(`
`) +
        `
` +
        b),
      (m =
        [
          '#define varying in',
          e.glslVersion === Fo ? '' : 'layout(location = 0) out highp vec4 pc_fragColor;',
          e.glslVersion === Fo ? '' : '#define gl_FragColor pc_fragColor',
          '#define gl_FragDepthEXT gl_FragDepth',
          '#define texture2D texture',
          '#define textureCube texture',
          '#define texture2DProj textureProj',
          '#define texture2DLodEXT textureLod',
          '#define texture2DProjLodEXT textureProjLod',
          '#define textureCubeLodEXT textureLod',
          '#define texture2DGradEXT textureGrad',
          '#define texture2DProjGradEXT textureProjGrad',
          '#define textureCubeGradEXT textureGrad',
        ].join(`
`) +
        `
` +
        m)));
  let v = d + b + a,
    E = d + m + o,
    S = Oc(s, s.VERTEX_SHADER, v),
    w = Oc(s, s.FRAGMENT_SHADER, E);
  (s.attachShader(_, S),
    s.attachShader(_, w),
    e.index0AttributeName !== void 0
      ? s.bindAttribLocation(_, 0, e.index0AttributeName)
      : e.hasPositionAttribute === !0 && s.bindAttribLocation(_, 0, 'position'),
    s.linkProgram(_));
  function T(R) {
    if (i.debug.checkShaderErrors) {
      let D = s.getProgramInfoLog(_) || '',
        U = s.getShaderInfoLog(S) || '',
        k = s.getShaderInfoLog(w) || '',
        I = D.trim(),
        H = U.trim(),
        q = k.trim(),
        V = !0,
        et = !0;
      if (s.getProgramParameter(_, s.LINK_STATUS) === !1)
        if (((V = !1), typeof i.debug.onShaderError == 'function')) i.debug.onShaderError(s, _, S, w);
        else {
          let X = zc(s, S, 'vertex'),
            Q = zc(s, w, 'fragment');
          Ct(
            'WebGLProgram: Shader Error ' +
              s.getError() +
              ' - VALIDATE_STATUS ' +
              s.getProgramParameter(_, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              R.name +
              `
Material Type: ` +
              R.type +
              `

Program Info Log: ` +
              I +
              `
` +
              X +
              `
` +
              Q,
          );
        }
      else I !== '' ? Rt('WebGLProgram: Program Info Log:', I) : (H === '' || q === '') && (et = !1);
      et &&
        (R.diagnostics = {
          runnable: V,
          programLog: I,
          vertexShader: { log: H, prefix: b },
          fragmentShader: { log: q, prefix: m },
        });
    }
    (s.deleteShader(S), s.deleteShader(w), (g = new Ui(s, _)), (M = $p(s, _)));
  }
  let g;
  this.getUniforms = function () {
    return (g === void 0 && T(this), g);
  };
  let M;
  this.getAttributes = function () {
    return (M === void 0 && T(this), M);
  };
  let P = e.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (P === !1 && (P = s.getProgramParameter(_, Gp)), P);
    }),
    (this.destroy = function () {
      (n.releaseStatesOfProgram(this), s.deleteProgram(_), (this.program = void 0));
    }),
    (this.type = e.shaderType),
    (this.name = e.shaderName),
    (this.id = kp++),
    (this.cacheKey = t),
    (this.usedTimes = 1),
    (this.program = _),
    (this.vertexShader = S),
    (this.fragmentShader = w),
    this
  );
}
var lm = 0,
  $o = class {
    constructor() {
      ((this.shaderCache = new Map()), (this.materialCache = new Map()));
    }
    update(t, e, n) {
      let s = this._getShaderCacheForMaterial(t);
      return (s.has(e) === !1 && (s.add(e), e.usedTimes++), s.has(n) === !1 && (s.add(n), n.usedTimes++), this);
    }
    remove(t) {
      let e = this.materialCache.get(t);
      for (let n of e) (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
      return (this.materialCache.delete(t), this);
    }
    getVertexShaderStage(t) {
      return this._getShaderStage(t.vertexShader);
    }
    getFragmentShaderStage(t) {
      return this._getShaderStage(t.fragmentShader);
    }
    dispose() {
      (this.shaderCache.clear(), this.materialCache.clear());
    }
    _getShaderCacheForMaterial(t) {
      let e = this.materialCache,
        n = e.get(t);
      return (n === void 0 && ((n = new Set()), e.set(t, n)), n);
    }
    _getShaderStage(t) {
      let e = this.shaderCache,
        n = e.get(t);
      return (n === void 0 && ((n = new Ko(t)), e.set(t, n)), n);
    }
  },
  Ko = class {
    constructor(t) {
      ((this.id = lm++), (this.code = t), (this.usedTimes = 0));
    }
  };
function cm(i) {
  return i === Wn || i === ms || i === gs;
}
function hm(i, t, e, n, s, r) {
  let a = new $i(),
    o = new $o(),
    c = new Set(),
    l = [],
    u = new Map(),
    p = n.logarithmicDepthBuffer,
    h = {
      MeshDepthMaterial: 'depth',
      MeshDistanceMaterial: 'distance',
      MeshNormalMaterial: 'normal',
      MeshBasicMaterial: 'basic',
      MeshLambertMaterial: 'lambert',
      MeshPhongMaterial: 'phong',
      MeshToonMaterial: 'toon',
      MeshStandardMaterial: 'physical',
      MeshPhysicalMaterial: 'physical',
      MeshMatcapMaterial: 'matcap',
      LineBasicMaterial: 'basic',
      LineDashedMaterial: 'dashed',
      PointsMaterial: 'points',
      ShadowMaterial: 'shadow',
      SpriteMaterial: 'sprite',
    };
  function f(g) {
    return (c.add(g), g === 0 ? 'uv' : `uv${g}`);
  }
  function _(g, M, P, R, D, U) {
    let k = R.fog,
      I = D.geometry,
      H = g.isMeshStandardMaterial || g.isMeshLambertMaterial || g.isMeshPhongMaterial ? R.environment : null,
      q = g.isMeshStandardMaterial || (g.isMeshLambertMaterial && !g.envMap) || (g.isMeshPhongMaterial && !g.envMap),
      V = t.get(g.envMap || H, q),
      et = h[g.type],
      X = n.precision;
    g.precision !== null &&
      ((X = n.getMaxPrecision(g.precision)),
      X !== g.precision && Rt('WebGLProgram.getParameters:', g.precision, 'not supported, using', X, 'instead.'));
    let Q = I.morphAttributes.position || I.morphAttributes.normal || I.morphAttributes.color,
      j = Q !== void 0 ? Q.length : 0,
      Mt = 0;
    (I.morphAttributes.position !== void 0 && (Mt = 1),
      I.morphAttributes.normal !== void 0 && (Mt = 2),
      I.morphAttributes.color !== void 0 && (Mt = 3));
    let Dt, J, pt, xt;
    if (et) {
      let ft = gn[et];
      ((Dt = ft.vertexShader), (J = ft.fragmentShader));
    } else {
      ((Dt = g.vertexShader), (J = g.fragmentShader));
      let ft = o.getVertexShaderStage(g),
        $t = o.getFragmentShaderStage(g);
      (o.update(g, ft, $t), (pt = ft.id), (xt = $t.id));
    }
    let At = i.getRenderTarget(),
      mt = i.state.buffers.depth.getReversed(),
      Ut = D.isInstancedMesh === !0,
      oe = D.isBatchedMesh === !0,
      wt = !!g.map,
      Jt = !!g.matcap,
      Qt = !!V,
      Gt = Qt && V.isPMREMTexture === !0,
      ve = !!g.aoMap,
      he = !!g.lightMap,
      Le = !!g.bumpMap && g.wireframe === !1,
      re = !!g.normalMap,
      on = !!g.displacementMap,
      pe = !!g.emissiveMap,
      ke = !!g.metalnessMap,
      Ve = !!g.roughnessMap,
      He = g.anisotropy > 0,
      N = g.clearcoat > 0,
      We = g.diffuseRoughness > 0,
      ne = g.dispersion > 0,
      ie = g.retroreflectivity > 0,
      ut = g.iridescence > 0,
      ue = g.sheen > 0,
      Et = g.transmission > 0,
      Pt = He && !!g.anisotropyMap,
      A = N && !!g.clearcoatMap,
      x = N && !!g.clearcoatNormalMap,
      B = N && !!g.clearcoatRoughnessMap,
      tt = We && !!g.diffuseRoughnessMap,
      K = ut && !!g.iridescenceMap,
      st = ut && !!g.iridescenceThicknessMap,
      ct = ue && !!g.sheenColorMap,
      Y = ue && !!g.sheenRoughnessMap,
      Z = !!g.specularMap,
      at = !!g.specularColorMap,
      C = !!g.specularIntensityMap,
      $ = Et && !!g.transmissionMap,
      W = Et && !!g.thicknessMap,
      ot = !!g.gradientMap,
      it = !!g.alphaMap,
      rt = g.alphaTest > 0,
      bt = !!g.alphaHash,
      Ot = !!g.extensions,
      nt = fn;
    g.toneMapped && (At === null || At.isXRRenderTarget === !0) && (nt = i.toneMapping);
    let Tt = Gt ? (V.isCompressedCubeTexture ? V.image[0].mipmaps : V.mipmaps) : null,
      Ft = {
        shaderID: et,
        shaderType: g.type,
        shaderName: g.name,
        vertexShader: Dt,
        fragmentShader: J,
        defines: g.defines,
        customVertexShaderID: pt,
        customFragmentShaderID: xt,
        isRawShaderMaterial: g.isRawShaderMaterial === !0,
        glslVersion: g.glslVersion,
        precision: X,
        batching: oe,
        batchingColor: oe && D._colorsTexture !== null,
        instancing: Ut,
        instancingColor: Ut && D.instanceColor !== null,
        instancingMorph: Ut && D.morphTexture !== null,
        outputColorSpace:
          At === null ? i.outputColorSpace : At.isXRRenderTarget === !0 ? At.texture.colorSpace : Ht.workingColorSpace,
        alphaToCoverage: !!g.alphaToCoverage,
        map: wt,
        matcap: Jt,
        envMap: Qt,
        envMapMode: Qt && V.mapping,
        envMapPMREM: Gt,
        envMapMaxLod: Gt ? Tt.length - 1 : null,
        envMapSize: Gt ? Tt[0].width : null,
        aoMap: ve,
        lightMap: he,
        bumpMap: Le,
        normalMap: re,
        displacementMap: on,
        emissiveMap: pe,
        normalMapObjectSpace: re && g.normalMapType === uc,
        normalMapTangentSpace: re && g.normalMapType === Ca,
        packedNormalMap: re && g.normalMapType === Ca && cm(g.normalMap.format),
        metalnessMap: ke,
        roughnessMap: Ve,
        anisotropy: He,
        anisotropyMap: Pt,
        clearcoat: N,
        clearcoatMap: A,
        clearcoatNormalMap: x,
        clearcoatRoughnessMap: B,
        diffuseRoughness: We,
        diffuseRoughnessMap: tt,
        dispersion: ne,
        retroreflection: ie,
        iridescence: ut,
        iridescenceMap: K,
        iridescenceThicknessMap: st,
        sheen: ue,
        sheenColorMap: ct,
        sheenRoughnessMap: Y,
        specularMap: Z,
        specularColorMap: at,
        specularIntensityMap: C,
        transmission: Et,
        transmissionMap: $,
        thicknessMap: W,
        gradientMap: ot,
        opaque: g.transparent === !1 && g.blending === Li && g.alphaToCoverage === !1,
        alphaMap: it,
        alphaTest: rt,
        alphaHash: bt,
        combine: g.combine,
        mapUv: wt && f(g.map.channel),
        aoMapUv: ve && f(g.aoMap.channel),
        lightMapUv: he && f(g.lightMap.channel),
        bumpMapUv: Le && f(g.bumpMap.channel),
        normalMapUv: re && f(g.normalMap.channel),
        displacementMapUv: on && f(g.displacementMap.channel),
        emissiveMapUv: pe && f(g.emissiveMap.channel),
        metalnessMapUv: ke && f(g.metalnessMap.channel),
        roughnessMapUv: Ve && f(g.roughnessMap.channel),
        anisotropyMapUv: Pt && f(g.anisotropyMap.channel),
        clearcoatMapUv: A && f(g.clearcoatMap.channel),
        clearcoatNormalMapUv: x && f(g.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: B && f(g.clearcoatRoughnessMap.channel),
        diffuseRoughnessMapUv: tt && f(g.diffuseRoughnessMap.channel),
        iridescenceMapUv: K && f(g.iridescenceMap.channel),
        iridescenceThicknessMapUv: st && f(g.iridescenceThicknessMap.channel),
        sheenColorMapUv: ct && f(g.sheenColorMap.channel),
        sheenRoughnessMapUv: Y && f(g.sheenRoughnessMap.channel),
        specularMapUv: Z && f(g.specularMap.channel),
        specularColorMapUv: at && f(g.specularColorMap.channel),
        specularIntensityMapUv: C && f(g.specularIntensityMap.channel),
        transmissionMapUv: $ && f(g.transmissionMap.channel),
        thicknessMapUv: W && f(g.thicknessMap.channel),
        alphaMapUv: it && f(g.alphaMap.channel),
        vertexTangents: !!I.attributes.tangent && (re || He),
        vertexNormals: !!I.attributes.normal,
        vertexColors: g.vertexColors,
        vertexAlphas: g.vertexColors === !0 && !!I.attributes.color && I.attributes.color.itemSize === 4,
        pointsUvs: D.isPoints === !0 && !!I.attributes.uv && (wt || it),
        fog: !!k,
        useFog: g.fog === !0,
        fogExp2: !!k && k.isFogExp2,
        flatShading:
          g.wireframe === !1 &&
          (g.flatShading === !0 ||
            (I.attributes.normal === void 0 &&
              re === !1 &&
              (g.isMeshLambertMaterial || g.isMeshPhongMaterial || g.isMeshStandardMaterial || g.isMeshPhysicalMaterial))),
        sizeAttenuation: g.sizeAttenuation === !0,
        logarithmicDepthBuffer: p,
        reversedDepthBuffer: mt,
        skinning: D.isSkinnedMesh === !0,
        hasPositionAttribute: I.attributes.position !== void 0,
        morphTargets: I.morphAttributes.position !== void 0,
        morphNormals: I.morphAttributes.normal !== void 0,
        morphColors: I.morphAttributes.color !== void 0,
        morphTargetsCount: j,
        morphTextureStride: Mt,
        numSunLights: M.sun.length,
        numDirLights: M.directional.length,
        numPointLights: M.point.length,
        numSpotLights: M.spot.length,
        numSpotLightMaps: M.spotLightMap.length,
        numRectAreaLights: M.rectArea.length,
        numHemiLights: M.hemi.length,
        numSunLightShadows: M.sunShadowMap.length,
        numDirLightShadows: M.directionalShadowMap.length,
        numPointLightShadows: M.pointShadowMap.length,
        numSpotLightShadows: M.spotShadowMap.length,
        numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps,
        numLightProbes: M.numLightProbes,
        numLightProbeGrids: U.filter((ft) => ft.texture !== null).length,
        numClippingPlanes: r.numPlanes,
        numClipIntersection: r.numIntersection,
        dithering: g.dithering,
        shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
        shadowMapType: i.shadowMap.type,
        toneMapping: nt,
        decodeVideoTexture: wt && g.map.isVideoTexture === !0 && Ht.getTransfer(g.map.colorSpace) === Yt,
        decodeVideoTextureEmissive: pe && g.emissiveMap.isVideoTexture === !0 && Ht.getTransfer(g.emissiveMap.colorSpace) === Yt,
        premultipliedAlpha: g.premultipliedAlpha,
        doubleSided: g.side === sn,
        flipSided: g.side === Ce,
        useDepthPacking: g.depthPacking >= 0,
        depthPacking: g.depthPacking || 0,
        index0AttributeName: g.index0AttributeName,
        extensionClipCullDistance: Ot && g.extensions.clipCullDistance === !0 && e.has('WEBGL_clip_cull_distance'),
        extensionMultiDraw: ((Ot && g.extensions.multiDraw === !0) || oe) && e.has('WEBGL_multi_draw'),
        rendererExtensionParallelShaderCompile: e.has('KHR_parallel_shader_compile'),
        customProgramCacheKey: g.customProgramCacheKey(),
      };
    return ((Ft.vertexUv1s = c.has(1)), (Ft.vertexUv2s = c.has(2)), (Ft.vertexUv3s = c.has(3)), c.clear(), Ft);
  }
  function b(g) {
    let M = [];
    if (
      (g.shaderID ? M.push(g.shaderID) : (M.push(g.customVertexShaderID), M.push(g.customFragmentShaderID)), g.defines !== void 0)
    )
      for (let P in g.defines) (M.push(P), M.push(g.defines[P]));
    return (
      g.isRawShaderMaterial === !1 && (m(M, g), d(M, g), M.push(i.outputColorSpace)),
      M.push(g.customProgramCacheKey),
      M.join()
    );
  }
  function m(g, M) {
    (g.push(M.precision),
      g.push(M.outputColorSpace),
      g.push(M.envMapMode),
      g.push(M.envMapPMREM),
      g.push(M.envMapMaxLod),
      g.push(M.envMapSize),
      g.push(M.mapUv),
      g.push(M.alphaMapUv),
      g.push(M.lightMapUv),
      g.push(M.aoMapUv),
      g.push(M.bumpMapUv),
      g.push(M.normalMapUv),
      g.push(M.displacementMapUv),
      g.push(M.emissiveMapUv),
      g.push(M.metalnessMapUv),
      g.push(M.roughnessMapUv),
      g.push(M.anisotropyMapUv),
      g.push(M.clearcoatMapUv),
      g.push(M.clearcoatNormalMapUv),
      g.push(M.clearcoatRoughnessMapUv),
      g.push(M.diffuseRoughnessMapUv),
      g.push(M.iridescenceMapUv),
      g.push(M.iridescenceThicknessMapUv),
      g.push(M.sheenColorMapUv),
      g.push(M.sheenRoughnessMapUv),
      g.push(M.specularMapUv),
      g.push(M.specularColorMapUv),
      g.push(M.specularIntensityMapUv),
      g.push(M.transmissionMapUv),
      g.push(M.thicknessMapUv),
      g.push(M.combine),
      g.push(M.fogExp2),
      g.push(M.sizeAttenuation),
      g.push(M.morphTargetsCount),
      g.push(M.numSunLights),
      g.push(M.numDirLights),
      g.push(M.numPointLights),
      g.push(M.numSpotLights),
      g.push(M.numSpotLightMaps),
      g.push(M.numHemiLights),
      g.push(M.numRectAreaLights),
      g.push(M.numSunLightShadows),
      g.push(M.numDirLightShadows),
      g.push(M.numPointLightShadows),
      g.push(M.numSpotLightShadows),
      g.push(M.numSpotLightShadowsWithMaps),
      g.push(M.numLightProbes),
      g.push(M.numLightProbeGrids),
      g.push(M.shadowMapType),
      g.push(M.toneMapping),
      g.push(M.numClippingPlanes),
      g.push(M.numClipIntersection),
      g.push(M.depthPacking));
  }
  function d(g, M) {
    (a.disableAll(),
      M.instancing && a.enable(0),
      M.instancingColor && a.enable(1),
      M.instancingMorph && a.enable(2),
      M.matcap && a.enable(3),
      M.envMap && a.enable(4),
      M.normalMapObjectSpace && a.enable(5),
      M.normalMapTangentSpace && a.enable(6),
      M.clearcoat && a.enable(7),
      M.iridescence && a.enable(8),
      M.alphaTest && a.enable(9),
      M.vertexColors && a.enable(10),
      M.vertexAlphas && a.enable(11),
      M.vertexUv1s && a.enable(12),
      M.vertexUv2s && a.enable(13),
      M.vertexUv3s && a.enable(14),
      M.vertexTangents && a.enable(15),
      M.anisotropy && a.enable(16),
      M.alphaHash && a.enable(17),
      M.batching && a.enable(18),
      M.dispersion && a.enable(19),
      M.retroreflection && a.enable(24),
      M.diffuseRoughness && a.enable(25),
      M.batchingColor && a.enable(20),
      M.gradientMap && a.enable(21),
      M.packedNormalMap && a.enable(22),
      M.vertexNormals && a.enable(23),
      g.push(a.mask),
      a.disableAll(),
      M.fog && a.enable(0),
      M.useFog && a.enable(1),
      M.flatShading && a.enable(2),
      M.logarithmicDepthBuffer && a.enable(3),
      M.reversedDepthBuffer && a.enable(4),
      M.skinning && a.enable(5),
      M.morphTargets && a.enable(6),
      M.morphNormals && a.enable(7),
      M.morphColors && a.enable(8),
      M.premultipliedAlpha && a.enable(9),
      M.shadowMapEnabled && a.enable(10),
      M.doubleSided && a.enable(11),
      M.flipSided && a.enable(12),
      M.useDepthPacking && a.enable(13),
      M.dithering && a.enable(14),
      M.transmission && a.enable(15),
      M.sheen && a.enable(16),
      M.opaque && a.enable(17),
      M.pointsUvs && a.enable(18),
      M.decodeVideoTexture && a.enable(19),
      M.decodeVideoTextureEmissive && a.enable(20),
      M.alphaToCoverage && a.enable(21),
      M.numLightProbeGrids > 0 && a.enable(22),
      M.hasPositionAttribute && a.enable(23),
      g.push(a.mask));
  }
  function v(g) {
    let M = h[g.type],
      P;
    if (M) {
      let R = gn[M];
      P = Go.clone(R.uniforms);
    } else P = g.uniforms;
    return P;
  }
  function E(g, M) {
    let P = u.get(M);
    return (P !== void 0 ? ++P.usedTimes : ((P = new om(i, M, g, s)), l.push(P), u.set(M, P)), P);
  }
  function S(g) {
    if (--g.usedTimes === 0) {
      let M = l.indexOf(g);
      ((l[M] = l[l.length - 1]), l.pop(), u.delete(g.cacheKey), g.destroy());
    }
  }
  function w(g) {
    o.remove(g);
  }
  function T() {
    o.dispose();
  }
  return {
    getParameters: _,
    getProgramCacheKey: b,
    getUniforms: v,
    acquireProgram: E,
    releaseProgram: S,
    releaseShaderCache: w,
    programs: l,
    dispose: T,
  };
}
function um() {
  let i = new WeakMap();
  function t(a) {
    return i.has(a);
  }
  function e(a) {
    let o = i.get(a);
    return (o === void 0 && ((o = {}), i.set(a, o)), o);
  }
  function n(a) {
    i.delete(a);
  }
  function s(a, o, c) {
    i.get(a)[o] = c;
  }
  function r() {
    i = new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function dm(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
      ? i.renderOrder - t.renderOrder
      : i.material.id !== t.material.id
        ? i.material.id - t.material.id
        : i.materialVariant !== t.materialVariant
          ? i.materialVariant - t.materialVariant
          : i.z !== t.z
            ? i.z - t.z
            : i.id - t.id;
}
function Wc(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
      ? i.renderOrder - t.renderOrder
      : i.z !== t.z
        ? t.z - i.z
        : i.id - t.id;
}
function Xc() {
  let i = [],
    t = 0,
    e = [],
    n = [],
    s = [];
  function r() {
    ((t = 0), (e.length = 0), (n.length = 0), (s.length = 0));
  }
  function a(h) {
    let f = 0;
    return (h.isInstancedMesh && (f += 2), h.isSkinnedMesh && (f += 1), f);
  }
  function o(h, f, _, b, m, d) {
    let v = i[t];
    return (
      v === void 0
        ? ((v = {
            id: h.id,
            object: h,
            geometry: f,
            material: _,
            materialVariant: a(h),
            groupOrder: b,
            renderOrder: h.renderOrder,
            z: m,
            group: d,
          }),
          (i[t] = v))
        : ((v.id = h.id),
          (v.object = h),
          (v.geometry = f),
          (v.material = _),
          (v.materialVariant = a(h)),
          (v.groupOrder = b),
          (v.renderOrder = h.renderOrder),
          (v.z = m),
          (v.group = d)),
      t++,
      v
    );
  }
  function c(h, f, _, b, m, d, v) {
    v.reversedDepth === !0 && (m = -m);
    let E = o(h, f, _, b, m, d);
    _.transmission > 0 ? n.push(E) : _.transparent === !0 ? s.push(E) : e.push(E);
  }
  function l(h, f, _, b, m, d) {
    let v = o(h, f, _, b, m, d);
    _.transmission > 0 ? n.unshift(v) : _.transparent === !0 ? s.unshift(v) : e.unshift(v);
  }
  function u(h, f) {
    (e.length > 1 && e.sort(h || dm), n.length > 1 && n.sort(f || Wc), s.length > 1 && s.sort(f || Wc));
  }
  function p() {
    for (let h = t, f = i.length; h < f; h++) {
      let _ = i[h];
      if (_.id === null) break;
      ((_.id = null), (_.object = null), (_.geometry = null), (_.material = null), (_.group = null));
    }
  }
  return { opaque: e, transmissive: n, transparent: s, init: r, push: c, unshift: l, finish: p, sort: u };
}
function fm() {
  let i = new WeakMap();
  function t(n, s) {
    let r = i.get(n),
      a;
    return (r === void 0 ? ((a = new Xc()), i.set(n, [a])) : s >= r.length ? ((a = new Xc()), r.push(a)) : (a = r[s]), a);
  }
  function e() {
    i = new WeakMap();
  }
  return { get: t, dispose: e };
}
function pm() {
  let i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case 'SunLight':
        case 'DirectionalLight':
          e = { direction: new F(), color: new zt() };
          break;
        case 'SpotLight':
          e = { position: new F(), direction: new F(), color: new zt(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
          break;
        case 'PointLight':
          e = { position: new F(), color: new zt(), distance: 0, decay: 0 };
          break;
        case 'HemisphereLight':
          e = { direction: new F(), skyColor: new zt(), groundColor: new zt() };
          break;
        case 'RectAreaLight':
          e = { color: new zt(), position: new F(), halfWidth: new F(), halfHeight: new F() };
          break;
      }
      return ((i[t.id] = e), e);
    },
  };
}
function mm() {
  let i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case 'SunLight':
        case 'DirectionalLight':
          e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Lt() };
          break;
        case 'SpotLight':
          e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Lt() };
          break;
        case 'PointLight':
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Lt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((i[t.id] = e), e);
    },
  };
}
var gm = 0;
function _m(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function xm(i) {
  let t = new pm(),
    e = mm(),
    n = {
      version: 0,
      hash: {
        sunLength: -1,
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numSunShadows: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      sun: [],
      sunShadow: [],
      sunShadowMap: [],
      sunShadowMatrix: [],
      sunShadowCascade: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let l = 0; l < 9; l++) n.probe.push(new F());
  let s = new F(),
    r = new Kt(),
    a = new Kt();
  function o(l) {
    let u = 0,
      p = 0,
      h = 0;
    for (let U = 0; U < 9; U++) n.probe[U].set(0, 0, 0);
    let f = 0,
      _ = 0,
      b = 0,
      m = 0,
      d = 0,
      v = 0,
      E = 0,
      S = 0,
      w = 0,
      T = 0,
      g = 0,
      M = 0,
      P = 0,
      R = 0;
    l.sort(_m);
    for (let U = 0, k = l.length; U < k; U++) {
      let I = l[U],
        H = I.color,
        q = I.intensity,
        V = I.distance,
        et = null;
      if (
        (I.shadow &&
          I.shadow.map &&
          (I.shadow.map.texture.format === Wn
            ? (et = I.shadow.map.texture)
            : (et = I.shadow.map.depthTexture || I.shadow.map.texture)),
        I.isAmbientLight)
      )
        ((u += H.r * q), (p += H.g * q), (h += H.b * q));
      else if (I.isLightProbe) {
        for (let X = 0; X < 9; X++) n.probe[X].addScaledVector(I.sh.coefficients[X], q);
        R++;
      } else if (I.isSunLight) {
        let X = t.get(I);
        if ((X.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow)) {
          let Q = I.shadow,
            j = e.get(I);
          ((j.shadowIntensity = Q.intensity),
            (j.shadowBias = Q.bias),
            (j.shadowNormalBias = Q.normalBias),
            (j.shadowRadius = Q.radius),
            j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),
            (n.sunShadow[_] = j),
            (n.sunShadowMap[_] = et));
          let Mt = Q.getViewportCount();
          for (let Dt = 0; Dt < Mt; Dt++)
            ((n.sunShadowMatrix[b + Dt] = Q.getMatrix(Dt)), (n.sunShadowCascade[b + Dt] = Q._cascadeData[Dt]));
          ((b += Mt), _++);
        }
        ((n.sun[f] = X), f++);
      } else if (I.isDirectionalLight) {
        let X = t.get(I);
        if ((X.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow)) {
          let Q = I.shadow,
            j = e.get(I);
          ((j.shadowIntensity = Q.intensity),
            (j.shadowBias = Q.bias),
            (j.shadowNormalBias = Q.normalBias),
            (j.shadowRadius = Q.radius),
            (j.shadowMapSize = Q.mapSize),
            (n.directionalShadow[m] = j),
            (n.directionalShadowMap[m] = et),
            (n.directionalShadowMatrix[m] = I.shadow.matrix),
            w++);
        }
        ((n.directional[m] = X), m++);
      } else if (I.isSpotLight) {
        let X = t.get(I);
        (X.position.setFromMatrixPosition(I.matrixWorld),
          X.color.copy(H).multiplyScalar(q),
          (X.distance = V),
          (X.coneCos = Math.cos(I.angle)),
          (X.penumbraCos = Math.cos(I.angle * (1 - I.penumbra))),
          (X.decay = I.decay),
          (n.spot[v] = X));
        let Q = I.shadow;
        if (
          (I.map && ((n.spotLightMap[M] = I.map), M++, Q.updateMatrices(I), I.castShadow && P++),
          (n.spotLightMatrix[v] = Q.matrix),
          I.castShadow)
        ) {
          let j = e.get(I);
          ((j.shadowIntensity = Q.intensity),
            (j.shadowBias = Q.bias),
            (j.shadowNormalBias = Q.normalBias),
            (j.shadowRadius = Q.radius),
            (j.shadowMapSize = Q.mapSize),
            (n.spotShadow[v] = j),
            (n.spotShadowMap[v] = et),
            g++);
        }
        v++;
      } else if (I.isRectAreaLight) {
        let X = t.get(I);
        (X.color.copy(H).multiplyScalar(q),
          X.halfWidth.set(I.width * 0.5, 0, 0),
          X.halfHeight.set(0, I.height * 0.5, 0),
          (n.rectArea[E] = X),
          E++);
      } else if (I.isPointLight) {
        let X = t.get(I);
        if ((X.color.copy(I.color).multiplyScalar(I.intensity), (X.distance = I.distance), (X.decay = I.decay), I.castShadow)) {
          let Q = I.shadow,
            j = e.get(I);
          ((j.shadowIntensity = Q.intensity),
            (j.shadowBias = Q.bias),
            (j.shadowNormalBias = Q.normalBias),
            (j.shadowRadius = Q.radius),
            (j.shadowMapSize = Q.mapSize),
            (j.shadowCameraNear = Q.camera.near),
            (j.shadowCameraFar = Q.camera.far),
            (n.pointShadow[d] = j),
            (n.pointShadowMap[d] = et),
            (n.pointShadowMatrix[d] = I.shadow.matrix),
            T++);
        }
        ((n.point[d] = X), d++);
      } else if (I.isHemisphereLight) {
        let X = t.get(I);
        (X.skyColor.copy(I.color).multiplyScalar(q), X.groundColor.copy(I.groundColor).multiplyScalar(q), (n.hemi[S] = X), S++);
      }
    }
    (E > 0 &&
      (i.has('OES_texture_float_linear') === !0
        ? ((n.rectAreaLTC1 = dt.LTC_FLOAT_1), (n.rectAreaLTC2 = dt.LTC_FLOAT_2))
        : ((n.rectAreaLTC1 = dt.LTC_HALF_1), (n.rectAreaLTC2 = dt.LTC_HALF_2))),
      (n.ambient[0] = u),
      (n.ambient[1] = p),
      (n.ambient[2] = h));
    let D = n.hash;
    (D.sunLength !== f ||
      D.directionalLength !== m ||
      D.pointLength !== d ||
      D.spotLength !== v ||
      D.rectAreaLength !== E ||
      D.hemiLength !== S ||
      D.numSunShadows !== _ ||
      D.numDirectionalShadows !== w ||
      D.numPointShadows !== T ||
      D.numSpotShadows !== g ||
      D.numSpotMaps !== M ||
      D.numLightProbes !== R) &&
      ((n.sun.length = f),
      (n.directional.length = m),
      (n.spot.length = v),
      (n.rectArea.length = E),
      (n.point.length = d),
      (n.hemi.length = S),
      (n.sunShadow.length = _),
      (n.sunShadowMap.length = _),
      (n.sunShadowMatrix.length = b),
      (n.sunShadowCascade.length = b),
      (n.directionalShadow.length = w),
      (n.directionalShadowMap.length = w),
      (n.directionalShadowMatrix.length = w),
      (n.pointShadow.length = T),
      (n.pointShadowMap.length = T),
      (n.pointShadowMatrix.length = T),
      (n.spotShadow.length = g),
      (n.spotShadowMap.length = g),
      (n.spotLightMatrix.length = g + M - P),
      (n.spotLightMap.length = M),
      (n.numSpotLightShadowsWithMaps = P),
      (n.numLightProbes = R),
      (D.sunLength = f),
      (D.directionalLength = m),
      (D.pointLength = d),
      (D.spotLength = v),
      (D.rectAreaLength = E),
      (D.hemiLength = S),
      (D.numSunShadows = _),
      (D.numDirectionalShadows = w),
      (D.numPointShadows = T),
      (D.numSpotShadows = g),
      (D.numSpotMaps = M),
      (D.numLightProbes = R),
      (n.version = gm++));
  }
  function c(l, u) {
    let p = 0,
      h = 0,
      f = 0,
      _ = 0,
      b = 0,
      m = 0,
      d = u.matrixWorldInverse;
    for (let v = 0, E = l.length; v < E; v++) {
      let S = l[v];
      if (S.isSunLight) {
        let w = n.sun[p];
        (w.direction.setFromMatrixPosition(S.matrixWorld), w.direction.transformDirection(d), p++);
      } else if (S.isDirectionalLight) {
        let w = n.directional[h];
        (w.direction.setFromMatrixPosition(S.matrixWorld),
          s.setFromMatrixPosition(S.target.matrixWorld),
          w.direction.sub(s),
          w.direction.transformDirection(d),
          h++);
      } else if (S.isSpotLight) {
        let w = n.spot[_];
        (w.position.setFromMatrixPosition(S.matrixWorld),
          w.position.applyMatrix4(d),
          w.direction.setFromMatrixPosition(S.matrixWorld),
          s.setFromMatrixPosition(S.target.matrixWorld),
          w.direction.sub(s),
          w.direction.transformDirection(d),
          _++);
      } else if (S.isRectAreaLight) {
        let w = n.rectArea[b];
        (w.position.setFromMatrixPosition(S.matrixWorld),
          w.position.applyMatrix4(d),
          a.identity(),
          r.copy(S.matrixWorld),
          r.premultiply(d),
          a.extractRotation(r),
          w.halfWidth.set(S.width * 0.5, 0, 0),
          w.halfHeight.set(0, S.height * 0.5, 0),
          w.halfWidth.applyMatrix4(a),
          w.halfHeight.applyMatrix4(a),
          b++);
      } else if (S.isPointLight) {
        let w = n.point[f];
        (w.position.setFromMatrixPosition(S.matrixWorld), w.position.applyMatrix4(d), f++);
      } else if (S.isHemisphereLight) {
        let w = n.hemi[m];
        (w.direction.setFromMatrixPosition(S.matrixWorld), w.direction.transformDirection(d), m++);
      }
    }
  }
  return { setup: o, setupView: c, state: n };
}
function qc(i) {
  let t = new xm(i),
    e = [],
    n = [],
    s = [];
  function r(p) {
    ((u.camera = p), (e.length = 0), (n.length = 0), (s.length = 0));
  }
  function a(p) {
    p.isLightProbeGrid ? s.push(p) : e.push(p);
  }
  function o(p) {
    n.push(p);
  }
  function c() {
    (t.setup(e), s.sort((p, h) => p.priority - h.priority || p.id - h.id));
  }
  function l(p) {
    t.setupView(e, p);
  }
  let u = {
    lightsArray: e,
    shadowsArray: n,
    lightProbeGridArray: s,
    camera: null,
    lights: t,
    transmissionRenderTarget: {},
    textureUnits: 0,
  };
  return { init: r, state: u, setupLights: c, setupLightsView: l, pushLight: a, pushShadow: o };
}
function vm(i) {
  let t = new WeakMap();
  function e(s, r = 0) {
    let a = t.get(s),
      o;
    return (a === void 0 ? ((o = new qc(i)), t.set(s, [o])) : r >= a.length ? ((o = new qc(i)), a.push(o)) : (o = a[r]), o);
  }
  function n() {
    t = new WeakMap();
  }
  return { get: e, dispose: n };
}
var ym = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  Mm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,
  Sm = [new F(1, 0, 0), new F(-1, 0, 0), new F(0, 1, 0), new F(0, -1, 0), new F(0, 0, 1), new F(0, 0, -1)],
  bm = [new F(0, -1, 0), new F(0, -1, 0), new F(0, 0, 1), new F(0, 0, -1), new F(0, -1, 0), new F(0, -1, 0)],
  Yc = new Kt(),
  xs = new F(),
  Xo = new F();
function Tm(i, t, e) {
  let n = new zn(),
    s = new Lt(),
    r = new Lt(),
    a = new se(),
    o = new Tr(),
    c = new Ar(),
    l = {},
    u = e.maxTextureSize,
    p = { [Hn]: Ce, [Ce]: Hn, [sn]: sn },
    h = new nn({
      defines: { VSM_SAMPLES: 8 },
      uniforms: { shadow_pass: { value: null }, resolution: { value: new Lt() }, radius: { value: 4 } },
      vertexShader: ym,
      fragmentShader: Mm,
    }),
    f = h.clone();
  f.defines.HORIZONTAL_PASS = 1;
  let _ = new Re();
  _.setAttribute('position', new Ye(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let b = new ze(_, h),
    m = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = Ii));
  let d = this.type;
  this.render = function (T, g, M) {
    if (m.enabled === !1 || (m.autoUpdate === !1 && m.needsUpdate === !1) || T.length === 0) return;
    this.type === Vl && (Rt('WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.'), (this.type = Ii));
    let P = i.getRenderTarget(),
      R = i.getActiveCubeFace(),
      D = i.getActiveMipmapLevel(),
      U = i.state;
    (U.setBlending(jn),
      U.buffers.depth.getReversed() === !0 ? U.buffers.color.setClear(0, 0, 0, 0) : U.buffers.color.setClear(1, 1, 1, 1),
      U.buffers.depth.setTest(!0),
      U.setScissorTest(!1));
    let k = d !== this.type;
    k &&
      g.traverse(function (I) {
        I.material &&
          (Array.isArray(I.material) ? I.material.forEach((H) => (H.needsUpdate = !0)) : (I.material.needsUpdate = !0));
      });
    for (let I = 0, H = T.length; I < H; I++) {
      let q = T[I],
        V = q.shadow;
      if (V === void 0) {
        Rt('WebGLShadowMap:', q, 'has no shadow.');
        continue;
      }
      if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
      s.copy(V.mapSize);
      let et = V.getFrameExtents();
      (s.multiply(et),
        r.copy(V.mapSize),
        (s.x > u || s.y > u) &&
          (s.x > u && ((r.x = Math.floor(u / et.x)), (s.x = r.x * et.x), (V.mapSize.x = r.x)),
          s.y > u && ((r.y = Math.floor(u / et.y)), (s.y = r.y * et.y), (V.mapSize.y = r.y))));
      let X = i.state.buffers.depth.getReversed();
      if (((V.camera._reversedDepth = X), V.map === null || k === !0)) {
        if (
          (V.map !== null &&
            (V.map.depthTexture !== null && (V.map.depthTexture.dispose(), (V.map.depthTexture = null)), V.map.dispose()),
          this.type === Pi)
        ) {
          if (q.isPointLight) {
            Rt('WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.');
            continue;
          }
          ((V.map = new Be(s.x, s.y, { format: Wn, type: an, minFilter: Ee, magFilter: Ee, generateMipmaps: !1 })),
            (V.map.texture.name = q.name + '.shadowMap'),
            (V.map.depthTexture = new wn(s.x, s.y, Ze)),
            (V.map.depthTexture.name = q.name + '.shadowMapDepth'),
            (V.map.depthTexture.format = Tn),
            (V.map.depthTexture.compareFunction = null),
            (V.map.depthTexture.minFilter = xe),
            (V.map.depthTexture.magFilter = xe));
        } else
          (q.isPointLight
            ? ((V.map = new ys(s.x)), (V.map.depthTexture = new is(s.x, rn)))
            : ((V.map = new Be(s.x, s.y)), (V.map.depthTexture = new wn(s.x, s.y, rn))),
            (V.map.depthTexture.name = q.name + '.shadowMap'),
            (V.map.depthTexture.format = Tn),
            this.type === Ii
              ? ((V.map.depthTexture.compareFunction = X ? No : Do),
                (V.map.depthTexture.minFilter = Ee),
                (V.map.depthTexture.magFilter = Ee))
              : ((V.map.depthTexture.compareFunction = null),
                (V.map.depthTexture.minFilter = xe),
                (V.map.depthTexture.magFilter = xe)));
        V.camera.updateProjectionMatrix();
      }
      V.map.isWebGLCubeRenderTarget !== !0 && (V.map.width !== s.x || V.map.height !== s.y) && V.map.setSize(s.x, s.y);
      let Q = V.map.isWebGLCubeRenderTarget ? 6 : V.getViewportCount();
      q.isPointLight !== !0 && V.updateMatrices(q, M);
      let j = (V.camera.layers.mask & 4294967294) !== 0 ? V.camera.layers : M.layers;
      for (let Mt = 0; Mt < Q; Mt++) {
        let Dt = V.getCamera(Mt);
        if (q.isPointLight) {
          let J = V.camera,
            pt = V.matrix,
            xt = q.distance || J.far;
          (xt !== J.far && ((J.far = xt), J.updateProjectionMatrix()),
            xs.setFromMatrixPosition(q.matrixWorld),
            J.position.copy(xs),
            Xo.copy(J.position),
            Xo.add(Sm[Mt]),
            J.up.copy(bm[Mt]),
            J.lookAt(Xo),
            J.updateMatrixWorld(),
            pt.makeTranslation(-xs.x, -xs.y, -xs.z),
            Yc.multiplyMatrices(J.projectionMatrix, J.matrixWorldInverse),
            V._frustum.setFromProjectionMatrix(Yc, J.coordinateSystem, J.reversedDepth));
        }
        if (V.map.isWebGLCubeRenderTarget) (i.setRenderTarget(V.map, Mt), i.clear());
        else {
          Mt === 0 && (i.setRenderTarget(V.map), i.clear());
          let J = V.getViewport(Mt);
          (a.set(r.x * J.x, r.y * J.y, r.x * J.z, r.y * J.w), U.viewport(a));
        }
        ((n = V.getFrustum(Mt)), S(g, M, Dt, q, j, this.type));
      }
      (V.isPointLightShadow !== !0 && this.type === Pi && v(V, M), (V.needsUpdate = !1));
    }
    ((d = this.type), (m.needsUpdate = !1), i.setRenderTarget(P, R, D));
  };
  function v(T, g) {
    let M = t.update(b);
    (h.defines.VSM_SAMPLES !== T.blurSamples &&
      ((h.defines.VSM_SAMPLES = T.blurSamples),
      (f.defines.VSM_SAMPLES = T.blurSamples),
      (h.needsUpdate = !0),
      (f.needsUpdate = !0)),
      T.mapPass === null
        ? (T.mapPass = new Be(s.x, s.y, { format: Wn, type: an }))
        : (T.mapPass.width !== T.map.width || T.mapPass.height !== T.map.height) && T.mapPass.setSize(T.map.width, T.map.height),
      (h.uniforms.shadow_pass.value = T.map.depthTexture),
      h.uniforms.resolution.value.set(T.map.width, T.map.height),
      (h.uniforms.radius.value = T.radius),
      i.setRenderTarget(T.mapPass),
      i.clear(),
      i.renderBufferDirect(g, null, M, h, b, null),
      (f.uniforms.shadow_pass.value = T.mapPass.texture),
      f.uniforms.resolution.value.set(T.map.width, T.map.height),
      (f.uniforms.radius.value = T.radius),
      i.setRenderTarget(T.map),
      i.clear(),
      i.renderBufferDirect(g, null, M, f, b, null));
  }
  function E(T, g, M, P) {
    let R = null,
      D = M.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
    if (D !== void 0) R = D;
    else if (
      ((R = M.isPointLight === !0 ? c : o),
      (i.localClippingEnabled && g.clipShadows === !0 && Array.isArray(g.clippingPlanes) && g.clippingPlanes.length !== 0) ||
        (g.displacementMap && g.displacementScale !== 0) ||
        (g.alphaMap && g.alphaTest > 0) ||
        (g.map && g.alphaTest > 0) ||
        g.alphaToCoverage === !0)
    ) {
      let U = R.uuid,
        k = g.uuid,
        I = l[U];
      I === void 0 && ((I = {}), (l[U] = I));
      let H = I[k];
      (H === void 0 && ((H = R.clone()), (I[k] = H), g.addEventListener('dispose', w)), (R = H));
    }
    if (
      ((R.visible = g.visible),
      (R.wireframe = g.wireframe),
      P === Pi
        ? (R.side = g.shadowSide !== null ? g.shadowSide : g.side)
        : (R.side = g.shadowSide !== null ? g.shadowSide : p[g.side]),
      (R.alphaMap = g.alphaMap),
      (R.alphaTest = g.alphaToCoverage === !0 ? 0.5 : g.alphaTest),
      (R.map = g.map),
      (R.clipShadows = g.clipShadows),
      (R.clippingPlanes = g.clippingPlanes),
      (R.clipIntersection = g.clipIntersection),
      (R.displacementMap = g.displacementMap),
      (R.displacementScale = g.displacementScale),
      (R.displacementBias = g.displacementBias),
      (R.wireframeLinewidth = g.wireframeLinewidth),
      (R.linewidth = g.linewidth),
      M.isPointLight === !0 && R.isMeshDistanceMaterial === !0)
    ) {
      let U = i.properties.get(R);
      U.light = M;
    }
    return R;
  }
  function S(T, g, M, P, R, D) {
    if (T.visible === !1) return;
    if (
      T.layers.test(R) &&
      (T.isMesh || T.isLine || T.isPoints) &&
      (T.castShadow || (T.receiveShadow && D === Pi)) &&
      (!T.frustumCulled || T.intersectsFrustum(n))
    ) {
      T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse, T.matrixWorld);
      let I = t.update(T),
        H = T.material;
      if (Array.isArray(H)) {
        let q = I.groups;
        for (let V = 0, et = q.length; V < et; V++) {
          let X = q[V],
            Q = H[X.materialIndex];
          if (Q && Q.visible) {
            let j = E(T, Q, P, D);
            (T.onBeforeShadow(i, T, g, M, I, j, X),
              i.renderBufferDirect(M, null, I, j, T, X),
              T.onAfterShadow(i, T, g, M, I, j, X));
          }
        }
      } else if (H.visible) {
        let q = E(T, H, P, D);
        (T.onBeforeShadow(i, T, g, M, I, q, null),
          i.renderBufferDirect(M, null, I, q, T, null),
          T.onAfterShadow(i, T, g, M, I, q, null));
      }
    }
    let k = T.children;
    for (let I = 0, H = k.length; I < H; I++) S(k[I], g, M, P, R, D);
  }
  function w(T) {
    T.target.removeEventListener('dispose', w);
    for (let M in l) {
      let P = l[M],
        R = T.target.uuid;
      R in P && (P[R].dispose(), delete P[R]);
    }
  }
}
function Am(i, t) {
  function e() {
    let C = !1,
      $ = new se(),
      W = null,
      ot = new se(0, 0, 0, 0);
    return {
      setMask: function (it) {
        W !== it && !C && (i.colorMask(it, it, it, it), (W = it));
      },
      setLocked: function (it) {
        C = it;
      },
      setClear: function (it, rt, bt, Ot, nt) {
        (nt === !0 && ((it *= Ot), (rt *= Ot), (bt *= Ot)),
          $.set(it, rt, bt, Ot),
          ot.equals($) === !1 && (i.clearColor(it, rt, bt, Ot), ot.copy($)));
      },
      reset: function () {
        ((C = !1), (W = null), ot.set(-1, 0, 0, 0));
      },
    };
  }
  function n() {
    let C = !1,
      $ = !1,
      W = null,
      ot = null,
      it = null;
    return {
      setReversed: function (rt) {
        if ($ !== rt) {
          let bt = t.get('EXT_clip_control');
          (rt
            ? bt.clipControlEXT(bt.LOWER_LEFT_EXT, bt.ZERO_TO_ONE_EXT)
            : bt.clipControlEXT(bt.LOWER_LEFT_EXT, bt.NEGATIVE_ONE_TO_ONE_EXT),
            ($ = rt));
          let Ot = it;
          ((it = null), this.setClear(Ot));
        }
      },
      getReversed: function () {
        return $;
      },
      setTest: function (rt) {
        rt ? mt(i.DEPTH_TEST) : Ut(i.DEPTH_TEST);
      },
      setMask: function (rt) {
        W !== rt && !C && (i.depthMask(rt), (W = rt));
      },
      setFunc: function (rt) {
        if (($ && (rt = Sc[rt]), ot !== rt)) {
          switch (rt) {
            case $s:
              i.depthFunc(i.NEVER);
              break;
            case Ks:
              i.depthFunc(i.ALWAYS);
              break;
            case Qs:
              i.depthFunc(i.LESS);
              break;
            case yi:
              i.depthFunc(i.LEQUAL);
              break;
            case js:
              i.depthFunc(i.EQUAL);
              break;
            case tr:
              i.depthFunc(i.GEQUAL);
              break;
            case er:
              i.depthFunc(i.GREATER);
              break;
            case nr:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          ot = rt;
        }
      },
      setLocked: function (rt) {
        C = rt;
      },
      setClear: function (rt) {
        it !== rt && ((it = rt), $ && (rt = 1 - rt), i.clearDepth(rt));
      },
      reset: function () {
        ((C = !1), (W = null), (ot = null), (it = null), ($ = !1));
      },
    };
  }
  function s() {
    let C = !1,
      $ = null,
      W = null,
      ot = null,
      it = null,
      rt = null,
      bt = null,
      Ot = null,
      nt = null;
    return {
      setTest: function (Tt) {
        C || (Tt ? mt(i.STENCIL_TEST) : Ut(i.STENCIL_TEST));
      },
      setMask: function (Tt) {
        $ !== Tt && !C && (i.stencilMask(Tt), ($ = Tt));
      },
      setFunc: function (Tt, Ft, ft) {
        (W !== Tt || ot !== Ft || it !== ft) && (i.stencilFunc(Tt, Ft, ft), (W = Tt), (ot = Ft), (it = ft));
      },
      setOp: function (Tt, Ft, ft) {
        (rt !== Tt || bt !== Ft || Ot !== ft) && (i.stencilOp(Tt, Ft, ft), (rt = Tt), (bt = Ft), (Ot = ft));
      },
      setLocked: function (Tt) {
        C = Tt;
      },
      setClear: function (Tt) {
        nt !== Tt && (i.clearStencil(Tt), (nt = Tt));
      },
      reset: function () {
        ((C = !1), ($ = null), (W = null), (ot = null), (it = null), (rt = null), (bt = null), (Ot = null), (nt = null));
      },
    };
  }
  let r = new e(),
    a = new n(),
    o = new s(),
    c = {},
    l = new WeakMap(),
    u = {},
    p = {},
    h = {},
    f = new WeakMap(),
    _ = [],
    b = null,
    m = !1,
    d = null,
    v = null,
    E = null,
    S = null,
    w = null,
    T = null,
    g = null,
    M = new zt(0, 0, 0),
    P = 0,
    R = !1,
    D = null,
    U = null,
    k = null,
    I = null,
    H = null,
    q = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    V = !1,
    et = 0,
    X = i.getParameter(i.VERSION);
  X.indexOf('WebGL') !== -1
    ? ((et = parseFloat(/^WebGL (\d)/.exec(X)[1])), (V = et >= 1))
    : X.indexOf('OpenGL ES') !== -1 && ((et = parseFloat(/^OpenGL ES (\d)/.exec(X)[1])), (V = et >= 2));
  let Q = null,
    j = {},
    Mt = i.getParameter(i.SCISSOR_BOX),
    Dt = i.getParameter(i.VIEWPORT),
    J = new se().fromArray(Mt),
    pt = new se().fromArray(Dt);
  function xt(C, $, W, ot) {
    let it = new Uint8Array(4),
      rt = i.createTexture();
    (i.bindTexture(C, rt),
      i.texParameteri(C, i.TEXTURE_MIN_FILTER, i.NEAREST),
      i.texParameteri(C, i.TEXTURE_MAG_FILTER, i.NEAREST));
    for (let bt = 0; bt < W; bt++)
      C === i.TEXTURE_3D || C === i.TEXTURE_2D_ARRAY
        ? i.texImage3D($, 0, i.RGBA, 1, 1, ot, 0, i.RGBA, i.UNSIGNED_BYTE, it)
        : i.texImage2D($ + bt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, it);
    return rt;
  }
  let At = {};
  ((At[i.TEXTURE_2D] = xt(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
    (At[i.TEXTURE_CUBE_MAP] = xt(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (At[i.TEXTURE_2D_ARRAY] = xt(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
    (At[i.TEXTURE_3D] = xt(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    a.setClear(1),
    o.setClear(0),
    mt(i.DEPTH_TEST),
    a.setFunc(yi),
    Le(!1),
    re(po),
    mt(i.CULL_FACE),
    ve(jn));
  function mt(C) {
    u[C] !== !0 && (i.enable(C), (u[C] = !0));
  }
  function Ut(C) {
    u[C] !== !1 && (i.disable(C), (u[C] = !1));
  }
  function oe(C, $) {
    return h[C] !== $
      ? (i.bindFramebuffer(C, $),
        (h[C] = $),
        C === i.DRAW_FRAMEBUFFER && (h[i.FRAMEBUFFER] = $),
        C === i.FRAMEBUFFER && (h[i.DRAW_FRAMEBUFFER] = $),
        !0)
      : !1;
  }
  function wt(C, $) {
    let W = _,
      ot = !1;
    if (C) {
      ((W = f.get($)), W === void 0 && ((W = []), f.set($, W)));
      let it = C.textures;
      if (W.length !== it.length || W[0] !== i.COLOR_ATTACHMENT0) {
        for (let rt = 0, bt = it.length; rt < bt; rt++) W[rt] = i.COLOR_ATTACHMENT0 + rt;
        ((W.length = it.length), (ot = !0));
      }
    } else W[0] !== i.BACK && ((W[0] = i.BACK), (ot = !0));
    ot && i.drawBuffers(W);
  }
  function Jt(C) {
    return b !== C ? (i.useProgram(C), (b = C), !0) : !1;
  }
  let Qt = { [ti]: i.FUNC_ADD, [Wl]: i.FUNC_SUBTRACT, [Xl]: i.FUNC_REVERSE_SUBTRACT };
  ((Qt[ql] = i.MIN), (Qt[Yl] = i.MAX));
  let Gt = {
    [Zl]: i.ZERO,
    [Jl]: i.ONE,
    [$l]: i.SRC_COLOR,
    [_o]: i.SRC_ALPHA,
    [nc]: i.SRC_ALPHA_SATURATE,
    [tc]: i.DST_COLOR,
    [Ql]: i.DST_ALPHA,
    [Kl]: i.ONE_MINUS_SRC_COLOR,
    [xo]: i.ONE_MINUS_SRC_ALPHA,
    [ec]: i.ONE_MINUS_DST_COLOR,
    [jl]: i.ONE_MINUS_DST_ALPHA,
    [ic]: i.CONSTANT_COLOR,
    [sc]: i.ONE_MINUS_CONSTANT_COLOR,
    [rc]: i.CONSTANT_ALPHA,
    [ac]: i.ONE_MINUS_CONSTANT_ALPHA,
  };
  function ve(C, $, W, ot, it, rt, bt, Ot, nt, Tt) {
    if (C === jn) {
      m === !0 && (Ut(i.BLEND), (m = !1));
      return;
    }
    if ((m === !1 && (mt(i.BLEND), (m = !0)), C !== Hl)) {
      if (C !== d || Tt !== R) {
        if (((v !== ti || w !== ti) && (i.blendEquation(i.FUNC_ADD), (v = ti), (w = ti)), Tt))
          switch (C) {
            case Li:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case kr:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case mo:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case go:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              Ct('WebGLState: Invalid blending: ', C);
              break;
          }
        else
          switch (C) {
            case Li:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case kr:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case mo:
              Ct('WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true');
              break;
            case go:
              Ct('WebGLState: MultiplyBlending requires material.premultipliedAlpha = true');
              break;
            default:
              Ct('WebGLState: Invalid blending: ', C);
              break;
          }
        ((E = null), (S = null), (T = null), (g = null), M.set(0, 0, 0), (P = 0), (d = C), (R = Tt));
      }
      return;
    }
    ((it = it || $),
      (rt = rt || W),
      (bt = bt || ot),
      ($ !== v || it !== w) && (i.blendEquationSeparate(Qt[$], Qt[it]), (v = $), (w = it)),
      (W !== E || ot !== S || rt !== T || bt !== g) &&
        (i.blendFuncSeparate(Gt[W], Gt[ot], Gt[rt], Gt[bt]), (E = W), (S = ot), (T = rt), (g = bt)),
      (Ot.equals(M) === !1 || nt !== P) && (i.blendColor(Ot.r, Ot.g, Ot.b, nt), M.copy(Ot), (P = nt)),
      (d = C),
      (R = !1));
  }
  function he(C, $) {
    C.side === sn ? Ut(i.CULL_FACE) : mt(i.CULL_FACE);
    let W = C.side === Ce;
    ($ && (W = !W),
      Le(W),
      C.blending === Li && C.transparent === !1
        ? ve(jn)
        : ve(
            C.blending,
            C.blendEquation,
            C.blendSrc,
            C.blendDst,
            C.blendEquationAlpha,
            C.blendSrcAlpha,
            C.blendDstAlpha,
            C.blendColor,
            C.blendAlpha,
            C.premultipliedAlpha,
          ),
      a.setFunc(C.depthFunc),
      a.setTest(C.depthTest),
      a.setMask(C.depthWrite),
      r.setMask(C.colorWrite));
    let ot = C.stencilWrite;
    (o.setTest(ot),
      ot &&
        (o.setMask(C.stencilWriteMask),
        o.setFunc(C.stencilFunc, C.stencilRef, C.stencilFuncMask),
        o.setOp(C.stencilFail, C.stencilZFail, C.stencilZPass)),
      pe(C.polygonOffset, C.polygonOffsetFactor, C.polygonOffsetUnits),
      C.alphaToCoverage === !0 ? mt(i.SAMPLE_ALPHA_TO_COVERAGE) : Ut(i.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function Le(C) {
    D !== C && (C ? i.frontFace(i.CW) : i.frontFace(i.CCW), (D = C));
  }
  function re(C) {
    (C !== Gl
      ? (mt(i.CULL_FACE),
        C !== U && (C === po ? i.cullFace(i.BACK) : C === kl ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK)))
      : Ut(i.CULL_FACE),
      (U = C));
  }
  function on(C) {
    C !== k && (V && i.lineWidth(C), (k = C));
  }
  function pe(C, $, W) {
    C
      ? (mt(i.POLYGON_OFFSET_FILL),
        (I !== $ || H !== W) && ((I = $), (H = W), a.getReversed() && (($ = -$), (W = -W)), i.polygonOffset($, W)))
      : Ut(i.POLYGON_OFFSET_FILL);
  }
  function ke(C) {
    C ? mt(i.SCISSOR_TEST) : Ut(i.SCISSOR_TEST);
  }
  function Ve(C) {
    (C === void 0 && (C = i.TEXTURE0 + q - 1), Q !== C && (i.activeTexture(C), (Q = C)));
  }
  function He(C, $, W) {
    W === void 0 && (Q === null ? (W = i.TEXTURE0 + q - 1) : (W = Q));
    let ot = j[W];
    (ot === void 0 && ((ot = { type: void 0, texture: void 0 }), (j[W] = ot)),
      (ot.type !== C || ot.texture !== $) &&
        (Q !== W && (i.activeTexture(W), (Q = W)), i.bindTexture(C, $ || At[C]), (ot.type = C), (ot.texture = $)));
  }
  function N() {
    let C = j[Q];
    C !== void 0 && C.type !== void 0 && (i.bindTexture(C.type, null), (C.type = void 0), (C.texture = void 0));
  }
  function We() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function ne() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function ie() {
    try {
      i.texSubImage2D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function ut() {
    try {
      i.texSubImage3D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function ue() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function Et() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function Pt() {
    try {
      i.texStorage2D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function A() {
    try {
      i.texStorage3D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function x() {
    try {
      i.texImage2D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function B() {
    try {
      i.texImage3D(...arguments);
    } catch (C) {
      Ct('WebGLState:', C);
    }
  }
  function tt(C) {
    return p[C] !== void 0 ? p[C] : i.getParameter(C);
  }
  function K(C, $) {
    p[C] !== $ && (i.pixelStorei(C, $), (p[C] = $));
  }
  function st(C) {
    J.equals(C) === !1 && (i.scissor(C.x, C.y, C.z, C.w), J.copy(C));
  }
  function ct(C) {
    pt.equals(C) === !1 && (i.viewport(C.x, C.y, C.z, C.w), pt.copy(C));
  }
  function Y(C, $) {
    let W = l.get($);
    W === void 0 && ((W = new WeakMap()), l.set($, W));
    let ot = W.get(C);
    ot === void 0 && ((ot = i.getUniformBlockIndex($, C.name)), i.uniformBlockBinding($, ot, ot), W.set(C, ot));
  }
  function Z(C, $, W) {
    let it = l.get($).get(C);
    c[it] !== W && (i.bindBufferBase(i.UNIFORM_BUFFER, it, W), (c[it] = W));
  }
  function at() {
    (i.disable(i.BLEND),
      i.disable(i.CULL_FACE),
      i.disable(i.DEPTH_TEST),
      i.disable(i.POLYGON_OFFSET_FILL),
      i.disable(i.SCISSOR_TEST),
      i.disable(i.STENCIL_TEST),
      i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
      i.blendEquation(i.FUNC_ADD),
      i.blendFunc(i.ONE, i.ZERO),
      i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
      i.blendColor(0, 0, 0, 0),
      i.colorMask(!0, !0, !0, !0),
      i.clearColor(0, 0, 0, 0),
      i.depthMask(!0),
      i.depthFunc(i.LESS),
      a.setReversed(!1),
      i.clearDepth(1),
      i.stencilMask(4294967295),
      i.stencilFunc(i.ALWAYS, 0, 4294967295),
      i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
      i.clearStencil(0),
      i.cullFace(i.BACK),
      i.frontFace(i.CCW),
      i.polygonOffset(0, 0),
      i.activeTexture(i.TEXTURE0),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
      i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
      i.useProgram(null),
      i.lineWidth(1),
      i.scissor(0, 0, i.canvas.width, i.canvas.height),
      i.viewport(0, 0, i.canvas.width, i.canvas.height),
      i.pixelStorei(i.PACK_ALIGNMENT, 4),
      i.pixelStorei(i.UNPACK_ALIGNMENT, 4),
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1),
      i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
      i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL),
      i.pixelStorei(i.PACK_ROW_LENGTH, 0),
      i.pixelStorei(i.PACK_SKIP_PIXELS, 0),
      i.pixelStorei(i.PACK_SKIP_ROWS, 0),
      i.pixelStorei(i.UNPACK_ROW_LENGTH, 0),
      i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0),
      i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0),
      i.pixelStorei(i.UNPACK_SKIP_ROWS, 0),
      i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0),
      (u = {}),
      (p = {}),
      (Q = null),
      (j = {}),
      (h = {}),
      (c = {}),
      (f = new WeakMap()),
      (_ = []),
      (b = null),
      (m = !1),
      (d = null),
      (v = null),
      (E = null),
      (S = null),
      (w = null),
      (T = null),
      (g = null),
      (M = new zt(0, 0, 0)),
      (P = 0),
      (R = !1),
      (D = null),
      (U = null),
      (k = null),
      (I = null),
      (H = null),
      J.set(0, 0, i.canvas.width, i.canvas.height),
      pt.set(0, 0, i.canvas.width, i.canvas.height),
      r.reset(),
      a.reset(),
      o.reset());
  }
  return {
    buffers: { color: r, depth: a, stencil: o },
    enable: mt,
    disable: Ut,
    bindFramebuffer: oe,
    drawBuffers: wt,
    useProgram: Jt,
    setBlending: ve,
    setMaterial: he,
    setFlipSided: Le,
    setCullFace: re,
    setLineWidth: on,
    setPolygonOffset: pe,
    setScissorTest: ke,
    activeTexture: Ve,
    bindTexture: He,
    unbindTexture: N,
    compressedTexImage2D: We,
    compressedTexImage3D: ne,
    texImage2D: x,
    texImage3D: B,
    pixelStorei: K,
    getParameter: tt,
    updateUBOMapping: Y,
    uniformBlockBinding: Z,
    texStorage2D: Pt,
    texStorage3D: A,
    texSubImage2D: ie,
    texSubImage3D: ut,
    compressedTexSubImage2D: ue,
    compressedTexSubImage3D: Et,
    scissor: st,
    viewport: ct,
    reset: at,
  };
}
function Em(i, t, e, n, s, r, a) {
  let o = t.has('WEBGL_multisampled_render_to_texture') ? t.get('WEBGL_multisampled_render_to_texture') : null,
    c = typeof navigator > 'u' ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    l = new Lt(),
    u = new WeakMap(),
    p = new Set(),
    h,
    f = new WeakMap(),
    _ = new Set(),
    b = new FinalizationRegistry((A) => _.delete(A)),
    m = !1;
  try {
    m = typeof OffscreenCanvas < 'u' && new OffscreenCanvas(1, 1).getContext('2d') !== null;
  } catch {}
  function d(A, x) {
    return m ? new OffscreenCanvas(A, x) : Si('canvas');
  }
  function v(A, x, B) {
    let tt = 1,
      K = Pt(A);
    if (((K.width > B || K.height > B) && (tt = B / Math.max(K.width, K.height)), tt < 1))
      if (
        (typeof HTMLImageElement < 'u' && A instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < 'u' && A instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < 'u' && A instanceof ImageBitmap) ||
        (typeof VideoFrame < 'u' && A instanceof VideoFrame)
      ) {
        let st = Math.floor(tt * K.width),
          ct = Math.floor(tt * K.height);
        h === void 0 && (h = d(st, ct));
        let Y = x ? d(st, ct) : h;
        return (
          (Y.width = st),
          (Y.height = ct),
          Y.getContext('2d').drawImage(A, 0, 0, st, ct),
          Rt('WebGLRenderer: Texture has been resized from (' + K.width + 'x' + K.height + ') to (' + st + 'x' + ct + ').'),
          Y
        );
      } else return ('data' in A && Rt('WebGLRenderer: Image in DataTexture is too big (' + K.width + 'x' + K.height + ').'), A);
    return A;
  }
  function E(A) {
    return A.generateMipmaps;
  }
  function S(A) {
    i.generateMipmap(A);
  }
  function w(A) {
    return A.isWebGLCubeRenderTarget
      ? i.TEXTURE_CUBE_MAP
      : A.isWebGL3DRenderTarget
        ? i.TEXTURE_3D
        : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture
          ? i.TEXTURE_2D_ARRAY
          : i.TEXTURE_2D;
  }
  function T(A, x, B, tt, K, st = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let ct;
    tt &&
      ((ct = t.get('EXT_texture_norm16')),
      ct || Rt('WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension'));
    let Y = x;
    if (
      (x === i.RED &&
        (B === i.FLOAT && (Y = i.R32F),
        B === i.HALF_FLOAT && (Y = i.R16F),
        B === i.UNSIGNED_BYTE && (Y = i.R8),
        B === i.UNSIGNED_SHORT && ct && (Y = ct.R16_EXT),
        B === i.SHORT && ct && (Y = ct.R16_SNORM_EXT)),
      x === i.RED_INTEGER &&
        (B === i.UNSIGNED_BYTE && (Y = i.R8UI),
        B === i.UNSIGNED_SHORT && (Y = i.R16UI),
        B === i.UNSIGNED_INT && (Y = i.R32UI),
        B === i.BYTE && (Y = i.R8I),
        B === i.SHORT && (Y = i.R16I),
        B === i.INT && (Y = i.R32I)),
      x === i.RG &&
        (B === i.FLOAT && (Y = i.RG32F),
        B === i.HALF_FLOAT && (Y = i.RG16F),
        B === i.UNSIGNED_BYTE && (Y = i.RG8),
        B === i.UNSIGNED_SHORT && ct && (Y = ct.RG16_EXT),
        B === i.SHORT && ct && (Y = ct.RG16_SNORM_EXT)),
      x === i.RG_INTEGER &&
        (B === i.UNSIGNED_BYTE && (Y = i.RG8UI),
        B === i.UNSIGNED_SHORT && (Y = i.RG16UI),
        B === i.UNSIGNED_INT && (Y = i.RG32UI),
        B === i.BYTE && (Y = i.RG8I),
        B === i.SHORT && (Y = i.RG16I),
        B === i.INT && (Y = i.RG32I)),
      x === i.RGB_INTEGER &&
        (B === i.UNSIGNED_BYTE && (Y = i.RGB8UI),
        B === i.UNSIGNED_SHORT && (Y = i.RGB16UI),
        B === i.UNSIGNED_INT && (Y = i.RGB32UI),
        B === i.BYTE && (Y = i.RGB8I),
        B === i.SHORT && (Y = i.RGB16I),
        B === i.INT && (Y = i.RGB32I)),
      x === i.RGBA_INTEGER &&
        (B === i.UNSIGNED_BYTE && (Y = i.RGBA8UI),
        B === i.UNSIGNED_SHORT && (Y = i.RGBA16UI),
        B === i.UNSIGNED_INT && (Y = i.RGBA32UI),
        B === i.BYTE && (Y = i.RGBA8I),
        B === i.SHORT && (Y = i.RGBA16I),
        B === i.INT && (Y = i.RGBA32I)),
      x === i.RGB &&
        (B === i.UNSIGNED_SHORT && ct && (Y = ct.RGB16_EXT),
        B === i.SHORT && ct && (Y = ct.RGB16_SNORM_EXT),
        B === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5),
        B === i.UNSIGNED_INT_10F_11F_11F_REV && (Y = i.R11F_G11F_B10F)),
      x === i.RGBA)
    ) {
      let Z = st ? Zi : Ht.getTransfer(K);
      (B === i.FLOAT && (Y = i.RGBA32F),
        B === i.HALF_FLOAT && (Y = i.RGBA16F),
        B === i.UNSIGNED_BYTE && (Y = Z === Yt ? i.SRGB8_ALPHA8 : i.RGBA8),
        B === i.UNSIGNED_SHORT && ct && (Y = ct.RGBA16_EXT),
        B === i.SHORT && ct && (Y = ct.RGBA16_SNORM_EXT),
        B === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4),
        B === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1));
    }
    return (
      (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) &&
        t.get('EXT_color_buffer_float'),
      Y
    );
  }
  function g(A, x) {
    let B;
    return (
      A
        ? x === null || x === rn || x === ni
          ? (B = i.DEPTH24_STENCIL8)
          : x === Ze
            ? (B = i.DEPTH32F_STENCIL8)
            : x === Ni &&
              ((B = i.DEPTH24_STENCIL8),
              Rt('DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.'))
        : x === null || x === rn || x === ni
          ? (B = i.DEPTH_COMPONENT24)
          : x === Ze
            ? (B = i.DEPTH_COMPONENT32F)
            : x === Ni && (B = i.DEPTH_COMPONENT16),
      B
    );
  }
  function M(A, x) {
    return E(A) === !0 || (A.isFramebufferTexture && A.minFilter !== xe && A.minFilter !== Ee)
      ? Math.log2(Math.max(x.width, x.height)) + 1
      : A.mipmaps.length > 0
        ? A.mipmaps.length
        : A.isCompressedTexture && Array.isArray(A.image)
          ? x.mipmaps.length
          : 1;
  }
  function P(A) {
    let x = new WeakRef(A);
    ((n.get(A).__ref = x), _.add(x), b.register(A, x, x));
  }
  function R(A) {
    let x = n.get(A).__ref;
    x !== void 0 && (_.delete(x), b.unregister(x));
  }
  function D(A) {
    k(A.target);
  }
  function U(A) {
    I(A.target);
  }
  function k(A) {
    (A.removeEventListener('dispose', D), R(A), q(A), A.isVideoTexture && u.delete(A), A.isHTMLTexture && p.delete(A));
  }
  function I(A) {
    (A.removeEventListener('dispose', U), R(A), et(A));
  }
  function H() {
    for (let A of _) {
      let x = A.deref();
      x !== void 0 && (x.isRenderTarget === !0 ? I(x) : k(x));
    }
    (_.clear(), p.clear());
  }
  function q(A) {
    let x = n.get(A);
    if (x.__webglInit === void 0) return;
    let B = A.source,
      tt = f.get(B);
    if (tt) {
      let K = tt[x.__cacheKey];
      (K.usedTimes--, K.usedTimes === 0 && V(A), Object.keys(tt).length === 0 && f.delete(B));
    }
    n.remove(A);
  }
  function V(A) {
    let x = n.get(A);
    i.deleteTexture(x.__webglTexture);
    let B = A.source,
      tt = f.get(B);
    (delete tt[x.__cacheKey], a.memory.textures--);
  }
  function et(A) {
    let x = n.get(A);
    x.__depthDisposeCallback && x.__depthDisposeCallback();
    let B = A.depthTexture;
    if ((B && B.renderTarget === A && k(B), A.isWebGLCubeRenderTarget))
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(x.__webglFramebuffer[K]))
          for (let st = 0; st < x.__webglFramebuffer[K].length; st++) i.deleteFramebuffer(x.__webglFramebuffer[K][st]);
        else i.deleteFramebuffer(x.__webglFramebuffer[K]);
        x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(x.__webglFramebuffer))
        for (let K = 0; K < x.__webglFramebuffer.length; K++) i.deleteFramebuffer(x.__webglFramebuffer[K]);
      else i.deleteFramebuffer(x.__webglFramebuffer);
      if (
        (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer),
        x.__webglMultisampledFramebuffer && i.deleteFramebuffer(x.__webglMultisampledFramebuffer),
        x.__webglColorRenderbuffer)
      )
        for (let K = 0; K < x.__webglColorRenderbuffer.length; K++)
          x.__webglColorRenderbuffer[K] && i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);
      x.__webglDepthRenderbuffer && i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    let tt = A.textures;
    for (let K = 0, st = tt.length; K < st; K++) {
      let ct = n.get(tt[K]);
      (ct.__webglTexture && (i.deleteTexture(ct.__webglTexture), a.memory.textures--), n.remove(tt[K]));
    }
    n.remove(A);
  }
  let X = 0;
  function Q() {
    X = 0;
  }
  function j() {
    return X;
  }
  function Mt(A) {
    X = A;
  }
  function Dt() {
    let A = X;
    return (
      A >= s.maxTextures &&
        Rt('WebGLTextures: Trying to use ' + (A + 1) + ' texture units while this GPU supports only ' + s.maxTextures),
      (X += 1),
      A
    );
  }
  function J(A) {
    let x = [];
    return (
      x.push(A.wrapS),
      x.push(A.wrapT),
      x.push(A.wrapR || 0),
      x.push(A.magFilter),
      x.push(A.minFilter),
      x.push(A.anisotropy),
      x.push(A.internalFormat),
      x.push(A.format),
      x.push(A.type),
      x.push(A.generateMipmaps),
      x.push(A.mipmapsAutoUpdate),
      x.push(A.premultiplyAlpha),
      x.push(A.flipY),
      x.push(A.unpackAlignment),
      x.push(A.colorSpace),
      x.join()
    );
  }
  function pt(A, x) {
    let B = n.get(A);
    if (
      (A.isVideoTexture && ue(A),
      A.isRenderTargetTexture === !1 && A.isExternalTexture !== !0 && A.version > 0 && B.__version !== A.version)
    ) {
      let tt = A.image;
      if (tt === null) Rt('WebGLRenderer: Texture marked for update but no image data found.');
      else if (tt.complete === !1) Rt('WebGLRenderer: Texture marked for update but image is incomplete');
      else {
        he(B, A, x);
        return;
      }
    } else A.isExternalTexture && (B.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    e.bindTexture(i.TEXTURE_2D, B.__webglTexture, i.TEXTURE0 + x);
  }
  function xt(A, x) {
    let B = n.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && B.__version !== A.version) {
      he(B, A, x);
      return;
    } else A.isExternalTexture && (B.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    e.bindTexture(i.TEXTURE_2D_ARRAY, B.__webglTexture, i.TEXTURE0 + x);
  }
  function At(A, x) {
    let B = n.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && B.__version !== A.version) {
      he(B, A, x);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, B.__webglTexture, i.TEXTURE0 + x);
  }
  function mt(A, x) {
    let B = n.get(A);
    if (A.version > 0 && B.__version !== A.version) {
      Le(B, A, x);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, B.__webglTexture, i.TEXTURE0 + x);
  }
  let Ut = { [Xi]: i.REPEAT, [cn]: i.CLAMP_TO_EDGE, [ir]: i.MIRRORED_REPEAT },
    oe = {
      [xe]: i.NEAREST,
      [cc]: i.NEAREST_MIPMAP_NEAREST,
      [hs]: i.NEAREST_MIPMAP_LINEAR,
      [Ee]: i.LINEAR,
      [Xr]: i.LINEAR_MIPMAP_NEAREST,
      [pn]: i.LINEAR_MIPMAP_LINEAR,
    },
    wt = {
      [fc]: i.NEVER,
      [Uo]: i.ALWAYS,
      [pc]: i.LESS,
      [Do]: i.LEQUAL,
      [mc]: i.EQUAL,
      [No]: i.GEQUAL,
      [gc]: i.GREATER,
      [_c]: i.NOTEQUAL,
    };
  function Jt(A, x) {
    if (
      (x.type === Ze &&
        t.has('OES_texture_float_linear') === !1 &&
        (x.magFilter === Ee ||
          x.magFilter === Xr ||
          x.magFilter === hs ||
          x.magFilter === pn ||
          x.minFilter === Ee ||
          x.minFilter === Xr ||
          x.minFilter === hs ||
          x.minFilter === pn) &&
        Rt(
          'WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.',
        ),
      i.texParameteri(A, i.TEXTURE_WRAP_S, Ut[x.wrapS]),
      i.texParameteri(A, i.TEXTURE_WRAP_T, Ut[x.wrapT]),
      (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, Ut[x.wrapR]),
      i.texParameteri(A, i.TEXTURE_MAG_FILTER, oe[x.magFilter]),
      i.texParameteri(A, i.TEXTURE_MIN_FILTER, oe[x.minFilter]),
      x.compareFunction &&
        (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
        i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, wt[x.compareFunction])),
      t.has('EXT_texture_filter_anisotropic') === !0)
    ) {
      if (
        x.magFilter === xe ||
        (x.minFilter !== hs && x.minFilter !== pn) ||
        (x.type === Ze && t.has('OES_texture_float_linear') === !1)
      )
        return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        let B = t.get('EXT_texture_filter_anisotropic');
        (i.texParameterf(A, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, s.getMaxAnisotropy())),
          (n.get(x).__currentAnisotropy = x.anisotropy));
      }
    }
  }
  function Qt(A, x) {
    let B = !1;
    A.__webglInit === void 0 && ((A.__webglInit = !0), x.addEventListener('dispose', D), P(x));
    let tt = x.source,
      K = f.get(tt);
    K === void 0 && ((K = {}), f.set(tt, K));
    let st = J(x);
    if (st !== A.__cacheKey) {
      (K[st] === void 0 && ((K[st] = { texture: i.createTexture(), usedTimes: 0 }), a.memory.textures++, (B = !0)),
        K[st].usedTimes++);
      let ct = K[A.__cacheKey];
      (ct !== void 0 && (K[A.__cacheKey].usedTimes--, ct.usedTimes === 0 && V(x)),
        (A.__cacheKey = st),
        (A.__webglTexture = K[st].texture));
    }
    return B;
  }
  function Gt(A, x, B) {
    return Math.floor(Math.floor(A / B) / x);
  }
  function ve(A, x, B, tt) {
    let st = A.updateRanges;
    if (st.length === 0) e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, x.width, x.height, B, tt, x.data);
    else {
      st.sort((C, $) => C.start - $.start);
      let ct = 0;
      for (let C = 1; C < st.length; C++) {
        let $ = st[ct],
          W = st[C],
          ot = $.start + $.count,
          it = Gt(W.start, x.width, 4),
          rt = Gt($.start, x.width, 4);
        W.start <= ot + 1 && it === rt && Gt(W.start + W.count - 1, x.width, 4) === it
          ? ($.count = Math.max($.count, W.start + W.count - $.start))
          : (++ct, (st[ct] = W));
      }
      st.length = ct + 1;
      let Y = e.getParameter(i.UNPACK_ROW_LENGTH),
        Z = e.getParameter(i.UNPACK_SKIP_PIXELS),
        at = e.getParameter(i.UNPACK_SKIP_ROWS);
      e.pixelStorei(i.UNPACK_ROW_LENGTH, x.width);
      for (let C = 0, $ = st.length; C < $; C++) {
        let W = st[C],
          ot = Math.floor(W.start / 4),
          it = Math.ceil(W.count / 4),
          rt = ot % x.width,
          bt = Math.floor(ot / x.width),
          Ot = it,
          nt = 1;
        (e.pixelStorei(i.UNPACK_SKIP_PIXELS, rt),
          e.pixelStorei(i.UNPACK_SKIP_ROWS, bt),
          e.texSubImage2D(i.TEXTURE_2D, 0, rt, bt, Ot, nt, B, tt, x.data));
      }
      (A.clearUpdateRanges(),
        e.pixelStorei(i.UNPACK_ROW_LENGTH, Y),
        e.pixelStorei(i.UNPACK_SKIP_PIXELS, Z),
        e.pixelStorei(i.UNPACK_SKIP_ROWS, at));
    }
  }
  function he(A, x, B) {
    let tt = i.TEXTURE_2D;
    ((x.isDataArrayTexture || x.isCompressedArrayTexture) && (tt = i.TEXTURE_2D_ARRAY), x.isData3DTexture && (tt = i.TEXTURE_3D));
    let K = Qt(A, x),
      st = x.source;
    e.bindTexture(tt, A.__webglTexture, i.TEXTURE0 + B);
    let ct = n.get(st);
    if (st.version !== ct.__version || K === !0) {
      if ((e.activeTexture(i.TEXTURE0 + B), (typeof ImageBitmap < 'u' && x.image instanceof ImageBitmap) === !1)) {
        let nt = Ht.getPrimaries(Ht.workingColorSpace),
          Tt = x.colorSpace === Cn ? null : Ht.getPrimaries(x.colorSpace),
          Ft = x.colorSpace === Cn || nt === Tt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY),
          e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha),
          e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ft));
      }
      e.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment);
      let Z = v(x.image, !1, s.maxTextureSize);
      Z = Et(x, Z);
      let at = r.convert(x.format, x.colorSpace),
        C = r.convert(x.type),
        $ = T(x.internalFormat, at, C, x.normalized, x.colorSpace, x.isVideoTexture);
      Jt(tt, x);
      let W,
        ot = x.mipmaps,
        it = x.isVideoTexture !== !0,
        rt = ct.__version === void 0 || K === !0,
        bt = st.dataReady,
        Ot = M(x, Z);
      if (x.isDepthTexture)
        (($ = g(x.format === Rn, x.type)),
          rt &&
            (it
              ? e.texStorage2D(i.TEXTURE_2D, 1, $, Z.width, Z.height)
              : e.texImage2D(i.TEXTURE_2D, 0, $, Z.width, Z.height, 0, at, C, null)));
      else if (x.isDataTexture)
        if (ot.length > 0) {
          it && rt && e.texStorage2D(i.TEXTURE_2D, Ot, $, ot[0].width, ot[0].height);
          for (let nt = 0, Tt = ot.length; nt < Tt; nt++)
            ((W = ot[nt]),
              it
                ? bt && e.texSubImage2D(i.TEXTURE_2D, nt, 0, 0, W.width, W.height, at, C, W.data)
                : e.texImage2D(i.TEXTURE_2D, nt, $, W.width, W.height, 0, at, C, W.data));
          x.generateMipmaps = !1;
        } else
          it
            ? (rt && e.texStorage2D(i.TEXTURE_2D, Ot, $, Z.width, Z.height), bt && ve(x, Z, at, C))
            : e.texImage2D(i.TEXTURE_2D, 0, $, Z.width, Z.height, 0, at, C, Z.data);
      else if (x.isCompressedTexture)
        if (x.isCompressedArrayTexture) {
          it && rt && e.texStorage3D(i.TEXTURE_2D_ARRAY, Ot, $, ot[0].width, ot[0].height, Z.depth);
          for (let nt = 0, Tt = ot.length; nt < Tt; nt++)
            if (((W = ot[nt]), x.format !== Je))
              if (at !== null)
                if (it) {
                  if (bt)
                    if (x.layerUpdates.size > 0) {
                      let Ft = Ho(W.width, W.height, x.format, x.type);
                      for (let ft of x.layerUpdates) {
                        let $t = W.data.subarray(
                          (ft * Ft) / W.data.BYTES_PER_ELEMENT,
                          ((ft + 1) * Ft) / W.data.BYTES_PER_ELEMENT,
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, nt, 0, 0, ft, W.width, W.height, 1, at, $t);
                      }
                    } else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, nt, 0, 0, 0, W.width, W.height, Z.depth, at, W.data);
                } else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, nt, $, W.width, W.height, Z.depth, 0, W.data, 0, 0);
              else Rt('WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()');
            else
              it
                ? bt && e.texSubImage3D(i.TEXTURE_2D_ARRAY, nt, 0, 0, 0, W.width, W.height, Z.depth, at, C, W.data)
                : e.texImage3D(i.TEXTURE_2D_ARRAY, nt, $, W.width, W.height, Z.depth, 0, at, C, W.data);
          x.layerUpdates.size > 0 && x.clearLayerUpdates();
        } else {
          it && rt && e.texStorage2D(i.TEXTURE_2D, Ot, $, ot[0].width, ot[0].height);
          for (let nt = 0, Tt = ot.length; nt < Tt; nt++)
            ((W = ot[nt]),
              x.format !== Je
                ? at !== null
                  ? it
                    ? bt && e.compressedTexSubImage2D(i.TEXTURE_2D, nt, 0, 0, W.width, W.height, at, W.data)
                    : e.compressedTexImage2D(i.TEXTURE_2D, nt, $, W.width, W.height, 0, W.data)
                  : Rt('WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()')
                : it
                  ? bt && e.texSubImage2D(i.TEXTURE_2D, nt, 0, 0, W.width, W.height, at, C, W.data)
                  : e.texImage2D(i.TEXTURE_2D, nt, $, W.width, W.height, 0, at, C, W.data));
        }
      else if (x.isDataArrayTexture)
        if (it) {
          if ((rt && e.texStorage3D(i.TEXTURE_2D_ARRAY, Ot, $, Z.width, Z.height, Z.depth), bt))
            if (x.layerUpdates.size > 0) {
              let nt = Ho(Z.width, Z.height, x.format, x.type);
              for (let Tt of x.layerUpdates) {
                let Ft = Z.data.subarray((Tt * nt) / Z.data.BYTES_PER_ELEMENT, ((Tt + 1) * nt) / Z.data.BYTES_PER_ELEMENT);
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Tt, Z.width, Z.height, 1, at, C, Ft);
              }
              x.clearLayerUpdates();
            } else e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Z.width, Z.height, Z.depth, at, C, Z.data);
        } else e.texImage3D(i.TEXTURE_2D_ARRAY, 0, $, Z.width, Z.height, Z.depth, 0, at, C, Z.data);
      else if (x.isData3DTexture)
        it
          ? (rt && e.texStorage3D(i.TEXTURE_3D, Ot, $, Z.width, Z.height, Z.depth),
            bt && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, Z.width, Z.height, Z.depth, at, C, Z.data))
          : e.texImage3D(i.TEXTURE_3D, 0, $, Z.width, Z.height, Z.depth, 0, at, C, Z.data);
      else if (x.isFramebufferTexture) {
        if (rt)
          if (it) e.texStorage2D(i.TEXTURE_2D, Ot, $, Z.width, Z.height);
          else {
            let nt = Z.width,
              Tt = Z.height;
            for (let Ft = 0; Ft < Ot; Ft++) (e.texImage2D(i.TEXTURE_2D, Ft, $, nt, Tt, 0, at, C, null), (nt >>= 1), (Tt >>= 1));
          }
      } else if (x.isHTMLTexture) {
        if ('texElementImage2D' in i) {
          let nt = i.canvas;
          if ((nt.hasAttribute('layoutsubtree') || nt.setAttribute('layoutsubtree', 'true'), Z.parentNode !== nt)) {
            (nt.appendChild(Z),
              p.add(x),
              (nt.onpaint = (Tt) => {
                let Ft = Tt.changedElements;
                for (let ft of p) Ft.includes(ft.image) && (ft.needsUpdate = !0);
              }),
              nt.requestPaint());
            return;
          }
          if (i.texElementImage2D.length === 3) i.texElementImage2D(i.TEXTURE_2D, i.RGBA8, Z);
          else {
            let Ft = i.RGBA,
              ft = i.RGBA,
              $t = i.UNSIGNED_BYTE;
            i.texElementImage2D(i.TEXTURE_2D, 0, Ft, ft, $t, Z);
          }
          (i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR),
            i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE),
            i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE));
        }
      } else if (ot.length > 0) {
        if (it && rt) {
          let nt = Pt(ot[0]);
          e.texStorage2D(i.TEXTURE_2D, Ot, $, nt.width, nt.height);
        }
        for (let nt = 0, Tt = ot.length; nt < Tt; nt++)
          ((W = ot[nt]),
            it ? bt && e.texSubImage2D(i.TEXTURE_2D, nt, 0, 0, at, C, W) : e.texImage2D(i.TEXTURE_2D, nt, $, at, C, W));
        x.generateMipmaps = !1;
      } else if (it) {
        if (rt) {
          let nt = Pt(Z);
          e.texStorage2D(i.TEXTURE_2D, Ot, $, nt.width, nt.height);
        }
        bt && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, at, C, Z);
      } else e.texImage2D(i.TEXTURE_2D, 0, $, at, C, Z);
      (E(x) && x.mipmapsAutoUpdate === !0 && S(tt), (ct.__version = st.version), x.onUpdate && x.onUpdate(x));
    }
    A.__version = x.version;
  }
  function Le(A, x, B) {
    if (x.image.length !== 6) return;
    let tt = Qt(A, x),
      K = x.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + B);
    let st = n.get(K);
    if (K.version !== st.__version || tt === !0) {
      e.activeTexture(i.TEXTURE0 + B);
      let ct = Ht.getPrimaries(Ht.workingColorSpace),
        Y = x.colorSpace === Cn ? null : Ht.getPrimaries(x.colorSpace),
        Z = x.colorSpace === Cn || ct === Y ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY),
        e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha),
        e.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment),
        e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Z));
      let at = x.isCompressedTexture || x.image[0].isCompressedTexture,
        C = x.image[0] && x.image[0].isDataTexture,
        $ = [];
      for (let ft = 0; ft < 6; ft++)
        (!at && !C ? ($[ft] = v(x.image[ft], !0, s.maxCubemapSize)) : ($[ft] = C ? x.image[ft].image : x.image[ft]),
          ($[ft] = Et(x, $[ft])));
      let W = $[0],
        ot = r.convert(x.format, x.colorSpace),
        it = r.convert(x.type),
        rt = T(x.internalFormat, ot, it, x.normalized, x.colorSpace),
        bt = x.isVideoTexture !== !0,
        Ot = st.__version === void 0 || tt === !0,
        nt = K.dataReady,
        Tt = M(x, W);
      Jt(i.TEXTURE_CUBE_MAP, x);
      let Ft;
      if (x.isDepthTexture) {
        if (((rt = g(x.format === Rn, x.type)), Ot))
          if (bt) e.texStorage2D(i.TEXTURE_CUBE_MAP, 1, rt, W.width, W.height);
          else
            for (let ft = 0; ft < 6; ft++)
              e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, rt, W.width, W.height, 0, ot, it, null);
      } else if (at) {
        bt && Ot && e.texStorage2D(i.TEXTURE_CUBE_MAP, Tt, rt, W.width, W.height);
        for (let ft = 0; ft < 6; ft++) {
          Ft = $[ft].mipmaps;
          for (let $t = 0; $t < Ft.length; $t++) {
            let me = Ft[$t];
            x.format !== Je
              ? ot !== null
                ? bt
                  ? nt &&
                    e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t, 0, 0, me.width, me.height, ot, me.data)
                  : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t, rt, me.width, me.height, 0, me.data)
                : Rt('WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()')
              : bt
                ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t, 0, 0, me.width, me.height, ot, it, me.data)
                : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t, rt, me.width, me.height, 0, ot, it, me.data);
          }
        }
      } else {
        if (((Ft = x.mipmaps), bt && Ot)) {
          Ft.length > 0 && Tt++;
          let ft = Pt($[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, Tt, rt, ft.width, ft.height);
        }
        for (let ft = 0; ft < 6; ft++)
          if (C) {
            bt
              ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, 0, 0, $[ft].width, $[ft].height, ot, it, $[ft].data)
              : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, rt, $[ft].width, $[ft].height, 0, ot, it, $[ft].data);
            for (let $t = 0; $t < Ft.length; $t++) {
              let In = Ft[$t].image[ft].image;
              bt
                ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t + 1, 0, 0, In.width, In.height, ot, it, In.data)
                : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t + 1, rt, In.width, In.height, 0, ot, it, In.data);
            }
          } else {
            bt
              ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, 0, 0, ot, it, $[ft])
              : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, rt, ot, it, $[ft]);
            for (let $t = 0; $t < Ft.length; $t++) {
              let me = Ft[$t];
              bt
                ? nt && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t + 1, 0, 0, ot, it, me.image[ft])
                : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, $t + 1, rt, ot, it, me.image[ft]);
            }
          }
      }
      (E(x) && x.mipmapsAutoUpdate === !0 && S(i.TEXTURE_CUBE_MAP), (st.__version = K.version), x.onUpdate && x.onUpdate(x));
    }
    A.__version = x.version;
  }
  function re(A, x, B, tt, K, st) {
    let ct = r.convert(B.format, B.colorSpace),
      Y = r.convert(B.type),
      Z = T(B.internalFormat, ct, Y, B.normalized, B.colorSpace),
      at = n.get(x),
      C = n.get(B);
    if (((C.__renderTarget = x), !at.__hasExternalTextures)) {
      let $ = Math.max(1, x.width >> st),
        W = Math.max(1, x.height >> st);
      K === i.TEXTURE_3D || K === i.TEXTURE_2D_ARRAY
        ? e.texImage3D(K, st, Z, $, W, x.depth, 0, ct, Y, null)
        : e.texImage2D(K, st, Z, $, W, 0, ct, Y, null);
    }
    (e.bindFramebuffer(i.FRAMEBUFFER, A),
      ut(x)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, tt, K, C.__webglTexture, 0, ie(x))
        : (K === i.TEXTURE_2D || (K >= i.TEXTURE_CUBE_MAP_POSITIVE_X && K <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          i.framebufferTexture2D(i.FRAMEBUFFER, tt, K, C.__webglTexture, st),
      e.bindFramebuffer(i.FRAMEBUFFER, null));
  }
  function on(A, x, B) {
    if ((i.bindRenderbuffer(i.RENDERBUFFER, A), x.depthBuffer)) {
      let tt = x.depthTexture,
        K = tt && tt.isDepthTexture ? tt.type : null,
        st = g(x.stencilBuffer, K),
        ct = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
      (ut(x)
        ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ie(x), st, x.width, x.height)
        : B
          ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ie(x), st, x.width, x.height)
          : i.renderbufferStorage(i.RENDERBUFFER, st, x.width, x.height),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, ct, i.RENDERBUFFER, A));
    } else {
      let tt = x.textures;
      for (let K = 0; K < tt.length; K++) {
        let st = tt[K],
          ct = r.convert(st.format, st.colorSpace),
          Y = r.convert(st.type),
          Z = T(st.internalFormat, ct, Y, st.normalized, st.colorSpace);
        ut(x)
          ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ie(x), Z, x.width, x.height)
          : B
            ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ie(x), Z, x.width, x.height)
            : i.renderbufferStorage(i.RENDERBUFFER, Z, x.width, x.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function pe(A, x, B) {
    let tt = x.isWebGLCubeRenderTarget === !0;
    if ((e.bindFramebuffer(i.FRAMEBUFFER, A), !(x.depthTexture && x.depthTexture.isDepthTexture)))
      throw new Error('THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.');
    let K = n.get(x.depthTexture);
    K.__renderTarget = x;
    let st = tt ? x.depthTexture.image[0] : x.depthTexture.image;
    ((!K.__webglTexture || st.width !== x.width || st.height !== x.height) &&
      ((st.width = x.width), (st.height = x.height), (x.depthTexture.needsUpdate = !0)),
      tt ? mt(x.depthTexture, 0) : pt(x.depthTexture, 0));
    let ct = K.__webglTexture,
      Y = ie(x),
      Z = tt ? i.TEXTURE_CUBE_MAP_POSITIVE_X + B : i.TEXTURE_2D,
      at = x.depthTexture.format === Rn ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
    if (x.depthTexture.format === Tn)
      ut(x)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, at, Z, ct, 0, Y)
        : i.framebufferTexture2D(i.FRAMEBUFFER, at, Z, ct, 0);
    else if (x.depthTexture.format === Rn)
      ut(x)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, at, Z, ct, 0, Y)
        : i.framebufferTexture2D(i.FRAMEBUFFER, at, Z, ct, 0);
    else throw new Error('THREE.WebGLTextures: Unknown depthTexture format.');
  }
  function ke(A) {
    let x = n.get(A),
      B = A.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== A.depthTexture) {
      let tt = A.depthTexture;
      if ((x.__depthDisposeCallback && x.__depthDisposeCallback(), tt)) {
        let K = () => {
          (delete x.__boundDepthTexture, delete x.__depthDisposeCallback, tt.removeEventListener('dispose', K));
        };
        (tt.addEventListener('dispose', K), (x.__depthDisposeCallback = K));
      }
      x.__boundDepthTexture = tt;
    }
    if (A.depthTexture && !x.__autoAllocateDepthBuffer)
      if (B) for (let tt = 0; tt < 6; tt++) pe(x.__webglFramebuffer[tt], A, tt);
      else A.texture.mipmaps.length > 0 ? pe(x.__webglFramebuffer[0], A, 0) : pe(x.__webglFramebuffer, A, 0);
    else if (B) {
      x.__webglDepthbuffer = [];
      for (let tt = 0; tt < 6; tt++)
        if ((e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[tt]), x.__webglDepthbuffer[tt] === void 0))
          ((x.__webglDepthbuffer[tt] = i.createRenderbuffer()), on(x.__webglDepthbuffer[tt], A, !1));
        else {
          let K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
            st = x.__webglDepthbuffer[tt];
          (i.bindRenderbuffer(i.RENDERBUFFER, st), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, st));
        }
    } else if (
      (A.texture.mipmaps.length > 0
        ? e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[0])
        : e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer),
      x.__webglDepthbuffer === void 0)
    )
      ((x.__webglDepthbuffer = i.createRenderbuffer()), on(x.__webglDepthbuffer, A, !1));
    else {
      let K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        st = x.__webglDepthbuffer;
      (i.bindRenderbuffer(i.RENDERBUFFER, st), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, st));
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ve(A, x, B) {
    let tt = n.get(A);
    (x !== void 0 && re(tt.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), B !== void 0 && ke(A));
  }
  function He(A) {
    let x = A.texture,
      B = n.get(A),
      tt = n.get(x);
    (A.addEventListener('dispose', U), P(A));
    let K = A.textures,
      st = A.isWebGLCubeRenderTarget === !0,
      ct = K.length > 1;
    if (
      (ct ||
        (tt.__webglTexture === void 0 && (tt.__webglTexture = i.createTexture()),
        (tt.__version = x.version),
        a.memory.textures++),
      st)
    ) {
      B.__webglFramebuffer = [];
      for (let Y = 0; Y < 6; Y++)
        if (x.mipmaps.length > 0) {
          B.__webglFramebuffer[Y] = [];
          for (let Z = 0; Z < x.mipmaps.length; Z++) B.__webglFramebuffer[Y][Z] = i.createFramebuffer();
        } else B.__webglFramebuffer[Y] = i.createFramebuffer();
    } else {
      if (x.mipmaps.length > 0) {
        B.__webglFramebuffer = [];
        for (let Y = 0; Y < x.mipmaps.length; Y++) B.__webglFramebuffer[Y] = i.createFramebuffer();
      } else B.__webglFramebuffer = i.createFramebuffer();
      if (ct)
        for (let Y = 0, Z = K.length; Y < Z; Y++) {
          let at = n.get(K[Y]);
          at.__webglTexture === void 0 && ((at.__webglTexture = i.createTexture()), a.memory.textures++);
        }
      if (A.samples > 0 && ut(A) === !1) {
        ((B.__webglMultisampledFramebuffer = i.createFramebuffer()),
          (B.__webglColorRenderbuffer = []),
          e.bindFramebuffer(i.FRAMEBUFFER, B.__webglMultisampledFramebuffer));
        for (let Y = 0; Y < K.length; Y++) {
          let Z = K[Y];
          ((B.__webglColorRenderbuffer[Y] = i.createRenderbuffer()),
            i.bindRenderbuffer(i.RENDERBUFFER, B.__webglColorRenderbuffer[Y]));
          let at = r.convert(Z.format, Z.colorSpace),
            C = r.convert(Z.type),
            $ = T(Z.internalFormat, at, C, Z.normalized, Z.colorSpace, A.isXRRenderTarget === !0),
            W = ie(A);
          (i.renderbufferStorageMultisample(i.RENDERBUFFER, W, $, A.width, A.height),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Y, i.RENDERBUFFER, B.__webglColorRenderbuffer[Y]));
        }
        (i.bindRenderbuffer(i.RENDERBUFFER, null),
          A.depthBuffer && ((B.__webglDepthRenderbuffer = i.createRenderbuffer()), on(B.__webglDepthRenderbuffer, A, !0)),
          e.bindFramebuffer(i.FRAMEBUFFER, null));
      }
    }
    if (st) {
      (e.bindTexture(i.TEXTURE_CUBE_MAP, tt.__webglTexture), Jt(i.TEXTURE_CUBE_MAP, x));
      for (let Y = 0; Y < 6; Y++)
        if (x.mipmaps.length > 0)
          for (let Z = 0; Z < x.mipmaps.length; Z++)
            re(B.__webglFramebuffer[Y][Z], A, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, Z);
        else re(B.__webglFramebuffer[Y], A, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, 0);
      (E(x)
        ? S(i.TEXTURE_CUBE_MAP)
        : x.mipmaps.length > 0 && i.texParameteri(i.TEXTURE_CUBE_MAP, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1),
        e.unbindTexture());
    } else if (ct) {
      for (let Y = 0, Z = K.length; Y < Z; Y++) {
        let at = K[Y],
          C = n.get(at),
          $ = i.TEXTURE_2D;
        ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) &&
          ($ = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          e.bindTexture($, C.__webglTexture),
          Jt($, at),
          re(B.__webglFramebuffer, A, at, i.COLOR_ATTACHMENT0 + Y, $, 0),
          E(at) && S($));
      }
      e.unbindTexture();
    } else {
      let Y = i.TEXTURE_2D;
      if (
        ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) &&
          (Y = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
        e.bindTexture(Y, tt.__webglTexture),
        Jt(Y, x),
        x.mipmaps.length > 0)
      )
        for (let Z = 0; Z < x.mipmaps.length; Z++) re(B.__webglFramebuffer[Z], A, x, i.COLOR_ATTACHMENT0, Y, Z);
      else re(B.__webglFramebuffer, A, x, i.COLOR_ATTACHMENT0, Y, 0);
      (E(x) ? S(Y) : x.mipmaps.length > 0 && i.texParameteri(Y, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), e.unbindTexture());
    }
    A.depthBuffer && ke(A);
  }
  function N(A) {
    let x = A.textures;
    for (let B = 0, tt = x.length; B < tt; B++) {
      let K = x[B];
      if (E(K) && K.mipmapsAutoUpdate === !0) {
        let st = w(A),
          ct = n.get(K).__webglTexture;
        (e.bindTexture(st, ct), S(st), e.unbindTexture());
      }
    }
  }
  let We = [];
  function ne(A) {
    if (A.samples > 0) {
      if (ut(A) === !1) {
        let x = A.textures,
          B = A.width,
          tt = A.height,
          K = i.COLOR_BUFFER_BIT,
          st = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          ct = n.get(A),
          Y = x.length > 1;
        if (Y)
          for (let at = 0; at < x.length; at++)
            (e.bindFramebuffer(i.FRAMEBUFFER, ct.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + at, i.RENDERBUFFER, null),
              e.bindFramebuffer(i.FRAMEBUFFER, ct.__webglFramebuffer),
              i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + at, i.TEXTURE_2D, null, 0));
        (e.bindFramebuffer(i.READ_FRAMEBUFFER, ct.__webglMultisampledFramebuffer),
          A.texture.mipmaps.length > 0
            ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, ct.__webglFramebuffer[0])
            : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, ct.__webglFramebuffer));
        for (let at = 0; at < x.length; at++) {
          if (
            (A.resolveDepthBuffer &&
              (A.depthBuffer && (K |= i.DEPTH_BUFFER_BIT),
              A.stencilBuffer && A.resolveStencilBuffer && (K |= i.STENCIL_BUFFER_BIT)),
            Y)
          ) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, ct.__webglColorRenderbuffer[at]);
            let C = n.get(x[at]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, C, 0);
          }
          (i.blitFramebuffer(0, 0, B, tt, 0, 0, B, tt, K, i.NEAREST),
            c === !0 &&
              ((We.length = 0),
              We.push(i.COLOR_ATTACHMENT0 + at),
              A.depthBuffer && A.storeMultisampledDepthBuffer === !1 && We.push(st),
              i.invalidateFramebuffer(i.READ_FRAMEBUFFER, We)));
        }
        if ((e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), Y))
          for (let at = 0; at < x.length; at++) {
            (e.bindFramebuffer(i.FRAMEBUFFER, ct.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + at,
                i.RENDERBUFFER,
                ct.__webglColorRenderbuffer[at],
              ));
            let C = n.get(x[at]).__webglTexture;
            (e.bindFramebuffer(i.FRAMEBUFFER, ct.__webglFramebuffer),
              i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + at, i.TEXTURE_2D, C, 0));
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, ct.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.storeMultisampledDepthBuffer === !1 && c) {
        let x = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function ie(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function ut(A) {
    let x = n.get(A);
    return A.samples > 0 && t.has('WEBGL_multisampled_render_to_texture') === !0 && x.__useRenderToTexture !== !1;
  }
  function ue(A) {
    let x = a.render.frame;
    u.get(A) !== x && (u.set(A, x), A.update());
  }
  function Et(A, x) {
    let B = A.colorSpace,
      tt = A.format,
      K = A.type;
    return (
      A.isCompressedTexture === !0 ||
        A.isVideoTexture === !0 ||
        (B !== Yi &&
          B !== Cn &&
          (Ht.getTransfer(B) === Yt
            ? (tt !== Je || K !== Ue) && Rt('WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.')
            : Ct('WebGLTextures: Unsupported texture color space:', B))),
      x
    );
  }
  function Pt(A) {
    return (
      typeof HTMLImageElement < 'u' && A instanceof HTMLImageElement
        ? ((l.width = A.naturalWidth || A.width), (l.height = A.naturalHeight || A.height))
        : typeof VideoFrame < 'u' && A instanceof VideoFrame
          ? ((l.width = A.displayWidth), (l.height = A.displayHeight))
          : ((l.width = A.width), (l.height = A.height)),
      l
    );
  }
  ((this.allocateTextureUnit = Dt),
    (this.resetTextureUnits = Q),
    (this.getTextureUnits = j),
    (this.setTextureUnits = Mt),
    (this.setTexture2D = pt),
    (this.setTexture2DArray = xt),
    (this.setTexture3D = At),
    (this.setTextureCube = mt),
    (this.rebindTextures = Ve),
    (this.setupRenderTarget = He),
    (this.updateRenderTargetMipmap = N),
    (this.updateMultisampleRenderTarget = ne),
    (this.setupDepthRenderbuffer = ke),
    (this.setupFrameBufferTexture = re),
    (this.useMultisampledRTT = ut),
    (this.dispose = H));
}
function wm(i, t) {
  function e(n, s = Cn) {
    let r,
      a = Ht.getTransfer(s);
    if (n === Ue) return i.UNSIGNED_BYTE;
    if (n === Yr) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === Zr) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Co) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Io) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === wo) return i.BYTE;
    if (n === Ro) return i.SHORT;
    if (n === Ni) return i.UNSIGNED_SHORT;
    if (n === qr) return i.INT;
    if (n === rn) return i.UNSIGNED_INT;
    if (n === Ze) return i.FLOAT;
    if (n === an) return i.HALF_FLOAT;
    if (n === Po) return i.ALPHA;
    if (n === Lo) return i.RGB;
    if (n === Je) return i.RGBA;
    if (n === Tn) return i.DEPTH_COMPONENT;
    if (n === Rn) return i.DEPTH_STENCIL;
    if (n === Jr) return i.RED;
    if (n === $r) return i.RED_INTEGER;
    if (n === Wn) return i.RG;
    if (n === Kr) return i.RG_INTEGER;
    if (n === Qr) return i.RGBA_INTEGER;
    if (n === us || n === ds || n === fs || n === ps)
      if (a === Yt)
        if (((r = t.get('WEBGL_compressed_texture_s3tc_srgb')), r !== null)) {
          if (n === us) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === ds) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === fs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === ps) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = t.get('WEBGL_compressed_texture_s3tc')), r !== null)) {
        if (n === us) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === ds) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === fs) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === ps) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (n === jr || n === ta || n === ea || n === na)
      if (((r = t.get('WEBGL_compressed_texture_pvrtc')), r !== null)) {
        if (n === jr) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === ta) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === ea) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === na) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (n === ia || n === sa || n === ra || n === aa || n === oa || n === ms || n === la)
      if (((r = t.get('WEBGL_compressed_texture_etc')), r !== null)) {
        if (n === ia || n === sa) return a === Yt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === ra) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
        if (n === aa) return r.COMPRESSED_R11_EAC;
        if (n === oa) return r.COMPRESSED_SIGNED_R11_EAC;
        if (n === ms) return r.COMPRESSED_RG11_EAC;
        if (n === la) return r.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
    if (
      n === ca ||
      n === ha ||
      n === ua ||
      n === da ||
      n === fa ||
      n === pa ||
      n === ma ||
      n === ga ||
      n === _a ||
      n === xa ||
      n === va ||
      n === ya ||
      n === Ma ||
      n === Sa
    )
      if (((r = t.get('WEBGL_compressed_texture_astc')), r !== null)) {
        if (n === ca) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === ha) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === ua) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === da) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === fa) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === pa) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === ma) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === ga) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === _a) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === xa) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === va) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === ya) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Ma) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Sa) return a === Yt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (n === ba || n === Ta || n === Aa)
      if (((r = t.get('EXT_texture_compression_bptc')), r !== null)) {
        if (n === ba) return a === Yt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Ta) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Aa) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (n === Ea || n === wa || n === gs || n === Ra)
      if (((r = t.get('EXT_texture_compression_rgtc')), r !== null)) {
        if (n === Ea) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === wa) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === gs) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Ra) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return n === ni ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
var Rm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  Cm = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
  Qo = class {
    constructor() {
      ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
    }
    init(t, e) {
      if (this.texture === null) {
        let n = new ss(t.texture);
        ((t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) &&
          ((this.depthNear = t.depthNear), (this.depthFar = t.depthFar)),
          (this.texture = n));
      }
    }
    getMesh(t) {
      if (this.texture !== null && this.mesh === null) {
        let e = t.cameras[0].viewport,
          n = new nn({
            vertexShader: Rm,
            fragmentShader: Cm,
            uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } },
          });
        this.mesh = new ze(new wi(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      ((this.texture = null), (this.mesh = null));
    }
    getDepthTexture() {
      return this.texture;
    }
  },
  jo = class extends hn {
    constructor(t, e) {
      super();
      let n = this,
        s = null,
        r = 1,
        a = null,
        o = 'local-floor',
        c = 1,
        l = null,
        u = null,
        p = null,
        h = null,
        f = null,
        _ = null,
        b = typeof XRWebGLBinding < 'u',
        m = new Qo(),
        d = {},
        v = e.getContextAttributes(),
        E = null,
        S = null,
        w = [],
        T = [],
        g = new Lt(),
        M = null,
        P = null,
        R = new Ne();
      R.viewport = new se();
      let D = new Ne();
      D.viewport = new se();
      let U = [R, D],
        k = new Gr(),
        I = null,
        H = null;
      ((this.cameraAutoUpdate = !0),
        (this.enabled = !1),
        (this.isPresenting = !1),
        (this.getController = function (J) {
          let pt = w[J];
          return (pt === void 0 && ((pt = new Ai()), (w[J] = pt)), pt.getTargetRaySpace());
        }),
        (this.getControllerGrip = function (J) {
          let pt = w[J];
          return (pt === void 0 && ((pt = new Ai()), (w[J] = pt)), pt.getGripSpace());
        }),
        (this.getHand = function (J) {
          let pt = w[J];
          return (pt === void 0 && ((pt = new Ai()), (w[J] = pt)), pt.getHandSpace());
        }));
      function q(J) {
        let pt = T.indexOf(J.inputSource);
        if (pt === -1) return;
        let xt = w[pt];
        xt !== void 0 && (xt.update(J.inputSource, J.frame, l || a), xt.dispatchEvent({ type: J.type, data: J.inputSource }));
      }
      function V() {
        (s.removeEventListener('select', q),
          s.removeEventListener('selectstart', q),
          s.removeEventListener('selectend', q),
          s.removeEventListener('squeeze', q),
          s.removeEventListener('squeezestart', q),
          s.removeEventListener('squeezeend', q),
          s.removeEventListener('end', V),
          s.removeEventListener('inputsourceschange', et));
        for (let J = 0; J < w.length; J++) {
          let pt = T[J];
          pt !== null && ((T[J] = null), w[J].disconnect(pt));
        }
        ((I = null), (H = null), m.reset());
        for (let J in d) delete d[J];
        if (
          (t.setRenderTarget(E),
          (f = null),
          (h = null),
          (p = null),
          (s = null),
          (S = null),
          Dt.stop(),
          (n.isPresenting = !1),
          t.setPixelRatio(M),
          t.setSize(g.width, g.height, !1),
          P !== null)
        ) {
          let J = P.camera;
          ((J.fov = P.fov), (J.zoom = P.zoom), J.updateProjectionMatrix(), (P = null));
        }
        n.dispatchEvent({ type: 'sessionend' });
      }
      ((this.setFramebufferScaleFactor = function (J) {
        ((r = J), n.isPresenting === !0 && Rt('WebXRManager: Cannot change framebuffer scale while presenting.'));
      }),
        (this.setReferenceSpaceType = function (J) {
          ((o = J), n.isPresenting === !0 && Rt('WebXRManager: Cannot change reference space type while presenting.'));
        }),
        (this.getReferenceSpace = function () {
          return l || a;
        }),
        (this.setReferenceSpace = function (J) {
          l = J;
        }),
        (this.getBaseLayer = function () {
          return h !== null ? h : f;
        }),
        (this.getBinding = function () {
          return (p === null && b && (p = new XRWebGLBinding(s, e)), p);
        }),
        (this.getFrame = function () {
          return _;
        }),
        (this.getSession = function () {
          return s;
        }),
        (this.setSession = async function (J) {
          if (((s = J), s !== null)) {
            if (
              ((E = t.getRenderTarget()),
              s.addEventListener('select', q),
              s.addEventListener('selectstart', q),
              s.addEventListener('selectend', q),
              s.addEventListener('squeeze', q),
              s.addEventListener('squeezestart', q),
              s.addEventListener('squeezeend', q),
              s.addEventListener('end', V),
              s.addEventListener('inputsourceschange', et),
              v.xrCompatible !== !0 && (await e.makeXRCompatible()),
              (M = t.getPixelRatio()),
              t.getSize(g),
              b && 'createProjectionLayer' in XRWebGLBinding.prototype)
            ) {
              let xt = null,
                At = null,
                mt = null;
              v.depth &&
                ((mt = v.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
                (xt = v.stencil ? Rn : Tn),
                (At = v.stencil ? ni : rn));
              let Ut = { colorFormat: e.RGBA8, depthFormat: mt, scaleFactor: r };
              ((p = this.getBinding()),
                (h = p.createProjectionLayer(Ut)),
                s.updateRenderState({ layers: [h] }),
                t.setPixelRatio(1),
                t.setSize(h.textureWidth, h.textureHeight, !1),
                (S = new Be(h.textureWidth, h.textureHeight, {
                  format: Je,
                  type: Ue,
                  depthTexture: new wn(h.textureWidth, h.textureHeight, At, void 0, void 0, void 0, void 0, void 0, void 0, xt),
                  stencilBuffer: v.stencil,
                  colorSpace: t.outputColorSpace,
                  samples: v.antialias ? 4 : 0,
                  resolveDepthBuffer: h.ignoreDepthValues === !1,
                  resolveStencilBuffer: h.ignoreDepthValues === !1,
                  storeMultisampledDepthBuffer: h.ignoreDepthValues === !1,
                  storeMultisampledStencilBuffer: h.ignoreDepthValues === !1,
                })));
            } else {
              let xt = { antialias: v.antialias, alpha: !0, depth: v.depth, stencil: v.stencil, framebufferScaleFactor: r };
              ((f = new XRWebGLLayer(s, e, xt)),
                s.updateRenderState({ baseLayer: f }),
                t.setPixelRatio(1),
                t.setSize(f.framebufferWidth, f.framebufferHeight, !1),
                (S = new Be(f.framebufferWidth, f.framebufferHeight, {
                  format: Je,
                  type: Ue,
                  colorSpace: t.outputColorSpace,
                  stencilBuffer: v.stencil,
                  resolveDepthBuffer: f.ignoreDepthValues === !1,
                  resolveStencilBuffer: f.ignoreDepthValues === !1,
                  storeMultisampledDepthBuffer: f.ignoreDepthValues === !1,
                  storeMultisampledStencilBuffer: f.ignoreDepthValues === !1,
                })));
            }
            ((S.isXRRenderTarget = !0),
              this.setFoveation(c),
              (l = null),
              (a = await s.requestReferenceSpace(o)),
              Dt.setContext(s),
              Dt.start(),
              (n.isPresenting = !0),
              n.dispatchEvent({ type: 'sessionstart' }));
          }
        }),
        (this.getEnvironmentBlendMode = function () {
          if (s !== null) return s.environmentBlendMode;
        }),
        (this.getDepthTexture = function () {
          return m.getDepthTexture();
        }));
      function et(J) {
        for (let pt = 0; pt < J.removed.length; pt++) {
          let xt = J.removed[pt],
            At = T.indexOf(xt);
          At >= 0 && ((T[At] = null), w[At].disconnect(xt));
        }
        for (let pt = 0; pt < J.added.length; pt++) {
          let xt = J.added[pt],
            At = T.indexOf(xt);
          if (At === -1) {
            for (let Ut = 0; Ut < w.length; Ut++)
              if (Ut >= T.length) {
                (T.push(xt), (At = Ut));
                break;
              } else if (T[Ut] === null) {
                ((T[Ut] = xt), (At = Ut));
                break;
              }
            if (At === -1) break;
          }
          let mt = w[At];
          mt && mt.connect(xt);
        }
      }
      function X(J, pt) {
        (pt === null ? J.matrixWorld.copy(J.matrix) : J.matrixWorld.multiplyMatrices(pt.matrixWorld, J.matrix),
          J.matrixWorldInverse.copy(J.matrixWorld).invert());
      }
      this.updateCamera = function (J) {
        if (s === null) return;
        let pt = J.near,
          xt = J.far;
        (m.texture !== null && (m.depthNear > 0 && (pt = m.depthNear), m.depthFar > 0 && (xt = m.depthFar)),
          (k.near = D.near = R.near = pt),
          (k.far = D.far = R.far = xt),
          (I !== k.near || H !== k.far) &&
            (s.updateRenderState({ depthNear: k.near, depthFar: k.far }), (I = k.near), (H = k.far)),
          (k.layers.mask = J.layers.mask | 6),
          (R.layers.mask = k.layers.mask & -5),
          (D.layers.mask = k.layers.mask & -3));
        let At = J.parent,
          mt = k.cameras;
        X(k, At);
        for (let Ut = 0; Ut < mt.length; Ut++) X(mt[Ut], At);
        (k.projectionMatrix.copy(R.projectionMatrix),
          k.projectionMatrixInverse.copy(R.projectionMatrixInverse),
          P === null && J.isPerspectiveCamera && (P = { camera: J, fov: J.fov, zoom: J.zoom }),
          Q(J, k, At));
      };
      function Q(J, pt, xt) {
        (xt === null
          ? J.matrix.copy(pt.matrixWorld)
          : (J.matrix.copy(xt.matrixWorld), J.matrix.invert(), J.matrix.multiply(pt.matrixWorld)),
          J.matrix.decompose(J.position, J.quaternion, J.scale),
          J.updateMatrixWorld(!0),
          J.projectionMatrix.copy(pt.projectionMatrix),
          J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),
          J.isPerspectiveCamera && ((J.fov = rr * 2 * Math.atan(1 / J.projectionMatrix.elements[5])), (J.zoom = 1)));
      }
      ((this.getCamera = function () {
        return k;
      }),
        (this.getFoveation = function () {
          if (!(h === null && f === null)) return c;
        }),
        (this.setFoveation = function (J) {
          ((c = J), h !== null && (h.fixedFoveation = J), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = J));
        }),
        (this.hasDepthSensing = function () {
          return m.texture !== null;
        }),
        (this.getDepthSensingMesh = function () {
          return m.getMesh(k);
        }),
        (this.getCameraTexture = function (J) {
          return d[J];
        }));
      let j = null;
      function Mt(J, pt) {
        if (((u = pt.getViewerPose(l || a)), (_ = pt), u !== null)) {
          let xt = u.views;
          f !== null && (t.setRenderTargetFramebuffer(S, f.framebuffer), t.setRenderTarget(S));
          let At = !1;
          xt.length !== k.cameras.length && ((k.cameras.length = 0), (At = !0));
          for (let wt = 0; wt < xt.length; wt++) {
            let Jt = xt[wt],
              Qt = null;
            if (f !== null) Qt = f.getViewport(Jt);
            else {
              let ve = p.getViewSubImage(h, Jt);
              ((Qt = ve.viewport),
                wt === 0 && (t.setRenderTargetTextures(S, ve.colorTexture, ve.depthStencilTexture), t.setRenderTarget(S)));
            }
            let Gt = U[wt];
            (Gt === void 0 && ((Gt = new Ne()), Gt.layers.enable(wt), (Gt.viewport = new se()), (U[wt] = Gt)),
              Gt.matrix.fromArray(Jt.transform.matrix),
              Gt.matrix.decompose(Gt.position, Gt.quaternion, Gt.scale),
              Gt.projectionMatrix.fromArray(Jt.projectionMatrix),
              Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),
              Gt.viewport.set(Qt.x, Qt.y, Qt.width, Qt.height),
              wt === 0 && (k.matrix.copy(Gt.matrix), k.matrix.decompose(k.position, k.quaternion, k.scale)),
              At === !0 && k.cameras.push(Gt));
          }
          let mt = s.enabledFeatures;
          if (mt && mt.includes('depth-sensing') && s.depthUsage == 'gpu-optimized' && b) {
            p = n.getBinding();
            let wt = p.getDepthInformation(xt[0]);
            wt && wt.isValid && wt.texture && m.init(wt, s.renderState);
          }
          if (mt && mt.includes('camera-access') && b) {
            (t.state.unbindTexture(), (p = n.getBinding()));
            for (let wt = 0; wt < xt.length; wt++) {
              let Jt = xt[wt].camera;
              if (Jt) {
                let Qt = d[Jt];
                Qt || ((Qt = new ss()), (d[Jt] = Qt));
                let Gt = p.getCameraImage(Jt);
                Qt.sourceTexture = Gt;
              }
            }
          }
        }
        for (let xt = 0; xt < w.length; xt++) {
          let At = T[xt],
            mt = w[xt];
          At !== null && mt !== void 0 && mt.update(At, pt, l || a);
        }
        (j && j(J, pt), pt.detectedPlanes && n.dispatchEvent({ type: 'planesdetected', data: pt }), (_ = null));
      }
      let Dt = new Zc();
      (Dt.setAnimationLoop(Mt),
        (this.setAnimationLoop = function (J) {
          j = J;
        }),
        (this.dispose = function () {}));
    }
  },
  Im = new Kt(),
  sh = new It();
sh.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Pm(i, t) {
  function e(m, d) {
    (m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix));
  }
  function n(m, d) {
    (d.color.getRGB(m.fogColor.value, zo(i)),
      d.isFog ? ((m.fogNear.value = d.near), (m.fogFar.value = d.far)) : d.isFogExp2 && (m.fogDensity.value = d.density));
  }
  function s(m, d, v, E, S) {
    d.isNodeMaterial
      ? (d.uniformsNeedUpdate = !1)
      : d.isMeshBasicMaterial
        ? r(m, d)
        : d.isMeshLambertMaterial
          ? (r(m, d), d.envMap && (m.envMapIntensity.value = d.envMapIntensity))
          : d.isMeshToonMaterial
            ? (r(m, d), p(m, d))
            : d.isMeshPhongMaterial
              ? (r(m, d), u(m, d), d.envMap && (m.envMapIntensity.value = d.envMapIntensity))
              : d.isMeshStandardMaterial
                ? (r(m, d), h(m, d), d.isMeshPhysicalMaterial && f(m, d, S))
                : d.isMeshMatcapMaterial
                  ? (r(m, d), _(m, d))
                  : d.isMeshDepthMaterial
                    ? r(m, d)
                    : d.isMeshDistanceMaterial
                      ? (r(m, d), b(m, d))
                      : d.isMeshNormalMaterial
                        ? r(m, d)
                        : d.isLineBasicMaterial
                          ? (a(m, d), d.isLineDashedMaterial && o(m, d))
                          : d.isPointsMaterial
                            ? c(m, d, v, E)
                            : d.isSpriteMaterial
                              ? l(m, d)
                              : d.isShadowMaterial
                                ? (m.color.value.copy(d.color), (m.opacity.value = d.opacity))
                                : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    ((m.opacity.value = d.opacity),
      d.color && m.diffuse.value.copy(d.color),
      d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),
      d.map && ((m.map.value = d.map), e(d.map, m.mapTransform)),
      d.alphaMap && ((m.alphaMap.value = d.alphaMap), e(d.alphaMap, m.alphaMapTransform)),
      d.bumpMap &&
        ((m.bumpMap.value = d.bumpMap),
        e(d.bumpMap, m.bumpMapTransform),
        (m.bumpScale.value = d.bumpScale),
        d.side === Ce && (m.bumpScale.value *= -1)),
      d.normalMap &&
        ((m.normalMap.value = d.normalMap),
        e(d.normalMap, m.normalMapTransform),
        m.normalScale.value.copy(d.normalScale),
        d.side === Ce && m.normalScale.value.negate()),
      d.displacementMap &&
        ((m.displacementMap.value = d.displacementMap),
        e(d.displacementMap, m.displacementMapTransform),
        (m.displacementScale.value = d.displacementScale),
        (m.displacementBias.value = d.displacementBias)),
      d.emissiveMap && ((m.emissiveMap.value = d.emissiveMap), e(d.emissiveMap, m.emissiveMapTransform)),
      d.specularMap && ((m.specularMap.value = d.specularMap), e(d.specularMap, m.specularMapTransform)),
      d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
    let v = t.get(d),
      E = v.envMap,
      S = v.envMapRotation;
    (E &&
      ((m.envMap.value = E),
      m.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(S)).transpose(),
      E.isCubeTexture && E.isRenderTargetTexture === !1 && m.envMapRotation.value.premultiply(sh),
      (m.reflectivity.value = d.reflectivity),
      (m.ior.value = d.ior),
      (m.refractionRatio.value = d.refractionRatio)),
      d.lightMap &&
        ((m.lightMap.value = d.lightMap), (m.lightMapIntensity.value = d.lightMapIntensity), e(d.lightMap, m.lightMapTransform)),
      d.aoMap && ((m.aoMap.value = d.aoMap), (m.aoMapIntensity.value = d.aoMapIntensity), e(d.aoMap, m.aoMapTransform)));
  }
  function a(m, d) {
    (m.diffuse.value.copy(d.color), (m.opacity.value = d.opacity), d.map && ((m.map.value = d.map), e(d.map, m.mapTransform)));
  }
  function o(m, d) {
    ((m.dashSize.value = d.dashSize), (m.totalSize.value = d.dashSize + d.gapSize), (m.scale.value = d.scale));
  }
  function c(m, d, v, E) {
    (m.diffuse.value.copy(d.color),
      (m.opacity.value = d.opacity),
      (m.size.value = d.size * v),
      (m.scale.value = E * 0.5),
      d.map && ((m.map.value = d.map), e(d.map, m.uvTransform)),
      d.alphaMap && ((m.alphaMap.value = d.alphaMap), e(d.alphaMap, m.alphaMapTransform)),
      d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
  }
  function l(m, d) {
    (m.diffuse.value.copy(d.color),
      (m.opacity.value = d.opacity),
      (m.rotation.value = d.rotation),
      d.map && ((m.map.value = d.map), e(d.map, m.mapTransform)),
      d.alphaMap && ((m.alphaMap.value = d.alphaMap), e(d.alphaMap, m.alphaMapTransform)),
      d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
  }
  function u(m, d) {
    (m.specular.value.copy(d.specular), (m.shininess.value = Math.max(d.shininess, 1e-4)));
  }
  function p(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function h(m, d) {
    ((m.metalness.value = d.metalness),
      d.metalnessMap && ((m.metalnessMap.value = d.metalnessMap), e(d.metalnessMap, m.metalnessMapTransform)),
      (m.roughness.value = d.roughness),
      d.roughnessMap && ((m.roughnessMap.value = d.roughnessMap), e(d.roughnessMap, m.roughnessMapTransform)),
      d.envMap && (m.envMapIntensity.value = d.envMapIntensity));
  }
  function f(m, d, v) {
    ((m.ior.value = d.ior),
      d.diffuseRoughness > 0 &&
        ((m.diffuseRoughness.value = d.diffuseRoughness),
        d.diffuseRoughnessMap &&
          ((m.diffuseRoughnessMap.value = d.diffuseRoughnessMap), e(d.diffuseRoughnessMap, m.diffuseRoughnessMapTransform))),
      d.sheen > 0 &&
        (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),
        (m.sheenRoughness.value = d.sheenRoughness),
        d.sheenColorMap && ((m.sheenColorMap.value = d.sheenColorMap), e(d.sheenColorMap, m.sheenColorMapTransform)),
        d.sheenRoughnessMap &&
          ((m.sheenRoughnessMap.value = d.sheenRoughnessMap), e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
      d.clearcoat > 0 &&
        ((m.clearcoat.value = d.clearcoat),
        (m.clearcoatRoughness.value = d.clearcoatRoughness),
        d.clearcoatMap && ((m.clearcoatMap.value = d.clearcoatMap), e(d.clearcoatMap, m.clearcoatMapTransform)),
        d.clearcoatRoughnessMap &&
          ((m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap),
          e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
        d.clearcoatNormalMap &&
          ((m.clearcoatNormalMap.value = d.clearcoatNormalMap),
          e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform),
          m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),
          d.side === Ce && m.clearcoatNormalScale.value.negate())),
      d.dispersion > 0 && (m.dispersion.value = d.dispersion),
      d.retroreflectivity > 0 && (m.retroreflectivity.value = d.retroreflectivity),
      d.iridescence > 0 &&
        ((m.iridescence.value = d.iridescence),
        (m.iridescenceIOR.value = d.iridescenceIOR),
        (m.iridescenceThicknessMinimum.value = d.iridescenceThicknessMinimum),
        (m.iridescenceThicknessMaximum.value = d.iridescenceThicknessMaximum),
        d.iridescenceMap && ((m.iridescenceMap.value = d.iridescenceMap), e(d.iridescenceMap, m.iridescenceMapTransform)),
        d.iridescenceThicknessMap &&
          ((m.iridescenceThicknessMap.value = d.iridescenceThicknessMap),
          e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
      d.transmission > 0 &&
        ((m.transmission.value = d.transmission),
        (m.transmissionSamplerMap.value = v.texture),
        m.transmissionSamplerSize.value.set(v.width, v.height),
        d.transmissionMap && ((m.transmissionMap.value = d.transmissionMap), e(d.transmissionMap, m.transmissionMapTransform)),
        (m.thickness.value = d.thickness),
        d.thicknessMap && ((m.thicknessMap.value = d.thicknessMap), e(d.thicknessMap, m.thicknessMapTransform)),
        (m.attenuationDistance.value = d.attenuationDistance),
        m.attenuationColor.value.copy(d.attenuationColor)),
      d.anisotropy > 0 &&
        (m.anisotropyVector.value.set(
          d.anisotropy * Math.cos(d.anisotropyRotation),
          d.anisotropy * Math.sin(d.anisotropyRotation),
        ),
        d.anisotropyMap && ((m.anisotropyMap.value = d.anisotropyMap), e(d.anisotropyMap, m.anisotropyMapTransform))),
      (m.specularIntensity.value = d.specularIntensity),
      m.specularColor.value.copy(d.specularColor),
      d.specularColorMap && ((m.specularColorMap.value = d.specularColorMap), e(d.specularColorMap, m.specularColorMapTransform)),
      d.specularIntensityMap &&
        ((m.specularIntensityMap.value = d.specularIntensityMap), e(d.specularIntensityMap, m.specularIntensityMapTransform)));
  }
  function _(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function b(m, d) {
    let v = t.get(d).light;
    (m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),
      (m.nearDistance.value = v.shadow.camera.near),
      (m.farDistance.value = v.shadow.camera.far));
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function Lm(i, t, e, n) {
  let s = {},
    r = {};
  function a(v, E) {
    let S = E.program;
    n.uniformBlockBinding(v, S, s[v.id]);
  }
  function o(v, E) {
    let S = s[v.id];
    S === void 0 && (_(v), (S = c(v)), (s[v.id] = S), v.addEventListener('dispose', m));
    let w = E.program;
    n.updateUBOMapping(v, w);
    let T = t.render.frame;
    r[v.id] !== T && (l(v), (r[v.id] = T));
  }
  function c(v) {
    let E = i.createBuffer(),
      S = v.__size,
      w = v.usage;
    return (i.bindBuffer(i.UNIFORM_BUFFER, E), i.bufferData(i.UNIFORM_BUFFER, S, w), i.bindBuffer(i.UNIFORM_BUFFER, null), E);
  }
  function l(v) {
    let E = s[v.id],
      S = v.uniforms,
      w = v.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, E);
    for (let T = 0, g = S.length; T < g; T++) {
      let M = S[T];
      if (Array.isArray(M)) for (let P = 0, R = M.length; P < R; P++) u(M[P], T, P, w);
      else u(M, T, 0, w);
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function u(v, E, S, w) {
    if (h(v, E, S, w) === !0) {
      let T = v.__offset,
        g = v.value;
      if (Array.isArray(g)) {
        let M = 0;
        for (let P = 0; P < g.length; P++) {
          let R = g[P],
            D = b(R, !0);
          (p(R, v.__data, M), (M += D.storage / Float32Array.BYTES_PER_ELEMENT));
        }
      } else p(g, v.__data, 0);
      i.bufferSubData(i.UNIFORM_BUFFER, T, v.__data);
    }
  }
  function p(v, E, S) {
    typeof v == 'number' || typeof v == 'boolean'
      ? (E[S] = v)
      : v.isMatrix3
        ? ((E[S] = v.elements[0]),
          (E[S + 1] = v.elements[1]),
          (E[S + 2] = v.elements[2]),
          (E[S + 3] = 0),
          (E[S + 4] = v.elements[3]),
          (E[S + 5] = v.elements[4]),
          (E[S + 6] = v.elements[5]),
          (E[S + 7] = 0),
          (E[S + 8] = v.elements[6]),
          (E[S + 9] = v.elements[7]),
          (E[S + 10] = v.elements[8]),
          (E[S + 11] = 0))
        : ArrayBuffer.isView(v)
          ? E.set(v.subarray(0, E.length - S), S)
          : v.toArray(E, S);
  }
  function h(v, E, S, w) {
    let T = v.value,
      g = E + '_' + S;
    if (Array.isArray(T)) {
      w[g] === void 0 && (w[g] = []);
      let M = w[g],
        P = !1;
      for (let R = 0; R < T.length; R++) f(T[R], M, R) === !0 && (P = !0);
      return P;
    }
    return f(T, w, g);
  }
  function f(v, E, S) {
    if (E[S] === void 0)
      return (
        typeof v == 'number' || typeof v == 'boolean'
          ? (E[S] = v)
          : ArrayBuffer.isView(v)
            ? (E[S] = v.slice())
            : (E[S] = v.clone()),
        !0
      );
    {
      let w = E[S];
      if (typeof v == 'number' || typeof v == 'boolean') {
        if (w !== v) return ((E[S] = v), !0);
      } else {
        if (ArrayBuffer.isView(v)) return !0;
        if (w.equals(v) === !1) return (w.copy(v), !0);
      }
    }
    return !1;
  }
  function _(v) {
    let E = v.uniforms,
      S = 0,
      w = 16;
    for (let g = 0, M = E.length; g < M; g++) {
      let P = Array.isArray(E[g]) ? E[g] : [E[g]];
      for (let R = 0, D = P.length; R < D; R++) {
        let U = P[R],
          k = Array.isArray(U.value) ? U.value : [U.value],
          I = Array.isArray(E[g]) || Array.isArray(U.value),
          H = S;
        for (let V = 0, et = k.length; V < et; V++) {
          let X = k[V],
            Q = b(X, I),
            j = S % w,
            Mt = j % Q.boundary,
            Dt = j + Mt;
          ((S += Mt), Dt !== 0 && w - Dt < Q.storage && (S += w - Dt), V === 0 && (H = S), (S += Q.storage));
        }
        let q = U.type === 'int' ? Int32Array : U.type === 'uint' ? Uint32Array : Float32Array;
        ((U.__data = new q((S - H) / Float32Array.BYTES_PER_ELEMENT)), (U.__offset = H));
      }
    }
    let T = S % w;
    return (T > 0 && (S += w - T), (v.__size = S), (v.__cache = {}), this);
  }
  function b(v, E) {
    let S = { boundary: 0, storage: 0 };
    return (
      typeof v == 'number' || typeof v == 'boolean'
        ? ((S.boundary = 4), (S.storage = 4))
        : v.isVector2
          ? ((S.boundary = 8), (S.storage = 8))
          : v.isVector3 || v.isColor
            ? ((S.boundary = 16), (S.storage = 12))
            : v.isVector4
              ? ((S.boundary = 16), (S.storage = 16))
              : v.isMatrix3
                ? ((S.boundary = 16), (S.storage = 48))
                : v.isMatrix4
                  ? ((S.boundary = 16), (S.storage = 64))
                  : v.isTexture
                    ? Rt('WebGLRenderer: Texture samplers can not be part of an uniforms group.')
                    : ArrayBuffer.isView(v)
                      ? ((S.boundary = 16), (S.storage = v.byteLength))
                      : Rt('WebGLRenderer: Unsupported uniform value type.', v),
      E === !0 && ((S.boundary = 16), (S.storage = Math.ceil(S.storage / 16) * 16)),
      S
    );
  }
  function m(v) {
    let E = v.target;
    (E.removeEventListener('dispose', m), i.deleteBuffer(s[E.id]), delete s[E.id], delete r[E.id]);
  }
  function d() {
    for (let v in s) i.deleteBuffer(s[v]);
    ((s = {}), (r = {}));
  }
  return { bind: a, update: o, dispose: d };
}
var Dm = new Uint16Array([
    12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528,
    14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542,
    13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489,
    14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740,
    14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428,
    14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713,
    14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352,
    14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569,
    14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234,
    15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393,
    14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190,
    11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645,
    8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182,
    10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507,
    14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995,
    9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631,
    15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688,
    7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804,
    15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251,
    5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122,
    15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359,
    4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796,
    14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341,
    3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156,
    14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223,
    15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1,
    15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886,
    14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183,
  ]),
  mn = null;
function Nm() {
  return (
    mn === null &&
      ((mn = new Ei(Dm, 16, 16, Wn, an)),
      (mn.name = 'DFG_LUT'),
      (mn.minFilter = Ee),
      (mn.magFilter = Ee),
      (mn.wrapS = cn),
      (mn.wrapT = cn),
      (mn.generateMipmaps = !1),
      (mn.needsUpdate = !0)),
    mn
  );
}
var tl = class {
  constructor(t = {}) {
    let {
      canvas: e = vc(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: u = 'default',
      failIfMajorPerformanceCaveat: p = !1,
      reversedDepthBuffer: h = !1,
      outputBufferType: f = Ue,
    } = t;
    this.isWebGLRenderer = !0;
    let _;
    if (n !== null) {
      if (typeof WebGLRenderingContext < 'u' && n instanceof WebGLRenderingContext)
        throw new Error('THREE.WebGLRenderer: WebGL 1 is not supported since r163.');
      _ = n.getContextAttributes().alpha;
    } else _ = a;
    let b = f,
      m = new Set([Qr, Kr, $r]),
      d = new Set([Ue, rn, Ni, ni, Yr, Zr]),
      v = new Uint32Array(4),
      E = new Int32Array(4),
      S = { textures: [], min: [], max: [], resolution: [] },
      w = null,
      T = null,
      g = [],
      M = [],
      P = null;
    ((this.domElement = e),
      (this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = fn),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    let R = this,
      D = !1,
      U = null,
      k = null,
      I = null,
      H = null;
    this._outputColorSpace = De;
    let q = 0,
      V = 0,
      et = null,
      X = -1,
      Q = null,
      j = new se(),
      Mt = new se(),
      Dt = null,
      J = new zt(0),
      pt = 0,
      xt = e.width,
      At = e.height,
      mt = 1,
      Ut = null,
      oe = null,
      wt = new se(0, 0, xt, At),
      Jt = new se(0, 0, xt, At),
      Qt = !1,
      Gt = new zn(),
      ve = new ur(),
      he = !1,
      Le = !1,
      re = new Kt(),
      on = new F(),
      pe = new se(),
      ke = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
      Ve = !1;
    function He() {
      return et === null ? mt : 1;
    }
    let N = n;
    function We(y, L) {
      return e.getContext(y, L);
    }
    let ne, ie, ut, ue, Et, Pt, A, x, B, tt, K, st, ct, Y, Z, at, C, $, W, ot, it, rt, bt;
    try {
      let y = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: u,
        failIfMajorPerformanceCaveat: p,
      };
      if (
        ('setAttribute' in e && e.setAttribute('data-engine', `three.js r${'187'}`),
        e.addEventListener('webglcontextlost', Tt, !1),
        e.addEventListener('webglcontextrestored', Ft, !1),
        e.addEventListener('webglcontextcreationerror', ft, !1),
        N === null)
      ) {
        let L = 'webgl2';
        if (((N = We(L, y)), N === null))
          throw We(L)
            ? new Error('THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.')
            : new Error('THREE.WebGLRenderer: Error creating WebGL context.');
      }
      Ot();
    } catch (y) {
      throw (
        e.removeEventListener('webglcontextlost', Tt, !1),
        e.removeEventListener('webglcontextrestored', Ft, !1),
        e.removeEventListener('webglcontextcreationerror', ft, !1),
        Ct('WebGLRenderer: ' + y.message),
        y
      );
    }
    function Ot() {
      ((ne = new Xf(N)),
        ne.init(),
        (it = new wm(N, ne)),
        (ie = new Nf(N, ne, t, it)),
        (ut = new Am(N, ne)),
        ie.reversedDepthBuffer && h && ut.buffers.depth.setReversed(!0),
        (k = N.createFramebuffer()),
        (I = N.createFramebuffer()),
        (H = N.createFramebuffer()),
        (ue = new Zf(N)),
        (Et = new um()),
        (Pt = new Em(N, ne, ut, Et, ie, it, ue)),
        (A = new Wf(R)),
        (x = new Jh(N)),
        (rt = new Lf(N, x)),
        (B = new qf(N, x, ue, rt)),
        (tt = new $f(N, B, x, rt, ue)),
        ($ = new Jf(N, ie, Pt)),
        (Z = new Uf(Et)),
        (K = new hm(R, A, ne, ie, rt, Z)),
        (st = new Pm(R, Et)),
        (ct = new fm()),
        (Y = new vm(ne)),
        (C = new Pf(R, A, ut, tt, _, c)),
        (at = new Tm(R, tt, ie)),
        (bt = new Lm(N, ue, ie, ut)),
        (W = new Df(N, ne, ue)),
        (ot = new Yf(N, ne, ue)),
        (ue.programs = K.programs),
        (R.capabilities = ie),
        (R.extensions = ne),
        (R.properties = Et),
        (R.renderLists = ct),
        (R.shadowMap = at),
        (R.state = ut),
        (R.info = ue));
    }
    b !== Ue && (P = new Qf(b, e.width, e.height, o, s, r));
    let nt = new jo(R, N);
    ((this.xr = nt),
      (this.getContext = function () {
        return N;
      }),
      (this.getContextAttributes = function () {
        return N.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        let y = ne.get('WEBGL_lose_context');
        y && y.loseContext();
      }),
      (this.forceContextRestore = function () {
        let y = ne.get('WEBGL_lose_context');
        y && y.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return mt;
      }),
      (this.setPixelRatio = function (y) {
        y !== void 0 && ((mt = y), this.setSize(xt, At, !1));
      }),
      (this.getSize = function (y) {
        return y.set(xt, At);
      }),
      (this.setSize = function (y, L, G = !0) {
        if (nt.isPresenting) {
          Rt("WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        ((xt = y),
          (At = L),
          (e.width = Math.floor(y * mt)),
          (e.height = Math.floor(L * mt)),
          G === !0 && ((e.style.width = y + 'px'), (e.style.height = L + 'px')),
          P !== null && P.setSize(e.width, e.height),
          this.setViewport(0, 0, y, L));
      }),
      (this.getDrawingBufferSize = function (y) {
        return y.set(xt * mt, At * mt).floor();
      }),
      (this.setDrawingBufferSize = function (y, L, G) {
        ((xt = y),
          (At = L),
          (mt = G),
          (e.width = Math.floor(y * G)),
          (e.height = Math.floor(L * G)),
          this.setViewport(0, 0, y, L));
      }),
      (this.setEffects = function (y) {
        if (b === Ue) {
          Ct('WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.');
          return;
        }
        if (y) {
          for (let L = 0; L < y.length; L++)
            if (y[L].isOutputPass === !0) {
              Rt(
                'WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.',
              );
              break;
            }
        }
        P.setEffects(y || []);
      }),
      (this.getCurrentViewport = function (y) {
        return y.copy(j);
      }),
      (this.getViewport = function (y) {
        return y.copy(wt);
      }),
      (this.setViewport = function (y, L, G, O) {
        (y.isVector4 ? wt.set(y.x, y.y, y.z, y.w) : wt.set(y, L, G, O), ut.viewport(j.copy(wt).multiplyScalar(He()).round()));
      }),
      (this.getScissor = function (y) {
        return y.copy(Jt);
      }),
      (this.setScissor = function (y, L, G, O) {
        (y.isVector4 ? Jt.set(y.x, y.y, y.z, y.w) : Jt.set(y, L, G, O), ut.scissor(Mt.copy(Jt).multiplyScalar(He()).round()));
      }),
      (this.getScissorTest = function () {
        return Qt;
      }),
      (this.setScissorTest = function (y) {
        ut.setScissorTest((Qt = y));
      }),
      (this.setOpaqueSort = function (y) {
        Ut = y;
      }),
      (this.setTransparentSort = function (y) {
        oe = y;
      }),
      (this.getClearColor = function (y) {
        return y.copy(C.getClearColor());
      }),
      (this.setClearColor = function () {
        C.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return C.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        C.setClearAlpha(...arguments);
      }),
      (this.clear = function (y = !0, L = !0, G = !0) {
        let O = 0;
        if (y) {
          let z = !1;
          if (et !== null) {
            let ht = et.texture.format;
            z = m.has(ht);
          }
          if (z) {
            let ht = et.texture.type,
              _t = d.has(ht),
              lt = C.getClearColor(),
              gt = C.getClearAlpha(),
              St = lt.r,
              Nt = lt.g,
              kt = lt.b;
            _t
              ? ((v[0] = St), (v[1] = Nt), (v[2] = kt), (v[3] = gt), N.clearBufferuiv(N.COLOR, 0, v))
              : ((E[0] = St), (E[1] = Nt), (E[2] = kt), (E[3] = gt), N.clearBufferiv(N.COLOR, 0, E));
          } else O |= N.COLOR_BUFFER_BIT;
        }
        (L && ((O |= N.DEPTH_BUFFER_BIT), this.state.buffers.depth.setMask(!0)),
          G && ((O |= N.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          O !== 0 && N.clear(O));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.setNodesHandler = function (y) {
        (y.setRenderer(this), (U = y));
      }),
      (this.dispose = function () {
        (e.removeEventListener('webglcontextlost', Tt, !1),
          e.removeEventListener('webglcontextrestored', Ft, !1),
          e.removeEventListener('webglcontextcreationerror', ft, !1),
          C.dispose(),
          ct.dispose(),
          Y.dispose(),
          Pt.dispose(),
          Et.dispose(),
          A.dispose(),
          tt.dispose(),
          B.dispose(),
          rt.dispose(),
          bt.dispose(),
          K.dispose(),
          nt.dispose(),
          nt.removeEventListener('sessionstart', nl),
          nt.removeEventListener('sessionend', il),
          Xn.stop());
      }));
    function Tt(y) {
      (y.preventDefault(), Oo('WebGLRenderer: Context Lost.'), (D = !0));
    }
    function Ft() {
      (Oo('WebGLRenderer: Context Restored.'), (D = !1));
      let y = ue.autoReset,
        L = at.enabled,
        G = at.autoUpdate,
        O = at.needsUpdate,
        z = at.type;
      (Ot(), (ue.autoReset = y), (at.enabled = L), (at.autoUpdate = G), (at.needsUpdate = O), (at.type = z));
    }
    function ft(y) {
      Ct('WebGLRenderer: A WebGL context could not be created. Reason: ', y.statusMessage);
    }
    function $t(y) {
      let L = y.target;
      (L.removeEventListener('dispose', $t), me(L));
    }
    function me(y) {
      (In(y), Et.remove(y));
    }
    function In(y) {
      let L = Et.get(y).programs;
      L !== void 0 &&
        (L.forEach(function (G) {
          K.releaseProgram(G);
        }),
        y.isShaderMaterial && K.releaseShaderCache(y));
    }
    this.renderBufferDirect = function (y, L, G, O, z, ht) {
      L === null && (L = ke);
      let _t = z.isMesh && z.matrixWorld.determinantAffine() < 0,
        lt = oh(y, L, G, O, z);
      ut.setMaterial(O, _t);
      let gt = G.index,
        St = 1;
      if (O.wireframe === !0) {
        if (((gt = B.getWireframeAttribute(G)), gt === void 0)) return;
        St = 2;
      }
      let Nt = G.drawRange,
        kt = G.attributes.position,
        vt = Nt.start * St,
        Vt = (Nt.start + Nt.count) * St;
      (ht !== null && ((vt = Math.max(vt, ht.start * St)), (Vt = Math.min(Vt, (ht.start + ht.count) * St))),
        gt !== null
          ? ((vt = Math.max(vt, 0)), (Vt = Math.min(Vt, gt.count)))
          : kt != null && ((vt = Math.max(vt, 0)), (Vt = Math.min(Vt, kt.count))));
      let le = Vt - vt;
      if (le < 0 || le === 1 / 0) return;
      rt.setup(z, O, lt, G, gt);
      let te,
        jt = W;
      if ((gt !== null && ((te = x.get(gt)), (jt = ot), jt.setIndex(te)), z.isMesh))
        O.wireframe === !0 ? (ut.setLineWidth(O.wireframeLinewidth * He()), jt.setMode(N.LINES)) : jt.setMode(N.TRIANGLES);
      else if (z.isLine) {
        let Se = O.linewidth;
        (Se === void 0 && (Se = 1),
          ut.setLineWidth(Se * He()),
          z.isLineSegments ? jt.setMode(N.LINES) : z.isLineLoop ? jt.setMode(N.LINE_LOOP) : jt.setMode(N.LINE_STRIP));
      } else z.isPoints ? jt.setMode(N.POINTS) : z.isSprite && jt.setMode(N.TRIANGLES);
      if (z.isBatchedMesh)
        if (ne.get('WEBGL_multi_draw')) jt.renderMultiDraw(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount);
        else {
          let Se = z._multiDrawStarts,
            yt = z._multiDrawCounts,
            Pe = z._multiDrawCount,
            qt = gt ? x.get(gt).bytesPerElement : 1,
            qn = Et.get(O).currentProgram.getUniforms();
          for (let be = 0; be < Pe; be++) (qn.setValue(N, '_gl_DrawID', be), jt.render(Se[be] / qt, yt[be]));
        }
      else if (z.isInstancedMesh) jt.renderInstances(vt, le, z.count);
      else if (G.isInstancedBufferGeometry) {
        let Se = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0,
          yt = Math.min(G.instanceCount, Se);
        jt.renderInstances(vt, le, yt);
      } else jt.render(vt, le);
    };
    function el(y, L, G, O) {
      (U !== null && y.isNodeMaterial && U.setObject(O, y),
        he === !0 && Z.setState(y, G, !1),
        y.transparent === !0 && y.side === sn && y.forceSinglePass === !1
          ? ((y.side = Ce), (y.needsUpdate = !0), Oi(y, L, O), (y.side = Hn), (y.needsUpdate = !0), Oi(y, L, O), (y.side = sn))
          : Oi(y, L, O));
    }
    ((this.compile = function (y, L, G = null) {
      (G === null && (G = y),
        U !== null && U.renderStart(y, L, G),
        (T = Y.get(G)),
        T.init(L),
        M.push(T),
        G.traverseVisible(function (z) {
          z.isLight && z.layers.test(L.layers) && (T.pushLight(z), z.castShadow && T.pushShadow(z));
        }),
        y !== G &&
          y.traverseVisible(function (z) {
            z.isLight && z.layers.test(L.layers) && (T.pushLight(z), z.castShadow && T.pushShadow(z));
          }),
        T.setupLights(),
        U !== null && U.updateLights(T.state.lightsArray),
        (Le = this.localClippingEnabled),
        (he = Z.init(this.clippingPlanes, Le)),
        he === !0 && Z.setGlobalState(this.clippingPlanes, L),
        U !== null && at.render(T.state.shadowsArray, G, L));
      let O = new Set();
      return (
        y.traverse(function (z) {
          if (!(z.isMesh || z.isPoints || z.isLine || z.isSprite)) return;
          let ht = z.material;
          if (ht)
            if (Array.isArray(ht))
              for (let _t = 0; _t < ht.length; _t++) {
                let lt = ht[_t];
                (el(lt, G, L, z), O.add(lt));
              }
            else (el(ht, G, L, z), O.add(ht));
        }),
        (T = M.pop()),
        U !== null && U.renderEnd(),
        O
      );
    }),
      (this.compileAsync = function (y, L, G = null) {
        let O = this.compile(y, L, G);
        return new Promise((z) => {
          function ht() {
            if (
              (O.forEach(function (_t) {
                let gt = Et.get(_t).currentProgram;
                (gt === void 0 || gt.isReady()) && O.delete(_t);
              }),
              O.size === 0)
            ) {
              z(y);
              return;
            }
            setTimeout(ht, 10);
          }
          ne.get('KHR_parallel_shader_compile') !== null ? ht() : setTimeout(ht, 10);
        });
      }));
    let Ua = null;
    function rh(y) {
      Ua && Ua(y);
    }
    function nl() {
      Xn.stop();
    }
    function il() {
      Xn.start();
    }
    let Xn = new Zc();
    (Xn.setAnimationLoop(rh),
      typeof self < 'u' && Xn.setContext(self),
      (this.setAnimationLoop = function (y) {
        ((Ua = y), nt.setAnimationLoop(y), y === null ? Xn.stop() : Xn.start());
      }),
      nt.addEventListener('sessionstart', nl),
      nt.addEventListener('sessionend', il),
      (this.render = function (y, L) {
        if (L !== void 0 && L.isCamera !== !0) {
          Ct('WebGLRenderer.render: camera is not an instance of THREE.Camera.');
          return;
        }
        if (D === !0) return;
        U !== null && U.renderStart(y, L);
        let G = nt.enabled === !0 && nt.isPresenting === !0,
          O = P !== null && (et === null || G) && P.begin(R, et);
        if (
          (y.matrixWorldAutoUpdate === !0 && y.updateMatrixWorld(),
          L.parent === null && L.matrixWorldAutoUpdate === !0 && L.updateMatrixWorld(),
          nt.enabled === !0 &&
            nt.isPresenting === !0 &&
            (P === null || P.isCompositing() === !1) &&
            (nt.cameraAutoUpdate === !0 && nt.updateCamera(L), (L = nt.getCamera())),
          y.isScene === !0 && y.onBeforeRender(R, y, L, et),
          (T = Y.get(y, M.length)),
          T.init(L),
          (T.state.textureUnits = Pt.getTextureUnits()),
          M.push(T),
          re.multiplyMatrices(L.projectionMatrix, L.matrixWorldInverse),
          L.isArrayCamera ? ve.setFromArrayCamera(L) : Gt.setFromProjectionMatrix(re, qe, L.reversedDepth),
          (Le = this.localClippingEnabled),
          (he = Z.init(this.clippingPlanes, Le)),
          (w = ct.get(y, g.length)),
          w.init(),
          g.push(w),
          this.info.render.frame++,
          nt.enabled === !0 && nt.isPresenting === !0)
        ) {
          let _t = R.xr.getDepthSensingMesh();
          _t !== null && Fa(_t, L, -1 / 0, R.sortObjects);
        }
        (Fa(y, L, 0, R.sortObjects),
          w.finish(),
          U !== null && U.updateLights(T.state.lightsArray),
          R.sortObjects === !0 && w.sort(Ut, oe),
          (Ve = nt.enabled === !1 || nt.isPresenting === !1 || nt.hasDepthSensing() === !1),
          Ve && C.addToRenderList(w, y),
          this.info.autoReset === !0 && this.info.reset(),
          he === !0 && Z.beginShadows());
        let z = T.state.shadowsArray;
        if ((at.render(z, y, L), he === !0 && Z.endShadows(), (O && P.hasRenderPass()) === !1)) {
          let _t = w.opaque,
            lt = w.transmissive;
          if ((T.setupLights(), L.isArrayCamera)) {
            let gt = L.cameras;
            if (lt.length > 0)
              for (let St = 0, Nt = gt.length; St < Nt; St++) {
                let kt = gt[St];
                rl(_t, lt, y, kt);
              }
            Ve && C.render(y);
            for (let St = 0, Nt = gt.length; St < Nt; St++) {
              let kt = gt[St];
              sl(w, y, kt, kt.viewport);
            }
          } else (lt.length > 0 && rl(_t, lt, y, L), Ve && C.render(y), sl(w, y, L));
        }
        (et !== null && V === 0 && (Pt.updateMultisampleRenderTarget(et), Pt.updateRenderTargetMipmap(et)),
          O && P.end(R),
          y.isScene === !0 && y.onAfterRender(R, y, L),
          rt.resetDefaultState(),
          (X = -1),
          (Q = null),
          M.pop(),
          M.length > 0
            ? ((T = M[M.length - 1]),
              Pt.setTextureUnits(T.state.textureUnits),
              he === !0 && Z.setGlobalState(R.clippingPlanes, T.state.camera))
            : (T = null),
          g.pop(),
          g.length > 0 ? (w = g[g.length - 1]) : (w = null),
          U !== null && U.renderEnd());
      }));
    function Fa(y, L, G, O) {
      if (y.visible === !1) return;
      if (y.layers.test(L.layers)) {
        if (y.isGroup) G = y.renderOrder;
        else if (y.isLOD) y.autoUpdate === !0 && y.update(L);
        else if (y.isLight) (T.pushLight(y), y.castShadow && T.pushShadow(y));
        else if (y.isSprite) {
          let _t = L.isArrayCamera ? ve : Gt;
          if (!y.frustumCulled || y.intersectsFrustum(_t)) {
            O && pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(re);
            let lt = tt.update(y),
              gt = y.material;
            gt.visible && w.push(y, lt, gt, G, pe.z, null, L);
          }
        } else if (y.isMesh || y.isLine || y.isPoints) {
          let _t = L.isArrayCamera ? ve : Gt;
          if (!y.frustumCulled || y.intersectsFrustum(_t)) {
            let lt = tt.update(y),
              gt = y.material;
            if (
              (O &&
                (y.boundingSphere !== void 0
                  ? (y.boundingSphere === null && y.computeBoundingSphere(), pe.copy(y.boundingSphere.center))
                  : (lt.boundingSphere === null && lt.computeBoundingSphere(), pe.copy(lt.boundingSphere.center)),
                pe.applyMatrix4(y.matrixWorld).applyMatrix4(re)),
              Array.isArray(gt))
            ) {
              let St = lt.groups;
              for (let Nt = 0, kt = St.length; Nt < kt; Nt++) {
                let vt = St[Nt],
                  Vt = gt[vt.materialIndex];
                Vt && Vt.visible && w.push(y, lt, Vt, G, pe.z, vt, L);
              }
            } else gt.visible && w.push(y, lt, gt, G, pe.z, null, L);
          }
        }
      }
      let ht = y.children;
      for (let _t = 0, lt = ht.length; _t < lt; _t++) Fa(ht[_t], L, G, O);
    }
    function sl(y, L, G, O) {
      let { opaque: z, transmissive: ht, transparent: _t } = y;
      (T.setupLightsView(G),
        he === !0 && Z.setGlobalState(R.clippingPlanes, G),
        O && ut.viewport(j.copy(O)),
        z.length > 0 && Ss(z, L, G),
        ht.length > 0 && Ss(ht, L, G),
        _t.length > 0 && Ss(_t, L, G),
        ut.buffers.depth.setTest(!0),
        ut.buffers.depth.setMask(!0),
        ut.buffers.color.setMask(!0),
        ut.setPolygonOffset(!1));
    }
    function rl(y, L, G, O) {
      if ((G.isScene === !0 ? G.overrideMaterial : null) !== null) return;
      if (T.state.transmissionRenderTarget[O.id] === void 0) {
        let vt = ne.has('EXT_color_buffer_half_float') || ne.has('EXT_color_buffer_float');
        T.state.transmissionRenderTarget[O.id] = new Be(1, 1, {
          generateMipmaps: !0,
          type: vt ? an : Ue,
          minFilter: pn,
          samples: Math.max(4, ie.samples),
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: Ht.workingColorSpace,
        });
      }
      let ht = T.state.transmissionRenderTarget[O.id],
        _t = O.viewport || j;
      ht.setSize(_t.z * R.transmissionResolutionScale, _t.w * R.transmissionResolutionScale);
      let lt = R.getRenderTarget(),
        gt = R.getActiveCubeFace(),
        St = R.getActiveMipmapLevel();
      (R.setRenderTarget(ht),
        R.getClearColor(J),
        (pt = R.getClearAlpha()),
        pt < 1 && R.setClearColor(16777215, 0.5),
        R.clear(),
        Ve && C.render(G));
      let Nt = R.toneMapping;
      R.toneMapping = fn;
      let kt = O.viewport;
      if (
        (O.viewport !== void 0 && (O.viewport = void 0),
        T.setupLightsView(O),
        he === !0 && Z.setGlobalState(R.clippingPlanes, O),
        Ss(y, G, O),
        Pt.updateMultisampleRenderTarget(ht),
        Pt.updateRenderTargetMipmap(ht),
        ne.has('WEBGL_multisampled_render_to_texture') === !1)
      ) {
        let vt = !1;
        for (let Vt = 0, le = L.length; Vt < le; Vt++) {
          let te = L[Vt],
            { object: jt, geometry: Se, material: yt, group: Pe } = te;
          if (yt.side === sn && jt.layers.test(O.layers)) {
            let qt = yt.side;
            ((yt.side = Ce), (yt.needsUpdate = !0), al(jt, G, O, Se, yt, Pe), (yt.side = qt), (yt.needsUpdate = !0), (vt = !0));
          }
        }
        vt === !0 && (Pt.updateMultisampleRenderTarget(ht), Pt.updateRenderTargetMipmap(ht));
      }
      (R.setRenderTarget(lt, gt, St), R.setClearColor(J, pt), kt !== void 0 && (O.viewport = kt), (R.toneMapping = Nt));
    }
    function Ss(y, L, G) {
      let O = L.isScene === !0 ? L.overrideMaterial : null;
      for (let z = 0, ht = y.length; z < ht; z++) {
        let _t = y[z],
          { object: lt, geometry: gt, group: St } = _t,
          Nt = _t.material;
        (Nt.allowOverride === !0 && O !== null && (Nt = O), lt.layers.test(G.layers) && al(lt, L, G, gt, Nt, St));
      }
    }
    function al(y, L, G, O, z, ht) {
      (U !== null && z.isNodeMaterial && U.setObject(y, z),
        y.onBeforeRender(R, L, G, O, z, ht),
        y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, y.matrixWorld),
        y.normalMatrix.getNormalMatrix(y.modelViewMatrix),
        z.onBeforeRender(R, L, G, O, y, ht),
        z.transparent === !0 && z.side === sn && z.forceSinglePass === !1
          ? ((z.side = Ce),
            (z.needsUpdate = !0),
            R.renderBufferDirect(G, L, O, z, y, ht),
            (z.side = Hn),
            (z.needsUpdate = !0),
            R.renderBufferDirect(G, L, O, z, y, ht),
            (z.side = sn))
          : R.renderBufferDirect(G, L, O, z, y, ht),
        y.onAfterRender(R, L, G, O, z, ht));
    }
    function ol(y) {
      let L = 0;
      for (let G of y) G.texture !== null && L++;
      return L;
    }
    function Oi(y, L, G) {
      L.isScene !== !0 && (L = ke);
      let O = Et.get(y),
        z = T.state.lights,
        ht = T.state.shadowsArray,
        _t = z.state.version,
        lt = K.getParameters(y, z.state, ht, L, G, T.state.lightProbeGridArray),
        gt = K.getProgramCacheKey(lt),
        St = O.programs;
      ((O.environment = y.isMeshStandardMaterial || y.isMeshLambertMaterial || y.isMeshPhongMaterial ? L.environment : null),
        (O.fog = L.fog));
      let Nt = y.isMeshStandardMaterial || (y.isMeshLambertMaterial && !y.envMap) || (y.isMeshPhongMaterial && !y.envMap);
      ((O.envMap = A.get(y.envMap || O.environment, Nt)),
        (O.envMapRotation = O.environment !== null && y.envMap === null ? L.environmentRotation : y.envMapRotation),
        St === void 0 &&
          (y.addEventListener('dispose', $t), (St = new Map()), (O.programs = St), (O.programVariants = new Map())));
      let kt = St.get(gt);
      if (kt !== void 0) {
        if (O.currentProgram === kt && O.lightsStateVersion === _t) return (cl(y, lt), kt);
      } else
        ((lt.uniforms = K.getUniforms(y)),
          U !== null && y.isNodeMaterial && U.build(y, G, lt),
          y.onBeforeCompile(lt, R),
          (kt = K.acquireProgram(lt, gt)),
          St.set(gt, kt),
          (O.uniforms = lt.uniforms));
      let vt = O.uniforms;
      return (
        ((!y.isShaderMaterial && !y.isRawShaderMaterial) || y.clipping === !0) && (vt.clippingPlanes = Z.uniform),
        cl(y, lt),
        (O.needsLights = ch(y)),
        (O.lightsStateVersion = _t),
        O.needsLights &&
          ((vt.ambientLightColor.value = z.state.ambient),
          (vt.lightProbe.value = z.state.probe),
          (vt.sunLights.value = z.state.sun),
          (vt.sunLightShadows.value = z.state.sunShadow),
          (vt.directionalLights.value = z.state.directional),
          (vt.directionalLightShadows.value = z.state.directionalShadow),
          (vt.spotLights.value = z.state.spot),
          (vt.spotLightShadows.value = z.state.spotShadow),
          (vt.rectAreaLights.value = z.state.rectArea),
          (vt.ltc_1.value = z.state.rectAreaLTC1),
          (vt.ltc_2.value = z.state.rectAreaLTC2),
          (vt.pointLights.value = z.state.point),
          (vt.pointLightShadows.value = z.state.pointShadow),
          (vt.hemisphereLights.value = z.state.hemi),
          (vt.sunShadowMatrix.value = z.state.sunShadowMatrix),
          (vt.sunShadowCascade.value = z.state.sunShadowCascade),
          (vt.directionalShadowMatrix.value = z.state.directionalShadowMatrix),
          (vt.spotLightMatrix.value = z.state.spotLightMatrix),
          (vt.spotLightMap.value = z.state.spotLightMap),
          (vt.pointShadowMatrix.value = z.state.pointShadowMatrix)),
        (O.numLightProbeGrids = ol(T.state.lightProbeGridArray)),
        (O.currentProgram = kt),
        (O.uniformsList = null),
        kt
      );
    }
    function ah(y, L, G, O, z) {
      let ht = Et.get(y),
        _t = ht.currentProgram.id + ',' + O + ',' + z,
        lt = ht.programVariants.get(_t);
      return (
        lt === void 0
          ? ((lt = Oi(y, L, G)), ht.programVariants.set(_t, lt))
          : ((ht.currentProgram = lt), (ht.uniformsList = null), (ht.outputColorSpace = O), (ht.toneMapping = z)),
        lt
      );
    }
    function ll(y) {
      if (y.uniformsList === null) {
        let L = y.currentProgram.getUniforms();
        y.uniformsList = Ui.seqWithValue(L.seq, y.uniforms);
      }
      return y.uniformsList;
    }
    function cl(y, L) {
      let G = Et.get(y);
      ((G.outputColorSpace = L.outputColorSpace),
        (G.batching = L.batching),
        (G.batchingColor = L.batchingColor),
        (G.instancing = L.instancing),
        (G.instancingColor = L.instancingColor),
        (G.instancingMorph = L.instancingMorph),
        (G.skinning = L.skinning),
        (G.morphTargets = L.morphTargets),
        (G.morphNormals = L.morphNormals),
        (G.morphColors = L.morphColors),
        (G.morphTargetsCount = L.morphTargetsCount),
        (G.numClippingPlanes = L.numClippingPlanes),
        (G.numIntersection = L.numClipIntersection),
        (G.vertexAlphas = L.vertexAlphas),
        (G.vertexTangents = L.vertexTangents),
        (G.toneMapping = L.toneMapping));
    }
    function oh(y, L, G, O, z) {
      (L.isScene !== !0 && (L = ke), Pt.resetTextureUnits());
      let ht = L.fog,
        _t = O.isMeshStandardMaterial || O.isMeshLambertMaterial || O.isMeshPhongMaterial ? L.environment : null,
        lt = et === null ? R.outputColorSpace : et.isXRRenderTarget === !0 ? et.texture.colorSpace : Ht.workingColorSpace,
        gt = O.isMeshStandardMaterial || (O.isMeshLambertMaterial && !O.envMap) || (O.isMeshPhongMaterial && !O.envMap),
        St = A.get(O.envMap || _t, gt),
        Nt = O.vertexColors === !0 && !!G.attributes.color && G.attributes.color.itemSize === 4,
        kt = !!G.attributes.tangent && (!!O.normalMap || O.anisotropy > 0),
        vt = !!G.morphAttributes.position,
        Vt = !!G.morphAttributes.normal,
        le = !!G.morphAttributes.color,
        te = fn;
      O.toneMapped && (et === null || et.isXRRenderTarget === !0) && (te = R.toneMapping);
      let jt = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color,
        Se = jt !== void 0 ? jt.length : 0,
        yt = Et.get(O),
        Pe = T.state.lights;
      if (he === !0 && (Le === !0 || y !== Q)) {
        let ae = y === Q && O.id === X;
        Z.setState(O, y, ae);
      }
      let qt = !1,
        qn = !1;
      O.version === yt.__version
        ? (yt.needsLights && yt.lightsStateVersion !== Pe.state.version) ||
          (z.isBatchedMesh && yt.batching === !1) ||
          (!z.isBatchedMesh && yt.batching === !0) ||
          (z.isBatchedMesh && yt.batchingColor === !0 && z._colorsTexture === null) ||
          (z.isBatchedMesh && yt.batchingColor === !1 && z._colorsTexture !== null) ||
          (z.isInstancedMesh && yt.instancing === !1) ||
          (!z.isInstancedMesh && yt.instancing === !0) ||
          (z.isSkinnedMesh && yt.skinning === !1) ||
          (!z.isSkinnedMesh && yt.skinning === !0) ||
          (z.isInstancedMesh && yt.instancingColor === !0 && z.instanceColor === null) ||
          (z.isInstancedMesh && yt.instancingColor === !1 && z.instanceColor !== null) ||
          (z.isInstancedMesh && yt.instancingMorph === !0 && z.morphTexture === null) ||
          (z.isInstancedMesh && yt.instancingMorph === !1 && z.morphTexture !== null) ||
          yt.envMap !== St ||
          (O.fog === !0 && yt.fog !== ht) ||
          (yt.numClippingPlanes !== void 0 &&
            (yt.numClippingPlanes !== Z.numPlanes || yt.numIntersection !== Z.numIntersection)) ||
          yt.vertexAlphas !== Nt ||
          yt.vertexTangents !== kt ||
          yt.morphTargets !== vt ||
          yt.morphNormals !== Vt ||
          yt.morphColors !== le ||
          yt.morphTargetsCount !== Se ||
          yt.numLightProbeGrids !== ol(T.state.lightProbeGridArray)
          ? (qt = !0)
          : (yt.outputColorSpace !== lt || yt.toneMapping !== te) && (qn = !0)
        : ((qt = !0), (yt.__version = O.version));
      let be = yt.currentProgram;
      (qt === !0 || qn === !0) &&
        ((be = qn === !0 ? ah(O, L, z, lt, te) : Oi(O, L, z)), U && O.isNodeMaterial && U.onUpdateProgram(O, be, yt));
      let bs = !1,
        Pn = !1,
        Yn = !1,
        Xt = be.getUniforms(),
        ye = yt.uniforms;
      if (
        (ut.useProgram(be.program) && ((bs = !0), (Pn = !0), (Yn = !0)), O.id !== X && ((X = O.id), (Pn = !0)), bs || Q !== y)
      ) {
        (ut.buffers.depth.getReversed() && y.reversedDepth !== !0 && ((y._reversedDepth = !0), y.updateProjectionMatrix()),
          Xt.setValue(N, 'projectionMatrix', y.projectionMatrix),
          Xt.setValue(N, 'viewMatrix', y.matrixWorldInverse));
        let ge = Xt.map.cameraPosition;
        (ge !== void 0 && ge.setValue(N, on.setFromMatrixPosition(y.matrixWorld)),
          ie.logarithmicDepthBuffer && Xt.setValue(N, 'logDepthBufFC', 2 / (Math.log(y.far + 1) / Math.LN2)),
          (O.isMeshPhongMaterial ||
            O.isMeshToonMaterial ||
            O.isMeshLambertMaterial ||
            O.isMeshBasicMaterial ||
            O.isMeshStandardMaterial ||
            O.isShaderMaterial) &&
            Xt.setValue(N, 'isOrthographic', y.isOrthographicCamera === !0),
          Q !== y && ((Q = y), (Pn = !0), (Yn = !0)));
      }
      if (
        (yt.needsLights &&
          (Pe.state.sunShadowMap.length > 0 && Xt.setValue(N, 'sunShadowMap', Pe.state.sunShadowMap, Pt),
          Pe.state.directionalShadowMap.length > 0 && Xt.setValue(N, 'directionalShadowMap', Pe.state.directionalShadowMap, Pt),
          Pe.state.spotShadowMap.length > 0 && Xt.setValue(N, 'spotShadowMap', Pe.state.spotShadowMap, Pt),
          Pe.state.pointShadowMap.length > 0 && Xt.setValue(N, 'pointShadowMap', Pe.state.pointShadowMap, Pt)),
        z.isSkinnedMesh)
      ) {
        (Xt.setOptional(N, z, 'bindMatrix'), Xt.setOptional(N, z, 'bindMatrixInverse'));
        let ae = z.skeleton;
        ae && (ae.boneTexture === null && ae.computeBoneTexture(), Xt.setValue(N, 'boneTexture', ae.boneTexture, Pt));
      }
      z.isBatchedMesh &&
        (Xt.setOptional(N, z, 'batchingTexture'),
        Xt.setValue(N, 'batchingTexture', z._matricesTexture, Pt),
        Xt.setOptional(N, z, 'batchingIdTexture'),
        Xt.setValue(N, 'batchingIdTexture', z._indirectTexture, Pt),
        Xt.setOptional(N, z, 'batchingColorTexture'),
        z._colorsTexture !== null && Xt.setValue(N, 'batchingColorTexture', z._colorsTexture, Pt));
      let $e = G.morphAttributes;
      if (
        (($e.position !== void 0 || $e.normal !== void 0 || $e.color !== void 0) && $.update(z, G, be),
        (Pn || yt.receiveShadow !== z.receiveShadow) &&
          ((yt.receiveShadow = z.receiveShadow), Xt.setValue(N, 'receiveShadow', z.receiveShadow)),
        (O.isMeshStandardMaterial || O.isMeshLambertMaterial || O.isMeshPhongMaterial) &&
          O.envMap === null &&
          L.environment !== null &&
          (ye.envMapIntensity.value = L.environmentIntensity),
        ye.dfgLUT !== void 0 && (ye.dfgLUT.value = Nm()),
        Pn)
      ) {
        if (
          (Xt.setValue(N, 'toneMappingExposure', R.toneMappingExposure),
          yt.needsLights && lh(ye, Yn),
          ht && O.fog === !0 && st.refreshFogUniforms(ye, ht),
          st.refreshMaterialUniforms(ye, O, mt, At, T.state.transmissionRenderTarget[y.id]),
          yt.needsLights && yt.numLightProbeGrids > 0)
        ) {
          let ae = S,
            ge = 0;
          for (let _n of T.state.lightProbeGridArray)
            _n.texture !== null &&
              ((ae.textures[ge] = _n.texture),
              (ae.min[ge] = _n.boundingBox.min),
              (ae.max[ge] = _n.boundingBox.max),
              (ae.resolution[ge] = _n.resolution),
              ge++);
          for (let _n in ae) ae[_n].length = ge;
          ((ye.probesSH.value = ae.textures),
            (ye.probesMin.value = ae.min),
            (ye.probesMax.value = ae.max),
            (ye.probesResolution.value = ae.resolution));
        }
        Ui.upload(N, ll(yt), ye, Pt);
      }
      if (
        (O.isShaderMaterial && O.uniformsNeedUpdate === !0 && (Ui.upload(N, ll(yt), ye, Pt), (O.uniformsNeedUpdate = !1)),
        O.isSpriteMaterial && Xt.setValue(N, 'center', z.center),
        Xt.setValue(N, 'modelViewMatrix', z.modelViewMatrix),
        Xt.setValue(N, 'normalMatrix', z.normalMatrix),
        Xt.setValue(N, 'modelMatrix', z.matrixWorld),
        O.uniformsGroups !== void 0)
      ) {
        let ae = O.uniformsGroups;
        for (let ge = 0, _n = ae.length; ge < _n; ge++) {
          let ul = ae[ge];
          (bt.update(ul, be), bt.bind(ul, be));
        }
      }
      return be;
    }
    function lh(y, L) {
      ((y.ambientLightColor.needsUpdate = L),
        (y.lightProbe.needsUpdate = L),
        (y.sunLights.needsUpdate = L),
        (y.sunLightShadows.needsUpdate = L),
        (y.directionalLights.needsUpdate = L),
        (y.directionalLightShadows.needsUpdate = L),
        (y.pointLights.needsUpdate = L),
        (y.pointLightShadows.needsUpdate = L),
        (y.spotLights.needsUpdate = L),
        (y.spotLightShadows.needsUpdate = L),
        (y.rectAreaLights.needsUpdate = L),
        (y.hemisphereLights.needsUpdate = L));
    }
    function ch(y) {
      return (
        y.isMeshLambertMaterial ||
        y.isMeshToonMaterial ||
        y.isMeshPhongMaterial ||
        y.isMeshStandardMaterial ||
        y.isShadowMaterial ||
        (y.isShaderMaterial && y.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return q;
    }),
      (this.getActiveMipmapLevel = function () {
        return V;
      }),
      (this.getRenderTarget = function () {
        return et;
      }),
      (this.setRenderTargetTextures = function (y, L, G) {
        let O = Et.get(y);
        ((O.__autoAllocateDepthBuffer = y.resolveDepthBuffer === !1),
          O.__autoAllocateDepthBuffer === !1 && (O.__useRenderToTexture = !1),
          (Et.get(y.texture).__webglTexture = L),
          (Et.get(y.depthTexture).__webglTexture = O.__autoAllocateDepthBuffer ? void 0 : G),
          (O.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (y, L) {
        let G = Et.get(y);
        ((G.__webglFramebuffer = L), (G.__useDefaultFramebuffer = L === void 0));
      }),
      (this.setRenderTarget = function (y, L = 0, G = 0) {
        ((et = y), (q = L), (V = G));
        let O = null,
          z = !1,
          ht = !1;
        if (y) {
          let lt = Et.get(y);
          if (lt.__useDefaultFramebuffer !== void 0) {
            (ut.bindFramebuffer(N.FRAMEBUFFER, lt.__webglFramebuffer),
              j.copy(y.viewport),
              Mt.copy(y.scissor),
              (Dt = y.scissorTest),
              ut.viewport(j),
              ut.scissor(Mt),
              ut.setScissorTest(Dt),
              (X = -1));
            return;
          } else if (lt.__webglFramebuffer === void 0) Pt.setupRenderTarget(y);
          else if (lt.__hasExternalTextures)
            Pt.rebindTextures(y, Et.get(y.texture).__webglTexture, Et.get(y.depthTexture).__webglTexture);
          else if (y.depthBuffer) {
            let Nt = y.depthTexture;
            if (lt.__boundDepthTexture !== Nt) {
              if (Nt !== null && Et.has(Nt) && (y.width !== Nt.image.width || y.height !== Nt.image.height))
                throw new Error('THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.');
              Pt.setupDepthRenderbuffer(y);
            }
          }
          let gt = y.texture;
          (gt.isData3DTexture || gt.isDataArrayTexture || gt.isCompressedArrayTexture) && (ht = !0);
          let St = Et.get(y).__webglFramebuffer;
          (y.isWebGLCubeRenderTarget
            ? (Array.isArray(St[L]) ? (O = St[L][G]) : (O = St[L]), (z = !0))
            : y.samples > 0 && Pt.useMultisampledRTT(y) === !1
              ? (O = Et.get(y).__webglMultisampledFramebuffer)
              : Array.isArray(St)
                ? (O = St[G])
                : (O = St),
            j.copy(y.viewport),
            Mt.copy(y.scissor),
            (Dt = y.scissorTest));
        } else (j.copy(wt).multiplyScalar(mt).floor(), Mt.copy(Jt).multiplyScalar(mt).floor(), (Dt = Qt));
        if (
          (G !== 0 && (O = k),
          ut.bindFramebuffer(N.FRAMEBUFFER, O) && ut.drawBuffers(y, O),
          ut.viewport(j),
          ut.scissor(Mt),
          ut.setScissorTest(Dt),
          z)
        ) {
          let lt = Et.get(y.texture);
          N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + L, lt.__webglTexture, G);
        } else if (ht) {
          let lt = L;
          for (let gt = 0; gt < y.textures.length; gt++) {
            let St = Et.get(y.textures[gt]);
            N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0 + gt, St.__webglTexture, G, lt);
          }
        } else if (y !== null && G !== 0) {
          let lt = Et.get(y.texture);
          N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, lt.__webglTexture, G);
        }
        X = -1;
      }));
    function hl(y) {
      let L = Et.get(y);
      return (
        (L.__readFormat !== y.format || L.__readType !== y.type) &&
          ((L.__readFormat = y.format),
          (L.__readType = y.type),
          (L.__formatReadable = ie.textureFormatReadable(y.format)),
          (L.__typeReadable = ie.textureTypeReadable(y.type))),
        L
      );
    }
    ((this.readRenderTargetPixels = function (y, L, G, O, z, ht, _t, lt = 0) {
      if (!(y && y.isWebGLRenderTarget)) {
        Ct('WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.');
        return;
      }
      let gt = Et.get(y).__webglFramebuffer;
      if ((y.isWebGLCubeRenderTarget && _t !== void 0 && ((gt = gt[_t]), Array.isArray(gt) && (gt = gt[0])), gt)) {
        ut.bindFramebuffer(N.FRAMEBUFFER, gt);
        try {
          let St = y.textures[lt],
            Nt = St.format,
            kt = St.type;
          y.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + lt);
          let vt = hl(St);
          if (vt.__formatReadable === !1) {
            Ct('WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.');
            return;
          }
          if (vt.__typeReadable === !1) {
            Ct('WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.');
            return;
          }
          L >= 0 &&
            L <= y.width - O &&
            G >= 0 &&
            G <= y.height - z &&
            N.readPixels(L, G, O, z, it.convert(Nt), it.convert(kt), ht);
        } finally {
          let St = et !== null ? Et.get(et).__webglFramebuffer : null;
          ut.bindFramebuffer(N.FRAMEBUFFER, St);
        }
      }
    }),
      (this.readRenderTargetPixelsAsync = async function (y, L, G, O, z, ht, _t, lt = 0) {
        if (!(y && y.isWebGLRenderTarget))
          throw new Error('THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.');
        let gt = Et.get(y).__webglFramebuffer;
        if ((y.isWebGLCubeRenderTarget && _t !== void 0 && ((gt = gt[_t]), Array.isArray(gt) && (gt = gt[0])), gt))
          if (L >= 0 && L <= y.width - O && G >= 0 && G <= y.height - z) {
            ut.bindFramebuffer(N.FRAMEBUFFER, gt);
            let St = y.textures[lt],
              Nt = St.format,
              kt = St.type;
            y.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + lt);
            let vt = hl(St);
            if (vt.__formatReadable === !1)
              throw new Error(
                'THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.',
              );
            if (vt.__typeReadable === !1)
              throw new Error(
                'THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.',
              );
            let Vt = N.createBuffer();
            (N.bindBuffer(N.PIXEL_PACK_BUFFER, Vt),
              N.bufferData(N.PIXEL_PACK_BUFFER, ht.byteLength, N.STREAM_READ),
              N.readPixels(L, G, O, z, it.convert(Nt), it.convert(kt), 0),
              N.bindBuffer(N.PIXEL_PACK_BUFFER, null));
            let le = et !== null ? Et.get(et).__webglFramebuffer : null;
            ut.bindFramebuffer(N.FRAMEBUFFER, le);
            let te = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              N.flush(),
              await Mc(N, te, 4),
              N.bindBuffer(N.PIXEL_PACK_BUFFER, Vt),
              N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, ht),
              N.bindBuffer(N.PIXEL_PACK_BUFFER, null),
              N.deleteBuffer(Vt),
              N.deleteSync(te),
              ht
            );
          } else throw new Error('THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.');
      }),
      (this.copyFramebufferToTexture = function (y, L = null, G = 0) {
        let O = Math.pow(2, -G),
          z = Math.floor(y.image.width * O),
          ht = Math.floor(y.image.height * O),
          _t = L !== null ? L.x : 0,
          lt = L !== null ? L.y : 0;
        (Pt.setTexture2D(y, 0), N.copyTexSubImage2D(N.TEXTURE_2D, G, 0, 0, _t, lt, z, ht), ut.unbindTexture());
      }),
      (this.copyTextureToTexture = function (y, L, G = null, O = null, z = 0, ht = 0) {
        let _t,
          lt,
          gt,
          St,
          Nt,
          kt,
          vt,
          Vt,
          le,
          te = y.isCompressedTexture ? y.mipmaps[ht] : y.image;
        if (G !== null)
          ((_t = G.max.x - G.min.x),
            (lt = G.max.y - G.min.y),
            (gt = G.isBox3 ? G.max.z - G.min.z : 1),
            (St = G.min.x),
            (Nt = G.min.y),
            (kt = G.isBox3 ? G.min.z : 0));
        else {
          let Xt = Math.pow(2, -z);
          ((_t = Math.floor(te.width * Xt)),
            (lt = Math.floor(te.height * Xt)),
            y.isDataArrayTexture ? (gt = te.depth) : y.isData3DTexture ? (gt = Math.floor(te.depth * Xt)) : (gt = 1),
            (St = 0),
            (Nt = 0),
            (kt = 0));
        }
        O !== null ? ((vt = O.x), (Vt = O.y), (le = O.z)) : ((vt = 0), (Vt = 0), (le = 0));
        let jt = it.convert(L.format),
          Se = it.convert(L.type),
          yt;
        (L.isData3DTexture
          ? (Pt.setTexture3D(L, 0), (yt = N.TEXTURE_3D))
          : L.isDataArrayTexture || L.isCompressedArrayTexture
            ? (Pt.setTexture2DArray(L, 0), (yt = N.TEXTURE_2D_ARRAY))
            : (Pt.setTexture2D(L, 0), (yt = N.TEXTURE_2D)),
          ut.activeTexture(N.TEXTURE0),
          ut.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, L.flipY),
          ut.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, L.premultiplyAlpha),
          ut.pixelStorei(N.UNPACK_ALIGNMENT, L.unpackAlignment));
        let Pe = ut.getParameter(N.UNPACK_ROW_LENGTH),
          qt = ut.getParameter(N.UNPACK_IMAGE_HEIGHT),
          qn = ut.getParameter(N.UNPACK_SKIP_PIXELS),
          be = ut.getParameter(N.UNPACK_SKIP_ROWS),
          bs = ut.getParameter(N.UNPACK_SKIP_IMAGES);
        (ut.pixelStorei(N.UNPACK_ROW_LENGTH, te.width),
          ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT, te.height),
          ut.pixelStorei(N.UNPACK_SKIP_PIXELS, St),
          ut.pixelStorei(N.UNPACK_SKIP_ROWS, Nt),
          ut.pixelStorei(N.UNPACK_SKIP_IMAGES, kt));
        let Pn = y.isDataArrayTexture || y.isData3DTexture,
          Yn = L.isDataArrayTexture || L.isData3DTexture;
        if (y.isDepthTexture) {
          let Xt = Et.get(y),
            ye = Et.get(L),
            $e = Et.get(Xt.__renderTarget),
            ae = Et.get(ye.__renderTarget);
          (ut.bindFramebuffer(N.READ_FRAMEBUFFER, $e.__webglFramebuffer),
            ut.bindFramebuffer(N.DRAW_FRAMEBUFFER, ae.__webglFramebuffer));
          for (let ge = 0; ge < gt; ge++)
            (Pn &&
              (N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Et.get(y).__webglTexture, z, kt + ge),
              N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Et.get(L).__webglTexture, ht, le + ge)),
              N.blitFramebuffer(St, Nt, St + _t, Nt + lt, vt, Vt, vt + _t, Vt + lt, N.DEPTH_BUFFER_BIT, N.NEAREST));
          (ut.bindFramebuffer(N.READ_FRAMEBUFFER, null), ut.bindFramebuffer(N.DRAW_FRAMEBUFFER, null));
        } else if (z !== 0 || y.isRenderTargetTexture || Et.has(y)) {
          let Xt = Et.get(y),
            ye = Et.get(L);
          (ut.bindFramebuffer(N.READ_FRAMEBUFFER, I), ut.bindFramebuffer(N.DRAW_FRAMEBUFFER, H));
          for (let $e = 0; $e < gt; $e++)
            (Pn
              ? N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, Xt.__webglTexture, z, kt + $e)
              : N.framebufferTexture2D(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Xt.__webglTexture, z),
              Yn
                ? N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ye.__webglTexture, ht, le + $e)
                : N.framebufferTexture2D(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, ye.__webglTexture, ht),
              z !== 0
                ? N.blitFramebuffer(St, Nt, St + _t, Nt + lt, vt, Vt, vt + _t, Vt + lt, N.COLOR_BUFFER_BIT, N.NEAREST)
                : Yn
                  ? N.copyTexSubImage3D(yt, ht, vt, Vt, le + $e, St, Nt, _t, lt)
                  : N.copyTexSubImage2D(yt, ht, vt, Vt, St, Nt, _t, lt));
          (ut.bindFramebuffer(N.READ_FRAMEBUFFER, null), ut.bindFramebuffer(N.DRAW_FRAMEBUFFER, null));
        } else
          Yn
            ? y.isDataTexture || y.isData3DTexture
              ? N.texSubImage3D(yt, ht, vt, Vt, le, _t, lt, gt, jt, Se, te.data)
              : L.isCompressedArrayTexture
                ? N.compressedTexSubImage3D(yt, ht, vt, Vt, le, _t, lt, gt, jt, te.data)
                : N.texSubImage3D(yt, ht, vt, Vt, le, _t, lt, gt, jt, Se, te)
            : y.isDataTexture
              ? N.texSubImage2D(N.TEXTURE_2D, ht, vt, Vt, _t, lt, jt, Se, te.data)
              : y.isCompressedTexture
                ? N.compressedTexSubImage2D(N.TEXTURE_2D, ht, vt, Vt, te.width, te.height, jt, te.data)
                : N.texSubImage2D(N.TEXTURE_2D, ht, vt, Vt, _t, lt, jt, Se, te);
        (ut.pixelStorei(N.UNPACK_ROW_LENGTH, Pe),
          ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT, qt),
          ut.pixelStorei(N.UNPACK_SKIP_PIXELS, qn),
          ut.pixelStorei(N.UNPACK_SKIP_ROWS, be),
          ut.pixelStorei(N.UNPACK_SKIP_IMAGES, bs),
          ht === 0 && L.generateMipmaps === !0 && L.mipmapsAutoUpdate === !0 && N.generateMipmap(yt),
          ut.unbindTexture());
      }),
      (this.initRenderTarget = function (y) {
        Et.get(y).__webglFramebuffer === void 0 && Pt.setupRenderTarget(y);
      }),
      (this.initTexture = function (y) {
        (y.isCubeTexture
          ? Pt.setTextureCube(y, 0)
          : y.isData3DTexture
            ? Pt.setTexture3D(y, 0)
            : y.isDataArrayTexture || y.isCompressedArrayTexture
              ? Pt.setTexture2DArray(y, 0)
              : Pt.setTexture2D(y, 0),
          ut.unbindTexture());
      }),
      (this.resetState = function () {
        ((q = 0), (V = 0), (et = null), ut.reset(), rt.reset());
      }),
      typeof __THREE_DEVTOOLS__ < 'u' && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent('observe', { detail: this })));
  }
  get coordinateSystem() {
    return qe;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    ((e.drawingBufferColorSpace = Ht._getDrawingBufferColorSpace(t)), (e.unpackColorSpace = Ht._getUnpackColorSpace()));
  }
};
export {
  Vr as ACESFilmicToneMapping,
  kr as AdditiveBlending,
  Ce as BackSide,
  Qn as BoxGeometry,
  Ye as BufferAttribute,
  Re as BufferGeometry,
  pr as CanvasTexture,
  mr as CapsuleGeometry,
  gr as CircleGeometry,
  zt as Color,
  _r as ConeGeometry,
  rs as CylinderGeometry,
  Ei as DataTexture,
  zr as DirectionalLight,
  sn as DoubleSide,
  un as Euler,
  Bn as Group,
  Or as HemisphereLight,
  vr as IcosahedronGeometry,
  hr as InstancedMesh,
  yr as LatheGeometry,
  Ee as LinearFilter,
  pn as LinearMipmapLinearFilter,
  Kt as Matrix4,
  ze as Mesh,
  ts as MeshBasicMaterial,
  br as MeshStandardMaterial,
  Ii as PCFShadowMap,
  Ne as PerspectiveCamera,
  wi as PlaneGeometry,
  fr as Points,
  en as Quaternion,
  Je as RGBAFormat,
  Xi as RepeatWrapping,
  De as SRGBColorSpace,
  cr as Scene,
  nn as ShaderMaterial,
  Mr as SphereGeometry,
  Fr as TextureLoader,
  dt as UniformsLib,
  Go as UniformsUtils,
  Lt as Vector2,
  F as Vector3,
  tl as WebGLRenderer,
};
