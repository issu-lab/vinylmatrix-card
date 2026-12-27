const Z = globalThis, yt = Z.ShadowRoot && (Z.ShadyCSS === void 0 || Z.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, vt = /* @__PURE__ */ Symbol(), $t = /* @__PURE__ */ new WeakMap();
let Ut = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== vt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (yt && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = $t.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && $t.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Kt = (a) => new Ut(typeof a == "string" ? a : a + "", void 0, vt), z = (a, ...t) => {
  const e = a.length === 1 ? a[0] : t.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[r + 1], a[0]);
  return new Ut(e, a, vt);
}, Zt = (a, t) => {
  if (yt) a.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = Z.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, a.appendChild(i);
  }
}, Mt = yt ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Kt(e);
})(a) : a;
const { is: te, defineProperty: ee, getOwnPropertyDescriptor: ie, getOwnPropertyNames: ae, getOwnPropertySymbols: se, getPrototypeOf: re } = Object, st = globalThis, qt = st.trustedTypes, oe = qt ? qt.emptyScript : "", ne = st.reactiveElementPolyfillSupport, I = (a, t) => a, ht = { toAttribute(a, t) {
  switch (t) {
    case Boolean:
      a = a ? oe : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, t) {
  let e = a;
  switch (t) {
    case Boolean:
      e = a !== null;
      break;
    case Number:
      e = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(a);
      } catch {
        e = null;
      }
  }
  return e;
} }, Ot = (a, t) => !te(a, t), St = { attribute: !0, type: String, converter: ht, reflect: !1, useDefault: !1, hasChanged: Ot };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), st.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let L = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = St) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && ee(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = ie(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const c = s?.call(this);
      r?.call(this, o), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? St;
  }
  static _$Ei() {
    if (this.hasOwnProperty(I("elementProperties"))) return;
    const t = re(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(I("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(I("properties"))) {
      const e = this.properties, i = [...ae(e), ...se(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(Mt(s));
    } else t !== void 0 && e.push(Mt(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Zt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : ht).toAttribute(e, i.type);
      this._$Em = t, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const r = i.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : ht;
      this._$Em = s;
      const c = o.fromAttribute(e, r.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[t]), i ??= o.getPropertyOptions(t), !((i.hasChanged ?? Ot)(r, e) || i.useDefault && i.reflect && r === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, r] of i) {
        const { wrapped: o } = r, c = this[s];
        o !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, r, c);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
L.elementStyles = [], L.shadowRootOptions = { mode: "open" }, L[I("elementProperties")] = /* @__PURE__ */ new Map(), L[I("finalized")] = /* @__PURE__ */ new Map(), ne?.({ ReactiveElement: L }), (st.reactiveElementVersions ??= []).push("2.1.2");
const xt = globalThis, Ct = (a) => a, et = xt.trustedTypes, Tt = et ? et.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Yt = "$lit$", E = `lit$${Math.random().toFixed(9).slice(2)}$`, It = "?" + E, le = `<${It}>`, P = document, G = () => P.createComment(""), j = (a) => a === null || typeof a != "object" && typeof a != "function", wt = Array.isArray, ce = (a) => wt(a) || typeof a?.[Symbol.iterator] == "function", ct = `[ 	
\f\r]`, Y = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Pt = /-->/g, zt = />/g, M = RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Dt = /'/g, Lt = /"/g, Qt = /^(?:script|style|textarea|title)$/i, Nt = (a) => (t, ...e) => ({ _$litType$: a, strings: t, values: e }), n = Nt(1), y = Nt(2), A = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), Rt = /* @__PURE__ */ new WeakMap(), S = P.createTreeWalker(P, 129);
function Gt(a, t) {
  if (!wt(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Tt !== void 0 ? Tt.createHTML(t) : t;
}
const de = (a, t) => {
  const e = a.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = Y;
  for (let c = 0; c < e; c++) {
    const l = a[c];
    let m, u, p = -1, h = 0;
    for (; h < l.length && (o.lastIndex = h, u = o.exec(l), u !== null); ) h = o.lastIndex, o === Y ? u[1] === "!--" ? o = Pt : u[1] !== void 0 ? o = zt : u[2] !== void 0 ? (Qt.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = M) : u[3] !== void 0 && (o = M) : o === M ? u[0] === ">" ? (o = s ?? Y, p = -1) : u[1] === void 0 ? p = -2 : (p = o.lastIndex - u[2].length, m = u[1], o = u[3] === void 0 ? M : u[3] === '"' ? Lt : Dt) : o === Lt || o === Dt ? o = M : o === Pt || o === zt ? o = Y : (o = M, s = void 0);
    const b = o === M && a[c + 1].startsWith("/>") ? " " : "";
    r += o === Y ? l + le : p >= 0 ? (i.push(m), l.slice(0, p) + Yt + l.slice(p) + E + b) : l + E + (p === -2 ? c : b);
  }
  return [Gt(a, r + (a[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class H {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const c = t.length - 1, l = this.parts, [m, u] = de(t, e);
    if (this.el = H.createElement(m, i), S.currentNode = this.el.content, e === 2 || e === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = S.nextNode()) !== null && l.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(Yt)) {
          const h = u[o++], b = s.getAttribute(p).split(E), k = /([.?@])?(.*)/.exec(h);
          l.push({ type: 1, index: r, name: k[2], strings: b, ctor: k[1] === "." ? he : k[1] === "?" ? ue : k[1] === "@" ? me : rt }), s.removeAttribute(p);
        } else p.startsWith(E) && (l.push({ type: 6, index: r }), s.removeAttribute(p));
        if (Qt.test(s.tagName)) {
          const p = s.textContent.split(E), h = p.length - 1;
          if (h > 0) {
            s.textContent = et ? et.emptyScript : "";
            for (let b = 0; b < h; b++) s.append(p[b], G()), S.nextNode(), l.push({ type: 2, index: ++r });
            s.append(p[h], G());
          }
        }
      } else if (s.nodeType === 8) if (s.data === It) l.push({ type: 2, index: r });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(E, p + 1)) !== -1; ) l.push({ type: 7, index: r }), p += E.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = P.createElement("template");
    return i.innerHTML = t, i;
  }
}
function B(a, t, e = a, i) {
  if (t === A) return t;
  let s = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const r = j(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(a), s._$AT(a, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = s : e._$Cl = s), s !== void 0 && (t = B(a, s._$AS(a, t.values), s, i)), t;
}
class pe {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, s = (t?.creationScope ?? P).importNode(e, !0);
    S.currentNode = s;
    let r = S.nextNode(), o = 0, c = 0, l = i[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let m;
        l.type === 2 ? m = new W(r, r.nextSibling, this, t) : l.type === 1 ? m = new l.ctor(r, l.name, l.strings, this, t) : l.type === 6 && (m = new ge(r, this, t)), this._$AV.push(m), l = i[++c];
      }
      o !== l?.index && (r = S.nextNode(), o++);
    }
    return S.currentNode = P, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class W {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = B(this, t, e), j(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== A && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ce(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && j(this._$AH) ? this._$AA.nextSibling.data = t : this.T(P.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = H.createElement(Gt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(e);
    else {
      const r = new pe(s, this), o = r.u(this.options);
      r.p(e), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = Rt.get(t.strings);
    return e === void 0 && Rt.set(t.strings, e = new H(t)), e;
  }
  k(t) {
    wt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new W(this.O(G()), this.O(G()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = Ct(t).nextSibling;
      Ct(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = d;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = B(this, t, e, 0), o = !j(t) || t !== this._$AH && t !== A, o && (this._$AH = t);
    else {
      const c = t;
      let l, m;
      for (t = r[0], l = 0; l < r.length - 1; l++) m = B(this, c[i + l], e, l), m === A && (m = this._$AH[l]), o ||= !j(m) || m !== this._$AH[l], m === d ? t = d : t !== d && (t += (m ?? "") + r[l + 1]), this._$AH[l] = m;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class he extends rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class ue extends rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class me extends rt {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = B(this, t, e, 0) ?? d) === A) return;
    const i = this._$AH, s = t === d && i !== d || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== d && (i === d || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ge {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    B(this, t);
  }
}
const fe = xt.litHtmlPolyfillSupport;
fe?.(H, W), (xt.litHtmlVersions ??= []).push("3.3.3");
const be = (a, t, e) => {
  const i = e?.renderBefore ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = e?.renderBefore ?? null;
    i._$litPart$ = s = new W(t.insertBefore(G(), r), r, void 0, e ?? {});
  }
  return s._$AI(a), s;
};
const At = globalThis;
let T = class extends L {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = be(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return A;
  }
};
T._$litElement$ = !0, T.finalized = !0, At.litElementHydrateSupport?.({ LitElement: T });
const ye = At.litElementPolyfillSupport;
ye?.({ LitElement: T });
(At.litElementVersions ??= []).push("4.2.2");
const D = { ATTRIBUTE: 1, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, jt = (a) => (...t) => ({ _$litDirective$: a, values: t });
let Ht = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, i) {
    this._$Ct = t, this._$AM = e, this._$Ci = i;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
};
const ve = (a) => a.strings === void 0, xe = {}, Xt = (a, t = xe) => a._$AH = t;
const tt = jt(class extends Ht {
  constructor(a) {
    if (super(a), a.type !== D.PROPERTY && a.type !== D.ATTRIBUTE && a.type !== D.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!ve(a)) throw Error("`live` bindings can only contain a single expression");
  }
  render(a) {
    return a;
  }
  update(a, [t]) {
    if (t === A || t === d) return t;
    const e = a.element, i = a.name;
    if (a.type === D.PROPERTY) {
      if (t === e[i]) return A;
    } else if (a.type === D.BOOLEAN_ATTRIBUTE) {
      if (!!t === e.hasAttribute(i)) return A;
    } else if (a.type === D.ATTRIBUTE && e.getAttribute(i) === t + "") return A;
    return Xt(a), t;
  }
});
const we = jt(class extends Ht {
  constructor() {
    super(...arguments), this.key = d;
  }
  render(a, t) {
    return this.key = a, t;
  }
  update(a, [t, e]) {
    return t !== this.key && (Xt(a), this.key = t), e;
  }
}), g = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  PREVIOUS_TRACK: 16,
  NEXT_TRACK: 32,
  STOP: 4096,
  PLAY: 16384
};
function Wt(a) {
  if (!a || a === "minimal" || a === "ambient") return "vinyl";
  if (a === "minimal_small") return "compact";
  if (a === "classic") return "sl1200";
  if (a === "cassette") return "tape_deck";
  if (["vinyl", "compact", "sl1200", "tape_deck"].includes(a)) return a;
  throw new Error("VinylMatrix: invalid theme.");
}
function Ae(a) {
  return { vinyl: "minimal", compact: "minimal_small", sl1200: "classic", tape_deck: "cassette" }[a];
}
function ke(a) {
  const t = a.entities ?? (a.entity ? [a.entity] : []);
  if (!Array.isArray(t) || t.length === 0 || t.some((i) => typeof i != "string" || !/^media_player\.[a-z0-9_]+$/.test(i)))
    throw new Error("VinylMatrix: configure at least one media_player in entities.");
  const e = Wt(a.theme);
  if (a.artwork_background !== void 0 && typeof a.artwork_background != "boolean") throw new Error("VinylMatrix: artwork_background must be boolean.");
  if (a.color_mode && !["auto", "light", "dark"].includes(a.color_mode)) throw new Error("VinylMatrix: invalid color_mode.");
  if (a.language && !["auto", "en", "it"].includes(a.language)) throw new Error("VinylMatrix: invalid language.");
  if (a.name !== void 0 && typeof a.name != "string") throw new Error("VinylMatrix: name must be text.");
  if (a.show_playlists !== void 0 && typeof a.show_playlists != "boolean") throw new Error("VinylMatrix: show_playlists must be boolean.");
  if (a.playlist_entity !== void 0 && (typeof a.playlist_entity != "string" || !/^media_player\.[a-z0-9_]+$/.test(a.playlist_entity))) throw new Error("VinylMatrix: playlist_entity must be a media_player.");
  if (a.library_type !== void 0 && a.library_type !== "playlists" && a.library_type !== "albums" && a.library_type !== "artists" && a.library_type !== "tracks") throw new Error("VinylMatrix: library_type must be playlists, albums, artists or tracks.");
  return { ...a, library_type: a.library_type ?? "playlists", entities: [...new Set(t)], theme: e, color_mode: a.color_mode ?? "auto", language: a.language ?? "auto" };
}
function w(a) {
  return !!a && !["unavailable", "unknown", "offline"].includes(a.state);
}
function Vt(a) {
  return w(a) && !["off", "standby"].includes(a.state);
}
function Ee(a, t, e) {
  const i = a.filter((s) => t[s]?.state === "playing");
  return e && i.includes(e) ? e : i.length ? i[0] : e && a.includes(e) && w(t[e]) ? e : a.find((s) => w(t[s])) ?? a[0];
}
function x(a, t) {
  const e = a?.attributes.supported_features;
  return Vt(a) && typeof e == "number" && (e & t) === t;
}
function Q(a) {
  return typeof a == "number" && Number.isFinite(a) ? a : void 0;
}
function f(a) {
  return typeof a == "string" ? a : "";
}
function _(a) {
  const t = Q(a?.attributes.media_duration);
  return t !== void 0 && t > 0 ? t : void 0;
}
function R(a, t = Date.now()) {
  const e = Q(a?.attributes.media_position);
  if (e === void 0) return;
  const i = Date.parse(f(a?.attributes.media_position_updated_at)), s = a?.state === "playing" && Number.isFinite(i) ? Math.max(0, (t - i) / 1e3) : 0;
  return Math.max(0, Math.min(e + s, _(a) ?? 1 / 0));
}
function $e(a, t = Date.now()) {
  const e = _(a), i = R(a, t);
  return e === void 0 || i === void 0 ? void 0 : Math.min(1, i / e);
}
function dt(a) {
  return JSON.stringify([a?.attributes.media_content_id, a?.attributes.media_title, a?.attributes.media_artist, a?.attributes.media_duration]);
}
function _t(a) {
  return x(a, g.SEEK) && _(a) !== void 0 && R(a) !== void 0;
}
function K(a) {
  if (a === void 0 || !Number.isFinite(a)) return "—:—";
  const t = Math.max(0, Math.floor(a)), e = Math.floor(t / 3600);
  return `${e ? `${e}:` : ""}${String(Math.floor(t / 60) % 60).padStart(e ? 2 : 1, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function Me(a) {
  if (Vt(a)) {
    if (a.state === "playing") {
      if (x(a, g.PAUSE)) return { service: "media_pause", feature: g.PAUSE, icon: "pause" };
      if (x(a, g.STOP)) return { service: "media_stop", feature: g.STOP, icon: "stop" };
    } else if (x(a, g.PLAY)) return { service: "media_play", feature: g.PLAY, icon: "play" };
  }
}
function ut(a, t = (e) => e) {
  if (typeof a != "string" || !a.trim()) return;
  const e = a.trim();
  if (/^https?:\/\//i.test(e)) return e;
  if (e.startsWith("/") && !e.startsWith("//") && !e.includes("\\")) return t(e);
}
const qe = {
  library: "Library",
  artists: "Artists",
  tracks: "Tracks",
  libraryScope: "Search in",
  myLibrary: "My library",
  allServices: "All services",
  librarySearch: "Search music",
  libraryLoading: "Loading music…",
  libraryEmpty: "No results found.",
  libraryLoadError: "Could not load music. Check Music Assistant and try again.",
  libraryHint: "Open an artist or album to browse. Playing a playlist, album or track replaces this player’s queue.",
  browse: "Open",
  back: "Back",
  playAlbum: "Play album",
  searchPrompt: "Enter a search to explore all connected services.",
  searchLimited: "Showing up to 25 results. Refine your search to find more.",
  searchUnavailable: "Global search is not available in this Music Assistant integration.",
  browseTruncated: "Some items were not returned by Music Assistant.",
  albums: "Albums",
  libraryType: "Music Assistant library content",
  albumSearch: "Search albums",
  albumLoading: "Loading albums…",
  albumEmpty: "No albums found in this Music Assistant library.",
  albumReplace: "Select an album to play now and replace this player’s queue.",
  albumLoadError: "Could not load albums. Check Music Assistant and try again.",
  playlists: "Playlists",
  playlistPlayer: "Play on",
  playlistSearch: "Search playlists",
  playlistLoading: "Loading playlists…",
  playlistStarting: "Sending playback request…",
  playlistReplace: "Select a playlist to play now and replace this player’s queue.",
  playlistEmpty: "No playlists found in this Music Assistant library.",
  loadMore: "Load more",
  retry: "Retry",
  playlistConnectError: "Could not connect to Music Assistant. Check its integration and your Home Assistant permissions.",
  playlistNoTarget: "Add a Music Assistant player to the card or choose a library player in the card settings.",
  playlistLoadError: "Could not load playlists. Check Music Assistant and try again.",
  playlistPlayError: "Playback could not be confirmed. Check the player before trying again.",
  showPlaylists: "Music Assistant library button",
  enabled: "Enabled when Music Assistant is available",
  disabled: "Hidden",
  playlistTarget: "Preferred library player",
  playlistAuto: "Automatic · active Music Assistant player first",
  recordSpeed: "Record animation speed",
  play: "Play",
  pause: "Pause",
  stop: "Stop",
  previous: "Previous track",
  next: "Next track",
  volume: "Volume",
  progress: "Playback position",
  mute: "Mute",
  unmute: "Unmute",
  idle: "Nothing playing",
  paused: "Paused",
  playing: "Playing",
  buffering: "Buffering",
  unavailable: "Player unavailable",
  off: "Off",
  unknown: "Unknown",
  on: "Ready",
  standby: "Standby",
  artist: "Unknown artist",
  loading: "Waiting for Home Assistant",
  error: "The player could not complete the action.",
  players: "Media players · priority order",
  add: "Add player",
  remove: "Remove player",
  name: "Custom name",
  artworkBackground: "Background from album artwork",
  theme: "Style",
  color: "Color mode",
  language: "Language",
  auto: "Automatic",
  light: "Light",
  dark: "Dark",
  vinyl: "Vinyl",
  compact: "Compact",
  sl1200: "SL1200",
  tape_deck: "Tape Deck",
  searchPlayers: "Search media players",
  choosePlayer: "Choose a media player",
  noPlayers: "No matching media players",
  hint: "The playing player is selected automatically. Order determines priority when the card first opens."
}, Se = {
  library: "Libreria",
  artists: "Artisti",
  tracks: "Brani",
  libraryScope: "Cerca in",
  myLibrary: "La mia libreria",
  allServices: "Tutti i servizi",
  librarySearch: "Cerca musica",
  libraryLoading: "Caricamento musica…",
  libraryEmpty: "Nessun risultato trovato.",
  libraryLoadError: "Impossibile caricare la musica. Controlla Music Assistant e riprova.",
  libraryHint: "Apri un artista o un album per esplorarlo. Riprodurre una playlist, un album o un brano sostituisce la coda di questo lettore.",
  browse: "Apri",
  back: "Indietro",
  playAlbum: "Riproduci album",
  searchPrompt: "Inserisci una ricerca per esplorare tutti i servizi collegati.",
  searchLimited: "Sono mostrati fino a 25 risultati. Affina la ricerca per trovarne altri.",
  searchUnavailable: "La ricerca globale non è disponibile in questa integrazione Music Assistant.",
  browseTruncated: "Music Assistant non ha restituito tutti gli elementi.",
  albums: "Album",
  libraryType: "Contenuto della libreria di Music Assistant",
  albumSearch: "Cerca album",
  albumLoading: "Caricamento album…",
  albumEmpty: "Nessun album trovato nella libreria di Music Assistant.",
  albumReplace: "Seleziona un album per riprodurlo subito e sostituire la coda di questo lettore.",
  albumLoadError: "Impossibile caricare gli album. Controlla Music Assistant e riprova.",
  playlists: "Playlist",
  playlistPlayer: "Riproduci su",
  playlistSearch: "Cerca playlist",
  playlistLoading: "Caricamento playlist…",
  playlistStarting: "Invio richiesta di riproduzione…",
  playlistReplace: "Seleziona una playlist per riprodurla subito e sostituire la coda di questo lettore.",
  playlistEmpty: "Nessuna playlist trovata nella libreria di Music Assistant.",
  loadMore: "Carica altri risultati",
  retry: "Riprova",
  playlistConnectError: "Connessione a Music Assistant non riuscita. Controlla l’integrazione e i tuoi permessi in Home Assistant.",
  playlistNoTarget: "Aggiungi alla card un lettore Music Assistant oppure scegli il lettore della libreria nelle impostazioni della card.",
  playlistLoadError: "Impossibile caricare le playlist. Controlla Music Assistant e riprova.",
  playlistPlayError: "Riproduzione non confermata. Controlla il lettore prima di riprovare.",
  showPlaylists: "Pulsante libreria Music Assistant",
  enabled: "Attivo quando Music Assistant è disponibile",
  disabled: "Nascosto",
  playlistTarget: "Lettore preferito per la libreria",
  playlistAuto: "Automatico · prima il lettore Music Assistant attivo",
  recordSpeed: "Velocità animazione disco",
  play: "Riproduci",
  pause: "Pausa",
  stop: "Ferma",
  previous: "Brano precedente",
  next: "Brano successivo",
  volume: "Volume",
  progress: "Posizione di riproduzione",
  mute: "Disattiva audio",
  unmute: "Riattiva audio",
  idle: "Nessuna riproduzione",
  paused: "In pausa",
  playing: "In riproduzione",
  buffering: "Caricamento",
  unavailable: "Lettore non disponibile",
  off: "Spento",
  unknown: "Sconosciuto",
  on: "Pronto",
  standby: "Standby",
  artist: "Artista sconosciuto",
  loading: "In attesa di Home Assistant",
  error: "Il lettore non ha completato il comando.",
  players: "Lettori multimediali · ordine di priorità",
  add: "Aggiungi lettore",
  remove: "Rimuovi lettore",
  name: "Nome personalizzato",
  artworkBackground: "Sfondo dalla copertina",
  theme: "Stile",
  color: "Colore",
  language: "Lingua",
  auto: "Automatico",
  light: "Chiaro",
  dark: "Scuro",
  vinyl: "Vinyl",
  compact: "Compact",
  sl1200: "SL1200",
  tape_deck: "Tape Deck",
  searchPlayers: "Cerca lettori multimediali",
  choosePlayer: "Scegli un lettore multimediale",
  noPlayers: "Nessun lettore corrispondente",
  hint: "Viene selezionato automaticamente il lettore in riproduzione. L’ordine determina la priorità all’apertura della card."
};
function C(a, t) {
  return (a?.language && a.language !== "auto" ? a.language : t?.locale?.language ?? t?.language ?? "en").toLowerCase().startsWith("it") ? Se : qe;
}
function q(a) {
  const t = {
    play: "M8 5v14l11-7Z",
    pause: "M8 5v14M16 5v14",
    stop: "M6 6h12v12H6Z",
    previous: "M5 5v14M19 5 8 12l11 7Z",
    next: "M19 5v14M5 5l11 7-11 7Z",
    volume: "M4 9v6h4l5 4V5L8 9ZM17 8c3 2 3 6 0 8M20 5c5 4 5 10 0 14",
    mute: "M4 9v6h4l5 4V5L8 9ZM17 9l5 6M22 9l-5 6",
    albums: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4",
    playlists: "M3 6h12M3 11h12M3 16h7M18 8v10M18 8l4 1M18 18a2.5 2 0 1 1-5 0a2.5 2 0 1 1 5 0",
    progress: "M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0"
  };
  return y`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${t[a] ?? t.play}/></svg>`;
}
function Ce() {
  return y`<svg class="tonearm reference-arm" viewBox="0 0 1000 837" aria-hidden="true">
    <defs>
      <linearGradient id="vm-metal" x1="0" x2="1"><stop stop-color="#1b1b1b"/><stop offset=".24" stop-color="#747474"/><stop offset=".46" stop-color="#ededeb"/><stop offset=".65" stop-color="#939392"/><stop offset="1" stop-color="#292929"/></linearGradient>
      <linearGradient id="vm-head" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#353535"/><stop offset="1" stop-color="#101010"/></linearGradient>
      <radialGradient id="vm-pivot"><stop stop-color="#6f706e"/><stop offset=".62" stop-color="#484947"/><stop offset="1" stop-color="#202120"/></radialGradient>
    </defs>
    <g class="reference-rest"><path d="M889 578h24m-12-12v28"/></g>
    <g class="arm-moving">
      <path d="M870 68 856 194 828 532Q823 603 802 633L776 660" fill="none" stroke="#0008" stroke-width="14" transform="translate(3 3)"/>
      <path d="M870 68 856 194 828 532Q823 603 802 633L776 660" fill="none" stroke="#414141" stroke-width="10"/>
      <path d="M868 68 854 194 826 532Q821 601 800 632L774 658" fill="none" stroke="#c4c4c2" stroke-width="5"/>
      <path d="M867 68 853 194 825 532Q820 601 799 632L773 658" fill="none" stroke="#fff9" stroke-width="1.5"/>
      <rect x="839" y="93" width="53" height="42" rx="2" fill="url(#vm-metal)" stroke="#222" stroke-width="2" transform="rotate(6 865 114)"/>
      <circle cx="856" cy="194" r="29" fill="#111" stroke="#41413e" stroke-width="3"/>
      <circle cx="856" cy="194" r="17" fill="url(#vm-pivot)" stroke="#bfc0bb" stroke-width="2.5"/>
      <g transform="translate(774 659) rotate(39)">
        <path class="stylus" d="M0 44v20" stroke="#93938e" stroke-width="2"/>
        <rect x="-19" y="-8" width="38" height="65" rx="12" fill="url(#vm-head)" stroke="#141414" stroke-width="2"/>
        <circle cx="0" cy="32" r="7" fill="#181818" stroke="#d3d5cf" stroke-width="2"/>
      </g>
    </g>
  </svg>`;
}
const Te = z`
  :host { display:block; min-width:0; container-type:inline-size; }
  * { box-sizing:border-box; }
  .card { --surface:#edece8; --ink:#292c2e; --muted:#656866; --line:rgba(55,58,58,.23);
    --arm:#c2c4c2; --disc:#171919; --button:#303334; --button-ink:#fafafa;
    display:block; position:relative; isolation:isolate; overflow:hidden; border-radius:var(--ha-card-border-radius,18px);
    border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,rgba(125,125,125,.18));
    background:var(--surface); color:var(--ink); font-family:var(--primary-font-family,system-ui,sans-serif);
    padding:16px; box-shadow:var(--ha-card-box-shadow,none);
  }
  .card.dark { --surface:#282c2e; --ink:#f0efec; --muted:#bbbcb8; --line:rgba(225,225,225,.25); --arm:#b9bcb9; --button:#f1f0ec; --button-ink:#242728; }
  .backdrop { position:absolute; z-index:-2; inset:-35px; width:calc(100% + 70px); height:calc(100% + 70px); object-fit:cover; filter:blur(30px) saturate(.35); opacity:.27; pointer-events:none; }
  vinylmatrix-playlists:not([open]):not([starting]) { display:none; }
  vinylmatrix-playlists { grid-column:1 / -1; margin-top:8px; }
  .minimal vinylmatrix-playlists { margin:8px 10% 0; }
  .classic vinylmatrix-playlists,.cassette vinylmatrix-playlists { margin:0 4% 16px; }
  .stage { display:grid; grid-template-columns:minmax(0,1fr); align-items:stretch; gap:2px; }
  .deck { position:relative; min-width:0; aspect-ratio:320 / 300; }
  .record { position:absolute; z-index:0; width:82%; aspect-ratio:1; left:1%; top:8%; border-radius:50%; background:var(--disc);
    box-shadow:0 2px 5px #0003,inset 0 0 0 1px #8885; overflow:hidden; }
  .record::after { content:""; position:absolute; inset:1%; border-radius:50%; pointer-events:none;
    background:repeating-radial-gradient(circle at center,transparent 0 2px,#ffffff08 2.3px 2.7px),conic-gradient(from 35deg,transparent,#ffffff12 12%,transparent 26%,transparent 45%,#ffffff0c 62%,transparent 77%); }
  .rotor { position:absolute; inset:0; border-radius:50%; animation:spin var(--record-period,12s) linear infinite; animation-play-state:paused; }
  .playing .rotor { animation-play-state:running; }
  .cover { position:absolute; z-index:1; inset:12%; border-radius:50%; overflow:hidden;
    background:radial-gradient(circle at 25% 30%,#bcb5a4,transparent 60%),linear-gradient(145deg,#8d928b,#343d3a); box-shadow:0 0 0 1px #ffffff15; }
  .cover img { width:100%; height:100%; object-fit:cover; display:block; }
  /* Keep the printed label upright even when playback stopped mid-revolution. */
  .rotor.parked { animation-name:none; }
  .idle-label { position:absolute; inset:0;
    background:repeating-radial-gradient(circle,#846d4c0a 0 1px,transparent 1px 3px),radial-gradient(circle,#faf4e5,#e9deca); }
  .idle-label img { position:absolute; top:56%; left:22.5%; width:55%; height:auto;
    filter:grayscale(1) sepia(1) brightness(1.35); opacity:.77; mix-blend-mode:multiply; }
  .idle .sleeve,.idle .album { box-shadow:1px 2px 6px #0003; }
  .idle .album { position:relative; }
  .sleeve .idle-label,.album .idle-label { display:grid; place-items:center;
    background:repeating-linear-gradient(5deg,#916e4208 0 1px,transparent 1px 3px),radial-gradient(ellipse at 38% 36%,#faf4e5,#e9deca);
    box-shadow:inset 0 0 0 1px #71552f26; }
  .card .idle-label img { object-fit:contain; }
  .sleeve .idle-label img,.cassette .album .idle-label img { position:static; width:71%; height:auto; }
  .cassette .album .idle-label img { width:84%; }
  .fallback { width:100%; height:100%; display:grid; place-items:center; color:#f1efdfb3; font-size:clamp(24px,14cqi,80px); font-weight:200; }
  .spindle { position:absolute; z-index:3; left:50%; top:50%; width:9px; height:9px; border-radius:50%; transform:translate(-50%,-50%); background:linear-gradient(135deg,#eceee9,#808786); box-shadow:0 1px 2px #0007; }
  .tonearm { position:absolute; z-index:1; inset:0; width:100%; height:100%; overflow:visible; pointer-events:none; }
  .arm-moving { transform-origin:260px 44px; transform:rotate(-4deg); transition:transform 900ms cubic-bezier(.4,0,.2,1); }
  .playing .arm-moving { transform:rotate(14deg); }
  .shaft { stroke:var(--arm); stroke-width:4; fill:none; stroke-linecap:round; }
  .shaft-shadow { stroke:#0004; stroke-width:6; fill:none; transform:translate(1px,1px); }
  .pivot-outer { fill:#292c2b; stroke:#555b59; stroke-width:1; }
  .pivot { fill:#818582; stroke:#d1d4cc; stroke-width:1; }
  .weight { fill:#8f9490; stroke:#c8ccc4; stroke-width:.5; }
  .cartridge { fill:#282d2a; stroke:#666e67; stroke-width:.5; }
  .needle,.arm-rest { stroke:#888e86; stroke-width:2; fill:none; }
  .screw { fill:none; stroke:#b9c1b6; stroke-width:1; }
  .meta { min-width:0; margin:9px 0 8px; }
  .title { margin:0; font-size:clamp(16px,5.2cqi,23px); line-height:1.3; letter-spacing:-.025em; font-weight:550; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
  .artist { margin:4px 0 0; font-size:clamp(12px,3.7cqi,15px); line-height:1.4; color:var(--muted); overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
  .player { margin:0; font-size:10px; letter-spacing:.025em; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .player .dot { display:inline-block; width:4px; height:4px; border-radius:50%; background:currentColor; margin:0 5px 2px 0; }
  .horizontal { margin-top:12px; }
  .times { display:flex; justify-content:space-between; font-size:10px; color:var(--muted); font-variant-numeric:tabular-nums; margin-top:-3px; }
  .vertical { display:flex; flex:1; min-width:0; flex-direction:column; align-items:center; justify-content:space-between; gap:4px; }
  .vertical > svg { width:16px; height:16px; flex-shrink:0; }
  .vertical input[type=range] { writing-mode:vertical-lr; direction:rtl; width:28px; height:100%; min-height:45px; flex:1; padding:8px 10px; }
  .vertical output { height:12px; font-size:9px; color:var(--muted); font-variant-numeric:tabular-nums; }
  input[type=range] { display:block; appearance:none; background:transparent; color:var(--ink); accent-color:var(--ink); width:100%; height:28px; padding:10px 0; margin:0; cursor:pointer; touch-action:pan-y; }
  .vertical input[type=range] { touch-action:pan-x; }
  input[type=range]::-webkit-slider-runnable-track { background:var(--line); height:3px; border-radius:3px; }
  input[type=range]::-webkit-slider-thumb { appearance:none; background:var(--ink); border:0; width:10px; height:10px; border-radius:50%; margin-top:-3.5px; }
  .vertical input[type=range]::-webkit-slider-runnable-track { width:3px; height:100%; }
  .vertical input[type=range]::-webkit-slider-thumb { margin-top:0; margin-left:-3.5px; }
  input[type=range]::-moz-range-track { background:var(--line); height:3px; border-radius:3px; }
  input[type=range]::-moz-range-thumb { background:var(--ink); border:0; width:10px; height:10px; border-radius:50%; }
  .vertical input[type=range]::-moz-range-track { width:3px; height:100%; }
  input[type=range]:disabled { cursor:default; opacity:.32; }
  input[type=range]:disabled::-webkit-slider-thumb { opacity:0; }
  .transport { display:flex; justify-content:center; align-items:center; gap:12px; margin-top:9px; }
  button { border:0; font:inherit; color:inherit; background:transparent; cursor:pointer; display:grid; place-items:center; width:38px; height:38px; padding:8px; border-radius:50%; flex-shrink:0; }
  button svg { width:21px; height:21px; }
  button.primary { background:var(--button); color:var(--button-ink); width:46px; height:46px; }
  button:disabled { opacity:.3; cursor:default; }
  button:hover:enabled { background:color-mix(in srgb,var(--ink),transparent 90%); }
  button.primary:hover:enabled { background:var(--button); filter:brightness(.92); }
  button:focus-visible,input:focus-visible { outline:2px solid var(--ink); outline-offset:2px; }
  .volume-popover { display:flex; align-items:center; gap:5px; padding:4px 8px; margin:8px 0 0; border-radius:10px; background:var(--line); }
  .volume-popover output { font-size:11px; min-width:32px; text-align:right; }
  .volume-popover button { width:30px; height:30px; }
  .error { font-size:12px; padding:8px; margin:8px 0 0; border:1px solid var(--muted); border-radius:8px; }
  .empty { padding:24px; color:var(--primary-text-color,#777); font-size:14px; }
  @keyframes spin { to { transform:rotate(360deg); } }
  @media (prefers-reduced-motion:reduce) { .rotor { animation:none; } .arm-moving { transition:none; } }
  @container (max-width:280px) { .card { padding:10px; } .stage.lateral { grid-template-columns:minmax(0,1fr) 54px; } .transport { gap:5px; } .side { padding-top:8px; } .title { font-size:16px; } }
`, Pe = z`
  .card.minimal {
    --surface:#dedbd6; --ink:#292827; --muted:#615e5a; --line:#57534d55;
    padding:0 0 8.7cqi; border:0; border-radius:12px;
    background:radial-gradient(ellipse at 23% 14%,#eeeae244,transparent 60%),linear-gradient(145deg,#dedbd6,#bcb8b1);
  }
  .card.minimal.dark {
    --surface:#343230; --ink:#f3f2ef; --muted:#c1beba; --line:#c6c3bf66;
    --button:#f0efec; --button-ink:#30302f;
    background:radial-gradient(ellipse at 23% 12%,#8d877c55,transparent 63%),linear-gradient(145deg,#494640,#2c2b2a);
  }
  .minimal .backdrop { opacity:.22; filter:blur(4cqi) saturate(.08); inset:-8%; width:116%; height:116%; }
  .minimal::after { content:""; position:absolute; z-index:-1; inset:0; pointer-events:none; background:linear-gradient(180deg,transparent 48%,var(--surface) 100%); opacity:.55; }
  /* Use the artwork itself as a smooth color field: no canvas/CORS sampling.
     Neutral overlays keep both color modes readable, including bright covers. */
  .card.artwork-background .backdrop { filter:blur(60px) saturate(.8); opacity:1; inset:-90px; width:calc(100% + 180px); height:calc(100% + 180px); }
  .card.artwork-background::after { content:""; position:absolute; z-index:-1; inset:0; pointer-events:none; opacity:1; background:linear-gradient(155deg,#ffffffe0,#ffffffa8 52%,#ffffffcc); }
  .card.dark.artwork-background::after { background:linear-gradient(155deg,#151923b3,#151923c9 52%,#151923eb); }
  /* WebKit can collapse an empty aspect-ratio grid item to 0 × 0. */
  .minimal .stage { display:block; }
  .minimal .deck { width:100%; height:83.7cqi; aspect-ratio:auto; }
  .minimal .record {
    left:13.8%; top:8.24%; width:72.3%; background:#080808;
    box-shadow:0 .5cqi 1.1cqi #0007,inset 0 0 0 .65cqi #080808,inset 0 0 0 .9cqi #343434;
  }
  .minimal .record::after {
    inset:1%; z-index:1;
    background:repeating-radial-gradient(circle,transparent 0 1px,#ffffff0b 1.3px,transparent 1.7px),conic-gradient(from -20deg,#0b0b0b,#353535 7%,#121212 15%,#060606 28%,#181818 41%,#333 51%,#111 61%,#070707 76%,#171717 91%,#0b0b0b);
    box-shadow:inset 0 0 .8cqi #000;
  }
  .minimal .rotor { z-index:2; }
  .minimal .cover { inset:27%; box-shadow:0 0 0 .8cqi #080808,0 0 0 .95cqi #8884; }
  .minimal .spindle { width:3%; height:3%; background:radial-gradient(circle at 35% 27%,#fff 0%,#d4d5d2 16%,#929490 35%,#444 68%,#151515 100%); box-shadow:.1cqi .3cqi .35cqi #000a; }
  .minimal .arm-moving { transform-origin:856px 194px; transform:rotate(-15deg); filter:drop-shadow(.2cqi .3cqi .25cqi #0006); }
  /* Sweep the stylus from the outer grooves to just outside the artwork. */
  .minimal.playing .arm-moving { transform:rotate(calc(3deg + 19deg * var(--arm-progress,.35))); transition:transform 1s linear; }
  .reference-rest { fill:none; stroke:#8d8d8870; stroke-width:3; opacity:1; transition:opacity .3s; }
  .minimal.playing .reference-rest { opacity:0; }
  .minimal .meta { text-align:center; margin:1.6cqi 8% 0; }
  .minimal .title { font-size:clamp(16px,4.75cqi,48px); line-height:1.25; font-weight:600; letter-spacing:0; }
  .minimal .artist { font-size:clamp(12px,3.65cqi,37px); line-height:1.35; margin:.9cqi 0 0; font-weight:400; }
  .minimal .player { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
  .minimal > .horizontal { margin:.8cqi 10% 0; }
  .minimal input[type=range] { height:4cqi; min-height:22px; padding:0; }
  .minimal input[type=range]::-webkit-slider-runnable-track { height:max(2px,.65cqi); background:linear-gradient(to right,var(--ink) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .minimal input[type=range]::-webkit-slider-thumb { width:max(9px,2.4cqi); height:max(9px,2.4cqi); margin-top:min(-3.5px,-.875cqi); }
  .minimal input[type=range]::-moz-range-track { height:max(2px,.65cqi); background:linear-gradient(to right,var(--ink) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .minimal input[type=range]::-moz-range-thumb { width:max(9px,2.4cqi); height:max(9px,2.4cqi); }
  .minimal .times { font-size:clamp(10px,2.45cqi,25px); line-height:1.3; margin-top:0; }
  .minimal .transport { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); margin:1.5cqi 10% 0; gap:0; }
  .minimal .transport button { justify-self:center; width:max(32px,7cqi); height:max(32px,7cqi); padding:1.2cqi; }
  .minimal .transport button:nth-child(1) { grid-column:2; }
  .minimal .transport button svg { width:5.5cqi; height:5.5cqi; min-width:17px; min-height:17px; }
  .minimal .transport .primary { width:max(40px,11cqi); height:max(40px,11cqi); }
  .minimal .transport .primary svg { width:6.3cqi; height:6.3cqi; min-width:24px; min-height:24px; stroke-width:3.5; }
  .minimal .transport button:not(.primary) svg { fill:currentColor; }
  .minimal .transport button:nth-child(4) svg,.minimal .transport .playlist-toggle svg { fill:none; }
  .minimal .transport .playlist-toggle { grid-column:1; grid-row:1; }
  .minimal .transport .playlist-toggle span { display:none; }
  .minimal .volume-popover { margin:3cqi 10% 0; }
  .minimal .volume-popover .horizontal { margin:0; }
  .minimal .error { margin:3cqi 10% 0; }
  @media(prefers-reduced-motion:reduce) { .minimal .arm-moving,.minimal.playing .arm-moving,.reference-rest { transition:none; } }
`, ze = z`
  .card.minimal_small {
    --surface:#dedbd6; --ink:#292827; --muted:#615e5a; --line:#57534d55;
    display:grid; grid-template-columns:minmax(0,34%) minmax(0,1fr); gap:0 14px;
    align-items:center; padding:16px;
    background:radial-gradient(ellipse at 23% 14%,#eeeae244,transparent 60%),linear-gradient(145deg,#dedbd6,#bcb8b1);
  }
  .card.minimal_small.dark {
    --surface:#343230; --ink:#f3f2ef; --muted:#c1beba; --line:#c6c3bf66;
    --button:#f0efec; --button-ink:#30302f;
    background:radial-gradient(ellipse at 23% 12%,#8d877c55,transparent 63%),linear-gradient(145deg,#494640,#2c2b2a);
  }
  .minimal_small .backdrop { opacity:.16; filter:blur(20px) saturate(.08); }
  .small-art { position:relative; min-width:0; width:100%; aspect-ratio:1.25; }
  .minimal_small .record { width:76%; left:24%; left:calc(24% + min(5%,10px)); top:2.5%; background:#0c0c0c; box-shadow:0 2px 6px #0006; }
  .minimal_small .record::after { display:none; }
  .minimal_small .rotor {
    background:
      repeating-radial-gradient(circle,#fff0 0 1.5px,#ffffff17 1.7px 2px,#0004 2.2px 2.6px),
      repeating-conic-gradient(from 64deg,#0b0b0c 0deg,#222326 12deg,#858582 24deg,#484849 29deg,
        #191a1c 42deg,#09090a 72deg,#222326 98deg,#47484a 104deg,#161719 119deg,#0b0b0c 180deg);
    box-shadow:inset 0 0 0 1.4px #060607,inset 0 0 0 2px #ffffff38;
  }
  .small-label { position:absolute; inset:30%; border-radius:50%;
    background:conic-gradient(#e9dec6 0 31%,#665745 31% 35%,#e9dec6 35% 77%,#665745 77% 81%,#e9dec6 81%);
    box-shadow:0 0 0 2px #080808,0 0 0 3px #ffffff21; }
  .minimal_small .spindle { width:4px; height:4px; }
  .sleeve { position:absolute; z-index:4; left:0; top:2.5%; width:76%; aspect-ratio:1; overflow:hidden; border-radius:4px;
    background:linear-gradient(145deg,#8d928b,#343d3a); box-shadow:2px 2px 7px #0006,inset 0 0 0 1px #ffffff18; }
  .sleeve img { display:block; width:100%; height:100%; object-fit:cover; }
  .sleeve .fallback { font-size:clamp(24px,8cqi,60px); }
  .small-footer { min-width:0; }
  .minimal_small .meta { margin:0; }
  .minimal_small .title { font-size:clamp(13px,3.6cqi,20px); line-height:1.3; font-weight:600; letter-spacing:0; }
  .minimal_small .artist { font-size:clamp(11px,2.8cqi,14px); margin:3px 0 0; }
  .minimal_small .player { margin:3px 0 0; font-size:10px; }
  .minimal_small .horizontal { margin:5px 0 0; }
  .minimal_small input[type=range] { height:26px; }
  .minimal_small input[type=range]::-webkit-slider-runnable-track { background:linear-gradient(to right,var(--ink) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .minimal_small input[type=range]::-moz-range-track { background:linear-gradient(to right,var(--ink) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .minimal_small .times { font-size:10px; }
  .minimal_small .transport { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:0; margin:5px 0 0; }
  .minimal_small .transport.has-playlists { grid-template-columns:repeat(5,minmax(0,1fr)); }
  .minimal_small .transport .playlist-toggle span { display:none; }
  .minimal_small .transport button { justify-self:center; width:100%; max-width:44px; height:44px; padding:6px; }
  .minimal_small .transport .primary { width:36px; max-width:100%; height:36px; }
  .minimal_small .transport button svg { width:19px; height:19px; }
  .minimal_small .volume-popover,.minimal_small .error { grid-column:1 / -1; }
  .minimal_small .volume-popover .horizontal { margin:0; }
  @container(max-width:300px) {
    .card.minimal_small { padding:10px; column-gap:10px; grid-template-columns:minmax(0,31%) minmax(0,1fr); }
    .minimal_small.idle .title { white-space:normal; min-height:2.6em; }
    .minimal_small.idle .artist { display:none; }
    .minimal_small .player { font-size:9px; }
    .minimal_small .transport button { padding:4px; }
  }
`, De = z`
  .card.classic {
    --surface:#c9c9c9; --ink:#2b2b2b; --muted:#656565; --line:#39393944;
    padding:0; border:1px solid #95959566; border-radius:3.2cqi;
    background:repeating-linear-gradient(95deg,#ffffff01 0 1px,#00000001 1px 2px),linear-gradient(125deg,#e4e4e4,#c8c8c8 48%,#b6b6b6);
    box-shadow:inset 0 1px 1px #ffffff77,0 1.5cqi 3cqi #00000033;
  }
  .card.classic.dark {
    --surface:#2b2b2b; --ink:#efefef; --muted:#b2b2b2; --line:#c9c9c933;
    border-color:#8d8d8d33;
    background:repeating-linear-gradient(95deg,#ffffff01 0 1px,#00000002 1px 2px),linear-gradient(120deg,#3c3c3c,#2a2a2a 58%,#252525);
  }
  /* Keep the deck sized even when WebKit lays out an empty grid item. */
  .classic .stage { display:block; }
  .classic .deck { width:100%; height:58.6cqi; aspect-ratio:auto; }
  .classic .platter-rim { position:absolute; left:13.5%; top:1.29cqi; width:56.2%; height:auto; aspect-ratio:1; filter:drop-shadow(.2cqi .5cqi .45cqi #000000aa); }
  .classic .record {
    width:51.4%; left:15.9%; top:3.69cqi; background:#0a0a0a; border:0; outline:0;
    box-shadow:inset 0 0 0 .15cqi #070707,inset 0 0 0 .4cqi #242424;
  }
  .classic .record::after {
    inset:.6%; z-index:1;
    background:repeating-radial-gradient(circle,transparent 0 1px,#ffffff05 1.3px,transparent 1.8px),conic-gradient(from -25deg,#080808,#363636 7%,#181818 17%,#080808 30%,#1a1a1a 43%,#323232 53%,#141414 63%,#090909 78%,#171717 92%,#080808);
  }
  .classic .rotor { z-index:2; animation-duration:var(--record-period); }
  .classic .cover { inset:32.5%; box-shadow:0 0 0 .15cqi #99999999,0 0 0 .9cqi #0a0a0a; }
  .classic .spindle { width:2.8%; height:2.8%; background:radial-gradient(circle at 34% 27%,#ffffff,#c9c9c9 20%,#737373 42%,#282828 80%); box-shadow:.12cqi .25cqi .35cqi #000000cc; }
  .classic .arm-moving { transform-origin:814px 120px; transform:rotate(-31deg); transition:transform 1.2s cubic-bezier(.4,0,.2,1); }
  /* The S arm needs a shorter sweep than Minimal to stay outside its label. */
  .classic.playing .arm-moving { transform:rotate(calc(-6deg + 17deg * var(--arm-progress,.35))); transition:transform 1s linear; }
  .classic .classic-arm { height:58.6cqi; filter:drop-shadow(.15cqi .35cqi .3cqi #00000077); }
  .classic .deck-buttons { position:absolute; left:3.8%; bottom:3.4cqi; display:flex; align-items:end; gap:2.1cqi; }
  .classic .start-stop {
    width:max(32px,8cqi); height:max(34px,8.2cqi); padding:0; border-radius:.6cqi; border:.25cqi solid #090909;
    color:#242424; background:repeating-linear-gradient(0deg,#ffffff06 0 1px,#00000006 1px 2px),linear-gradient(115deg,#d9d9d9,#8d8d8d);
    box-shadow:inset 0 0 0 .15cqi #e6e6e6,inset 0 0 .6cqi #00000088,0 .3cqi .3cqi #00000077;
    font-size:clamp(7px,1.1cqi,15px); line-height:1.35; letter-spacing:.04em;
  }
  .classic .start-stop:hover:enabled { filter:brightness(1.1); background-color:#b7b7b7; }
  .classic .speed-buttons { display:flex; gap:.8cqi; }
  .classic .speed-buttons button,.classic .deck > .playlist-toggle {
    position:relative; width:max(23px,4.6cqi); height:max(24px,3.7cqi); padding:.7cqi; border-radius:.35cqi; border:1px solid #161616;
    color:#cbcbcb; background:linear-gradient(135deg,#3d3d3d,#232323); box-shadow:inset 0 1px 1px #8b8b8b77,0 .12cqi .25cqi #00000088;
    font-size:clamp(9px,1.2cqi,16px);
  }
  .classic .speed-buttons button[aria-pressed=true] { color:#f0f0f0; }
  .classic .speed-buttons button[aria-pressed=true]::before { content:""; position:absolute; top:.5cqi; left:32%; width:36%; height:.3cqi; min-height:1px; border-radius:2px; background:#f2f2f2; box-shadow:0 0 .45cqi #e9e9e9; }
  .classic .deck > .playlist-toggle { position:absolute; right:3.8%; bottom:3.4cqi; z-index:2;
    width:max(56px,9cqi); height:max(28px,3.7cqi); padding:4px; text-transform:uppercase; font-size:clamp(8px,1.05cqi,14px); }
  .classic .deck > .playlist-toggle[aria-expanded=true] { color:#f0f0f0; box-shadow:inset 0 2px 3px #0009,0 1px 0 #ffffff22; }
  .classic .classic-volume { position:absolute; right:calc(3.8% + (max(56px,9cqi) - max(26px,6.5cqi)) / 2); top:42%;
    bottom:calc(3.4cqi + max(28px,3.7cqi) + 2cqi); width:max(26px,6.5cqi);
    display:flex; flex-direction:column; align-items:center; gap:1.4cqi; }
  .classic-volume > span { color:var(--muted); font-size:clamp(7px,1.05cqi,15px); letter-spacing:.1em; text-transform:uppercase; }
  .classic-volume .vertical { position:relative; width:100%; min-height:0; }
  .classic-volume .vertical > svg,.classic-volume output { display:none; }
  .classic-volume .vertical::after { content:""; position:absolute; right:7%; top:8%; width:1cqi; height:84%; background:repeating-linear-gradient(to bottom,var(--muted) 0 1px,transparent 1px 2.4cqi); pointer-events:none; }
  .classic-volume input[type=range] { width:100%; min-width:0; max-width:100%; padding:0; }
  .classic-volume input[type=range]::-webkit-slider-runnable-track { width:.7cqi; min-width:3px; border-radius:5px; background:#0a0a0a; box-shadow:1px 0 1px #a1a1a177,inset 1px 0 1px #000000; }
  .classic-volume input[type=range]::-webkit-slider-thumb { width:max(10px,2.3cqi); height:max(14px,3.3cqi); margin-left:calc((.7cqi - max(10px,2.3cqi))/2); border:1px solid #dcdcdc; border-radius:.2cqi; background:repeating-linear-gradient(0deg,#ffffff11 0 1px,#00000011 1px 2px),linear-gradient(110deg,#d3d3d3,#7f7f7f); box-shadow:0 .3cqi .35cqi #000000aa; }
  .classic-volume input[type=range]::-moz-range-track { width:.7cqi; background:#0a0a0a; }
  .classic-volume input[type=range]::-moz-range-thumb { width:max(10px,2.3cqi); height:max(14px,3.3cqi); border:1px solid #dcdcdc; border-radius:.2cqi; background:linear-gradient(110deg,#d3d3d3,#7f7f7f); }
  .classic .classic-footer { display:grid; grid-template-columns:24% minmax(0,1fr) 23%; grid-template-rows:auto auto; column-gap:2.2cqi; align-items:center; min-height:16.4cqi; padding:3cqi 3.8cqi; border-top:1px solid #12121277; box-shadow:inset 0 1px 0 #efefef11; background:linear-gradient(120deg,#ffffff03,#00000013); }
  .classic .meta { grid-column:1; grid-row:1; margin:0; }
  .classic .title { font-size:clamp(15px,2.45cqi,34px); font-weight:450; letter-spacing:0; line-height:1.3; }
  .classic .artist { font-size:clamp(11px,1.8cqi,25px); margin:.45cqi 0 0; }
  .classic .player { grid-column:1; grid-row:2; font-size:clamp(9px,1.4cqi,19px); margin:.9cqi 0 0; }
  .classic-footer > .horizontal { grid-column:2; grid-row:1 / 3; position:relative; margin:0; padding:0 5.4cqi; }
  .classic-footer .times { position:absolute; inset:0; align-items:center; font-size:clamp(9px,1.3cqi,18px); margin:0; pointer-events:none; }
  .classic-footer input[type=range] { height:3cqi; min-height:26px; padding:0; }
  .classic-footer input[type=range]::-webkit-slider-runnable-track { height:.45cqi; min-height:2px; background:linear-gradient(to right,var(--muted) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .classic-footer input[type=range]::-webkit-slider-thumb { width:max(8px,1.25cqi); height:max(8px,1.25cqi); margin-top:min(-3px,-.4cqi); background:var(--muted); }
  .classic-footer input[type=range]::-moz-range-track { height:.45cqi; background:linear-gradient(to right,var(--muted) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .classic .transport { grid-column:3; grid-row:1 / 3; margin:0; display:flex; justify-content:space-between; gap:1.2cqi; }
  .classic .transport button { width:max(28px,5cqi); height:max(28px,5cqi); padding:1.2cqi; }
  .classic .transport button svg { width:max(17px,3cqi); height:max(17px,3cqi); fill:currentColor; }
  .classic .transport .primary { width:max(38px,7.6cqi); height:max(38px,7.6cqi); border:1px solid var(--line); border-radius:50%; color:var(--ink); background:transparent; }
  .classic .transport button.primary:hover:enabled { color:var(--button-ink); }
  .classic .transport .primary svg { fill:none; stroke-width:3; width:max(22px,3.8cqi); height:max(22px,3.8cqi); }
  .classic .error { margin:0 3.8cqi 3cqi; }
  @container(max-width:600px) {
    .classic .deck { aspect-ratio:auto; height:calc(58.6cqi + 32px); }
    .classic .classic-footer { grid-template-columns:minmax(0,1fr) auto; grid-template-rows:auto auto auto; gap:0 8px; padding:14px 4%; }
    .classic .transport { grid-column:2; grid-row:1 / 3; }
    .classic-footer > .horizontal { grid-column:1 / 3; grid-row:3; margin-top:8px; padding:0 34px; }
    .classic .classic-volume { gap:4px; }
  }
  @media(prefers-reduced-motion:reduce) { .classic .arm-moving,.classic.playing .arm-moving { transition:none; } }
`;
function Le() {
  return y`<svg class="platter-rim" viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id="vm-rim" x2=".8" y2="1"><stop stop-color="#b3b3b3"/><stop offset=".3" stop-color="#4a4a4a"/><stop offset=".58" stop-color="#a7a7a7"/><stop offset="1" stop-color="#404040"/></linearGradient></defs>
    <circle cx="50" cy="50" r="49.7" fill="#181818" stroke="#090909" stroke-width=".6"/>
    <circle cx="50" cy="50" r="49.2" fill="none" stroke="url(#vm-rim)" stroke-width=".4"/>
    ${[48.5, 47.6, 46.7].map((a, t) => y`<circle cx="50" cy="50" r=${a} fill="none" stroke="url(#vm-rim)" stroke-width=${0.42 - t * 0.05} stroke-dasharray=${`.01 ${1.75 - t * 0.035}`} stroke-linecap="round"/>`)}
    <circle cx="50" cy="50" r="45.7" fill="#111111" stroke="url(#vm-rim)" stroke-width=".35"/>
  </svg>`;
}
function Re() {
  return y`<svg class="tonearm classic-arm" viewBox="0 0 1000 586" aria-hidden="true">
    <defs>
      <linearGradient id="vm-classic-metal"><stop stop-color="#323232"/><stop offset=".22" stop-color="#9a9a9a"/><stop offset=".42" stop-color="#f1f1f1"/><stop offset=".56" stop-color="#c1c1c1"/><stop offset=".85" stop-color="#676767"/><stop offset="1" stop-color="#333333"/></linearGradient>
      <radialGradient id="vm-classic-base"><stop stop-color="#434343"/><stop offset=".7" stop-color="#2a2a2a"/><stop offset="1" stop-color="#181818"/></radialGradient>
      <linearGradient id="vm-classic-head" x2=".4" y2="1"><stop stop-color="#414141"/><stop offset="1" stop-color="#191919"/></linearGradient>
    </defs>
    <g class="arm-base">
      <circle cx="815" cy="129" r="75" fill="url(#vm-classic-base)" stroke="#111111" stroke-width="3"/>
      <circle cx="815" cy="126" r="73" fill="none" stroke="#7b7b7b77" stroke-width="1.2"/>
      <circle cx="815" cy="121" r="42" fill="url(#vm-classic-base)" stroke="#101010" stroke-width="3"/>
      <path d="M787 91a42 42 0 0 1 64 3" fill="none" stroke="#a1a1a166" stroke-width="1"/>
      <path d="M814 162v35m5-14v39h18" fill="none" stroke="#111111" stroke-width="10" stroke-linecap="round"/>
      <path d="M813 164v29m4-9v36h19" fill="none" stroke="#565656" stroke-width="3" stroke-linecap="round"/>
      <circle cx="867" cy="145" r="14" fill="#161616" stroke="#414141" stroke-width="2"/>
      <circle cx="867" cy="145" r="11" fill="#313131"/>
    </g>
    <g class="arm-moving">
      <path d="M860 46 814 120C774 178 779 237 743 298S663 365 625 386" fill="none" stroke="#00000088" stroke-width="18" transform="translate(3 5)"/>
      <path d="M860 46 814 120C774 178 779 237 743 298S663 365 625 386" fill="none" stroke="#404040" stroke-width="14"/>
      <path d="M859 45 813 119C773 177 778 236 742 297S662 364 624 385" fill="none" stroke="#989898" stroke-width="10"/>
      <path d="M857 44 811 118C771 176 776 235 740 296S660 363 622 384" fill="none" stroke="#d7d7d7" stroke-width="5"/>
      <path d="M856 43 810 117C770 175 775 234 739 295S659 362 621 383" fill="none" stroke="#ffffff88" stroke-width="1.7"/>
      <g transform="translate(860 44) rotate(33)">
        <rect x="-18" y="-25" width="36" height="48" rx="8" fill="url(#vm-classic-metal)" stroke="#777777" stroke-width="1"/>
        <ellipse cy="23" rx="18" ry="5" fill="#171717" stroke="#676767"/>
        <path d="M-12 28h24m-24 4h24m-24 4h24" stroke="#0f0f0f" stroke-width="3"/>
      </g>
      <g transform="translate(814 110) rotate(33)"><rect x="-20" y="-17" width="40" height="33" rx="5" fill="url(#vm-classic-metal)" stroke="#6b6b6b"/><ellipse cy="16" rx="19" ry="5" fill="#252525"/><circle cy="16" r="6" fill="#b1b1b1"/></g>
      <g transform="translate(625 386) rotate(58)">
        <rect x="-12" y="-15" width="24" height="24" rx="2" fill="url(#vm-classic-metal)" stroke="#686868"/>
        <path d="M-13-12h26m-26 4h26m-26 4h26" stroke="#d6d6d688"/>
        <path d="M-16 59v17h32V59" fill="#b8b8b8" stroke="#414141"/>
        <rect x="-20" y="5" width="40" height="66" rx="4" fill="url(#vm-classic-head)" stroke="#747474" stroke-width="1"/>
        ${[14, 28].map((a) => [-9, 9].map((t) => y`<circle cx=${t} cy=${a} r="4.6" fill="#101010" stroke="#545454" stroke-width=".8"/>`))}
        <path d="M-10 47v8m20-8v8" stroke="#b8b8b8" stroke-width="3" stroke-linecap="round"/>
        <path d="M19 47h31v8H21" fill="#1e1e1e" stroke="#595959"/>
        <path class="stylus" d="M0 76v8" stroke="#b6b6b6" stroke-width="1.5"/>
      </g>
    </g>
  </svg>`;
}
function _e() {
  return y`<svg class="cassette-mechanism" viewBox="0 0 1000 510" aria-hidden="true">
    <defs><linearGradient id="vm-cassette-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e3d8b3"/><stop offset=".55" stop-color="#cfc194"/><stop offset="1" stop-color="#baaa7d"/></linearGradient></defs>
    <rect class="shell-glass" x="12" y="12" width="976" height="486" rx="24"/>
    <g class="shell-lines" fill="none" stroke-width="2">
      <path d="M24 76h60l28-28h776l28 28h60M24 438h44l26 42h812l26-42h44M90 48v-24m820 24v-24M500 24v330M110 98v185H74v76m816-261v185h36v76M400 348h200v38H400z"/>
      <path d="M144 54v-30m712 30v-30M55 120v90h22v76H54v84m891-250v90h-22v76h23v84M270 478v-24h36v24m388 0v-24h36v24"/>
      <circle cx="500" cy="73" r="16"/><circle cx="445" cy="73" r="12"/><circle cx="555" cy="73" r="12"/>
    </g>
    ${[300, 700].map((a, t) => y`<g transform=${`translate(${a} 215)`}>
      <circle class="tape-pack" r="168"/>
      <circle class="reel-rim" r="163"/>
      <g class="reel-spin" style=${`animation-delay:${t ? "-1.8s" : "0s"}`}>
        <circle class="reel-face" r="157"/>
        ${[0, 120, 240].map((e) => y`<path class="reel-window" transform=${`rotate(${e})`} d="M-37-66-70-119A138 138 0 0 1 70-119L37-66A76 76 0 0 0-37-66Z"/>`)}
        <text class="reel-brand" x="0" y="113">iSSU</text>
        <circle class="reel-hub-ring" r="55"/><circle class="reel-hub" r="46"/>
        ${[0, 60, 120, 180, 240, 300].map((e) => y`<rect class="reel-tooth" x="-5" y="-46" width="10" height="9" rx="1" transform=${`rotate(${e})`}/> `)}
      </g>
      <circle class="reel-axle" r="9"/>
    </g>`)}
    <g class="shell-lines" fill="none" stroke-width="3">
      <circle cx="74" cy="354" r="12"/><circle cx="926" cy="354" r="12"/>
      <path d="M357 478v-62m286 62v-62"/>
    </g>
    <g class="cassette-heads">
      <path class="head-carriage" d="M350 446h300v32H350z"/>
      <path class="head-metal" d="M423 432h23v12h-7v40h-9v-40h-7zM554 432h23v12h-7v40h-9v-40h-7z"/>
      <rect class="read-head head-metal" x="465" y="432" width="70" height="51" rx="3"/>
      <path class="head-slot" d="M487 473h26" stroke-width="5"/>
      ${[365, 635].map((a) => y`<g><circle class="pinch-roller" cx=${a} cy="450" r="27"/><circle class="roller-axle" cx=${a} cy="450" r="10"/></g>`)}
    </g>
    <path class="cassette-tape" d="M153 282 87 395Q75 432 110 432H890Q925 432 913 395L847 282" fill="none" stroke-width="5"/>
    ${[110, 890].map((a) => y`<g><circle class="guide-roller" cx=${a} cy="405" r="27"/><circle class="roller-axle" cx=${a} cy="405" r="15"/><circle class="guide-center" cx=${a} cy="405" r="5"/></g>`)}
    ${[[38, 38], [962, 38], [38, 472], [962, 472]].map(([a, t]) => y`<g transform=${`translate(${a} ${t})`}><circle class="shell-screw" r="13"/><path class="screw-slot" d="M-6 0h12M0-6v12" stroke-width="4"/></g>`)}
  </svg>`;
}
const Be = z`
  .card.cassette {
    --surface:#eeeae2; --ink:#181d20; --muted:#434b50; --line:#414d5766;
    --shell-glass:#98a6af14; --shell-line:#53657080; --hub:#20262a;
    --head-face:#abb4b6; --head-edge:#4d5c64; --tape:#433024;
    padding:0; border:1px solid #65727a99; border-radius:3cqi;
    background:linear-gradient(125deg,#faf7f0f5,#deded8ef);
  }
  .card.cassette.dark {
    --surface:#1e252b; --ink:#faf8f2; --muted:#d0d4d4; --line:#d1d9dc70;
    --shell-glass:#a7b4bf08; --shell-line:#b1c0ca65;
    --head-face:#e1e4df; --head-edge:#8d9ca3; --tape:#b18a66;
    background:linear-gradient(125deg,#252d34f2,#12191fef);
  }
  .cassette .stage { display:block; }
  .cassette .deck { width:100%; height:51cqi; aspect-ratio:auto; }
  .cassette-mechanism { display:block; width:100%; height:100%; }
  .shell-glass { fill:var(--shell-glass); stroke:var(--shell-line); stroke-width:2; }
  .shell-lines { stroke:var(--shell-line); }
  .tape-pack { fill:#252727; stroke:#52585a; stroke-width:2; }
  .reel-rim { fill:#303539; stroke:#71797c; stroke-width:2; }
  .reel-face { fill:url(#vm-cassette-gold); }
  .reel-brand { fill:#32251b; font-family:var(--primary-font-family,system-ui,sans-serif); font-size:25px; font-weight:750; letter-spacing:1px; text-anchor:middle; }
  .reel-window,.reel-hub { fill:var(--hub); }
  .reel-hub-ring { fill:#a2a9ac; stroke:#737d82; stroke-width:2; }
  .reel-tooth { fill:#9da5a8; }
  .reel-axle { fill:#aeb4b4; stroke:#d0d4d1; stroke-width:2; }
  .reel-spin { transform-box:fill-box; transform-origin:center; animation:spin 6s linear infinite; animation-play-state:paused; }
  .cassette.playing .reel-spin { animation-play-state:running; }
  .cassette-heads { transform:translateY(22px); transition:transform 550ms cubic-bezier(.4,0,.2,1); }
  .cassette.playing .cassette-heads { transform:translateY(0); }
  .head-carriage { fill:#73838e66; }
  .head-metal { fill:var(--head-face); stroke:var(--head-edge); stroke-width:2; }
  .head-slot { stroke:#606a6f; }
  .pinch-roller,.guide-roller { fill:#333a3e; stroke:#232a2e; stroke-width:3; }
  .roller-axle { fill:#acb3b5; }
  .guide-center { fill:#495257; }
  .cassette-tape { stroke:var(--tape); }
  .shell-screw { fill:#828d94; stroke:#333c42; stroke-width:3; }
  .screw-slot { stroke:#323a3f; }
  .cassette-footer { display:grid; grid-template-columns:10% minmax(0,1fr) minmax(0,1.65fr); gap:0 2.5cqi; align-items:center; padding:0 3.5cqi 2.5cqi; }
  .cassette .transport { grid-row:1; grid-column:1 / -1; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:1cqi; margin:0 -3.5cqi 2cqi; padding:1.1cqi 8.5cqi 1.6cqi; border-bottom:1px solid var(--line); }
  .cassette .transport.has-playlists { grid-template-columns:repeat(5,minmax(0,1fr)); }
  .cassette .transport .playlist-toggle span { display:none; }
  .cassette .transport button { width:100%; height:max(32px,6cqi); padding:1cqi; border-radius:.65cqi; border:3px solid #232b30; background:#e0e3df; color:#172126; box-shadow:inset 0 1px 0 #ffffff70,0 1px 0 #0005; }
  .cassette .transport .primary { background:#e0e3df; color:#172126; }
  .cassette.playing .transport .primary { background:#b6c0c3; box-shadow:inset 0 2px 2px #0003; }
  .cassette .transport button:hover:enabled { background:#e1e5e3; filter:none; }
  .cassette .transport button svg { width:clamp(18px,3cqi,32px); height:clamp(18px,3cqi,32px); }
  .cassette .transport:not(.has-playlists) button:first-child svg,.cassette .transport:not(.has-playlists) button:nth-child(3) svg,.cassette .transport.has-playlists button:nth-child(2) svg,.cassette .transport.has-playlists button:nth-child(4) svg { fill:currentColor; }
  .cassette .album { grid-column:1; grid-row:2; aspect-ratio:1; overflow:hidden; border:1px solid var(--line); border-radius:.6cqi; background:#64716d; }
  .cassette .album img { display:block; width:100%; height:100%; object-fit:cover; }
  .cassette .album .fallback { font-size:5cqi; }
  .cassette .meta { grid-column:2; grid-row:2; margin:0; }
  .cassette.idle .title { white-space:normal; line-height:1.1; }
  .cassette .title { font-size:clamp(12px,2.45cqi,25px); line-height:1.3; }
  .cassette .artist { font-size:clamp(10px,1.7cqi,18px); margin:.5cqi 0 0; }
  .cassette .player { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
  .cassette-footer > .horizontal { grid-column:3; grid-row:2; margin:0; }
  .cassette .times { font-size:clamp(9px,1.3cqi,13px); }
  .cassette input[type=range]::-webkit-slider-runnable-track { background:linear-gradient(to right,var(--ink) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .cassette input[type=range]::-moz-range-track { background:linear-gradient(to right,var(--ink) var(--range-fill,0%),var(--line) var(--range-fill,0%)); }
  .cassette .volume-popover,.cassette .error { margin:0 3.5cqi 2.5cqi; }
  .cassette .volume-popover .horizontal { margin:0; }
  @container(max-width:400px) {
    .cassette-footer { grid-template-columns:12% minmax(0,1fr); }
    .cassette .album { grid-row:2 / 4; align-self:start; }
    .cassette-footer > .horizontal { grid-column:2; grid-row:3; }
    .cassette .title { font-size:12px; }
    .cassette .artist { font-size:10px; }
  }
  @media(prefers-reduced-motion:reduce) {
    .cassette .reel-spin { animation:none; }
    .cassette .cassette-heads { transition:none; }
  }
`, it = class it extends T {
  constructor() {
    super(...arguments), this.config = { type: "custom:vinylmatrix-card", entities: [], theme: "vinyl" }, this.queries = {};
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => {
      this.isConnected && this.requestUpdate();
    });
  }
  setConfig(t) {
    this.config = { ...t, theme: Wt(t.theme), entities: [...t.entities ?? (t.entity ? [t.entity] : [])] };
  }
  updateConfig(t) {
    this.config = { ...this.config, ...t };
    const e = { ...this.config, entities: this.config.entities?.filter(Boolean) };
    delete e.entity, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: e }, bubbles: !0, composed: !0 }));
  }
  selectPlayer(t, e) {
    if (typeof e != "string" || e && !/^media_player\.[a-z0-9_]+$/.test(e)) return;
    const i = [...this.config.entities ?? []];
    e && i.some((s, r) => r !== t && s === e) || (i[t] = e, this.updateConfig({ entities: i }));
  }
  picker(t, e) {
    const i = C(this.config, this.hass), s = (this.config.entities ?? []).filter((c, l) => l !== e && c);
    if (customElements.get("ha-selector")) return n`<ha-selector
      .hass=${this.hass} .selector=${{ entity: { filter: { domain: "media_player" }, exclude_entities: s } }}
      .value=${t || void 0} .label=${`${i.players} ${e + 1}`} .required=${!1}
      @value-changed=${(c) => {
      c.stopPropagation(), this.selectPlayer(e, c.detail.value ?? "");
    }}></ha-selector>`;
    const r = (this.queries[e] ?? "").trim().toLocaleLowerCase(), o = Object.keys(this.hass?.states ?? {}).filter((c) => c.startsWith("media_player.") && !s.includes(c)).filter((c) => `${this.hass?.states[c].attributes.friendly_name ?? ""} ${c}`.toLocaleLowerCase().includes(r));
    return n`<div class="picker"><input type="search" aria-label=${`${i.searchPlayers} ${e + 1}`} placeholder=${i.searchPlayers} .value=${this.queries[e] ?? ""}
      @input=${(c) => {
      this.queries = { ...this.queries, [e]: c.target.value };
    }}/>
      <select aria-label=${`${i.players} ${e + 1}`} .value=${o.includes(t) ? t : ""} @change=${(c) => this.selectPlayer(e, c.target.value)}>
        <option value="" disabled>${o.length ? i.choosePlayer : i.noPlayers}</option>
        ${o.map((c) => n`<option value=${c}>${this.hass?.states[c].attributes.friendly_name ?? c} · ${c}</option>`)}
      </select></div>`;
  }
  render() {
    const t = C(this.config, this.hass), e = this.config.entities ?? [];
    return n`
      <label>${t.players}</label>
      ${e.map((i, s) => n`<div class="row">${this.picker(i, s)}<button aria-label=${`${t.remove} ${s + 1}`} @click=${() => {
      this.queries = {}, this.updateConfig({ entities: e.filter((r, o) => o !== s) });
    }}>×</button></div>`)}
      <button @click=${() => {
      this.config = { ...this.config, entities: [...e, ""] };
    }}>+ ${t.add}</button><p>${t.hint}</p>
      <label for="name">${t.name}</label><input id="name" .value=${this.config.name ?? ""} @change=${(i) => this.updateConfig({ name: i.target.value })}/>
      <label for="theme">${t.theme}</label><select id="theme" .value=${this.config.theme ?? "vinyl"} @change=${(i) => this.updateConfig({ theme: i.target.value })}>${["vinyl", "compact", "sl1200", "tape_deck"].map((i) => n`<option value=${i}>${t[i]}</option>`)}</select>
      ${this.config.theme === "vinyl" || this.config.theme === "compact" ? n`<label for="artwork-background">${t.artworkBackground}</label><select id="artwork-background" .value=${String(this.config.artwork_background !== !1)} @change=${(i) => this.updateConfig({ artwork_background: i.target.value === "true" })}><option value="true">${t.enabled}</option><option value="false">${t.disabled}</option></select>` : d}
      <label for="color">${t.color}</label><select id="color" .value=${this.config.color_mode ?? "auto"} @change=${(i) => this.updateConfig({ color_mode: i.target.value })}>${["auto", "light", "dark"].map((i) => n`<option value=${i}>${t[i]}</option>`)}</select>
      <label for="show-playlists">${t.showPlaylists}</label><select id="show-playlists" .value=${String(this.config.show_playlists !== !1)} @change=${(i) => this.updateConfig({ show_playlists: i.target.value === "true" })}><option value="true">${t.enabled}</option><option value="false">${t.disabled}</option></select>
      ${this.config.show_playlists !== !1 ? n`<label>${t.playlistTarget}</label><p>${t.playlistAuto}</p>${customElements.get("ha-selector") ? n`<ha-selector .hass=${this.hass} .selector=${{ entity: { filter: { domain: "media_player", integration: "music_assistant" } } }} .value=${this.config.playlist_entity} .label=${t.playlistTarget} .required=${!1} @value-changed=${(i) => {
      i.stopPropagation();
      const s = i.detail.value;
      (!s || typeof s == "string" && /^media_player\.[a-z0-9_]+$/.test(s)) && this.updateConfig({ playlist_entity: s || void 0 });
    }}></ha-selector>` : n`<select aria-label=${t.playlistTarget} .value=${this.config.playlist_entity ?? ""} @change=${(i) => this.updateConfig({ playlist_entity: i.target.value || void 0 })}><option value="">${t.playlistAuto}</option>${Object.keys(this.hass?.states ?? {}).filter((i) => i.startsWith("media_player.")).map((i) => n`<option value=${i}>${this.hass?.states[i].attributes.friendly_name ?? i} · ${i}</option>`)}</select>`}` : d}
      <label for="language">${t.language}</label><select id="language" .value=${this.config.language ?? "auto"} @change=${(i) => this.updateConfig({ language: i.target.value })}><option value="auto">${t.auto}</option><option value="en">English</option><option value="it">Italiano</option></select>
    `;
  }
};
it.properties = { hass: { attribute: !1 }, config: { state: !0 }, queries: { state: !0 } }, it.styles = z`
    :host { display:block; color:var(--primary-text-color); font-family:var(--primary-font-family,system-ui); }
    * { box-sizing:border-box; } label { display:block; font-size:14px; margin:16px 0 6px; }
    input,select { font:inherit; padding:10px; width:100%; min-width:0; color:var(--primary-text-color); background:var(--card-background-color,#fff); border:1px solid var(--divider-color,#888); border-radius:6px; }
    .row { display:flex; align-items:start; gap:8px; margin-bottom:12px; } .picker,ha-selector { display:block; flex:1; min-width:0; }
    .picker input { margin-bottom:6px; } .row button { flex-shrink:0; }
    button { cursor:pointer; padding:8px 12px; border-radius:6px; border:1px solid var(--divider-color,#888); background:var(--card-background-color,#fff); color:var(--primary-text-color); }
    p { font-size:13px; color:var(--secondary-text-color,#888); line-height:1.5; }
  `;
let mt = it;
customElements.get("vinylmatrix-card-editor") || customElements.define("vinylmatrix-card-editor", mt);
const pt = ["playlists", "albums", "artists", "tracks"], X = 25, ot = (a) => ({ playlists: "playlist", albums: "album", artists: "artist", tracks: "track" })[a];
function Ue(a) {
  return !!a?.services?.music_assistant;
}
function Oe(a, t, e) {
  if (!Array.isArray(a)) throw Error("Invalid entity registry response");
  return [.../* @__PURE__ */ new Set([...t, ...e ? [e] : []])].flatMap((i) => {
    const s = a.find((r) => r?.entity_id === i && r.platform === "music_assistant" && !r.disabled_by);
    return s && typeof s.config_entry_id == "string" && s.config_entry_id ? [{ entity: i, entry: s.config_entry_id }] : [];
  });
}
function Ye(a, t, e, i) {
  return i ? a.some((s) => s.entity === i) ? i : "" : a.find((s) => s.entity === e && w(t.states[s.entity]))?.entity ?? a.find((s) => w(t.states[s.entity]))?.entity ?? a[0]?.entity ?? "";
}
function Ft(a, t = "playlists") {
  const e = a?.response;
  if (!Array.isArray(e?.items)) throw Error("Invalid Music Assistant library response");
  const i = [];
  for (const s of e.items)
    !s || s.media_type !== ot(t) || !f(s.uri) || !f(s.name) || i.some((r) => r.uri === s.uri) || i.push(Ne(s));
  return { items: i, more: e.items.length >= X };
}
async function V(a, t = 15e3) {
  let e;
  try {
    return await Promise.race([a, new Promise((i, s) => {
      e = setTimeout(() => s(Error("Music Assistant timed out")), t);
    })]);
  } finally {
    e && clearTimeout(e);
  }
}
async function Ie(a, t, e, i = 0, s = "playlists") {
  if (!a.callWS) throw Error("Home Assistant connection unavailable");
  const r = await V(a.callWS({
    type: "call_service",
    domain: "music_assistant",
    service: "get_library",
    return_response: !0,
    service_data: { config_entry_id: t.entry, media_type: ot(s), limit: X, offset: i, order_by: "name", ...e.trim() ? { search: e.trim() } : {} }
  }));
  return Ft(r, s);
}
async function Qe(a, t, e, i = "playlists") {
  if (!w(a.states[t.entity])) throw Error("Music Assistant player unavailable");
  return V(a.callService("music_assistant", "play_media", {
    entity_id: t.entity,
    media_id: e.uri,
    media_type: e.mediaType ?? ot(i),
    enqueue: "replace"
  }));
}
function Ne(a) {
  const t = Array.isArray(a.artists) ? a.artists.map((i) => typeof i == "string" ? i : f(i?.name)).filter(Boolean).join(", ") : f(a.artist), e = typeof a.album == "string" ? a.album : f(a.album?.name);
  return {
    uri: f(a.uri),
    name: f(a.name),
    image: f(a.image) || void 0,
    mediaType: a.media_type,
    subtitle: [t, e].filter(Boolean).join(" · ") || void 0
  };
}
async function Ge(a, t, e, i) {
  if (!a.callWS || !a.services?.music_assistant?.search) throw Error("Search unavailable");
  const r = (await V(a.callWS({
    type: "call_service",
    domain: "music_assistant",
    service: "search",
    return_response: !0,
    service_data: { config_entry_id: t.entry, name: e.trim(), media_type: ot(i), limit: X, library_only: !1 }
  }))).response?.[i];
  if (!Array.isArray(r)) throw Error("Invalid Music Assistant search response");
  return { ...Ft({ response: { items: r } }, i), more: !1, limited: r.length >= X };
}
async function je(a, t, e) {
  if (!a.callWS || e.mediaType !== "artist" && e.mediaType !== "album") throw Error("Item cannot be browsed");
  const i = await V(a.callWS({
    type: "media_player/browse_media",
    entity_id: t.entity,
    media_content_type: e.mediaType,
    media_content_id: e.uri
  }));
  if (!Array.isArray(i.children)) throw Error("Invalid media browser response");
  const s = e.mediaType === "artist" ? "album" : "track", r = [];
  for (const o of i.children)
    !o || o.media_class !== s || !f(o.media_content_id) || !f(o.title) || r.some((c) => c.uri === o.media_content_id) || r.push({ uri: o.media_content_id, name: o.title, image: f(o.thumbnail) || void 0, mediaType: s });
  return { items: r, more: !1, limited: !!i.not_shown };
}
const He = z`
  :host { display:block; min-width:0; color:var(--ink); font:inherit; }
  * { box-sizing:border-box; }
  :host(:not([open]):not([starting])) { display:none; }
  button,input,select { font:inherit; color:var(--ink); min-width:0; }
  button { cursor:pointer; border:1px solid var(--line); border-radius:8px; padding:8px 12px; background:transparent; min-height:36px; }
  button:hover:enabled { background:color-mix(in srgb,var(--ink),transparent 92%); }
  button:disabled { opacity:.45; cursor:default; }
  button:focus-visible,input:focus-visible,select:focus-visible { outline:2px solid var(--ink); outline-offset:2px; }
  svg { width:18px; height:18px; flex:none; fill:none; stroke:currentColor; stroke-width:1.7; }
  .panel { margin:0; padding:12px; border:1px solid var(--line); border-radius:10px; background:var(--surface); }
  h3 { margin:0 0 12px; font-size:14px; font-weight:600; }
  label { display:block; font-size:12px; color:var(--muted); margin-bottom:5px; }
  select,input { width:100%; border:1px solid var(--line); background:var(--surface); border-radius:6px; padding:8px; min-height:36px; font-size:13px; }
  form { display:flex; gap:6px; margin-top:10px; }
  form input { flex:1; }
  form button { display:grid; place-items:center; padding:8px; min-width:36px; }
  .hint,.status { font-size:12px; line-height:1.45; color:var(--muted); margin:9px 0; overflow-wrap:anywhere; }
  .error { color:var(--ink); }
  ul { list-style:none; padding:0; margin:10px 0 0; max-height:260px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--muted) var(--surface); }
  li+li { margin-top:5px; }
  .playlist { display:flex; align-items:center; gap:10px; width:100%; text-align:left; border-radius:6px; padding:7px; }
  .art { display:grid; place-items:center; flex:none; width:34px; height:34px; border-radius:4px; overflow:hidden; background:color-mix(in srgb,var(--ink),transparent 92%); }
  .art img { width:100%; height:100%; object-fit:cover; }
  .name { flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
  .play { width:14px; height:14px; }
  .tabs { display:flex; gap:4px; overflow-x:auto; margin:12px 0 0; scrollbar-width:thin; }
  .tabs button { flex:none; border-color:transparent; border-radius:5px; font-size:12px; padding:8px 10px; white-space:nowrap; }
  .tabs button[aria-selected="true"] { border-color:var(--line); background:color-mix(in srgb,var(--ink),transparent 90%); font-weight:600; }
  .scope { display:flex; align-items:center; gap:8px; margin-top:8px; }
  .scope label { flex:none; margin:0; }
  .scope select { flex:1; font-size:12px; }
  .detail { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:10px 0; }
  .detail h4 { flex:1; min-width:80px; margin:0; font-size:13px; overflow-wrap:anywhere; }
  .detail button { font-size:12px; }
  .text { flex:1; min-width:0; }
  .name,.subtitle { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .subtitle { font-size:11px; color:var(--muted); margin-top:3px; }
  .more,.retry { margin-top:10px; font-size:12px; }
`, Xe = () => n`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h12M3 11h12M3 16h7M18 8v10"/><path d="M18 8l4 1"/><ellipse cx="15.5" cy="18" rx="2.5" ry="2"/></svg>`, at = class at extends T {
  constructor() {
    super(...arguments), this.open = !1, this.loading = !1, this.starting = !1, this.targets = [], this.selected = "", this.items = [], this.draft = "", this.search = "", this.more = !1, this.offset = 0, this.error = "", this.generation = 0, this.failedImages = /* @__PURE__ */ new Set(), this.tab = "playlists", this.scope = "library", this.path = [], this.limited = !1;
  }
  get target() {
    return this.targets.find((t) => t.entity === this.selected);
  }
  get parent() {
    return this.path.at(-1);
  }
  get needsQuery() {
    return this.scope === "all" && !this.search && !this.parent;
  }
  reset() {
    this.generation++, this.open = !1, this.loading = !1, this.starting = !1, this.items = [], this.path = [], this.error = "", this.more = !1, this.limited = !1;
  }
  willUpdate(t) {
    const e = t.get("hass");
    if (t.has("config")) {
      const i = t.get("config");
      (!i || i.library_type !== this.config?.library_type) && (this.tab = this.config?.library_type ?? "playlists"), this.reset();
    } else e && e.connection !== this.hass?.connection && this.reset();
  }
  updated(t) {
    t.has("open") && this.dispatchEvent(new CustomEvent("playlist-open-changed", { detail: this.open }));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.reset();
  }
  async toggle() {
    if (!this.starting) {
      if (this.open) {
        this.reset();
        return;
      }
      this.open = !0, this.draft = "", this.search = "", this.failedImages = /* @__PURE__ */ new Set(), await this.discover(), this.open && (await this.updateComplete, this.renderRoot.querySelector("input[type=search]")?.focus());
    }
  }
  async discover() {
    const t = this.hass, e = this.config, i = ++this.generation;
    this.loading = !0, this.error = "", this.items = [], this.targets = [], this.selected = "", this.more = !1;
    try {
      if (!t?.callWS || !t.services?.music_assistant?.get_library || !t.services?.music_assistant?.play_media) throw Error("Music Assistant actions unavailable");
      const s = await V(t.callWS({ type: "config/entity_registry/list" }));
      if (i !== this.generation || !this.open) return;
      if (this.targets = Oe(s, e?.entities ?? (e?.entity ? [e.entity] : []), e?.playlist_entity), this.selected = Ye(this.targets, t, this.activeEntity, e?.playlist_entity), !this.selected) {
        this.error = "playlistNoTarget";
        return;
      }
      await this.load();
    } catch {
      i === this.generation && (this.error = "playlistConnectError");
    } finally {
      i === this.generation && (this.loading = !1);
    }
  }
  async load(t = !1) {
    const e = this.target, i = this.hass;
    if (!e || !i || this.starting) return;
    const s = ++this.generation, r = t ? this.offset + X : 0;
    this.loading = !0, this.error = "", this.limited = !1, t || (this.items = [], this.more = !1, this.offset = 0, this.search = this.draft.trim());
    try {
      if (this.needsQuery) return;
      if (!this.parent && this.scope === "all" && !i.services?.music_assistant?.search) {
        this.error = "searchUnavailable";
        return;
      }
      const o = this.parent ? await je(i, e, this.parent) : this.scope === "all" ? await Ge(i, e, this.search, this.tab) : await Ie(i, e, this.search, r, this.tab);
      if (s !== this.generation || !this.open) return;
      this.items = t ? [...this.items, ...o.items.filter((c) => !this.items.some((l) => l.uri === c.uri))] : o.items, this.offset = r, this.more = o.more, this.limited = "limited" in o && !!o.limited;
    } catch {
      s === this.generation && (this.error = "libraryLoadError");
    } finally {
      s === this.generation && (this.loading = !1);
    }
  }
  async switchTab(t) {
    this.starting || (this.tab = t, this.path = [], await this.load());
  }
  async tabKey(t) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(t.key) || this.starting) return;
    t.preventDefault();
    const e = pt.indexOf(this.tab), i = t.key === "Home" ? 0 : t.key === "End" ? 3 : (e + (t.key === "ArrowRight" ? 1 : 3)) % 4;
    this.switchTab(pt[i]), await this.updateComplete, this.renderRoot.querySelector(`#tab-${this.tab}`)?.focus();
  }
  async choose(t) {
    this.loading || this.starting || !this.items.some((e) => e.uri === t.uri) || (t.mediaType === "artist" || t.mediaType === "album" ? (this.path = [...this.path, t], await this.load(), await this.updateComplete, this.renderRoot.querySelector(".back")?.focus()) : await this.start(t));
  }
  async back() {
    if (this.starting) return;
    const t = this.parent;
    this.path = this.path.slice(0, -1), await this.load(), await this.updateComplete, ([...this.renderRoot.querySelectorAll(".playlist")].find((i) => i.dataset.uri === t?.uri) ?? this.renderRoot.querySelector(`#tab-${this.tab}`))?.focus();
  }
  async start(t) {
    const e = this.target, i = this.hass;
    if (!e || !i || this.loading || this.starting || !w(i.states[e.entity]) || !(this.items.some((r) => r.uri === t.uri) || this.parent?.uri === t.uri && t.mediaType === "album")) return;
    const s = ++this.generation;
    this.starting = !0, this.error = "", this.open = !1, this.dispatchEvent(new CustomEvent("playlist-focus-toggle"));
    try {
      await Qe(i, e, t, this.tab), s === this.generation && this.reset();
    } catch {
      if (s !== this.generation) return;
      this.starting = !1, this.error = "playlistPlayError", this.open = !0;
    }
  }
  render() {
    const t = C(this.config, this.hass), e = !w(this.hass?.states[this.selected]);
    if (this.starting) return n`<p class="status" role="status">${t.playlistStarting}</p>`;
    const i = t[this.tab];
    return n`${this.open ? n`<section class="panel" id="playlist-panel" role="region" aria-label=${t.library} @keydown=${(s) => {
      s.key === "Escape" && (s.stopPropagation(), this.reset(), this.dispatchEvent(new CustomEvent("playlist-focus-toggle")));
    }}>
        <h3>Music Assistant</h3>
        ${this.targets.length ? n`<label for="playlist-player">${t.playlistPlayer}</label><select id="playlist-player" .value=${tt(this.selected)} ?disabled=${this.starting}
          @change=${(s) => {
      this.selected = s.target.value, this.draft = "", this.path = [], this.load();
    }}>
          ${this.selected ? d : n`<option value="">${t.choosePlayer}</option>`}
          ${this.targets.map((s) => n`<option value=${s.entity}>${f(this.hass?.states[s.entity]?.attributes.friendly_name) || s.entity} · ${s.entity}</option>`)}
        </select>` : d}
        ${this.selected ? n`<div class="tabs" role="tablist" aria-label=${t.library} @keydown=${this.tabKey}>
          ${pt.map((s) => n`<button role="tab" id=${`tab-${s}`} aria-controls="library-results" aria-selected=${s === this.tab} tabindex=${s === this.tab ? 0 : -1} ?disabled=${this.starting} @click=${() => this.switchTab(s)}>${t[s]}</button>`)}
        </div>
        <form @submit=${(s) => {
      s.preventDefault(), this.path = [], this.load();
    }}><input type="search" aria-label=${t.librarySearch} placeholder=${t.librarySearch} .value=${tt(this.draft)} ?disabled=${this.starting} @input=${(s) => {
      this.draft = s.target.value;
    }}/><button aria-label=${t.librarySearch} ?disabled=${this.starting}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg></button></form>
        <div class="scope"><label for="library-scope">${t.libraryScope}</label><select id="library-scope" .value=${tt(this.scope)} ?disabled=${this.starting} @change=${(s) => {
      this.scope = s.target.value === "all" ? "all" : "library", this.path = [], this.load();
    }}><option value="library">${t.myLibrary}</option><option value="all">${t.allServices}</option></select></div>
        <p class="hint">${t.libraryHint}</p>${e ? n`<p class="status">${t.unavailable}</p>` : d}` : d}
        <div id="library-results" role="tabpanel" aria-labelledby=${`tab-${this.tab}`} aria-busy=${this.loading}>
        ${this.parent ? n`<div class="detail"><button class="back" ?disabled=${this.starting} @click=${this.back}>← ${t.back}</button><h4>${this.parent.name}</h4>
          ${this.parent.mediaType === "album" ? n`<button class="play-album" ?disabled=${this.loading || this.starting || e} @click=${() => this.start(this.parent)}>▶ ${t.playAlbum}</button>` : d}</div>` : d}
        ${this.error ? n`<p class="status error" role="alert">${t[this.error]}</p><button class="retry" ?disabled=${this.loading || this.starting} @click=${() => this.error === "playlistConnectError" || this.error === "playlistNoTarget" ? this.discover() : this.load()}>${t.retry}</button>` : d}
        <div role="status" aria-live="polite">${this.loading ? n`<p class="status">${t.libraryLoading}</p>` : d}</div>
        ${!this.loading && !this.error && this.selected && !this.items.length ? n`<p class="status">${this.needsQuery ? t.searchPrompt : t.libraryEmpty}</p>` : d}
        <ul aria-label=${this.parent?.name ?? i}>${this.items.map((s) => {
      const r = ut(s.image, (c) => this.hass?.hassUrl?.(c) ?? c), o = s.mediaType === "artist" || s.mediaType === "album";
      return n`<li><button class="playlist" data-uri=${s.uri} title=${s.name} aria-label=${`${o ? t.browse : t.play}: ${s.name}`} ?disabled=${this.loading || this.starting || !o && e} @click=${() => this.choose(s)}>
            <span class="art">${r && !this.failedImages.has(r) ? n`<img src=${r} alt="" loading="lazy" referrerpolicy="no-referrer" @error=${() => {
        this.failedImages = /* @__PURE__ */ new Set([...this.failedImages, r]);
      }}/>` : Xe()}</span><span class="text"><span class="name">${s.name}</span>${s.subtitle ? n`<span class="subtitle">${s.subtitle}</span>` : d}</span>
            ${o ? n`<span aria-hidden="true">›</span>` : n`<svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="m5 2 8 6-8 6Z"/></svg>`}
          </button></li>`;
    })}</ul>
        ${this.limited ? n`<p class="status">${this.parent ? t.browseTruncated : t.searchLimited}</p>` : d}
        ${this.more ? n`<button class="more" ?disabled=${this.loading || this.starting} @click=${() => this.load(!0)}>${t.loadMore}</button>` : d}
        </div>
      </section>` : d}`;
  }
};
at.styles = He, at.properties = {
  hass: { attribute: !1 },
  config: { attribute: !1 },
  activeEntity: { attribute: !1 },
  open: { type: Boolean, reflect: !0 },
  loading: { state: !0 },
  starting: { type: Boolean, reflect: !0 },
  targets: { state: !0 },
  selected: { state: !0 },
  items: { state: !0 },
  draft: { state: !0 },
  more: { state: !0 },
  error: { state: !0 },
  failedImages: { state: !0 },
  tab: { state: !0 },
  scope: { state: !0 },
  path: { state: !0 },
  limited: { state: !0 }
};
let gt = at;
customElements.get("vinylmatrix-playlists") || customElements.define("vinylmatrix-playlists", gt);
const We = "data:image/png;base64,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";
function Bt(a, t) {
  return a.replace(/(-?(?:\d*\.)?\d+)cqi\b/g, (e, i) => `${Number(i) * t / 100}px`).replace(
    /@container\s*\(max-width:\s*(\d+)px\)/g,
    (e, i) => t <= Number(i) ? "@media all" : "@media not all"
  );
}
function Ve(a, t) {
  if (CSS.supports("width", "1cqi") && CSS.supports("container-type", "inline-size")) return () => {
  };
  const e = a.clientWidth, i = a.shadowRoot, s = "adoptedStyleSheets" in i ? Array.from(i.adoptedStyleSheets) : void 0, r = Array.from(i.querySelectorAll("style"));
  s && (i.adoptedStyleSheets = []), r.forEach((h) => h.remove());
  const o = document.createElement("style");
  o.dataset.legacyLayout = "", o.textContent = Bt(t, e), i.append(o);
  let c = -1;
  const l = () => {
    const h = a.clientWidth;
    !a.isConnected || !a.shadowRoot || h <= 0 || h === c || (c = h, o.textContent = Bt(t, h), a.shadowRoot.append(o));
  };
  let m;
  const u = () => {
    m === void 0 && (m = requestAnimationFrame(() => {
      m = void 0, l();
    }));
  }, p = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(u);
  return p?.observe(a), window.addEventListener("resize", u), l(), () => {
    p?.disconnect(), window.removeEventListener("resize", u), m !== void 0 && cancelAnimationFrame(m), o.remove(), s && (i.adoptedStyleSheets = s), r.forEach((h) => i.append(h));
  };
}
const N = class N extends T {
  constructor() {
    super(...arguments), this.clock = Date.now(), this.failedArt = "", this.error = "", this.busy = !1, this.rpm = 33, this.volumeOpen = !1, this.playlistOpen = !1, this.commandGeneration = 0, this.visibilityChanged = () => {
      this.clock = Date.now(), this.syncTimer();
    };
  }
  static async getConfigElement() {
    if (!customElements.get("ha-selector")) {
      const t = window.loadCardHelpers;
      if (t)
        try {
          await (await t()).createCardElement({ type: "tile", entity: "media_player.placeholder" }).constructor.getConfigElement?.();
        } catch {
        }
    }
    return document.createElement("vinylmatrix-card-editor");
  }
  static getStubConfig(t) {
    return { entities: Object.keys(t.states).filter((i) => i.startsWith("media_player.")).slice(0, 1), theme: "vinyl", color_mode: "auto" };
  }
  setConfig(t) {
    this.config = ke(t), this.gesture && (this.gesture = { ...this.gesture, canceled: !0 }), this.error = "";
  }
  getCardSize() {
    return this.config?.theme === "compact" ? 3 : this.config?.theme === "vinyl" ? 8 : 7;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this.visibilityChanged), this.stopLegacyLayout = Ve(this, N.styles.map((t) => t.cssText).join(`
`)), this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.stopLegacyLayout?.(), this.stopLegacyLayout = void 0, document.removeEventListener("visibilitychange", this.visibilityChanged), this.stopTimer(), this.gesture = void 0, this.commandGeneration++, this.busy = !1;
  }
  stopTimer() {
    this.timer && clearInterval(this.timer), this.timer = void 0;
  }
  syncTimer() {
    this.isConnected && !document.hidden && this.player?.state === "playing" && R(this.player) !== void 0 ? this.timer || (this.timer = setInterval(() => {
      this.clock = Date.now();
    }, 1e3)) : this.stopTimer();
  }
  get player() {
    return this.active ? this.hass?.states[this.active] : void 0;
  }
  willUpdate(t) {
    if (this.config && this.hass) {
      const e = Ee(this.config.entities, this.hass.states, this.active);
      e !== this.active && (this.active = e, this.gesture && (this.gesture = { ...this.gesture, canceled: !0 }), this.volumeOpen = !1, this.error = "", this.busy = !1, this.commandGeneration++), this.gesture && (this.gesture.entity !== this.active || this.gesture.kind === "seek" && this.gesture.key !== dt(this.player)) && (this.gesture = { ...this.gesture, canceled: !0 });
    }
    t.has("hass") && (this.clock = Date.now());
  }
  updated() {
    this.syncTimer();
  }
  art() {
    const t = (e) => this.hass?.hassUrl?.(e) ?? e;
    return ut(this.player?.attributes.entity_picture_local, t) ?? ut(this.player?.attributes.entity_picture, t);
  }
  capture(t, e) {
    this.active && (this.gesture = { kind: t, entity: this.active, key: dt(this.player), value: e });
  }
  async commitSlider(t, e) {
    const i = Number(e.target.value), s = this.gesture;
    if (this.gesture = void 0, !(!s || s.canceled || s.entity !== this.active || s.kind !== t)) {
      if (t === "seek") {
        if (!_t(this.player) || s.key !== dt(this.player)) return;
        await this.command("media_seek", g.SEEK, { seek_position: Math.min(_(this.player), Math.max(0, i)) }, s.entity);
      } else
        await this.command("volume_set", g.VOLUME_SET, { volume_level: Math.max(0, Math.min(1, i)) }, s.entity);
      this.requestUpdate();
    }
  }
  async command(t, e, i = {}, s = this.active) {
    if (!s || s !== this.active || !this.hass || this.busy || !x(this.hass.states[s], e)) return;
    const r = ++this.commandGeneration;
    this.busy = !0, this.error = "";
    try {
      await this.hass.callService("media_player", t, { ...i, entity_id: s });
    } catch {
      r === this.commandGeneration && (this.error = C(this.config, this.hass).error);
    } finally {
      r === this.commandGeneration && (this.busy = !1);
    }
  }
  playlistButton() {
    const e = C(this.config, this.hass).library;
    return n`<button class=${`playlist-toggle ${this.config?.theme === "sl1200" ? "speed-key" : ""}`} aria-label=${e} title=${e} aria-expanded=${this.playlistOpen} @click=${() => this.renderRoot.querySelector("vinylmatrix-playlists")?.toggle()}>${this.config?.theme === "sl1200" ? d : q("playlists")}<span>${e}</span></button>`;
  }
  // Idle players can retain the previous track's cover, metadata and timestamps.
  get idleLabel() {
    const t = this.player;
    return !w(t) || ["idle", "off", "standby", "on"].includes(t.state);
  }
  slider(t, e = !1) {
    const i = t === "seek", s = C(this.config, this.hass), r = i && this.idleLabel ? void 0 : this.player, o = i ? _(r) ?? 1 : 1, c = i ? R(r, this.clock) ?? 0 : Math.max(0, Math.min(1, Q(r?.attributes.volume_level) ?? 0)), l = r && this.gesture?.kind === t && !this.gesture.canceled ? this.gesture.value : c, m = i ? _t(r) : x(r, g.VOLUME_SET) && Q(r?.attributes.volume_level) !== void 0, u = i ? s.progress : s.volume, p = n`<input data-kind=${t} type="range" min="0" max=${o} step=${i ? "1" : "0.01"}
        .value=${tt(String(l))} ?disabled=${!m || this.busy} aria-label=${u}
        style=${`--range-fill:${Math.min(100, Math.max(0, l / o * 100))}%`}
        aria-orientation=${e ? "vertical" : "horizontal"}
        aria-valuetext=${i ? K(l) : `${Math.round(l * 100)}%`}
        @pointerdown=${() => this.capture(t, l)} @pointercancel=${() => {
      this.gesture = void 0;
    }}
        @keydown=${() => {
      this.gesture || this.capture(t, l);
    }}
        @input=${(h) => {
      const b = Number(h.target.value);
      this.gesture ? this.gesture = { ...this.gesture, value: b } : this.capture(t, b);
    }}
        @change=${(h) => this.commitSlider(t, h)} @blur=${() => {
      this.gesture = void 0;
    }}/>`;
    return n`<div class=${e ? "vertical" : "horizontal"}>
      ${e ? q(i ? "progress" : "volume") : d}
      ${p}
      ${e ? n`<output>${i ? K(R(r, this.clock)) : Q(r?.attributes.volume_level) === void 0 ? "—" : `${Math.round(l * 100)}%`}</output>` : i ? n`<div class="times"><span>${K(R(r, this.clock))}</span><span>${K(_(r))}</span></div>` : d}
    </div>`;
  }
  render() {
    const t = C(this.config, this.hass);
    if (!this.config || !this.hass) return n`<div class="empty">${t.loading}</div>`;
    const e = this.player, i = e?.state === "playing", s = Ae(this.config.theme), r = s === "minimal_small", o = s === "minimal" || r, c = s !== "classic", l = this.config.show_playlists !== !1 && Ue(this.hass), m = this.config.color_mode === "dark" || this.config.color_mode === "auto" && (this.hass.themes?.darkMode ?? !1), u = this.idleLabel, p = u ? void 0 : this.art(), h = p && p !== this.failedArt ? p : void 0, b = (s === "minimal" || r) && this.config.artwork_background !== !1 && !!h, k = w(e) ? e.state in t ? t[e.state] : e.state : t.unavailable, U = w(e) ? u ? t.idle : f(e.attributes.media_title) || t.idle : t.unavailable, kt = u ? " " : f(e?.attributes.media_artist) || f(e?.attributes.media_album_artist) || t.artist, nt = this.config.name || f(e?.attributes.friendly_name) || this.active, Et = u && k === U ? nt : `${nt} · ${k}`, v = Me(e), F = v ? t[v.icon] : t.play, O = this.active, Jt = h ? n`<img src=${h} alt="" referrerpolicy="no-referrer" @error=${() => {
      this.failedArt = h;
    }}/>` : d, lt = u ? n`<div class="idle-label"><img src=${We} alt="iSSU"/></div>` : we(h ?? "fallback", h ? Jt : n`<div class="fallback" aria-hidden="true">♫</div>`), J = n`      <div class="meta"><h2 class="title" title=${U}>${U}</h2><p class="artist" title=${kt}>${kt}</p></div>
      <p class="player" title=${Et}><span class="dot"></span>${Et}</p>
      ${this.slider("seek")}
      <div class=${`transport ${(s === "cassette" || r) && l ? "has-playlists" : ""}`}>
        ${(s === "cassette" || r) && l ? this.playlistButton() : d}
        <button aria-label=${t.previous} title=${t.previous} ?disabled=${!x(e, g.PREVIOUS_TRACK) || this.busy} @click=${() => this.command("media_previous_track", g.PREVIOUS_TRACK, {}, O)}>${q("previous")}</button>
        <button class="primary" aria-label=${F} title=${F} ?disabled=${!v || this.busy} @click=${() => v && this.command(v.service, v.feature, {}, O)}>${q(v?.icon ?? "play")}</button>
        <button aria-label=${t.next} title=${t.next} ?disabled=${!x(e, g.NEXT_TRACK) || this.busy} @click=${() => this.command("media_next_track", g.NEXT_TRACK, {}, O)}>${q("next")}</button>
        ${c ? n`<button aria-label=${t.volume} title=${t.volume} aria-expanded=${this.volumeOpen} ?disabled=${!x(e, g.VOLUME_SET) && !x(e, g.VOLUME_MUTE)} @click=${() => {
      this.volumeOpen = !this.volumeOpen;
    }}>${q(e?.attributes.is_volume_muted ? "mute" : "volume")}</button>` : d}
        ${s === "minimal" && l ? this.playlistButton() : d}
      </div>
`;
    return n`<ha-card class="card ${s} ${u ? "idle" : ""} ${b ? "artwork-background" : ""} ${m ? "dark" : "light"} ${i ? "playing" : ""}" style=${`--arm-progress:${$e(e, this.clock) ?? 0.35};--record-period:${s === "classic" && this.rpm === 45 ? 396 / 45 : 12}s`} data-player=${this.active ?? ""} aria-label=${`VinylMatrix · ${nt}`}>
      ${o && h ? n`<img class="backdrop" src=${h} alt="" referrerpolicy="no-referrer"/>` : d}
      ${r ? n`<div class="small-art" role="img" aria-label=${`${U} · ${k}`}>
        <div class="record"><div class="rotor"><div class="small-label"></div></div><span class="spindle"></span></div>
        <div class="sleeve">${lt}</div>
      </div>` : n`<div class="stage">
        <div class="deck" role=${s === "classic" ? "group" : "img"} aria-label=${`${U} · ${k}`}>
          ${s === "cassette" ? _e() : n`
          ${s === "classic" ? Le() : d}
          <div class="record">
            <div class=${u ? "rotor parked" : "rotor"}>
              <div class="cover">${lt}</div>
            </div>
            <span class="spindle"></span>
          </div>
          ${s === "classic" ? Re() : Ce()}
          `}
          ${s === "classic" ? n`
            <div class="deck-buttons">
              <button class="start-stop" aria-label=${`Start / Stop · ${F}`} title=${F} ?disabled=${!v || this.busy} @click=${() => v && this.command(v.service, v.feature, {}, O)}><span>START<br/>STOP</span></button>
              <div class="speed-buttons" role="group" aria-label=${t.recordSpeed}>${[33, 45].map(($) => n`<button aria-pressed=${this.rpm === $} title=${`${t.recordSpeed}: ${$}`} aria-label=${`${t.recordSpeed}: ${$}`} @click=${() => {
      this.rpm = $;
    }}>${$}</button>`)}</div>
            </div>
            ${l ? this.playlistButton() : d}
            <div class="classic-volume"><span>${t.volume}</span>${this.slider("volume", !0)}</div>
          ` : d}
        </div>
      </div>`}
      ${r ? n`<div class="small-footer">${J}</div>` : s === "classic" ? n`<div class="classic-footer">${J}</div>` : s === "cassette" ? n`<div class="cassette-footer"><div class="album">${lt}</div>${J}</div>` : J}
      ${c && this.volumeOpen ? n`<div class="volume-popover"><button aria-label=${e?.attributes.is_volume_muted ? t.unmute : t.mute} ?disabled=${!x(e, g.VOLUME_MUTE) || this.busy} @click=${() => this.command("volume_mute", g.VOLUME_MUTE, { is_volume_muted: !e?.attributes.is_volume_muted }, O)}>${q(e?.attributes.is_volume_muted ? "mute" : "volume")}</button><div style="flex:1">${this.slider("volume")}</div></div>` : d}
      ${l ? n`<vinylmatrix-playlists .hass=${this.hass} .config=${this.config} .activeEntity=${this.active}
        @playlist-open-changed=${($) => {
      this.playlistOpen = $.detail;
    }}
        @playlist-focus-toggle=${() => this.renderRoot.querySelector(".playlist-toggle")?.focus()}></vinylmatrix-playlists>` : d}
      ${this.error ? n`<p class="error" role="alert">${this.error}</p>` : d}
    </ha-card>`;
  }
};
N.properties = {
  hass: { attribute: !1 },
  config: { state: !0 },
  active: { state: !0 },
  clock: { state: !0 },
  failedArt: { state: !0 },
  error: { state: !0 },
  rpm: { state: !0 },
  busy: { state: !0 },
  volumeOpen: { state: !0 },
  playlistOpen: { state: !0 },
  gesture: { state: !0 }
}, N.styles = [Te, Pe, De, Be, ze];
let ft = N;
customElements.get("vinylmatrix-card") || customElements.define("vinylmatrix-card", ft);
const bt = window;
bt.customCards ??= [];
bt.customCards.some((a) => a.type === "vinylmatrix-card") || bt.customCards.push({ type: "vinylmatrix-card", name: "VinylMatrix Card", description: "Animated turntable and cassette styles for your music players", preview: !0 });
console.info("VinylMatrix Card 1.2.2");
export {
  ft as VinylMatrixCard
};
