//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, n = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, r = "home-assistant", i = () => customElements.whenDefined(r), a, o, s, c, l, u, d, ee, te, ne = t((() => {
	a = globalThis, o = a.ShadowRoot && (a.ShadyCSS === void 0 || a.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s = Symbol(), c = /* @__PURE__ */ new WeakMap(), l = class {
		constructor(e, t, n) {
			if (this._$cssResult$ = !0, n !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
			this.cssText = e, this.t = t;
		}
		get styleSheet() {
			let e = this.o, t = this.t;
			if (o && e === void 0) {
				let n = t !== void 0 && t.length === 1;
				n && (e = c.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && c.set(t, e));
			}
			return e;
		}
		toString() {
			return this.cssText;
		}
	}, u = (e) => new l(typeof e == "string" ? e : e + "", void 0, s), d = (e, ...t) => {
		let n = e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
			if (!0 === e._$cssResult$) return e.cssText;
			if (typeof e == "number") return e;
			throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
		})(n) + e[r + 1], e[0]);
		return new l(n, e, s);
	}, ee = (e, t) => {
		if (o) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
		else for (let n of t) {
			let t = document.createElement("style"), r = a.litNonce;
			r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
		}
	}, te = o ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
		let t = "";
		for (let n of e.cssRules) t += n.cssText;
		return u(t);
	})(e) : e;
})), re, ie, ae, oe, se, ce, le, ue, de, fe, f, pe, me, he, p, ge = t((() => {
	ne(), {is: re, defineProperty: ie, getOwnPropertyDescriptor: ae, getOwnPropertyNames: oe, getOwnPropertySymbols: se, getPrototypeOf: ce} = Object, le = globalThis, ue = le.trustedTypes, de = ue ? ue.emptyScript : "", fe = le.reactiveElementPolyfillSupport, f = (e, t) => e, pe = {
		toAttribute(e, t) {
			switch (t) {
				case Boolean:
					e = e ? de : null;
					break;
				case Object:
				case Array: e = e == null ? e : JSON.stringify(e);
			}
			return e;
		},
		fromAttribute(e, t) {
			let n = e;
			switch (t) {
				case Boolean:
					n = e !== null;
					break;
				case Number:
					n = e === null ? null : Number(e);
					break;
				case Object:
				case Array: try {
					n = JSON.parse(e);
				} catch {
					n = null;
				}
			}
			return n;
		}
	}, me = (e, t) => !re(e, t), he = {
		attribute: !0,
		type: String,
		converter: pe,
		reflect: !1,
		useDefault: !1,
		hasChanged: me
	}, Symbol.metadata ??= Symbol("metadata"), le.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap(), p = class extends HTMLElement {
		static addInitializer(e) {
			this._$Ei(), (this.l ??= []).push(e);
		}
		static get observedAttributes() {
			return this.finalize(), this._$Eh && [...this._$Eh.keys()];
		}
		static createProperty(e, t = he) {
			if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
				let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
				r !== void 0 && ie(this.prototype, e, r);
			}
		}
		static getPropertyDescriptor(e, t, n) {
			let { get: r, set: i } = ae(this.prototype, e) ?? {
				get() {
					return this[t];
				},
				set(e) {
					this[t] = e;
				}
			};
			return {
				get: r,
				set(t) {
					let a = r?.call(this);
					i?.call(this, t), this.requestUpdate(e, a, n);
				},
				configurable: !0,
				enumerable: !0
			};
		}
		static getPropertyOptions(e) {
			return this.elementProperties.get(e) ?? he;
		}
		static _$Ei() {
			if (this.hasOwnProperty(f("elementProperties"))) return;
			let e = ce(this);
			e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
		}
		static finalize() {
			if (this.hasOwnProperty(f("finalized"))) return;
			if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(f("properties"))) {
				let e = this.properties, t = [...oe(e), ...se(e)];
				for (let n of t) this.createProperty(n, e[n]);
			}
			let e = this[Symbol.metadata];
			if (e !== null) {
				let t = litPropertyMetadata.get(e);
				if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
			}
			this._$Eh = /* @__PURE__ */ new Map();
			for (let [e, t] of this.elementProperties) {
				let n = this._$Eu(e, t);
				n !== void 0 && this._$Eh.set(n, e);
			}
			this.elementStyles = this.finalizeStyles(this.styles);
		}
		static finalizeStyles(e) {
			let t = [];
			if (Array.isArray(e)) {
				let n = new Set(e.flat(1 / 0).reverse());
				for (let e of n) t.unshift(te(e));
			} else e !== void 0 && t.push(te(e));
			return t;
		}
		static _$Eu(e, t) {
			let n = t.attribute;
			return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
		}
		constructor() {
			super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
		}
		_$Ev() {
			this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
		}
		addController(e) {
			(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
		}
		removeController(e) {
			this._$EO?.delete(e);
		}
		_$E_() {
			let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
			for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
			e.size > 0 && (this._$Ep = e);
		}
		createRenderRoot() {
			let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
			return ee(e, this.constructor.elementStyles), e;
		}
		connectedCallback() {
			this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
		}
		enableUpdating(e) {}
		disconnectedCallback() {
			this._$EO?.forEach((e) => e.hostDisconnected?.());
		}
		attributeChangedCallback(e, t, n) {
			this._$AK(e, n);
		}
		_$ET(e, t) {
			let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
			if (r !== void 0 && !0 === n.reflect) {
				let i = (n.converter?.toAttribute === void 0 ? pe : n.converter).toAttribute(t, n.type);
				this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
			}
		}
		_$AK(e, t) {
			let n = this.constructor, r = n._$Eh.get(e);
			if (r !== void 0 && this._$Em !== r) {
				let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? pe : e.converter;
				this._$Em = r;
				let a = i.fromAttribute(t, e.type);
				this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
			}
		}
		requestUpdate(e, t, n, r = !1, i) {
			if (e !== void 0) {
				let a = this.constructor;
				if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? me)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
				this.C(e, t, n);
			}
			!1 === this.isUpdatePending && (this._$ES = this._$EP());
		}
		C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
			n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
		}
		async _$EP() {
			this.isUpdatePending = !0;
			try {
				await this._$ES;
			} catch (e) {
				Promise.reject(e);
			}
			let e = this.scheduleUpdate();
			return e != null && await e, !this.isUpdatePending;
		}
		scheduleUpdate() {
			return this.performUpdate();
		}
		performUpdate() {
			if (!this.isUpdatePending) return;
			if (!this.hasUpdated) {
				if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
					for (let [e, t] of this._$Ep) this[e] = t;
					this._$Ep = void 0;
				}
				let e = this.constructor.elementProperties;
				if (e.size > 0) for (let [t, n] of e) {
					let { wrapped: e } = n, r = this[t];
					!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
				}
			}
			let e = !1, t = this._$AL;
			try {
				e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
			} catch (t) {
				throw e = !1, this._$EM(), t;
			}
			e && this._$AE(t);
		}
		willUpdate(e) {}
		_$AE(e) {
			this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
		shouldUpdate(e) {
			return !0;
		}
		update(e) {
			this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
		}
		updated(e) {}
		firstUpdated(e) {}
	}, p.elementStyles = [], p.shadowRootOptions = { mode: "open" }, p[f("elementProperties")] = /* @__PURE__ */ new Map(), p[f("finalized")] = /* @__PURE__ */ new Map(), fe?.({ ReactiveElement: p }), (le.reactiveElementVersions ??= []).push("2.1.2");
}));
//#endregion
//#region node_modules/lit-html/lit-html.js
function _e(e, t) {
	if (!Te(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return xe === void 0 ? t : xe.createHTML(t);
}
function m(e, t, n = e, r) {
	if (t === C) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = v(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = m(e, i._$AS(e, t.values), i, r)), t;
}
var ve, ye, be, xe, Se, h, Ce, we, g, _, v, Te, Ee, De, y, Oe, ke, b, Ae, je, Me, Ne, x, S, C, w, Pe, T, Fe, Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke = t((() => {
	ve = globalThis, ye = (e) => e, be = ve.trustedTypes, xe = be ? be.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Se = "$lit$", h = `lit$${Math.random().toFixed(9).slice(2)}$`, Ce = "?" + h, we = `<${Ce}>`, g = document, _ = () => g.createComment(""), v = (e) => e === null || typeof e != "object" && typeof e != "function", Te = Array.isArray, Ee = (e) => Te(e) || typeof e?.[Symbol.iterator] == "function", De = "[ 	\n\f\r]", y = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Oe = /-->/g, ke = />/g, b = RegExp(`>|${De}(?:([^\\s"'>=/]+)(${De}*=${De}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), Ae = /'/g, je = /"/g, Me = /^(?:script|style|textarea|title)$/i, Ne = (e) => (t, ...n) => ({
		_$litType$: e,
		strings: t,
		values: n
	}), x = Ne(1), S = Ne(2), Ne(3), C = Symbol.for("lit-noChange"), w = Symbol.for("lit-nothing"), Pe = /* @__PURE__ */ new WeakMap(), T = g.createTreeWalker(g, 129), Fe = (e, t) => {
		let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = y;
		for (let t = 0; t < n; t++) {
			let n = e[t], s, c, l = -1, u = 0;
			for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === y ? c[1] === "!--" ? o = Oe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = b) : (Me.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = b) : o = ke : o === b ? c[0] === ">" ? (o = i ?? y, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? b : c[3] === "\"" ? je : Ae) : o === je || o === Ae ? o = b : o === Oe || o === ke ? o = y : (o = b, i = void 0);
			let d = o === b && e[t + 1].startsWith("/>") ? " " : "";
			a += o === y ? n + we : l >= 0 ? (r.push(s), n.slice(0, l) + Se + n.slice(l) + h + d) : n + h + (l === -2 ? t : d);
		}
		return [_e(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
	}, Ie = class e {
		constructor({ strings: t, _$litType$: n }, r) {
			let i;
			this.parts = [];
			let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = Fe(t, n);
			if (this.el = e.createElement(l, r), T.currentNode = this.el.content, n === 2 || n === 3) {
				let e = this.el.content.firstChild;
				e.replaceWith(...e.childNodes);
			}
			for (; (i = T.nextNode()) !== null && c.length < s;) {
				if (i.nodeType === 1) {
					if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(Se)) {
						let t = u[o++], n = i.getAttribute(e).split(h), r = /([.?@])?(.*)/.exec(t);
						c.push({
							type: 1,
							index: a,
							name: r[2],
							strings: n,
							ctor: r[1] === "." ? Be : r[1] === "?" ? Ve : r[1] === "@" ? He : ze
						}), i.removeAttribute(e);
					} else e.startsWith(h) && (c.push({
						type: 6,
						index: a
					}), i.removeAttribute(e));
					if (Me.test(i.tagName)) {
						let e = i.textContent.split(h), t = e.length - 1;
						if (t > 0) {
							i.textContent = be ? be.emptyScript : "";
							for (let n = 0; n < t; n++) i.append(e[n], _()), T.nextNode(), c.push({
								type: 2,
								index: ++a
							});
							i.append(e[t], _());
						}
					}
				} else if (i.nodeType === 8) {
					if (i.data === Ce) c.push({
						type: 2,
						index: a
					});
					else {
						let e = -1;
						for (; (e = i.data.indexOf(h, e + 1)) !== -1;) c.push({
							type: 7,
							index: a
						}), e += h.length - 1;
					}
				}
				a++;
			}
		}
		static createElement(e, t) {
			let n = g.createElement("template");
			return n.innerHTML = e, n;
		}
	}, Le = class {
		constructor(e, t) {
			this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
		}
		get parentNode() {
			return this._$AM.parentNode;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		u(e) {
			let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? g).importNode(t, !0);
			T.currentNode = r;
			let i = T.nextNode(), a = 0, o = 0, s = n[0];
			for (; s !== void 0;) {
				if (a === s.index) {
					let t;
					s.type === 2 ? t = new Re(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ue(i, this, e)), this._$AV.push(t), s = n[++o];
				}
				a !== s?.index && (i = T.nextNode(), a++);
			}
			return T.currentNode = g, r;
		}
		p(e) {
			let t = 0;
			for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
		}
	}, Re = class e {
		get _$AU() {
			return this._$AM?._$AU ?? this._$Cv;
		}
		constructor(e, t, n, r) {
			this.type = 2, this._$AH = w, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
		}
		get parentNode() {
			let e = this._$AA.parentNode, t = this._$AM;
			return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
		}
		get startNode() {
			return this._$AA;
		}
		get endNode() {
			return this._$AB;
		}
		_$AI(e, t = this) {
			e = m(this, e, t), v(e) ? e === w || e == null || e === "" ? (this._$AH !== w && this._$AR(), this._$AH = w) : e !== this._$AH && e !== C && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? Ee(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
		}
		O(e) {
			return this._$AA.parentNode.insertBefore(e, this._$AB);
		}
		T(e) {
			this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
		}
		_(e) {
			this._$AH !== w && v(this._$AH) ? this._$AA.nextSibling.data = e : this.T(g.createTextNode(e)), this._$AH = e;
		}
		$(e) {
			let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ie.createElement(_e(n.h, n.h[0]), this.options)), n);
			if (this._$AH?._$AD === r) this._$AH.p(t);
			else {
				let e = new Le(r, this), n = e.u(this.options);
				e.p(t), this.T(n), this._$AH = e;
			}
		}
		_$AC(e) {
			let t = Pe.get(e.strings);
			return t === void 0 && Pe.set(e.strings, t = new Ie(e)), t;
		}
		k(t) {
			Te(this._$AH) || (this._$AH = [], this._$AR());
			let n = this._$AH, r, i = 0;
			for (let a of t) i === n.length ? n.push(r = new e(this.O(_()), this.O(_()), this, this.options)) : r = n[i], r._$AI(a), i++;
			i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
		}
		_$AR(e = this._$AA.nextSibling, t) {
			for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
				let t = ye(e).nextSibling;
				ye(e).remove(), e = t;
			}
		}
		setConnected(e) {
			this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
		}
	}, ze = class {
		get tagName() {
			return this.element.tagName;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		constructor(e, t, n, r, i) {
			this.type = 1, this._$AH = w, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = w;
		}
		_$AI(e, t = this, n, r) {
			let i = this.strings, a = !1;
			if (i === void 0) e = m(this, e, t, 0), a = !v(e) || e !== this._$AH && e !== C, a && (this._$AH = e);
			else {
				let r = e, o, s;
				for (e = i[0], o = 0; o < i.length - 1; o++) s = m(this, r[n + o], t, o), s === C && (s = this._$AH[o]), a ||= !v(s) || s !== this._$AH[o], s === w ? e = w : e !== w && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
			}
			a && !r && this.j(e);
		}
		j(e) {
			e === w ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
		}
	}, Be = class extends ze {
		constructor() {
			super(...arguments), this.type = 3;
		}
		j(e) {
			this.element[this.name] = e === w ? void 0 : e;
		}
	}, Ve = class extends ze {
		constructor() {
			super(...arguments), this.type = 4;
		}
		j(e) {
			this.element.toggleAttribute(this.name, !!e && e !== w);
		}
	}, He = class extends ze {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, i), this.type = 5;
		}
		_$AI(e, t = this) {
			if ((e = m(this, e, t, 0) ?? w) === C) return;
			let n = this._$AH, r = e === w && n !== w || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== w && (n === w || r);
			r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
		}
		handleEvent(e) {
			typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
		}
	}, Ue = class {
		constructor(e, t, n) {
			this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		_$AI(e) {
			m(this, e);
		}
	}, We = ve.litHtmlPolyfillSupport, We?.(Ie, Re), (ve.litHtmlVersions ??= []).push("3.3.3"), Ge = (e, t, n) => {
		let r = n?.renderBefore ?? t, i = r._$litPart$;
		if (i === void 0) {
			let e = n?.renderBefore ?? null;
			r._$litPart$ = i = new Re(t.insertBefore(_(), e), e, void 0, n ?? {});
		}
		return i._$AI(e), i;
	};
})), qe, E, Je, Ye = t((() => {
	ge(), ge(), Ke(), Ke(), qe = globalThis, E = class extends p {
		constructor() {
			super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
		}
		createRenderRoot() {
			let e = super.createRenderRoot();
			return this.renderOptions.renderBefore ??= e.firstChild, e;
		}
		update(e) {
			let t = this.render();
			this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ge(t, this.renderRoot, this.renderOptions);
		}
		connectedCallback() {
			super.connectedCallback(), this._$Do?.setConnected(!0);
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this._$Do?.setConnected(!1);
		}
		render() {
			return C;
		}
	}, E._$litElement$ = !0, E.finalized = !0, qe.litElementHydrateSupport?.({ LitElement: E }), Je = qe.litElementPolyfillSupport, Je?.({ LitElement: E }), (qe.litElementVersions ??= []).push("4.2.2");
})), Xe = t((() => {})), D = t((() => {
	ge(), Ke(), Ye(), Xe();
})), Ze, Qe, $e, et = t((() => {
	Ze = {
		ATTRIBUTE: 1,
		CHILD: 2,
		PROPERTY: 3,
		BOOLEAN_ATTRIBUTE: 4,
		EVENT: 5,
		ELEMENT: 6
	}, Qe = (e) => (...t) => ({
		_$litDirective$: e,
		values: t
	}), $e = class {
		constructor(e) {}
		get _$AU() {
			return this._$AM._$AU;
		}
		_$AT(e, t, n) {
			this._$Ct = e, this._$AM = t, this._$Ci = n;
		}
		_$AS(e, t) {
			return this.update(e, t);
		}
		update(e, t) {
			return this.render(...t);
		}
	};
})), tt, nt, O, rt = t((() => {
	Ke(), et(), tt = "important", nt = " !" + tt, O = Qe(class extends $e {
		constructor(e) {
			if (super(e), e.type !== Ze.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
		}
		render(e) {
			return Object.keys(e).reduce((t, n) => {
				let r = e[n];
				return r == null ? t : t + `${n = n.includes("-") ? n : n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${r};`;
			}, "");
		}
		update(e, [t]) {
			let { style: n } = e.element;
			if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
			for (let e of this.ft) t[e] ?? (this.ft.delete(e), e.includes("-") ? n.removeProperty(e) : n[e] = null);
			for (let e in t) {
				let r = t[e];
				if (r != null) {
					this.ft.add(e);
					let t = typeof r == "string" && r.endsWith(nt);
					e.includes("-") || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? tt : "") : n[e] = r;
				}
			}
			return C;
		}
	});
})), it = t((() => {
	rt();
})), at, ot, st, ct, lt, ut, dt = t((() => {
	at = "hass-action", ot = "/config/integrations/integration/saj_local", st = (e) => `/config/devices/device/${e}`, ct = ({ host: e, entityId: t }) => {
		e.dispatchEvent(new CustomEvent(at, {
			bubbles: !0,
			composed: !0,
			detail: {
				action: "tap",
				config: {
					entity: t,
					tap_action: { action: "more-info" }
				}
			}
		}));
	}, lt = ({ host: e, url: t }) => {
		e.dispatchEvent(new CustomEvent(at, {
			bubbles: !0,
			composed: !0,
			detail: {
				action: "tap",
				config: { tap_action: {
					action: "url",
					url_path: t
				} }
			}
		}));
	}, ut = ({ host: e, path: t }) => {
		e.dispatchEvent(new CustomEvent(at, {
			bubbles: !0,
			composed: !0,
			detail: {
				action: "tap",
				config: { tap_action: {
					action: "navigate",
					navigation_path: t
				} }
			}
		}));
	};
})), ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un, Wn, Gn, Kn, qn, Jn, Yn, Xn, Zn, Qn = t((() => {
	ft = "SAJ-Local-System auswählen", pt = "SAJ-Local-Status", mt = "Betriebszustand und Anzahl der aktiven Fehler eines SAJ-Local-Systems", ht = "Antwortet nicht", gt = "Nicht verfügbar", _t = "In Arbeit", vt = "Drücken", yt = "Wochenzeitleiste", bt = "Die Steuerung ist für dieses System ausgeschaltet", xt = "Die Steuerung ist gesperrt, weil dieser Wechselrichter nicht unterstützt wird", St = "Fehlerbehebung öffnen", Ct = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/de/user/troubleshooting.md", wt = "Einstellungen öffnen", Tt = "Noch nichts anzuzeigen", Et = "Aktiviere die Entitäten ({kind}) auf der Geräteseite des Systems, um sie hier anzuzeigen.", Dt = "Geräteseite öffnen", Ot = "Messwerte", kt = "Konfiguration", At = "Zeitplan", jt = "Solar", Mt = "Batterie", Nt = "Netz", Pt = "Haus", Ft = "Wechselrichter", It = "Wallbox", Lt = "Notstromlast", Rt = "Zähler B", zt = "Laden", Bt = "Entladen", Vt = "Netzbezug", Ht = "Einspeisung", Ut = "Inaktiv", Wt = "Keine Fehler", Gt = "Fehler", Kt = "Steuerung", qt = "Pack {number}", Jt = "{count} Fehler", Yt = "{count} Fehler", Xt = "Keine aktiven Fehler", Zt = "Fehler quittieren", Qt = "Register und Bit stehen im Diagnosedownload", $t = "Steuerung zugelassen", en = "Steuerung aus", tn = "Wechselrichter nicht unterstützt", nn = "Dieses System hat keine Batterie", rn = "Modus", an = "Läuft gerade", on = "Lade- und Entladezeitfenster laufen nur im Modus Zeitsteuerung", sn = "Zeitfenster {number}", cn = "{count} Zeitfenster hat deaktivierte Entitäten", ln = "{count} Zeitfenster haben deaktivierte Entitäten", un = "Wochentage", dn = "Positiv entlädt, negativ lädt", fn = "Positiv speist ein, negativ bezieht", pn = "Positiv gibt ab, negativ nimmt auf", mn = "Modus", hn = "Batterie", gn = "Netz", _n = "Leistungssteuerung", vn = "Wallbox", yn = "Gerät", bn = "System", xn = "Solar-Strings anzeigen", Sn = "Optionale Ausstattung anzeigen", Cn = "Umfang", wn = "Dieses System", Tn = "Parallelsystem", En = "Energie von heute anzeigen", Dn = "Gruppen ohne Fehler anzeigen", On = "Batteriepacks anzeigen", kn = "Abschnitte", An = "Laden", jn = "Entladen", Mn = "Wallbox", Nn = "Wochenzeitleiste anzeigen", Pn = "SAJ-Local-Energiefluss", Fn = "Live-Leistung zwischen Solar, Batterie, Netz, Haus und der optionalen Ausstattung", In = "SAJ-Local-Status", Ln = "Betriebszustand, Modus, wichtige Messwerte, Energie von heute, Fehler und ob die Steuerung zugelassen ist", Rn = "SAJ-Local-Fehler", zn = "Aktive Fehler je Ausstattungsteil, mit Fehler quittieren", Bn = "SAJ-Local-Batterie", Vn = "Ladezustand mit Reserve und Grenzwerten, Batteriewerte und eine Zeile pro Pack", Hn = "SAJ-Local-Steuerung", Un = "Die gemeinsamen Bedienelemente des Systems", Wn = "SAJ-Local-Ladezeitplan", Gn = "Ladezeitfenster mit einer Wochenzeitleiste", Kn = "SAJ-Local-Entladezeitplan", qn = "Entladezeitfenster mit einer Wochenzeitleiste", Jn = "SAJ-Local-Wallbox-Zeitplan", Yn = "Wallbox-Zeitfenster mit einer Wochenzeitleiste", Xn = "SAJ-Local-Wochentage", Zn = {
		choose_system: ft,
		badge_name: pt,
		badge_description: mt,
		not_answering: ht,
		unavailable: gt,
		busy: _t,
		press: vt,
		week_timeline: yt,
		locked_message: bt,
		locked_model_unverified: xt,
		open_troubleshooting: St,
		troubleshooting_url: Ct,
		open_settings: wt,
		empty_title: Tt,
		empty_enable: Et,
		open_device_page: Dt,
		entity_kind_reading: Ot,
		entity_kind_configuration: kt,
		entity_kind_schedule: At,
		solar: jt,
		battery: Mt,
		grid: Nt,
		home: Pt,
		inverter: Ft,
		ev_charger: It,
		backup_load: Lt,
		meter_b: Rt,
		charging: zt,
		discharging: Bt,
		importing: Vt,
		exporting: Ht,
		idle: Ut,
		no_faults: Wt,
		faults: Gt,
		changes: Kt,
		battery_pack: qt,
		faults_count_one: Jt,
		faults_count_other: Yt,
		no_active_faults: Xt,
		clear_fault: Zt,
		see_diagnostics: Qt,
		changes_allowed: $t,
		changes_off: en,
		changes_model_unverified: tn,
		no_battery: nn,
		mode: rn,
		mode_running_now: an,
		time_of_use_notice: on,
		slot_number: sn,
		slots_left_out_one: cn,
		slots_left_out_other: ln,
		weekdays: un,
		sign_battery: dn,
		sign_grid: fn,
		sign_inverter: pn,
		section_mode: mn,
		section_battery: hn,
		section_grid: gn,
		section_power_control: _n,
		section_ev_charger: vn,
		section_device: yn,
		option_device: bn,
		option_show_strings: xn,
		option_show_optional_equipment: Sn,
		option_scope: Cn,
		option_scope_system: wn,
		option_scope_parallel: Tn,
		option_show_energy: En,
		option_show_groups_without_faults: Dn,
		option_show_packs: On,
		option_sections: kn,
		option_kind_charge: An,
		option_kind_discharge: jn,
		option_kind_ev_charger: Mn,
		option_show_timeline: Nn,
		power_flow_card_name: Pn,
		power_flow_card_description: Fn,
		status_card_name: In,
		status_card_description: Ln,
		faults_card_name: Rn,
		faults_card_description: zn,
		battery_card_name: Bn,
		battery_card_description: Vn,
		controls_card_name: Hn,
		controls_card_description: Un,
		charge_schedule_card_name: Wn,
		charge_schedule_card_description: Gn,
		discharge_schedule_card_name: Kn,
		discharge_schedule_card_description: qn,
		ev_charger_schedule_card_name: Jn,
		ev_charger_schedule_card_description: Yn,
		weekdays_feature_name: Xn
	};
})), $n, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, gr, _r, vr, yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or, kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, zr, Br, Vr, Hr, Ur, Wr, Gr, Kr, qr, Jr, Yr, Xr, Zr, Qr, $r, ei, ti, ni, ri, ii, ai, oi, si, ci, li, ui, di, fi, pi, mi, hi, gi, _i, vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Di, Oi, ki, Ai, ji, Mi, Ni, Pi, Fi, Ii, Li, Ri = t((() => {
	$n = "Choose a SAJ Local system", er = "SAJ Local status", tr = "Operating state and active fault count of a SAJ Local system", nr = "Not answering", rr = "Unavailable", ir = "Working", ar = "Press", or = "Week timeline", sr = "Control is off for this system", cr = "The controls are locked because this inverter is not supported", lr = "Open troubleshooting", ur = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/en-gb/user/troubleshooting.md", dr = "Open settings", fr = "Nothing to show yet", pr = "Enable {kind} entities on the system's device page to show them here.", mr = "Open device page", hr = "reading", gr = "configuration", _r = "schedule", vr = "Solar", yr = "Battery", br = "Grid", xr = "Home", Sr = "Inverter", Cr = "EV charger", wr = "Backup load", Tr = "Meter B", Er = "Charging", Dr = "Discharging", Or = "Importing", kr = "Exporting", Ar = "Idle", jr = "No faults", Mr = "Faults", Nr = "Control", Pr = "Pack {number}", Fr = "{count} fault", Ir = "{count} faults", Lr = "No active faults", Rr = "Clear fault", zr = "See the diagnostics download for the register and bit", Br = "Control allowed", Vr = "Control off", Hr = "Inverter not supported", Ur = "This system has no battery", Wr = "Mode", Gr = "Running now", Kr = "Charge and discharge slots only run in time-of-use mode", qr = "Slot {number}", Jr = "{count} slot has disabled entities", Yr = "{count} slots have disabled entities", Xr = "Days of the week", Zr = "Positive discharges, negative charges", Qr = "Positive exports, negative imports", $r = "Positive puts out, negative takes in", ei = "Mode", ti = "Battery", ni = "Grid", ri = "Power control", ii = "EV charger", ai = "Device", oi = "System", si = "Show solar strings", ci = "Show optional equipment", li = "Scope", ui = "This system", di = "Parallel system", fi = "Show today's energy", pi = "Show groups without faults", mi = "Show battery packs", hi = "Sections", gi = "Charge", _i = "Discharge", vi = "EV charger", yi = "Show week timeline", bi = "SAJ Local power flow", xi = "Live power between solar, battery, grid, home and the optional equipment", Si = "SAJ Local status", Ci = "Operating state, mode, key readings, today's energy, faults and whether control is allowed", wi = "SAJ Local faults", Ti = "Active faults per piece of equipment, with clear fault", Ei = "SAJ Local battery", Di = "State of charge with reserve and limits, battery readings and one row per pack", Oi = "SAJ Local controls", ki = "The shared controls the system offers", Ai = "SAJ Local charge schedule", ji = "Charge slots with a week timeline", Mi = "SAJ Local discharge schedule", Ni = "Discharge slots with a week timeline", Pi = "SAJ Local EV charger schedule", Fi = "EV charger slots with a week timeline", Ii = "SAJ Local weekdays", Li = {
		choose_system: $n,
		badge_name: er,
		badge_description: tr,
		not_answering: nr,
		unavailable: rr,
		busy: ir,
		press: ar,
		week_timeline: or,
		locked_message: sr,
		locked_model_unverified: cr,
		open_troubleshooting: lr,
		troubleshooting_url: ur,
		open_settings: dr,
		empty_title: fr,
		empty_enable: pr,
		open_device_page: mr,
		entity_kind_reading: hr,
		entity_kind_configuration: gr,
		entity_kind_schedule: _r,
		solar: vr,
		battery: yr,
		grid: br,
		home: xr,
		inverter: Sr,
		ev_charger: Cr,
		backup_load: wr,
		meter_b: Tr,
		charging: Er,
		discharging: Dr,
		importing: Or,
		exporting: kr,
		idle: Ar,
		no_faults: jr,
		faults: Mr,
		changes: Nr,
		battery_pack: Pr,
		faults_count_one: Fr,
		faults_count_other: Ir,
		no_active_faults: Lr,
		clear_fault: Rr,
		see_diagnostics: zr,
		changes_allowed: Br,
		changes_off: Vr,
		changes_model_unverified: Hr,
		no_battery: Ur,
		mode: Wr,
		mode_running_now: Gr,
		time_of_use_notice: Kr,
		slot_number: qr,
		slots_left_out_one: Jr,
		slots_left_out_other: Yr,
		weekdays: Xr,
		sign_battery: Zr,
		sign_grid: Qr,
		sign_inverter: $r,
		section_mode: ei,
		section_battery: ti,
		section_grid: ni,
		section_power_control: ri,
		section_ev_charger: ii,
		section_device: ai,
		option_device: oi,
		option_show_strings: si,
		option_show_optional_equipment: ci,
		option_scope: li,
		option_scope_system: ui,
		option_scope_parallel: di,
		option_show_energy: fi,
		option_show_groups_without_faults: pi,
		option_show_packs: mi,
		option_sections: hi,
		option_kind_charge: gi,
		option_kind_discharge: _i,
		option_kind_ev_charger: vi,
		option_show_timeline: yi,
		power_flow_card_name: bi,
		power_flow_card_description: xi,
		status_card_name: Si,
		status_card_description: Ci,
		faults_card_name: wi,
		faults_card_description: Ti,
		battery_card_name: Ei,
		battery_card_description: Di,
		controls_card_name: Oi,
		controls_card_description: ki,
		charge_schedule_card_name: Ai,
		charge_schedule_card_description: ji,
		discharge_schedule_card_name: Mi,
		discharge_schedule_card_description: Ni,
		ev_charger_schedule_card_name: Pi,
		ev_charger_schedule_card_description: Fi,
		weekdays_feature_name: Ii
	};
})), zi, Bi, Vi, Hi, Ui, Wi, Gi, Ki, qi, Ji, Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, da, fa, pa, ma, ha, ga, _a, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da, Oa, ka, Aa, ja, Ma, Na, Pa, Fa, Ia, La, Ra, za, Ba, Va, Ha, Ua, Wa, Ga, Ka, qa, Ja, Ya, Xa, Za, Qa, $a, eo, to, no, ro, io, ao, oo, so, co, lo, uo, fo, po, mo, ho, go, _o, vo, yo, bo, xo, So, Co, wo, To = t((() => {
	zi = "Elige un sistema SAJ Local", Bi = "Estado de SAJ Local", Vi = "Estado de funcionamiento y número de fallos activos de un sistema SAJ Local", Hi = "Sin respuesta", Ui = "No disponible", Wi = "Procesando", Gi = "Pulsar", Ki = "Línea de tiempo semanal", qi = "El control está desactivado para este sistema", Ji = "Los controles están bloqueados porque este inversor no es compatible", Yi = "Abrir la solución de problemas", Xi = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/es/user/troubleshooting.md", Zi = "Abrir ajustes", Qi = "Nada que mostrar todavía", $i = "Habilita las entidades de {kind} en la página del dispositivo del sistema para mostrarlas aquí.", ea = "Abrir la página del dispositivo", ta = "lectura", na = "configuración", ra = "programación", ia = "Solar", aa = "Batería", oa = "Casa", sa = "Inversor", ca = "Cargador de VE", la = "Carga de respaldo", ua = "Contador B", da = "Cargando", fa = "Descargando", pa = "Importando", ma = "Exportando", ha = "Inactivo", ga = "Sin fallos", _a = "Fallos", va = "Control", ya = "Módulo {number}", ba = "{count} fallo", xa = "{count} de fallos", Sa = "{count} fallos", Ca = "Sin fallos activos", wa = "Borrar fallo", Ta = "Consulta la descarga de diagnósticos para ver el registro Modbus y el bit", Ea = "Control permitido", Da = "Control desactivado", Oa = "Inversor no compatible", ka = "Este sistema no tiene batería", Aa = "Modo", ja = "En marcha ahora", Ma = "Las franjas de carga y descarga solo funcionan en el modo horario programado", Na = "Franja {number}", Pa = "{count} franja tiene entidades deshabilitadas", Fa = "{count} de franjas tienen entidades deshabilitadas", Ia = "{count} franjas tienen entidades deshabilitadas", La = "Días de la semana", Ra = "Positivo descarga, negativo carga", za = "Positivo exporta, negativo importa", Ba = "Positivo entrega, negativo absorbe", Va = "Modo", Ha = "Batería", Ua = "Control de potencia", Wa = "Cargador de VE", Ga = "Dispositivo", Ka = "Sistema", qa = "Mostrar strings solares", Ja = "Mostrar equipo opcional", Ya = "Ámbito", Xa = "Este sistema", Za = "Sistema en paralelo", Qa = "Mostrar la energía de hoy", $a = "Mostrar grupos sin fallos", eo = "Mostrar módulos de batería", to = "Secciones", no = "Carga", ro = "Descarga", io = "Cargador de VE", ao = "Mostrar línea de tiempo semanal", oo = "Flujo de potencia de SAJ Local", so = "Potencia en vivo entre solar, batería, red, casa y el equipo opcional", co = "Estado de SAJ Local", lo = "Estado de funcionamiento, modo, lecturas clave, energía de hoy, fallos y si se permite el control", uo = "Fallos de SAJ Local", fo = "Fallos activos por equipo, con borrar fallo", po = "Batería de SAJ Local", mo = "Estado de carga con reserva y límites, lecturas de la batería y una fila por módulo", ho = "Controles de SAJ Local", go = "Los controles compartidos que ofrece el sistema", _o = "Programación de carga de SAJ Local", vo = "Franjas de carga con una línea de tiempo semanal", yo = "Programación de descarga de SAJ Local", bo = "Franjas de descarga con una línea de tiempo semanal", xo = "Programación del cargador de VE de SAJ Local", So = "Franjas del cargador de VE con una línea de tiempo semanal", Co = "Días de la semana de SAJ Local", wo = {
		choose_system: zi,
		badge_name: Bi,
		badge_description: Vi,
		not_answering: Hi,
		unavailable: Ui,
		busy: Wi,
		press: Gi,
		week_timeline: Ki,
		locked_message: qi,
		locked_model_unverified: Ji,
		open_troubleshooting: Yi,
		troubleshooting_url: Xi,
		open_settings: Zi,
		empty_title: Qi,
		empty_enable: $i,
		open_device_page: ea,
		entity_kind_reading: ta,
		entity_kind_configuration: na,
		entity_kind_schedule: ra,
		solar: ia,
		battery: aa,
		grid: "Red",
		home: oa,
		inverter: sa,
		ev_charger: ca,
		backup_load: la,
		meter_b: ua,
		charging: da,
		discharging: fa,
		importing: pa,
		exporting: ma,
		idle: ha,
		no_faults: ga,
		faults: _a,
		changes: va,
		battery_pack: ya,
		faults_count_one: ba,
		faults_count_many: xa,
		faults_count_other: Sa,
		no_active_faults: Ca,
		clear_fault: wa,
		see_diagnostics: Ta,
		changes_allowed: Ea,
		changes_off: Da,
		changes_model_unverified: Oa,
		no_battery: ka,
		mode: Aa,
		mode_running_now: ja,
		time_of_use_notice: Ma,
		slot_number: Na,
		slots_left_out_one: Pa,
		slots_left_out_many: Fa,
		slots_left_out_other: Ia,
		weekdays: La,
		sign_battery: Ra,
		sign_grid: za,
		sign_inverter: Ba,
		section_mode: Va,
		section_battery: Ha,
		section_grid: "Red",
		section_power_control: Ua,
		section_ev_charger: Wa,
		section_device: Ga,
		option_device: Ka,
		option_show_strings: qa,
		option_show_optional_equipment: Ja,
		option_scope: Ya,
		option_scope_system: Xa,
		option_scope_parallel: Za,
		option_show_energy: Qa,
		option_show_groups_without_faults: $a,
		option_show_packs: eo,
		option_sections: to,
		option_kind_charge: no,
		option_kind_discharge: ro,
		option_kind_ev_charger: io,
		option_show_timeline: ao,
		power_flow_card_name: oo,
		power_flow_card_description: so,
		status_card_name: co,
		status_card_description: lo,
		faults_card_name: uo,
		faults_card_description: fo,
		battery_card_name: po,
		battery_card_description: mo,
		controls_card_name: ho,
		controls_card_description: go,
		charge_schedule_card_name: _o,
		charge_schedule_card_description: vo,
		discharge_schedule_card_name: yo,
		discharge_schedule_card_description: bo,
		ev_charger_schedule_card_name: xo,
		ev_charger_schedule_card_description: So,
		weekdays_feature_name: Co
	};
})), Eo, Do, Oo, ko, Ao, jo, Mo, No, Po, Fo, Io, Lo, Ro, zo, Bo, Vo, Ho, Uo, Wo, Go, Ko, qo, Jo, Yo, Xo, Zo, Qo, $o, es, ts, ns, rs, is, as, os, ss, cs, ls, us, ds, fs, ps, ms, hs, gs, _s, vs, ys, bs, xs, Ss, Cs, ws, Ts, Es, Ds, Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs, zs, Bs, Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, rc, ic, ac, oc, sc, cc, lc, uc, dc, fc, pc = t((() => {
	Eo = "Choisir un système SAJ Local", Do = "État de SAJ Local", Oo = "État de fonctionnement et nombre de défauts actifs d'un système SAJ Local", ko = "Ne répond pas", Ao = "Indisponible", jo = "En cours", Mo = "Appuyer", No = "Chronologie de la semaine", Po = "Le contrôle est désactivé pour ce système", Fo = "Les commandes sont verrouillées car cet onduleur n'est pas pris en charge", Io = "Ouvrir le dépannage", Lo = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/fr/user/troubleshooting.md", Ro = "Ouvrir les paramètres", zo = "Rien à afficher pour le moment", Bo = "Activez les entités de {kind} sur la page de l'appareil du système pour les afficher ici.", Vo = "Ouvrir la page de l'appareil", Ho = "mesure", Uo = "configuration", Wo = "programme", Go = "Solaire", Ko = "Batterie", qo = "Réseau", Jo = "Maison", Yo = "Onduleur", Xo = "Chargeur de VE", Zo = "Circuit de secours", Qo = "Compteur B", $o = "Charge", es = "Décharge", ts = "Soutirage", ns = "Injection", rs = "Inactif", is = "Aucun défaut", as = "Défauts", os = "Contrôle", ss = "Module {number}", cs = "{count} défaut", ls = "{count} de défauts", us = "{count} défauts", ds = "Aucun défaut actif", fs = "Effacer le défaut", ps = "Consultez le téléchargement des diagnostics pour le registre et le bit", ms = "Contrôle autorisé", hs = "Contrôle désactivé", gs = "Onduleur non pris en charge", _s = "Ce système n'a pas de batterie", vs = "Mode", ys = "En cours", bs = "Les plages de charge et de décharge ne s'exécutent qu'en mode horaire", xs = "Plage {number}", Ss = "{count} plage a des entités désactivées", Cs = "{count} de plages ont des entités désactivées", ws = "{count} plages ont des entités désactivées", Ts = "Jours de la semaine", Es = "Positif : décharge, négatif : charge", Ds = "Positif : injection, négatif : soutirage", Os = "Positif : fournit, négatif : absorbe", ks = "Mode", As = "Batterie", js = "Réseau", Ms = "Pilotage de puissance", Ns = "Chargeur de VE", Ps = "Appareil", Fs = "Système", Is = "Afficher les chaînes solaires", Ls = "Afficher l'équipement optionnel", Rs = "Périmètre", zs = "Ce système", Bs = "Système en parallèle", Vs = "Afficher l'énergie du jour", Hs = "Afficher les groupes sans défaut", Us = "Afficher les modules de batterie", Ws = "Sections", Gs = "Charge", Ks = "Décharge", qs = "Chargeur de VE", Js = "Afficher la chronologie de la semaine", Ys = "Flux de puissance SAJ Local", Xs = "Puissance en direct entre le solaire, la batterie, le réseau, la maison et l'équipement optionnel", Zs = "État de SAJ Local", Qs = "État de fonctionnement, mode, mesures clés, énergie du jour, défauts et autorisation du contrôle", $s = "Défauts de SAJ Local", ec = "Défauts actifs par équipement, avec effacement du défaut", tc = "Batterie de SAJ Local", nc = "État de charge avec réserve et limites, mesures de la batterie et une ligne par module", rc = "Contrôle de SAJ Local", ic = "Les commandes communes que le système propose", ac = "Programme de charge de SAJ Local", oc = "Plages de charge avec une chronologie de la semaine", sc = "Programme de décharge de SAJ Local", cc = "Plages de décharge avec une chronologie de la semaine", lc = "Programme du chargeur de VE de SAJ Local", uc = "Plages du chargeur de VE avec une chronologie de la semaine", dc = "Jours de la semaine de SAJ Local", fc = {
		choose_system: Eo,
		badge_name: Do,
		badge_description: Oo,
		not_answering: ko,
		unavailable: Ao,
		busy: jo,
		press: Mo,
		week_timeline: No,
		locked_message: Po,
		locked_model_unverified: Fo,
		open_troubleshooting: Io,
		troubleshooting_url: Lo,
		open_settings: Ro,
		empty_title: zo,
		empty_enable: Bo,
		open_device_page: Vo,
		entity_kind_reading: Ho,
		entity_kind_configuration: Uo,
		entity_kind_schedule: Wo,
		solar: Go,
		battery: Ko,
		grid: qo,
		home: Jo,
		inverter: Yo,
		ev_charger: Xo,
		backup_load: Zo,
		meter_b: Qo,
		charging: $o,
		discharging: es,
		importing: ts,
		exporting: ns,
		idle: rs,
		no_faults: is,
		faults: as,
		changes: os,
		battery_pack: ss,
		faults_count_one: cs,
		faults_count_many: ls,
		faults_count_other: us,
		no_active_faults: ds,
		clear_fault: fs,
		see_diagnostics: ps,
		changes_allowed: ms,
		changes_off: hs,
		changes_model_unverified: gs,
		no_battery: _s,
		mode: vs,
		mode_running_now: ys,
		time_of_use_notice: bs,
		slot_number: xs,
		slots_left_out_one: Ss,
		slots_left_out_many: Cs,
		slots_left_out_other: ws,
		weekdays: Ts,
		sign_battery: Es,
		sign_grid: Ds,
		sign_inverter: Os,
		section_mode: ks,
		section_battery: As,
		section_grid: js,
		section_power_control: Ms,
		section_ev_charger: Ns,
		section_device: Ps,
		option_device: Fs,
		option_show_strings: Is,
		option_show_optional_equipment: Ls,
		option_scope: Rs,
		option_scope_system: zs,
		option_scope_parallel: Bs,
		option_show_energy: Vs,
		option_show_groups_without_faults: Hs,
		option_show_packs: Us,
		option_sections: Ws,
		option_kind_charge: Gs,
		option_kind_discharge: Ks,
		option_kind_ev_charger: qs,
		option_show_timeline: Js,
		power_flow_card_name: Ys,
		power_flow_card_description: Xs,
		status_card_name: Zs,
		status_card_description: Qs,
		faults_card_name: $s,
		faults_card_description: ec,
		battery_card_name: tc,
		battery_card_description: nc,
		controls_card_name: rc,
		controls_card_description: ic,
		charge_schedule_card_name: ac,
		charge_schedule_card_description: oc,
		discharge_schedule_card_name: sc,
		discharge_schedule_card_description: cc,
		ev_charger_schedule_card_name: lc,
		ev_charger_schedule_card_description: uc,
		weekdays_feature_name: dc
	};
})), mc, hc, gc, _c, vc, yc, bc, xc, Sc, Cc, wc, Tc, Ec, Dc, Oc, kc, Ac, jc, Mc, Nc, Pc, Fc, Ic, Lc, Rc, zc, Bc, Vc, Hc, Uc, Wc, Gc, Kc, qc, Jc, Yc, Xc, Zc, Qc, $c, el, tl, nl, rl, il, al, ol, sl, cl, ll, ul, dl, fl, pl, ml, hl, gl, _l, vl, yl, bl, xl, Sl, Cl, wl, Tl, El, Dl, Ol, kl, Al, jl, Ml, Nl, Pl, Fl, Il, Ll, Rl, zl, Bl, Vl, Hl, Ul, Wl, Gl, Kl, ql, Jl, Yl, Xl, Zl, Ql, $l, eu, tu = t((() => {
	mc = "Scegli un sistema SAJ Local", hc = "Stato di SAJ Local", gc = "Stato di funzionamento e numero di guasti attivi di un sistema SAJ Local", _c = "Non risponde", vc = "Non disponibile", yc = "In corso", bc = "Premi", xc = "Linea temporale settimanale", Sc = "Il controllo è disattivato per questo sistema", Cc = "I controlli sono bloccati perché questo inverter non è supportato", wc = "Apri la risoluzione dei problemi", Tc = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/it/user/troubleshooting.md", Ec = "Apri le impostazioni", Dc = "Ancora nulla da mostrare", Oc = "Abilita le entità di {kind} nella pagina del dispositivo del sistema per mostrarle qui.", kc = "Apri la pagina del dispositivo", Ac = "lettura", jc = "configurazione", Mc = "pianificazione", Nc = "Solare", Pc = "Batteria", Fc = "Rete", Ic = "Casa", Lc = "Inverter", Rc = "Caricatore EV", zc = "Carichi di backup", Bc = "Contatore B", Vc = "In carica", Hc = "In scarica", Uc = "Prelievo", Wc = "Immissione", Gc = "Inattivo", Kc = "Nessun guasto", qc = "Guasti", Jc = "Controllo", Yc = "Modulo {number}", Xc = "{count} guasto", Zc = "{count} guasti", Qc = "{count} guasti", $c = "Nessun guasto attivo", el = "Cancella guasto", tl = "Vedi il download diagnostica per il registro e il bit", nl = "Controllo consentito", rl = "Controllo disattivato", il = "Inverter non supportato", al = "Questo sistema non ha una batteria", ol = "Modalità", sl = "In esecuzione ora", cl = "Le fasce di carica e scarica funzionano solo nella modalità a fasce orarie", ll = "Fascia {number}", ul = "{count} fascia ha entità disabilitate", dl = "{count} fasce hanno entità disabilitate", fl = "{count} fasce hanno entità disabilitate", pl = "Giorni della settimana", ml = "Positivo scarica, negativo carica", hl = "Positivo immette, negativo preleva", gl = "Positivo eroga, negativo assorbe", _l = "Modalità", vl = "Batteria", yl = "Rete", bl = "Controllo della potenza", xl = "Caricatore EV", Sl = "Dispositivo", Cl = "Sistema", wl = "Mostra le stringhe solari", Tl = "Mostra le apparecchiature opzionali", El = "Ambito", Dl = "Questo sistema", Ol = "Sistema in parallelo", kl = "Mostra l'energia di oggi", Al = "Mostra i gruppi senza guasti", jl = "Mostra i moduli batteria", Ml = "Sezioni", Nl = "Carica", Pl = "Scarica", Fl = "Caricatore EV", Il = "Mostra la linea temporale settimanale", Ll = "Flusso di potenza SAJ Local", Rl = "Potenza in tempo reale tra solare, batteria, rete, casa e apparecchiature opzionali", zl = "Stato SAJ Local", Bl = "Stato di funzionamento, modalità, letture principali, energia di oggi, guasti e se il controllo è consentito", Vl = "Guasti SAJ Local", Hl = "Guasti attivi per ogni apparecchiatura, con cancellazione del guasto", Ul = "Batteria SAJ Local", Wl = "Stato di carica con riserva e limiti, letture della batteria e una riga per ogni modulo", Gl = "Controlli SAJ Local", Kl = "I controlli condivisi offerti dal sistema", ql = "Pianificazione di carica SAJ Local", Jl = "Fasce di carica con una linea temporale settimanale", Yl = "Pianificazione di scarica SAJ Local", Xl = "Fasce di scarica con una linea temporale settimanale", Zl = "Pianificazione del caricatore EV SAJ Local", Ql = "Fasce del caricatore EV con una linea temporale settimanale", $l = "Giorni della settimana SAJ Local", eu = {
		choose_system: mc,
		badge_name: hc,
		badge_description: gc,
		not_answering: _c,
		unavailable: vc,
		busy: yc,
		press: bc,
		week_timeline: xc,
		locked_message: Sc,
		locked_model_unverified: Cc,
		open_troubleshooting: wc,
		troubleshooting_url: Tc,
		open_settings: Ec,
		empty_title: Dc,
		empty_enable: Oc,
		open_device_page: kc,
		entity_kind_reading: Ac,
		entity_kind_configuration: jc,
		entity_kind_schedule: Mc,
		solar: Nc,
		battery: Pc,
		grid: Fc,
		home: Ic,
		inverter: Lc,
		ev_charger: Rc,
		backup_load: zc,
		meter_b: Bc,
		charging: Vc,
		discharging: Hc,
		importing: Uc,
		exporting: Wc,
		idle: Gc,
		no_faults: Kc,
		faults: qc,
		changes: Jc,
		battery_pack: Yc,
		faults_count_one: Xc,
		faults_count_many: Zc,
		faults_count_other: Qc,
		no_active_faults: $c,
		clear_fault: el,
		see_diagnostics: tl,
		changes_allowed: nl,
		changes_off: rl,
		changes_model_unverified: il,
		no_battery: al,
		mode: ol,
		mode_running_now: sl,
		time_of_use_notice: cl,
		slot_number: ll,
		slots_left_out_one: ul,
		slots_left_out_many: dl,
		slots_left_out_other: fl,
		weekdays: pl,
		sign_battery: ml,
		sign_grid: hl,
		sign_inverter: gl,
		section_mode: _l,
		section_battery: vl,
		section_grid: yl,
		section_power_control: bl,
		section_ev_charger: xl,
		section_device: Sl,
		option_device: Cl,
		option_show_strings: wl,
		option_show_optional_equipment: Tl,
		option_scope: El,
		option_scope_system: Dl,
		option_scope_parallel: Ol,
		option_show_energy: kl,
		option_show_groups_without_faults: Al,
		option_show_packs: jl,
		option_sections: Ml,
		option_kind_charge: Nl,
		option_kind_discharge: Pl,
		option_kind_ev_charger: Fl,
		option_show_timeline: Il,
		power_flow_card_name: Ll,
		power_flow_card_description: Rl,
		status_card_name: zl,
		status_card_description: Bl,
		faults_card_name: Vl,
		faults_card_description: Hl,
		battery_card_name: Ul,
		battery_card_description: Wl,
		controls_card_name: Gl,
		controls_card_description: Kl,
		charge_schedule_card_name: ql,
		charge_schedule_card_description: Jl,
		discharge_schedule_card_name: Yl,
		discharge_schedule_card_description: Xl,
		ev_charger_schedule_card_name: Zl,
		ev_charger_schedule_card_description: Ql,
		weekdays_feature_name: $l
	};
})), nu, ru, iu, au, ou, su, cu, lu, uu, du, fu, pu, mu, hu, gu, _u, vu, yu, bu, xu, Su, Cu, wu, Tu, Eu, Du, Ou, ku, Au, ju, Mu, Nu, Pu, Fu, Iu, Lu, Ru, zu, Bu, Vu, Hu, Uu, Wu, Gu, Ku, qu, Ju, Yu, Xu, Zu, Qu, $u, ed, td, nd, rd, id, ad, od, sd, cd, ld, ud, dd, fd, pd, md, hd, gd, _d, vd, yd, bd, xd, Sd, Cd, wd, Td, Ed, Dd, Od, kd, Ad, jd, Md, Nd, Pd, Fd, Id, Ld, Rd = t((() => {
	nu = "Kies een SAJ Local-systeem", ru = "SAJ Local-status", iu = "Bedrijfstoestand en aantal actieve storingen van een SAJ Local-systeem", au = "Antwoordt niet", ou = "Niet beschikbaar", su = "Bezig", cu = "Indrukken", lu = "Weektijdlijn", uu = "Bediening is uitgeschakeld voor dit systeem", du = "De bediening is vergrendeld omdat deze omvormer niet wordt ondersteund", fu = "Probleemoplossing openen", pu = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/nl/user/troubleshooting.md", mu = "Instellingen openen", hu = "Nog niets om te tonen", gu = "Schakel {kind}-entiteiten in op de apparaatpagina van het systeem om ze hier te tonen.", _u = "Apparaatpagina openen", vu = "meting", yu = "configuratie", bu = "schema", xu = "Batterij", Su = "Huis", Cu = "Omvormer", wu = "EV-lader", Tu = "Back-upbelasting", Eu = "Meter B", Du = "Opladen", Ou = "Ontladen", ku = "Afname", Au = "Teruglevering", ju = "Inactief", Mu = "Geen storingen", Nu = "Storingen", Pu = "Bediening", Fu = "Pack {number}", Iu = "{count} storing", Lu = "{count} storingen", Ru = "Geen actieve storingen", zu = "Storing wissen", Bu = "Zie de diagnosedownload voor het register en de bit", Vu = "Bediening toegestaan", Hu = "Bediening uit", Uu = "Omvormer niet ondersteund", Wu = "Dit systeem heeft geen batterij", Gu = "Modus", Ku = "Nu actief", qu = "Oplaad- en ontlaadtijdvakken worden alleen uitgevoerd in de tijdgestuurde modus", Ju = "Tijdvak {number}", Yu = "{count} tijdvak heeft uitgeschakelde entiteiten", Xu = "{count} tijdvakken hebben uitgeschakelde entiteiten", Zu = "Dagen van de week", Qu = "Positief ontlaadt, negatief laadt op", $u = "Positief levert terug, negatief neemt af", ed = "Positief levert af, negatief neemt op", td = "Modus", nd = "Batterij", rd = "Vermogensregeling", id = "EV-lader", ad = "Apparaat", od = "Systeem", sd = "Zonnestrings tonen", cd = "Optionele apparatuur tonen", ld = "Bereik", ud = "Dit systeem", dd = "Parallel systeem", fd = "Energie van vandaag tonen", pd = "Groepen zonder storingen tonen", md = "Batterijpacks tonen", hd = "Secties", gd = "Opladen", _d = "Ontladen", vd = "EV-lader", yd = "Weektijdlijn tonen", bd = "SAJ Local-vermogensstroom", xd = "Live vermogen tussen zon, batterij, net, huis en de optionele apparatuur", Sd = "SAJ Local-status", Cd = "Bedrijfstoestand, modus, belangrijke metingen, energie van vandaag, storingen en of bediening is toegestaan", wd = "SAJ Local-storingen", Td = "Actieve storingen per onderdeel van de apparatuur, met storing wissen", Ed = "SAJ Local-batterij", Dd = "Laadniveau met reserve en limieten, batterijmetingen en één rij per pack", Od = "SAJ Local-bediening", kd = "De gedeelde bediening die het systeem biedt", Ad = "SAJ Local-oplaadschema", jd = "Oplaadtijdvakken met een weektijdlijn", Md = "SAJ Local-ontlaadschema", Nd = "Ontlaadtijdvakken met een weektijdlijn", Pd = "SAJ Local-EV-laderschema", Fd = "EV-ladertijdvakken met een weektijdlijn", Id = "SAJ Local-weekdagen", Ld = {
		choose_system: nu,
		badge_name: ru,
		badge_description: iu,
		not_answering: au,
		unavailable: ou,
		busy: su,
		press: cu,
		week_timeline: lu,
		locked_message: uu,
		locked_model_unverified: du,
		open_troubleshooting: fu,
		troubleshooting_url: pu,
		open_settings: mu,
		empty_title: hu,
		empty_enable: gu,
		open_device_page: _u,
		entity_kind_reading: vu,
		entity_kind_configuration: yu,
		entity_kind_schedule: bu,
		solar: "Zon",
		battery: xu,
		grid: "Net",
		home: Su,
		inverter: Cu,
		ev_charger: wu,
		backup_load: Tu,
		meter_b: Eu,
		charging: Du,
		discharging: Ou,
		importing: ku,
		exporting: Au,
		idle: ju,
		no_faults: Mu,
		faults: Nu,
		changes: Pu,
		battery_pack: Fu,
		faults_count_one: Iu,
		faults_count_other: Lu,
		no_active_faults: Ru,
		clear_fault: zu,
		see_diagnostics: Bu,
		changes_allowed: Vu,
		changes_off: Hu,
		changes_model_unverified: Uu,
		no_battery: Wu,
		mode: Gu,
		mode_running_now: Ku,
		time_of_use_notice: qu,
		slot_number: Ju,
		slots_left_out_one: Yu,
		slots_left_out_other: Xu,
		weekdays: Zu,
		sign_battery: Qu,
		sign_grid: $u,
		sign_inverter: ed,
		section_mode: td,
		section_battery: nd,
		section_grid: "Net",
		section_power_control: rd,
		section_ev_charger: id,
		section_device: ad,
		option_device: od,
		option_show_strings: sd,
		option_show_optional_equipment: cd,
		option_scope: ld,
		option_scope_system: ud,
		option_scope_parallel: dd,
		option_show_energy: fd,
		option_show_groups_without_faults: pd,
		option_show_packs: md,
		option_sections: hd,
		option_kind_charge: gd,
		option_kind_discharge: _d,
		option_kind_ev_charger: vd,
		option_show_timeline: yd,
		power_flow_card_name: bd,
		power_flow_card_description: xd,
		status_card_name: Sd,
		status_card_description: Cd,
		faults_card_name: wd,
		faults_card_description: Td,
		battery_card_name: Ed,
		battery_card_description: Dd,
		controls_card_name: Od,
		controls_card_description: kd,
		charge_schedule_card_name: Ad,
		charge_schedule_card_description: jd,
		discharge_schedule_card_name: Md,
		discharge_schedule_card_description: Nd,
		ev_charger_schedule_card_name: Pd,
		ev_charger_schedule_card_description: Fd,
		weekdays_feature_name: Id
	};
})), zd, Bd, Vd, Hd, Ud, Wd, Gd, Kd, qd, Jd, Yd, Xd, Zd, Qd, $d, ef, tf, nf, rf, af, of, sf, cf, lf, uf, df, ff, pf, mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef, Df, Of, kf, Af, jf, Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf, Kf, qf, Jf, Yf, Xf, Zf, Qf, $f, ep, tp, np, rp, ip, ap, op, sp, cp, lp, up, dp, fp, pp, mp, hp, gp, _p, vp, yp, bp, xp, Sp, Cp, wp, Tp, Ep, Dp, Op = t((() => {
	zd = "Wybierz system SAJ Local", Bd = "Stan SAJ Local", Vd = "Stan pracy i liczba aktywnych usterek systemu SAJ Local", Hd = "Nie odpowiada", Ud = "Niedostępny", Wd = "Pracuje", Gd = "Naciśnij", Kd = "Oś czasu tygodnia", qd = "Sterowanie jest wyłączone dla tego systemu", Jd = "Sterowanie jest zablokowane, ponieważ ten falownik nie jest obsługiwany", Yd = "Otwórz rozwiązywanie problemów", Xd = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/pl/user/troubleshooting.md", Zd = "Otwórz ustawienia", Qd = "Nie ma jeszcze nic do pokazania", $d = "Włącz encje typu {kind} na stronie urządzenia systemu, aby pokazać je tutaj.", ef = "Otwórz stronę urządzenia", tf = "odczyt", nf = "konfiguracja", rf = "harmonogram", af = "Słońce", of = "Bateria", sf = "Sieć", cf = "Falownik", lf = "Ładowarka EV", uf = "Odbiory awaryjne", df = "Licznik B", ff = "Ładowanie", pf = "Rozładowanie", mf = "Pobór", hf = "Oddawanie", gf = "Bezczynny", _f = "Brak usterek", vf = "Usterki", yf = "Sterowanie", bf = "Moduł {number}", xf = "{count} usterka", Sf = "{count} usterki", Cf = "{count} usterek", wf = "{count} usterki", Tf = "Brak aktywnych usterek", Ef = "Wyczyść usterkę", Df = "Rejestr i bit znajdziesz w pobranej diagnostyce", Of = "Sterowanie dozwolone", kf = "Sterowanie wyłączone", Af = "Falownik nieobsługiwany", jf = "Ten system nie ma baterii", Mf = "Tryb", Nf = "Działa teraz", Pf = "Przedziały ładowania i rozładowania działają tylko w trybie taryfy czasowej", Ff = "Przedział {number}", If = "{count} przedział ma wyłączone encje", Lf = "{count} przedziały mają wyłączone encje", Rf = "{count} przedziałów ma wyłączone encje", zf = "{count} przedziału ma wyłączone encje", Bf = "Dni tygodnia", Vf = "Wartość dodatnia rozładowuje, ujemna ładuje", Hf = "Wartość dodatnia oddaje, ujemna pobiera", Uf = "Wartość dodatnia oddaje moc, ujemna ją pobiera", Wf = "Tryb", Gf = "Bateria", Kf = "Sieć", qf = "Sterowanie mocą", Jf = "Ładowarka EV", Yf = "Urządzenie", Xf = "System", Zf = "Pokaż ciągi paneli", Qf = "Pokaż wyposażenie opcjonalne", $f = "Zakres", ep = "Ten system", tp = "System równoległy", np = "Pokaż dzisiejszą energię", rp = "Pokaż grupy bez usterek", ip = "Pokaż moduły baterii", ap = "Sekcje", op = "Ładowanie", sp = "Rozładowanie", cp = "Ładowarka EV", lp = "Pokaż oś czasu tygodnia", up = "Przepływ mocy SAJ Local", dp = "Bieżący przepływ mocy między słońcem, baterią, siecią, domem i wyposażeniem opcjonalnym", fp = "Stan SAJ Local", pp = "Stan pracy, tryb, kluczowe odczyty, dzisiejsza energia, usterki i informacja, czy sterowanie jest dozwolone", mp = "Usterki SAJ Local", hp = "Aktywne usterki według elementu wyposażenia, z przyciskiem Wyczyść usterkę", gp = "Bateria SAJ Local", _p = "Stan naładowania z rezerwą i limitami, odczyty baterii i jeden wiersz dla każdego modułu", vp = "Sterowanie SAJ Local", yp = "Wspólne elementy sterowania, które oferuje system", bp = "Harmonogram ładowania SAJ Local", xp = "Przedziały ładowania z osią czasu tygodnia", Sp = "Harmonogram rozładowania SAJ Local", Cp = "Przedziały rozładowania z osią czasu tygodnia", wp = "Harmonogram ładowarki EV SAJ Local", Tp = "Przedziały ładowarki EV z osią czasu tygodnia", Ep = "Dni tygodnia SAJ Local", Dp = {
		choose_system: zd,
		badge_name: Bd,
		badge_description: Vd,
		not_answering: Hd,
		unavailable: Ud,
		busy: Wd,
		press: Gd,
		week_timeline: Kd,
		locked_message: qd,
		locked_model_unverified: Jd,
		open_troubleshooting: Yd,
		troubleshooting_url: Xd,
		open_settings: Zd,
		empty_title: Qd,
		empty_enable: $d,
		open_device_page: ef,
		entity_kind_reading: tf,
		entity_kind_configuration: nf,
		entity_kind_schedule: rf,
		solar: af,
		battery: of,
		grid: sf,
		home: "Dom",
		inverter: cf,
		ev_charger: lf,
		backup_load: uf,
		meter_b: df,
		charging: ff,
		discharging: pf,
		importing: mf,
		exporting: hf,
		idle: gf,
		no_faults: _f,
		faults: vf,
		changes: yf,
		battery_pack: bf,
		faults_count_one: xf,
		faults_count_few: Sf,
		faults_count_many: Cf,
		faults_count_other: wf,
		no_active_faults: Tf,
		clear_fault: Ef,
		see_diagnostics: Df,
		changes_allowed: Of,
		changes_off: kf,
		changes_model_unverified: Af,
		no_battery: jf,
		mode: Mf,
		mode_running_now: Nf,
		time_of_use_notice: Pf,
		slot_number: Ff,
		slots_left_out_one: If,
		slots_left_out_few: Lf,
		slots_left_out_many: Rf,
		slots_left_out_other: zf,
		weekdays: Bf,
		sign_battery: Vf,
		sign_grid: Hf,
		sign_inverter: Uf,
		section_mode: Wf,
		section_battery: Gf,
		section_grid: Kf,
		section_power_control: qf,
		section_ev_charger: Jf,
		section_device: Yf,
		option_device: Xf,
		option_show_strings: Zf,
		option_show_optional_equipment: Qf,
		option_scope: $f,
		option_scope_system: ep,
		option_scope_parallel: tp,
		option_show_energy: np,
		option_show_groups_without_faults: rp,
		option_show_packs: ip,
		option_sections: ap,
		option_kind_charge: op,
		option_kind_discharge: sp,
		option_kind_ev_charger: cp,
		option_show_timeline: lp,
		power_flow_card_name: up,
		power_flow_card_description: dp,
		status_card_name: fp,
		status_card_description: pp,
		faults_card_name: mp,
		faults_card_description: hp,
		battery_card_name: gp,
		battery_card_description: _p,
		controls_card_name: vp,
		controls_card_description: yp,
		charge_schedule_card_name: bp,
		charge_schedule_card_description: xp,
		discharge_schedule_card_name: Sp,
		discharge_schedule_card_description: Cp,
		ev_charger_schedule_card_name: wp,
		ev_charger_schedule_card_description: Tp,
		weekdays_feature_name: Ep
	};
})), kp, Ap, jp, Mp, Np, Pp, Fp, Ip, Lp, Rp, zp, Bp, Vp, Hp, Up, Wp, Gp, Kp, qp, Jp, Yp, Xp, Zp, Qp, $p, em, tm, nm, rm, im, am, om, sm, cm, lm, um, dm, fm, pm, mm, hm, gm, _m, vm, ym, bm, xm, Sm, Cm, wm, Tm, Em, Dm, Om, km, Am, jm, Mm, Nm, Pm, Fm, Im, Lm, Rm, zm, Bm, Vm, Hm, Um, Wm, Gm, Km, qm, Jm, Ym, Xm, Zm, Qm, $m, eh, th, nh, rh, ih, ah, oh, sh, ch, lh, uh, dh = t((() => {
	kp = "Välj ett SAJ Local-system", Ap = "SAJ Local-status", jp = "Driftläge och antal aktiva fel för ett SAJ Local-system", Mp = "Svarar inte", Np = "Otillgänglig", Pp = "Arbetar", Fp = "Tryck", Ip = "Veckotidslinje", Lp = "Styrning är av för det här systemet", Rp = "Styrningen är låst eftersom den här växelriktaren inte stöds", zp = "Öppna felsökning", Bp = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/sv/user/troubleshooting.md", Vp = "Öppna inställningar", Hp = "Inget att visa ännu", Up = "Aktivera entiteterna för {kind} på systemets enhetssida för att visa dem här.", Wp = "Öppna enhetssidan", Gp = "avläsning", Kp = "konfiguration", qp = "schema", Jp = "Batteri", Yp = "Nät", Xp = "Växelriktare", Zp = "Elbilsladdare", Qp = "Reservlast", $p = "Mätare B", em = "Laddar", tm = "Laddar ur", nm = "Import", rm = "Export", im = "Overksam", am = "Inga fel", om = "Styrning", sm = "Pack {number}", cm = "{count} fel", lm = "{count} fel", um = "Inga aktiva fel", dm = "Rensa fel", fm = "Se diagnostiknedladdningen för register och bit", pm = "Styrning tillåten", mm = "Styrning av", hm = "Växelriktaren stöds inte", gm = "Det här systemet har inget batteri", _m = "Läge", vm = "Körs nu", ym = "Tidsluckor för laddning och urladdning körs bara i läget tidsstyrning", bm = "Tidslucka {number}", xm = "{count} tidslucka har inaktiverade entiteter", Sm = "{count} tidsluckor har inaktiverade entiteter", Cm = "Veckodagar", wm = "Positivt laddar ur, negativt laddar", Tm = "Positivt exporterar, negativt importerar", Em = "Positivt avger, negativt tar in", Dm = "Läge", Om = "Batteri", km = "Nät", Am = "Effektstyrning", jm = "Elbilsladdare", Mm = "Enhet", Nm = "System", Pm = "Visa solcellssträngar", Fm = "Visa valfri utrustning", Im = "Omfång", Lm = "Det här systemet", Rm = "Parallellsystem", zm = "Visa dagens energi", Bm = "Visa grupper utan fel", Vm = "Visa batteripack", Hm = "Sektioner", Um = "Laddning", Wm = "Urladdning", Gm = "Elbilsladdare", Km = "Visa veckotidslinje", qm = "SAJ Local effektflöde", Jm = "Live-effekt mellan sol, batteri, nät, hem och den valfria utrustningen", Ym = "SAJ Local-status", Xm = "Driftläge, läge, viktiga avläsningar, dagens energi, fel och om styrning är tillåten", Zm = "SAJ Local-fel", Qm = "Aktiva fel per utrustning, med rensa fel", $m = "SAJ Local-batteri", eh = "Laddningsnivå med reserv och gränser, batteriavläsningar och en rad per pack", th = "SAJ Local-styrning", nh = "De gemensamma styrningarna som systemet erbjuder", rh = "SAJ Local-laddningsschema", ih = "Tidsluckor för laddning med en veckotidslinje", ah = "SAJ Local-urladdningsschema", oh = "Tidsluckor för urladdning med en veckotidslinje", sh = "SAJ Local-elbilsladdarschema", ch = "Tidsluckor för elbilsladdare med en veckotidslinje", lh = "SAJ Local-veckodagar", uh = {
		choose_system: kp,
		badge_name: Ap,
		badge_description: jp,
		not_answering: Mp,
		unavailable: Np,
		busy: Pp,
		press: Fp,
		week_timeline: Ip,
		locked_message: Lp,
		locked_model_unverified: Rp,
		open_troubleshooting: zp,
		troubleshooting_url: Bp,
		open_settings: Vp,
		empty_title: Hp,
		empty_enable: Up,
		open_device_page: Wp,
		entity_kind_reading: Gp,
		entity_kind_configuration: Kp,
		entity_kind_schedule: qp,
		solar: "Sol",
		battery: Jp,
		grid: Yp,
		home: "Hem",
		inverter: Xp,
		ev_charger: Zp,
		backup_load: Qp,
		meter_b: $p,
		charging: em,
		discharging: tm,
		importing: nm,
		exporting: rm,
		idle: im,
		no_faults: am,
		faults: "Fel",
		changes: om,
		battery_pack: sm,
		faults_count_one: cm,
		faults_count_other: lm,
		no_active_faults: um,
		clear_fault: dm,
		see_diagnostics: fm,
		changes_allowed: pm,
		changes_off: mm,
		changes_model_unverified: hm,
		no_battery: gm,
		mode: _m,
		mode_running_now: vm,
		time_of_use_notice: ym,
		slot_number: bm,
		slots_left_out_one: xm,
		slots_left_out_other: Sm,
		weekdays: Cm,
		sign_battery: wm,
		sign_grid: Tm,
		sign_inverter: Em,
		section_mode: Dm,
		section_battery: Om,
		section_grid: km,
		section_power_control: Am,
		section_ev_charger: jm,
		section_device: Mm,
		option_device: Nm,
		option_show_strings: Pm,
		option_show_optional_equipment: Fm,
		option_scope: Im,
		option_scope_system: Lm,
		option_scope_parallel: Rm,
		option_show_energy: zm,
		option_show_groups_without_faults: Bm,
		option_show_packs: Vm,
		option_sections: Hm,
		option_kind_charge: Um,
		option_kind_discharge: Wm,
		option_kind_ev_charger: Gm,
		option_show_timeline: Km,
		power_flow_card_name: qm,
		power_flow_card_description: Jm,
		status_card_name: Ym,
		status_card_description: Xm,
		faults_card_name: Zm,
		faults_card_description: Qm,
		battery_card_name: $m,
		battery_card_description: eh,
		controls_card_name: th,
		controls_card_description: nh,
		charge_schedule_card_name: rh,
		charge_schedule_card_description: ih,
		discharge_schedule_card_name: ah,
		discharge_schedule_card_description: oh,
		ev_charger_schedule_card_name: sh,
		ev_charger_schedule_card_description: ch,
		weekdays_feature_name: lh
	};
})), fh, ph, mh, hh, gh, _h, vh, yh, bh, xh, Sh, Ch, wh, Th, Eh, Dh, Oh, kh, Ah, jh, Mh, Nh, Ph, Fh, Ih, Lh, Rh, zh, Bh, Vh, Hh, Uh, Wh, Gh, Kh, qh, Jh, Yh, Xh, Zh, Qh, $h, eg, tg, ng, rg, ig, ag, og, sg, cg, lg, ug, dg, fg, pg, mg, hg, gg, _g, vg, yg, bg, xg, Sg, Cg, wg, Tg, Eg, Dg, Og, kg, Ag, jg, Mg, Ng, Pg, Fg, Ig, Lg, Rg, zg, Bg, Vg, Hg, Ug, Wg, Gg, Kg, qg, Jg, Yg = t((() => {
	fh = "选择一个 SAJ Local 系统", ph = "SAJ Local 状态", mh = "SAJ Local 系统的运行状态和当前故障数量", hh = "无响应", gh = "不可用", _h = "处理中", vh = "按下", yh = "一周时间线", bh = "此系统的控制已关闭", xh = "控制已锁定，因为不支持此逆变器", Sh = "打开故障排除", Ch = "https://github.com/Counterphase-Labs/ha-saj-local/blob/main/docs/zh-hans/user/troubleshooting.md", wh = "打开设置", Th = "暂无内容可显示", Eh = "在系统的设备页面启用{kind}实体，即可在此显示。", Dh = "打开设备页面", Oh = "读数", kh = "配置", Ah = "计划", jh = "光伏", Mh = "电池", Nh = "电网", Ph = "家庭", Fh = "逆变器", Ih = "充电桩", Lh = "备用负载", Rh = "电表 B", zh = "充电", Bh = "放电", Vh = "购电", Hh = "馈电", Uh = "空闲", Wh = "无故障", Gh = "故障", Kh = "控制", qh = "电池包 {number}", Jh = "{count} 个故障", Yh = "无当前故障", Xh = "清除故障", Zh = "寄存器和位请查看诊断下载", Qh = "允许控制", $h = "控制已关闭", eg = "不支持此逆变器", tg = "此系统没有电池", ng = "模式", rg = "当前运行", ig = "充电和放电时段只在分时模式下运行", ag = "时段 {number}", og = "{count} 个时段有已禁用的实体", sg = "星期", cg = "正值为放电，负值为充电", lg = "正值为馈电，负值为购电", ug = "正值为输出，负值为输入", dg = "模式", fg = "电池", pg = "电网", mg = "功率控制", hg = "充电桩", gg = "设备", _g = "系统", vg = "显示光伏组串", yg = "显示可选设备", bg = "范围", xg = "此系统", Sg = "并机系统", Cg = "显示今日电量", wg = "显示无故障的分组", Tg = "显示电池包", Eg = "分区", Dg = "充电", Og = "放电", kg = "充电桩", Ag = "显示一周时间线", jg = "SAJ Local 功率流", Mg = "光伏、电池、电网、家庭和可选设备之间的实时功率", Ng = "SAJ Local 状态", Pg = "运行状态、模式、关键读数、今日电量、故障，以及是否允许控制", Fg = "SAJ Local 故障", Ig = "按设备列出当前故障，并可清除故障", Lg = "SAJ Local 电池", Rg = "荷电状态、备用电量和限制、电池读数，以及每个电池包一行", zg = "SAJ Local 控制", Bg = "系统提供的共用控制项", Vg = "SAJ Local 充电计划", Hg = "充电时段，附一周时间线", Ug = "SAJ Local 放电计划", Wg = "放电时段，附一周时间线", Gg = "SAJ Local 充电桩计划", Kg = "充电桩时段，附一周时间线", qg = "SAJ Local 星期", Jg = {
		choose_system: fh,
		badge_name: ph,
		badge_description: mh,
		not_answering: hh,
		unavailable: gh,
		busy: _h,
		press: vh,
		week_timeline: yh,
		locked_message: bh,
		locked_model_unverified: xh,
		open_troubleshooting: Sh,
		troubleshooting_url: Ch,
		open_settings: wh,
		empty_title: Th,
		empty_enable: Eh,
		open_device_page: Dh,
		entity_kind_reading: Oh,
		entity_kind_configuration: kh,
		entity_kind_schedule: Ah,
		solar: jh,
		battery: Mh,
		grid: Nh,
		home: Ph,
		inverter: Fh,
		ev_charger: Ih,
		backup_load: Lh,
		meter_b: Rh,
		charging: zh,
		discharging: Bh,
		importing: Vh,
		exporting: Hh,
		idle: Uh,
		no_faults: Wh,
		faults: Gh,
		changes: Kh,
		battery_pack: qh,
		faults_count_other: Jh,
		no_active_faults: Yh,
		clear_fault: Xh,
		see_diagnostics: Zh,
		changes_allowed: Qh,
		changes_off: $h,
		changes_model_unverified: eg,
		no_battery: tg,
		mode: ng,
		mode_running_now: rg,
		time_of_use_notice: ig,
		slot_number: ag,
		slots_left_out_other: og,
		weekdays: sg,
		sign_battery: cg,
		sign_grid: lg,
		sign_inverter: ug,
		section_mode: dg,
		section_battery: fg,
		section_grid: pg,
		section_power_control: mg,
		section_ev_charger: hg,
		section_device: gg,
		option_device: _g,
		option_show_strings: vg,
		option_show_optional_equipment: yg,
		option_scope: bg,
		option_scope_system: xg,
		option_scope_parallel: Sg,
		option_show_energy: Cg,
		option_show_groups_without_faults: wg,
		option_show_packs: Tg,
		option_sections: Eg,
		option_kind_charge: Dg,
		option_kind_discharge: Og,
		option_kind_ev_charger: kg,
		option_show_timeline: Ag,
		power_flow_card_name: jg,
		power_flow_card_description: Mg,
		status_card_name: Ng,
		status_card_description: Pg,
		faults_card_name: Fg,
		faults_card_description: Ig,
		battery_card_name: Lg,
		battery_card_description: Rg,
		controls_card_name: zg,
		controls_card_description: Bg,
		charge_schedule_card_name: Vg,
		charge_schedule_card_description: Hg,
		discharge_schedule_card_name: Ug,
		discharge_schedule_card_description: Wg,
		ev_charger_schedule_card_name: Gg,
		ev_charger_schedule_card_description: Kg,
		weekdays_feature_name: qg
	};
})), Xg, Zg, Qg, $g, e_, t_, n_, r_, k, i_, a_, o_ = t((() => {
	Qn(), Ri(), To(), pc(), tu(), Rd(), Op(), dh(), Yg(), Xg = /* #__PURE__ */ Object.assign({
		"./de.json": Zn,
		"./en.json": Li,
		"./es.json": wo,
		"./fr.json": fc,
		"./it.json": eu,
		"./nl.json": Ld,
		"./pl.json": Dp,
		"./sv.json": uh,
		"./zh-Hans.json": Jg
	}), Zg = /^\.\/|\.json$/g, Qg = () => new Map(Object.entries(Xg).map(([e, t]) => [e.replace(Zg, "").toLowerCase(), t])), $g = ({ language: e, available: t }) => {
		let n = e.toLowerCase().replaceAll("_", "-");
		return [n, n.replace(/-.*$/, "")].find((e) => t.has(e)) ?? "en";
	}, e_ = ({ template: e, values: t }) => e.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e), t_ = ({ language: e, available: t }) => {
		let n = t.get($g({
			language: e,
			available: t
		})), r = t.get("en"), i = new Intl.PluralRules(e), a = (e) => n?.[e] ?? r?.[e];
		return (e, t = {}) => {
			let n = t.count, r = typeof n == "number" ? `${e}_${i.select(n)}` : void 0, o = (r === void 0 ? void 0 : a(r)) ?? a(e) ?? e;
			return e_({
				template: o,
				values: t
			});
		};
	}, n_ = /* @__PURE__ */ new Map(), r_ = (e) => {
		let t = n_.get(e);
		if (t !== void 0) return t;
		let n = t_({
			language: e,
			available: Qg()
		});
		return n_.set(e, n), n;
	}, k = () => r_(document.documentElement.lang || "en"), i_ = [
		{
			name: "day",
			seconds: 86400
		},
		{
			name: "hour",
			seconds: 3600
		},
		{
			name: "minute",
			seconds: 60
		}
	], a_ = ({ from: e, now: t, language: n }) => {
		let r = Math.round((e.getTime() - t.getTime()) / 1e3), i = new Intl.RelativeTimeFormat(n, { numeric: "auto" }), a = i_.find((e) => Math.abs(r) >= e.seconds);
		return a === void 0 ? i.format(r, "second") : i.format(Math.round(r / a.seconds), a.name);
	};
})), s_, c_, l_, u_, d_, f_, A, p_, j, m_, M, N, P = t((() => {
	s_ = "saj_local", c_ = "unavailable", l_ = "unknown", u_ = (e) => e.platform === "saj_local" && e.device_id !== null && typeof e.translation_key == "string" && e.translation_key !== "", d_ = (e) => {
		let t = new Set(Object.values(e.entities).filter(u_).map((e) => e.device_id));
		return Object.values(e.devices).filter((e) => t.has(e.id));
	}, f_ = ({ hass: e, deviceId: t }) => Object.values(e.entities).filter((e) => u_(e) && e.device_id === t).map((e) => e.entity_id), A = ({ hass: e, deviceId: t }) => {
		let n = /* @__PURE__ */ new Map();
		for (let r of Object.values(e.entities)) {
			let i = e.states[r.entity_id];
			u_(r) && r.device_id === t && i !== void 0 && n.set(r.translation_key, {
				key: r.translation_key,
				entityId: r.entity_id,
				domain: r.entity_id.replace(/\..*$/, ""),
				state: i
			});
		}
		return n;
	}, p_ = ({ hass: e, entityId: t }) => {
		let n = e.entities[t];
		return n === void 0 || !u_(n) ? null : {
			deviceId: n.device_id,
			key: n.translation_key
		};
	}, j = (e) => e.state.state === c_, m_ = (e) => e.length > 0 && e.every(j), M = (e) => {
		let { state: t } = e.state;
		if (t === c_ || t === l_ || t === "") return null;
		let n = Number(t);
		return Number.isFinite(n) ? n : null;
	}, N = (e) => e?.state.state === "on";
})), F, h_, g_, I, L, R = t((() => {
	o_(), P(), F = ({ name: e, fallback: t }) => ({
		name: e,
		default: t,
		selector: { boolean: {} }
	}), h_ = ({ name: e, options: t, fallback: n }) => ({
		name: e,
		default: n,
		selector: { select: {
			options: t,
			mode: "dropdown"
		} }
	}), g_ = {
		name: "device",
		required: !0,
		selector: { device: { filter: { integration: s_ } } }
	}, I = (e) => {
		let t = k();
		return {
			schema: [g_, ...e(t)],
			computeLabel: (e) => t(`option_${e.name}`)
		};
	}, L = (e) => {
		let [t] = d_(e);
		return t === void 0 ? {} : { device: t.id };
	};
})), z, __, v_, B = t((() => {
	o_(), z = ({ type: e, nameKey: t, descriptionKey: n, preview: r }) => {
		window.customCards ??= [], window.customCards.push({
			type: e,
			preview: r,
			get name() {
				return k()(t);
			},
			get description() {
				return k()(n);
			}
		});
	}, __ = ({ type: e, nameKey: t, isSupported: n, configurable: r }) => {
		window.customCardFeatures ??= [], window.customCardFeatures.push({
			type: e,
			isSupported: n,
			configurable: r,
			get name() {
				return k()(t);
			}
		});
	}, v_ = ({ type: e, nameKey: t, descriptionKey: n }) => {
		window.customBadges ??= [], window.customBadges.push({
			type: e,
			get name() {
				return k()(t);
			},
			get description() {
				return k()(n);
			}
		});
	};
})), V, y_, b_, x_, S_, C_, w_ = t((() => {
	P(), V = [
		{
			id: "inverter",
			summaryKey: "inverter_fault",
			prefix: "inverter"
		},
		{
			id: "battery",
			summaryKey: "battery_fault",
			prefix: "battery"
		},
		{
			id: "ev",
			summaryKey: "ev_fault",
			prefix: "ev"
		}
	], y_ = /^battery_pack\d+_(fault|warning)$/, b_ = "_fault_unrecognised", x_ = ({ definition: e, key: t }) => t.startsWith(`${e.prefix}_fault_`) || e.id === "battery" && y_.test(t), S_ = (e) => V.flatMap((t) => {
		let n = e.get(t.summaryKey);
		if (n === void 0) return [];
		let r = [...e.values()].filter((e) => e.domain === "binary_sensor" && N(e) && x_({
			definition: t,
			key: e.key
		})).sort((e, t) => e.key.localeCompare(t.key)).map((e) => ({
			entity: e,
			since: new Date(e.state.last_changed),
			unrecognised: e.key.endsWith(b_)
		}));
		return [{
			id: t.id,
			summary: n,
			active: N(n),
			rows: r
		}];
	}), C_ = (e) => V.flatMap((t) => {
		let n = e.get(t.summaryKey);
		return n !== void 0 && N(n) ? [n] : [];
	});
})), T_, E_, D_ = t((() => {
	T_ = new Map(Object.entries({
		operating: "primary",
		off_grid: "warning",
		grid_connected_load_bypass: "warning",
		fault: "error",
		initialisation: "secondary",
		standby: "secondary",
		upgrade: "secondary",
		debugging: "secondary",
		self_check: "secondary",
		reset: "secondary"
	})), E_ = (e) => T_.get(e ?? "") ?? "disabled";
})), O_, k_, A_, j_, M_, N_, P_, F_, I_, L_, R_, z_, B_, V_, H_, U_, W_, G_, K_ = t((() => {
	O_ = "M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", k_ = "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z", A_ = "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z", j_ = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", M_ = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", N_ = "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z", P_ = "M12.43 11C12.28 10.84 10 7 7 7S2.32 10.18 2 11V13H11.57C11.72 13.16 14 17 17 17S21.68 13.82 22 13V11H12.43M7 9C8.17 9 9.18 9.85 10 11H4.31C4.78 10.17 5.54 9 7 9M17 15C15.83 15 14.82 14.15 14 13H19.69C19.22 13.83 18.46 15 17 15Z", F_ = "M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z", I_ = "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z", L_ = "M12 20L5 20V12H2L12 3L14.78 5.5H14V7.17C12.84 7.58 12 8.7 12 10V20M15 9H16V7.5H20V9H21C21.55 9 22 9.45 22 10V21C22 21.55 21.55 22 21 22H15C14.45 22 14 21.55 14 21V10C14 9.45 14.45 9 15 9M16 11V14H20V11H16Z", R_ = "M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", z_ = "M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z", B_ = "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z", V_ = "M12 2C7.04 2 3 6.04 3 11C3 14.91 5.5 18.24 9 19.47V22H11V19.94C11.33 20 11.66 20 12 20S12.67 20 13 19.94V22H15V19.47C18.5 18.23 21 14.9 21 11C21 6.04 16.96 2 12 2M14.25 14L11.25 17L9.75 15.5L11 14.25L9.75 13L12.75 10L14.25 11.5L13 12.75L14.25 14M16 9H8V7H16V9Z", H_ = "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13", U_ = "M11.45,2V5.55L15,3.77L11.45,2M10.45,8L8,10.46L11.75,11.71L10.45,8M2,11.45L3.77,15L5.55,11.45H2M10,2H2V10C2.57,10.17 3.17,10.25 3.77,10.25C7.35,10.26 10.26,7.35 10.27,3.75C10.26,3.16 10.17,2.57 10,2M17,22V16H14L19,7V13H22L17,22Z", W_ = "M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z", G_ = "M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H17.38L18.1,11.45L19.89,10.56L18.62,8M17.77,22H15.7L15.46,21.1L12,15.9L8.53,21.1L8.3,22H6.23L9.12,11H11.19L10.83,12.35L12,14.1L13.16,12.35L12.81,11H14.88L17.77,22M11.4,15L10.5,13.65L9.32,18.13L11.4,15M14.68,18.12L13.5,13.64L12.6,15L14.68,18.12Z";
})), q_, J_ = t((() => {
	K_(), q_ = {
		solar: U_,
		battery: k_,
		grid: G_,
		home: I_,
		inverter: P_,
		ev: F_,
		backup: L_,
		meter: V_,
		fault: O_,
		ok: A_,
		lock: B_,
		settings: N_,
		temperature: W_,
		clock: M_,
		power: H_,
		info: R_,
		busy: z_,
		expand: j_
	};
})), Y_, H = t((() => {
	D(), J_(), Y_ = class extends E {
		static {
			this.properties = { name: { type: String } };
		}
		static {
			this.styles = d`
        :host {
            display: inline-flex;
            width: var(--saj-icon-size, 24px);
            height: var(--saj-icon-size, 24px);
            fill: currentcolor;
        }
        svg {
            width: 100%;
            height: 100%;
        }
    `;
		}
		constructor() {
			super(), this.name = "info";
		}
		render() {
			return S`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${q_[this.name]}></path></svg>`;
		}
	}, customElements.define("saj-icon", Y_);
})), X_, Z_ = t((() => {
	P(), X_ = class {
		constructor() {
			this.entityIds = [];
		}
		needed({ previous: e, next: t, deviceId: n }) {
			return e.entities !== t.entities || e.devices !== t.devices || e.language !== t.language || e.locale !== t.locale || this.idsOf({
				hass: t,
				deviceId: n
			}).some((n) => e.states[n] !== t.states[n]);
		}
		idsOf({ hass: e, deviceId: t }) {
			return (this.registry !== e.entities || this.cachedDeviceId !== t) && (this.registry = e.entities, this.cachedDeviceId = t, this.entityIds = t === void 0 ? [] : f_({
				hass: e,
				deviceId: t
			})), this.entityIds;
		}
	};
})), U, Q_ = t((() => {
	D(), o_(), U = class extends E {
		static {
			this.properties = { hass: { attribute: !1 } };
		}
		get text() {
			return r_(this.hass?.language ?? "en");
		}
	};
})), W, $_ = t((() => {
	Z_(), Q_(), W = class extends U {
		constructor(...e) {
			super(...e), this.redraw = new X_();
		}
		shouldUpdate(e) {
			let t = e.get("hass"), { hass: n } = this;
			return e.size !== 1 || t === void 0 || n === void 0 || this.redraw.needed({
				previous: t,
				next: n,
				deviceId: this.watchedDeviceId()
			});
		}
	};
})), ev, G, K, q = t((() => {
	D(), ev = {
		primary: "var(--primary-color, #03a9f4)",
		secondary: "var(--secondary-text-color, #727272)",
		disabled: "var(--disabled-text-color, #bdbdbd)",
		warning: "var(--warning-color, #ff9800)",
		error: "var(--error-color, #db4437)",
		success: "var(--success-color, #43a047)"
	}, G = (e) => e === void 0 ? "inherit" : ev[e], K = d`
    :host {
        display: block;
        color: var(--primary-text-color, #212121);
        font-family: var(--primary-font-family, sans-serif);
    }
    button {
        font: inherit;
        color: inherit;
    }
    button:focus-visible,
    input:focus-visible,
    select:focus-visible {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
        * {
            animation: none !important;
            transition: none !important;
        }
    }
`;
})), tv = /* @__PURE__ */ n({ SajStatusBadge: () => av }), nv, rv, iv, av, ov = t((() => {
	D(), it(), dt(), R(), B(), P(), w_(), D_(), H(), $_(), q(), nv = "saj-local-status-badge", rv = `custom:${nv}`, iv = "operating_mode", av = class extends W {
		static {
			this.properties = {
				...W.properties,
				config: { attribute: !1 }
			};
		}
		static {
			this.styles = [K, d`
            :host {
                display: inline-block;
            }
            .badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                box-sizing: border-box;
                height: var(--ha-badge-size, 36px);
                padding: 0 12px;
                background: var(
                    --ha-card-background,
                    var(--card-background-color, #fff)
                );
                border-width: var(--ha-card-border-width, 1px);
                border-style: solid;
                border-color: var(
                    --ha-card-border-color,
                    var(--divider-color, #e0e0e0)
                );
                border-radius: var(--ha-badge-border-radius, 18px);
                box-shadow: var(--ha-card-box-shadow, none);
                font-size: 0.9rem;
            }
            button.badge {
                cursor: pointer;
            }
            .dimmed {
                opacity: 0.5;
            }
        `];
		}
		static getConfigForm() {
			return I(() => []);
		}
		static getStubConfig(e) {
			return {
				type: rv,
				device: d_(e)[0]?.id
			};
		}
		setConfig(e) {
			this.config = e;
		}
		watchedDeviceId() {
			return this.config?.device;
		}
		render() {
			let { hass: e, config: t, text: n } = this, r = e === void 0 || t?.device === void 0 ? void 0 : A({
				hass: e,
				deviceId: t.device
			});
			if (e === void 0 || r === void 0 || r.size === 0) return x`<div class="badge dimmed">
                ${n("choose_system")}
            </div>`;
			let i = r.get(iv), a = [i, ...V.map((e) => r.get(e.summaryKey))].filter((e) => e !== void 0), o = !m_(a), s = C_(r).length, c = o ? i === void 0 ? "" : e.formatEntityState(i.state) : n("not_answering"), l = x`<saj-icon name="inverter"></saj-icon>
            <span
                class="state"
                style=${O({ color: G(E_(i?.state.state)) })}
                >${c}</span
            >
            ${o && s > 0 ? x`<span
                          class="faults"
                          style=${O({ color: G("error") })}
                          >${n("faults_count", { count: s })}</span
                      >` : w}`;
			return i === void 0 ? x`<div class="badge">${l}</div>` : x`<button
                  type="button"
                  class=${o ? "badge" : "badge dimmed"}
                  @click=${() => {
				ct({
					host: this,
					entityId: i.entityId
				});
			}}
              >
                  ${l}
              </button>`;
		}
	}, customElements.define(nv, av), v_({
		type: nv,
		nameKey: "badge_name",
		descriptionKey: "badge_description"
	});
})), sv, cv, lv, uv, dv, fv, pv, mv, hv, gv = t((() => {
	P(), sv = .8, cv = 1e4, lv = {
		state: "idle",
		line: "none"
	}, uv = {
		solar: {
			positive: {
				state: "producing",
				line: "to_inverter"
			},
			negative: {
				state: "producing",
				line: "to_inverter"
			}
		},
		battery: {
			positive: {
				state: "discharging",
				line: "to_inverter"
			},
			negative: {
				state: "charging",
				line: "from_inverter"
			}
		},
		grid: {
			positive: {
				state: "exporting",
				line: "from_inverter"
			},
			negative: {
				state: "importing",
				line: "to_inverter"
			}
		},
		consumer: {
			positive: {
				state: "consuming",
				line: "from_inverter"
			},
			negative: {
				state: "consuming",
				line: "from_inverter"
			}
		}
	}, dv = ({ kind: e, watts: t }) => {
		if (Math.abs(t) <= 10) return lv;
		let n = uv[e];
		return t > 0 ? n.positive : n.negative;
	}, fv = (e) => {
		let t = Math.log10(10), n = Math.log10(cv), r = (Math.log10(Math.max(Math.abs(e), 10)) - t) / (n - t);
		return Math.max(sv, 6 - 5.2 * Math.min(r, 1));
	}, pv = /* @__PURE__ */ new Map([
		["W", 1],
		["kW", 1e3],
		["MW", 1e6]
	]), mv = (e) => {
		let t = M(e);
		if (t === null) return null;
		let n = e.state.attributes.unit_of_measurement;
		return t * ((typeof n == "string" ? pv.get(n) : 1) ?? 1);
	}, hv = {
		charging: "charging",
		discharging: "discharging",
		importing: "importing",
		exporting: "exporting",
		idle: "idle"
	};
})), _v, vv, yv, bv, xv, Sv, Cv, wv = t((() => {
	D(), q(), _v = 360, vv = -90, yv = 100, bv = (e) => Math.min(Math.max(e, 0), yv), xv = (e) => {
		let t = (vv + bv(e) / yv * _v) * Math.PI / (_v / 2), n = (e) => ({
			x: 50 + e * Math.cos(t),
			y: 50 + e * Math.sin(t)
		}), r = n(35), i = n(49);
		return {
			x1: r.x,
			y1: r.y,
			x2: i.x,
			y2: i.y
		};
	}, Sv = (e) => 2 * Math.PI * 42 * bv(e) / yv, Cv = class extends E {
		static {
			this.properties = {
				percent: { type: Number },
				displayValue: { type: String },
				caption: { type: String },
				label: { type: String },
				tone: { type: String },
				markers: { attribute: !1 }
			};
		}
		static {
			this.styles = [K, d`
            :host {
                display: inline-block;
                width: 100%;
                max-width: 220px;
            }
            .track {
                stroke: var(--divider-color, #e0e0e0);
            }
            .centre-value {
                font-size: 18px;
                font-weight: 500;
                fill: var(--primary-text-color, #212121);
            }
            .centre-caption {
                font-size: 8px;
                fill: var(--secondary-text-color, #727272);
            }
            .marker {
                stroke: var(--primary-text-color, #212121);
                stroke-width: 2;
            }
        `];
		}
		constructor() {
			super(), this.percent = 0, this.displayValue = "", this.caption = "", this.label = "", this.tone = "primary", this.markers = [];
		}
		render() {
			let e = 2 * Math.PI * 42;
			return x`<svg
            viewBox="0 0 100 100"
            role="img"
            aria-label=${`${this.label} ${this.displayValue}`.trim()}
        >
            ${S`<circle class="track" cx=${50} cy=${50} r=${42} fill="none" stroke-width=${8}></circle>
            <circle
                cx=${50}
                cy=${50}
                r=${42}
                fill="none"
                stroke-width=${8}
                stroke-linecap="round"
                stroke=${G(this.tone)}
                stroke-dasharray="${Sv(this.percent)} ${e}"
                transform="rotate(-90 ${50} ${50})"
            ></circle>
            ${this.markers.map((e) => {
				let t = xv(e.percent);
				return S`<line class="marker" x1=${t.x1} y1=${t.y1} x2=${t.x2} y2=${t.y2}><title>${e.label}</title></line>`;
			})}
            <text class="centre-value" x=${50} y=${52} text-anchor="middle">${this.displayValue}</text>
            <text class="centre-caption" x=${50} y=${64} text-anchor="middle">${this.caption}</text>`}
        </svg>`;
		}
	}, customElements.define("saj-ring-gauge", Cv);
})), Tv, Ev = t((() => {
	D(), q(), Tv = class extends E {
		static {
			this.properties = { heading: { type: String } };
		}
		static {
			this.styles = [K, d`
            .card {
                box-sizing: border-box;
                height: 100%;
                padding: 16px;
                background: var(
                    --ha-card-background,
                    var(--card-background-color, #fff)
                );
                border-radius: var(--ha-card-border-radius, 12px);
                border-width: var(--ha-card-border-width, 1px);
                border-style: solid;
                border-color: var(
                    --ha-card-border-color,
                    var(--divider-color, #e0e0e0)
                );
                box-shadow: var(--ha-card-box-shadow, none);
            }
            h2 {
                margin: 0 0 12px;
                font-size: 1.1rem;
                font-weight: 500;
            }
        `];
		}
		constructor() {
			super(), this.heading = "";
		}
		render() {
			return x`<div class="card">
            ${this.heading === "" ? w : x`<h2>${this.heading}</h2>`}
            <slot></slot>
        </div>`;
		}
	}, customElements.define("saj-card", Tv);
})), Dv, Ov = t((() => {
	D(), dt(), H(), Q_(), q(), Dv = class extends U {
		static {
			this.properties = {
				...U.properties,
				locked: { type: Boolean },
				modelUnverified: { type: Boolean },
				kind: { type: String },
				deviceId: { type: String },
				message: { type: String }
			};
		}
		static {
			this.styles = [K, d`
            .empty {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 8px;
                padding: 8px 0;
            }
            .title {
                display: flex;
                align-items: center;
                gap: 8px;
                font-weight: 500;
            }
            .body {
                color: var(--secondary-text-color, #727272);
            }
            button {
                padding: 0;
                background: none;
                border: none;
                color: var(--primary-color, #03a9f4);
                cursor: pointer;
            }
        `];
		}
		constructor() {
			super(), this.locked = !1, this.modelUnverified = !1, this.kind = "", this.message = "";
		}
		render() {
			let { text: e } = this;
			return this.locked ? x`<div class="empty">
                  <span class="title"
                      ><saj-icon name="lock"></saj-icon>${e(this.modelUnverified ? "locked_model_unverified" : "locked_message")}</span
                  >
                  ${this.modelUnverified ? this.renderButton({
				label: e("open_troubleshooting"),
				onClick: () => {
					lt({
						host: this,
						url: e("troubleshooting_url")
					});
				}
			}) : this.renderLink({
				label: e("open_settings"),
				path: ot
			})}
              </div>` : x`<div class="empty">
                  <span class="title">${e("empty_title")}</span>
                  <span class="body"
                      >${this.message === "" ? e("empty_enable", { kind: this.kind }) : this.message}</span
                  >
                  ${this.deviceId === void 0 ? w : this.renderLink({
				label: e("open_device_page"),
				path: st(this.deviceId)
			})}
              </div>`;
		}
		renderLink({ label: e, path: t }) {
			return this.renderButton({
				label: e,
				onClick: () => {
					ut({
						host: this,
						path: t
					});
				}
			});
		}
		renderButton({ label: e, onClick: t }) {
			return x`<button type="button" @click=${t}>${e}</button>`;
		}
	}, customElements.define("saj-empty-state", Dv);
})), kv, Av, jv = t((() => {
	D(), H(), q(), kv = {
		primary: "info",
		warning: "info",
		error: "fault"
	}, Av = class extends E {
		static {
			this.properties = {
				message: { type: String },
				tone: { type: String }
			};
		}
		static {
			this.styles = [K, d`
            .notice {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 0;
            }
            .message {
                flex: 1;
            }
        `];
		}
		constructor() {
			super(), this.message = "", this.tone = "primary";
		}
		render() {
			return x`<div
            class="notice"
            role=${this.tone === "error" ? "alert" : "status"}
        >
            <saj-icon
                .name=${kv[this.tone]}
                style="color: ${G(this.tone)}"
            ></saj-icon>
            <span class="message">${this.message}</span>
            <slot></slot>
        </div>`;
		}
	}, customElements.define("saj-notice", Av);
})), Mv, Nv = t((() => {
	D(), it(), dt(), H(), q(), Mv = class extends E {
		static {
			this.properties = {
				label: { type: String },
				value: { type: String },
				icon: { type: String },
				entityId: { type: String },
				tone: { type: String },
				dimmed: { type: Boolean }
			};
		}
		static {
			this.styles = [K, d`
            .row {
                display: flex;
                align-items: center;
                gap: 8px;
                width: 100%;
                padding: 4px 0;
                background: none;
                border: none;
                text-align: start;
            }
            button.row {
                cursor: pointer;
            }
            .label {
                flex: 1;
                color: var(--secondary-text-color, #727272);
            }
            .dimmed .value {
                opacity: 0.5;
            }
        `];
		}
		constructor() {
			super(), this.label = "", this.value = "", this.dimmed = !1;
		}
		render() {
			let e = x`${this.icon === void 0 ? w : x`<saj-icon .name=${this.icon}></saj-icon>`}
            <span class="label">${this.label}</span>
            <span
                class="value"
                style=${O({ color: G(this.tone) })}
                >${this.value}</span
            >`, t = this.dimmed ? "row dimmed" : "row", { entityId: n } = this;
			return n === void 0 ? x`<div class=${t}>${e}</div>` : x`<button
                  type="button"
                  class=${t}
                  @click=${() => {
				ct({
					host: this,
					entityId: n
				});
			}}
              >
                  ${e}
              </button>`;
		}
	}, customElements.define("saj-value-row", Mv);
})), Pv, Fv, Iv, Lv, Rv, zv, Bv, Vv, Hv, Uv, Wv, J = t((() => {
	P(), Pv = 1500, Fv = (e) => {
		let t = e.get("control_allowed") ?? null, n = t?.state.state === "off", r = t?.state.attributes.reason;
		return {
			locked: n,
			modelUnverified: n && r === "model_unverified",
			entity: t
		};
	}, Iv = (e) => ({
		domain: "number",
		service: "set_value",
		data: { value: e }
	}), Lv = (e) => ({
		domain: "select",
		service: "select_option",
		data: { option: e }
	}), Rv = (e) => ({
		domain: "time",
		service: "set_value",
		data: { time: e }
	}), zv = (e) => ({
		domain: "switch",
		service: e ? "turn_on" : "turn_off"
	}), Bv = () => ({
		domain: "button",
		service: "press"
	}), Vv = (e) => `component.${s_}.exceptions.${e}.message`, Hv = async ({ hass: e, error: t }) => {
		let n = t ?? {}, r = n.message ?? String(t);
		if (n.translation_domain !== "saj_local" || n.translation_key === void 0) return r;
		let i = (await e.loadBackendTranslation("exceptions", s_))(Vv(n.translation_key), n.translation_placeholders);
		return i === "" ? r : i;
	}, Uv = class {
		constructor(e, t) {
			this.host = e, this.hassProvider = t, this.busyEntities = /* @__PURE__ */ new Set(), this.errors = /* @__PURE__ */ new Map();
		}
		isBusy(e) {
			return this.busyEntities.has(e);
		}
		errorOf(e) {
			return this.errors.get(e) ?? null;
		}
		async submit({ entityId: e, request: t }) {
			let n = this.hassProvider();
			if (!(n === void 0 || this.busyEntities.has(e))) {
				this.errors.delete(e), this.busyEntities.add(e), this.host.requestUpdate();
				try {
					await n.callService(t.domain, t.service, t.data, { entity_id: e });
				} catch (t) {
					this.errors.set(e, await Hv({
						hass: n,
						error: t
					}));
				} finally {
					this.busyEntities.delete(e), this.host.requestUpdate();
				}
			}
		}
	}, Wv = class {
		constructor(e) {
			this.options = e, this.pending = null, this.timer = null;
		}
		push(e) {
			this.pending = { value: e }, this.stopTimer(), this.timer = setTimeout(() => {
				this.flush();
			}, this.options.delayMilliseconds);
		}
		flush() {
			this.stopTimer();
			let { pending: e } = this;
			this.pending = null, e !== null && this.options.commit(e.value);
		}
		cancel() {
			this.stopTimer(), this.pending = null;
		}
		stopTimer() {
			this.timer !== null && (clearTimeout(this.timer), this.timer = null);
		}
	};
})), Gv, Kv, qv, Jv, Yv, Xv = t((() => {
	P(), Gv = " ", Kv = " - ", qv = (e) => [e.name_by_user ?? e.name ?? "", e.model ?? ""].filter((e) => e !== "").join(Gv), Jv = (e) => {
		let t = d_(e).map((e) => ({
			device: e,
			base: qv(e)
		}));
		return new Map(t.map(({ device: e, base: n }) => {
			let r = t.filter((e) => e.base === n).length > 1, i = e.serial_number ?? "";
			return [e.id, r && i !== "" ? `${n}${Kv}${i}` : n];
		}));
	}, Yv = ({ hass: e, deviceId: t }) => Jv(e).get(t) ?? "";
})), Zv, Qv, Y, $v, X, Z = t((() => {
	D(), Ev(), Ov(), jv(), Nv(), $_(), P(), J(), Xv(), Zv = "opacity: 0.5", Qv = [{ type: "entity" }], Y = ({ entities: e, keys: t }) => t.flatMap((t) => {
		let n = e.get(t);
		return n === void 0 ? [] : [n];
	}), $v = ({ name: e, options: t }) => ({
		name: e,
		default: t.map((e) => e.value),
		selector: { select: {
			options: t,
			multiple: !0,
			mode: "list"
		} }
	}), X = class extends W {
		constructor(...e) {
			super(...e), this.hasControls = !1, this.entityKindKey = "entity_kind_reading", this.tracker = new Uv(this, () => this.hass);
		}
		static {
			this.properties = {
				...W.properties,
				config: {
					attribute: !1,
					state: !0
				}
			};
		}
		setConfig(e) {
			this.config = e;
		}
		watchedDeviceId() {
			return this.config?.device;
		}
		getCardSize() {
			return this.cardRows;
		}
		getGridOptions() {
			return {
				columns: 12,
				min_columns: 6
			};
		}
		nameOf({ context: e, entity: t }) {
			return e.hass.formatEntityName(t.state, Qv);
		}
		valueText({ context: e, entity: t, absolute: n = !1 }) {
			if (j(t)) return this.text("unavailable");
			let r = n ? M(t) : null;
			return e.hass.formatEntityState(t.state, r === null ? void 0 : String(Math.abs(r)));
		}
		valueRow({ context: e, entity: t, icon: n, tone: r, absolute: i, label: a, value: o }) {
			return x`<saj-value-row
            .label=${a ?? this.nameOf({
				context: e,
				entity: t
			})}
            .value=${o ?? this.valueText({
				context: e,
				entity: t,
				absolute: i
			})}
            .icon=${n}
            .tone=${r}
            .entityId=${t.entityId}
            .dimmed=${e.dimmed}
        ></saj-value-row>`;
		}
		renderEmpty(e) {
			return x`<saj-empty-state
            .hass=${this.hass}
            .locked=${this.hasControls && e.lock.locked}
            .modelUnverified=${e.lock.modelUnverified}
            .kind=${this.text(this.entityKindKey)}
            .message=${this.emptyMessage?.(e) ?? ""}
            .deviceId=${e.deviceId}
        ></saj-empty-state>`;
		}
		renderLockedBanner(e) {
			return e.lock.locked ? x`<saj-empty-state
                  .hass=${this.hass}
                  .locked=${!0}
                  .modelUnverified=${e.lock.modelUnverified}
              ></saj-empty-state>` : w;
		}
		dimmedBody({ context: e, content: t }) {
			return x`<div style=${e.dimmed ? Zv : ""}>
            ${t}
        </div>`;
		}
		render() {
			let { hass: e, config: t } = this;
			if (e === void 0 || t === void 0) return w;
			let { device: n } = t, r = n === void 0 ? /* @__PURE__ */ new Map() : A({
				hass: e,
				deviceId: n
			}), i = n === void 0 ? "" : Yv({
				hass: e,
				deviceId: n
			});
			return x`<saj-card .heading=${i}
            >${n === void 0 || r.size === 0 ? x`<saj-notice
                          .message=${this.text("choose_system")}
                      ></saj-notice>` : this.renderSystem({
				hass: e,
				deviceId: n,
				entities: r
			})}</saj-card
        >`;
		}
		renderSystem({ hass: e, deviceId: t, entities: n }) {
			let r = this.shownEntities(n), i = {
				hass: e,
				deviceId: t,
				entities: n,
				lock: Fv(n),
				tracker: this.tracker,
				dimmed: m_(r)
			};
			return r.length === 0 ? this.renderEmpty(i) : x`${i.dimmed ? x`<saj-notice
                      tone="warning"
                      .message=${this.text("not_answering")}
                  ></saj-notice>` : w}${this.renderBody(i)}`;
		}
	};
})), ey = /* @__PURE__ */ n({
	BATTERY_CARD_TYPE: () => ty,
	SajLocalBatteryCard: () => gy
}), ty, ny, ry, iy, ay, oy, sy, cy, ly, uy, dy, fy, py, my, hy, gy, _y = t((() => {
	D(), dt(), B(), P(), gv(), wv(), q(), R(), Z(), ty = "saj-local-battery-card", ny = 5, ry = !0, iy = "battery_soc", ay = "battery_power", oy = " · ", sy = ["battery_time_to_full", "battery_time_to_empty"], cy = {
		charging: "battery_time_to_full",
		discharging: "battery_time_to_empty"
	}, ly = [
		"backup_reserve_soc",
		"battery_charge_soc_limit",
		"battery_discharge_soc_limit_on_grid"
	], uy = [
		{
			key: "battery_voltage",
			icon: "battery"
		},
		{
			key: "battery_current",
			icon: "battery"
		},
		{
			key: "battery_temperature",
			icon: "temperature"
		},
		{
			key: "battery_usable_capacity",
			icon: "battery"
		}
	], dy = [
		{
			key: "soc",
			icon: "battery"
		},
		{
			key: "soh",
			icon: "battery"
		},
		{
			key: "voltage",
			icon: "battery"
		},
		{
			key: "current",
			icon: "battery"
		},
		{
			key: "temperature",
			icon: "temperature"
		},
		{
			key: "cycles",
			icon: "info"
		}
	], fy = [{
		key: "fault",
		tone: "error"
	}, {
		key: "warning",
		tone: "warning"
	}], py = /^battery_pack(\d+)_/, my = 10, hy = ({ number: e, field: t }) => `battery_pack${String(e)}_${t}`, gy = class extends X {
		constructor(...e) {
			super(...e), this.cardRows = ny;
		}
		static {
			this.styles = [K, d`
            .gauge {
                display: flex;
                justify-content: center;
                width: 100%;
                padding: 0;
                background: none;
                border: none;
                cursor: pointer;
            }
            h3 {
                display: flex;
                align-items: center;
                gap: 4px;
                margin: 8px 0 0;
                font-size: 1rem;
                font-weight: 500;
            }
        `];
		}
		static getConfigForm() {
			return I(() => [F({
				name: "show_packs",
				fallback: ry
			})]);
		}
		static getStubConfig(e) {
			return L(e);
		}
		get showPacks() {
			return this.config?.show_packs ?? ry;
		}
		packNumbers(e) {
			let t = /* @__PURE__ */ new Set();
			for (let n of e.keys()) {
				let e = py.exec(n);
				e?.[1] !== void 0 && t.add(Number.parseInt(e[1], my));
			}
			return [...t].sort((e, t) => e - t);
		}
		packEntities({ entities: e, number: t }) {
			return Y({
				entities: e,
				keys: [...dy, ...fy].map(({ key: e }) => hy({
					number: t,
					field: e
				}))
			});
		}
		shownEntities(e) {
			if (!e.has(iy)) return [];
			let t = [
				iy,
				...ly,
				ay,
				...sy,
				...uy.map(({ key: e }) => e)
			], n = Y({
				entities: e,
				keys: t
			}), r = this.showPacks ? this.packNumbers(e).flatMap((t) => this.packEntities({
				entities: e,
				number: t
			})) : [];
			return [...n, ...r];
		}
		renderEmpty() {
			return x`<saj-notice
            .message=${this.text("no_battery")}
        ></saj-notice>`;
		}
		renderBody(e) {
			let { entities: t } = e;
			return x`${Y({
				entities: t,
				keys: [iy]
			}).map((t) => this.renderGauge({
				context: e,
				soc: t
			}))}
        ${Y({
				entities: t,
				keys: [ay]
			}).map((t) => this.renderPower({
				context: e,
				power: t
			}))}
        ${this.renderEstimate(e)}
        ${uy.map(({ key: n, icon: r }) => Y({
				entities: t,
				keys: [n]
			}).map((t) => this.valueRow({
				context: e,
				entity: t,
				icon: r
			})))}
        ${this.showPacks ? this.packNumbers(t).map((t) => this.renderPack({
				context: e,
				number: t
			})) : w}`;
		}
		renderGauge({ context: e, soc: t }) {
			let n = ly.flatMap((t) => {
				let n = e.entities.get(t), r = n === void 0 ? null : M(n);
				return n === void 0 || r === null ? [] : [{
					percent: r,
					label: `${this.nameOf({
						context: e,
						entity: n
					})} ${this.valueText({
						context: e,
						entity: n
					})}`
				}];
			}), r = this.nameOf({
				context: e,
				entity: t
			}), i = this.valueText({
				context: e,
				entity: t
			});
			return x`<button
            type="button"
            class="gauge"
            aria-label=${`${r} ${i}`}
            @click=${() => {
				ct({
					host: this,
					entityId: t.entityId
				});
			}}
        >
            <saj-ring-gauge
                .percent=${M(t) ?? 0}
                .displayValue=${i}
                .label=${r}
                .tone=${j(t) ? "disabled" : "primary"}
                .markers=${n}
                style=${e.dimmed ? "opacity: 0.5" : ""}
            ></saj-ring-gauge>
        </button>`;
		}
		renderPower({ context: e, power: t }) {
			let n = mv(t), r = n === null ? void 0 : hv[dv({
				kind: "battery",
				watts: n
			}).state], i = [this.valueText({
				context: e,
				entity: t,
				absolute: !0
			}), ...r === void 0 ? [] : [this.text(r)]].join(oy);
			return this.valueRow({
				context: e,
				entity: t,
				icon: "battery",
				value: i
			});
		}
		renderEstimate(e) {
			let t = e.entities.get(ay), n = t === void 0 ? null : mv(t), r = n === null ? void 0 : cy[dv({
				kind: "battery",
				watts: n
			}).state], i = r === void 0 ? void 0 : e.entities.get(r);
			return i === void 0 ? w : this.valueRow({
				context: e,
				entity: i,
				icon: "battery"
			});
		}
		renderPack({ context: e, number: t }) {
			let { entities: n } = e;
			return x`<h3>
                ${this.text("battery_pack", { number: t })}${fy.map(({ key: r, tone: i }) => {
				let a = n.get(hy({
					number: t,
					field: r
				}));
				return a !== void 0 && N(a) ? x`<saj-icon
                                  name="fault"
                                  role="img"
                                  aria-label=${this.nameOf({
					context: e,
					entity: a
				})}
                                  style="color: ${G(i)}"
                              ></saj-icon>` : w;
			})}
            </h3>
            ${dy.map(({ key: r, icon: i }) => {
				let a = n.get(hy({
					number: t,
					field: r
				}));
				return a === void 0 ? w : this.valueRow({
					context: e,
					entity: a,
					icon: i
				});
			})}`;
		}
	}, customElements.define(ty, gy), z({
		type: ty,
		nameKey: "battery_card_name",
		descriptionKey: "battery_card_description",
		preview: !0
	});
})), vy, yy, Q, $ = t((() => {
	D(), H(), Q_(), q(), vy = "saj-commit", yy = [K, d`
        .control {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 4px 0;
        }
        .label {
            flex: 1;
            color: var(--secondary-text-color, #727272);
        }
        .input {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .busy {
            --saj-icon-size: 18px;
            animation: spin 1s linear infinite;
        }
        .lock-reason {
            color: var(--secondary-text-color, #727272);
            font-size: 0.85rem;
        }
        .error {
            color: var(--error-color, #db4437);
            font-size: 0.85rem;
        }
        @keyframes spin {
            to {
                transform: rotate(360deg);
            }
        }
    `], Q = class extends U {
		static {
			this.properties = {
				...U.properties,
				label: { type: String },
				labelHidden: { type: Boolean },
				disabled: { type: Boolean },
				busy: { type: Boolean },
				error: { type: String },
				lockReason: { type: String }
			};
		}
		static {
			this.styles = yy;
		}
		constructor() {
			super(), this.label = "", this.labelHidden = !1, this.disabled = !1, this.busy = !1, this.error = "", this.lockReason = "";
		}
		get inactive() {
			return this.disabled || this.busy;
		}
		commit(e) {
			this.dispatchEvent(new CustomEvent(vy, {
				detail: e,
				bubbles: !0,
				composed: !0
			}));
		}
		renderFrame(e) {
			return x`<div class="control">
                ${this.label === "" || this.labelHidden ? w : x`<span class="label">${this.label}</span>`}
                <span class="input"
                    >${e}${this.busy ? x`<saj-icon
                                  class="busy"
                                  name="busy"
                                  role="status"
                                  aria-label=${this.text("busy")}
                              ></saj-icon>` : w}</span
                >
            </div>
            ${this.lockReason === "" ? w : x`<div class="lock-reason">${this.lockReason}</div>`}
            ${this.error === "" ? w : x`<div class="error" role="alert">${this.error}</div>`}`;
		}
	};
})), by = /* @__PURE__ */ n({
	FAULTS_CARD_TYPE: () => xy,
	SajLocalFaultsCard: () => Ey
}), xy, Sy, Cy, wy, Ty, Ey, Dy = t((() => {
	D(), o_(), B(), J(), w_(), $(), R(), Z(), xy = "saj-local-faults-card", Sy = 4, Cy = !0, wy = "clear_current_fault", Ty = {
		inverter: "inverter",
		battery: "battery",
		ev: "ev_charger"
	}, Ey = class extends X {
		constructor(...e) {
			super(...e), this.cardRows = Sy, this.hasControls = !0;
		}
		static {
			this.styles = [...yy, d`
            h3 {
                margin: 8px 0 0;
                font-size: 1rem;
                font-weight: 500;
            }
            .hint {
                color: var(--secondary-text-color, #727272);
                font-size: 0.85rem;
            }
            .clear {
                padding: 6px 12px;
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                cursor: pointer;
            }
            .clear:disabled {
                opacity: 0.5;
                cursor: default;
            }
        `];
		}
		static getConfigForm() {
			return I(() => [F({
				name: "show_groups_without_faults",
				fallback: Cy
			})]);
		}
		static getStubConfig(e) {
			return L(e);
		}
		shownEntities(e) {
			return S_(e).map(({ summary: e }) => e);
		}
		renderBody(e) {
			let t = this.config?.show_groups_without_faults ?? Cy, n = S_(e.entities).filter(({ active: e }) => e || t), r = e.entities.has(wy);
			return x`${r ? this.renderLockedBanner(e) : w}${n.map((t) => this.renderGroup({
				context: e,
				group: t
			}))}`;
		}
		renderGroup({ context: e, group: t }) {
			let n = this.text(Ty[t.id]);
			return t.active ? x`<h3>${n}</h3>
            ${t.rows.map((t) => this.renderRow({
				context: e,
				row: t
			}))}
            ${t.id === "inverter" ? this.renderClear(e) : w}` : x`<saj-value-row
                .label=${n}
                .value=${this.text("no_active_faults")}
                .icon=${"ok"}
                .tone=${"success"}
                .entityId=${t.summary.entityId}
                .dimmed=${e.dimmed}
            ></saj-value-row>`;
		}
		renderRow({ context: e, row: t }) {
			let n = a_({
				from: t.since,
				now: /* @__PURE__ */ new Date(),
				language: e.hass.language
			});
			return x`${this.valueRow({
				context: e,
				entity: t.entity,
				icon: "fault",
				tone: "error",
				value: n
			})}${t.unrecognised ? x`<div class="hint">${this.text("see_diagnostics")}</div>` : w}`;
		}
		renderClear(e) {
			let t = e.entities.get(wy);
			if (t === void 0) return w;
			let n = this.tracker.isBusy(t.entityId), r = this.tracker.errorOf(t.entityId);
			return x`<div class="control">
                <button
                    type="button"
                    class="clear"
                    ?disabled=${e.lock.locked || n}
                    @click=${() => {
				this.tracker.submit({
					entityId: t.entityId,
					request: Bv()
				});
			}}
                >
                    ${this.text("clear_fault")}
                </button>
                ${n ? x`<saj-icon
                              class="busy"
                              name="busy"
                              role="status"
                              aria-label=${this.text("busy")}
                          ></saj-icon>` : w}
            </div>
            ${r === null ? w : x`<div class="error" role="alert">${r}</div>`}`;
		}
	}, customElements.define(xy, Ey), z({
		type: xy,
		nameKey: "faults_card_name",
		descriptionKey: "faults_card_description",
		preview: !0
	});
})), Oy = /* @__PURE__ */ n({
	POWER_FLOW_CARD_TYPE: () => ky,
	POWER_FLOW_SCOPES: () => Py,
	SajLocalPowerFlowCard: () => nb,
	VIEW_HEIGHT: () => 520,
	VIEW_WIDTH: () => 400
}), ky, Ay, jy, My, Ny, Py, Fy, Iy, Ly, Ry, zy, By, Vy, Hy, Uy, Wy, Gy, Ky, qy, Jy, Yy, Xy, Zy, Qy, $y, eb, tb, nb, rb = t((() => {
	D(), dt(), B(), D_(), gv(), J_(), q(), R(), Z(), ky = "saj-local-power-flow-card", Ay = 6, jy = !1, My = !0, Ny = "system", Py = ["system", "parallel"], Fy = 104, Iy = 84, Ly = 12, Ry = 24, zy = -38, By = 8, Vy = 22, Hy = 35, Uy = 16, Wy = 16, Gy = " · ", Ky = 460, qy = {
		x: 200,
		y: 225
	}, Jy = {
		x: 200,
		y: 50
	}, Yy = [
		{
			id: "solar",
			labelKey: "solar",
			icon: "solar",
			kind: "solar",
			keys: {
				system: "pv_power",
				parallel: "parallel_pv_power"
			},
			flowWords: !1,
			absolute: !1,
			optional: !1,
			position: Jy
		},
		{
			id: "battery",
			labelKey: "battery",
			icon: "battery",
			kind: "battery",
			keys: {
				system: "battery_power",
				parallel: "parallel_battery_power"
			},
			secondaryKeys: {
				system: "battery_soc",
				parallel: "parallel_battery_soc"
			},
			flowWords: !0,
			absolute: !0,
			optional: !1,
			position: {
				x: 200,
				y: 360
			}
		},
		{
			id: "grid",
			labelKey: "grid",
			icon: "grid",
			kind: "grid",
			keys: {
				system: "grid_power",
				parallel: "parallel_grid_power"
			},
			flowWords: !0,
			absolute: !0,
			optional: !1,
			position: {
				x: 60,
				y: 225
			}
		},
		{
			id: "home",
			labelKey: "home",
			icon: "home",
			kind: "consumer",
			keys: {
				system: "load_power",
				parallel: "parallel_load_power"
			},
			flowWords: !1,
			absolute: !1,
			optional: !1,
			position: {
				x: 340,
				y: 225
			}
		},
		{
			id: "ev",
			labelKey: "ev_charger",
			icon: "ev",
			kind: "consumer",
			keys: {
				system: "ev_power",
				parallel: "ev_power"
			},
			secondaryKeys: {
				system: "ev_status",
				parallel: "ev_status"
			},
			flowWords: !1,
			absolute: !1,
			optional: !0
		},
		{
			id: "backup",
			labelKey: "backup_load",
			icon: "backup",
			kind: "consumer",
			keys: {
				system: "backup_load_power",
				parallel: "parallel_backup_load_power"
			},
			flowWords: !1,
			absolute: !1,
			optional: !0
		},
		{
			id: "meter",
			labelKey: "meter_b",
			icon: "meter",
			kind: null,
			keys: {
				system: "meter_b_power",
				parallel: "parallel_meter_b_power"
			},
			flowWords: !1,
			absolute: !1,
			optional: !0
		}
	], Xy = "operating_mode", Zy = /^pv([1-9]\d*)_power$/, Qy = /\D/g, $y = {
		idle: "var(--divider-color, #e0e0e0)",
		producing: "var(--energy-solar-color, #ff9800)",
		consuming: "var(--primary-color, #03a9f4)",
		charging: "var(--energy-battery-in-color, #f06292)",
		discharging: "var(--energy-battery-out-color, #4db6ac)",
		importing: "var(--energy-grid-consumption-color, #488fc2)",
		exporting: "var(--energy-grid-return-color, #8353d1)"
	}, eb = {
		state: "idle",
		line: "none"
	}, tb = (e) => e.key === "Enter" || e.key === " ", nb = class extends X {
		constructor(...e) {
			super(...e), this.cardRows = Ay;
		}
		static {
			this.styles = [K, d`
            svg {
                display: block;
                width: 100%;
                height: auto;
            }
            .node {
                cursor: pointer;
            }
            .node:focus-visible {
                outline: 2px solid var(--primary-color, #03a9f4);
            }
            .box {
                fill: var(
                    --ha-card-background,
                    var(--card-background-color, #fff)
                );
                stroke: var(--divider-color, #e0e0e0);
            }
            .icon {
                fill: var(--primary-text-color, #212121);
            }
            .value {
                font-size: 15px;
                font-weight: 500;
                fill: var(--primary-text-color, #212121);
            }
            .label,
            .secondary,
            .string {
                font-size: 11px;
                fill: var(--secondary-text-color, #727272);
            }
            .string {
                paint-order: stroke;
                stroke: var(
                    --ha-card-background,
                    var(--card-background-color, #fff)
                );
                stroke-width: 4px;
            }
            .dimmed .value,
            .dimmed .secondary,
            .dimmed .string {
                opacity: 0.5;
            }
            .line {
                fill: none;
                stroke-width: 3;
                stroke-linecap: round;
            }
            .line.idle {
                stroke: var(--divider-color, #e0e0e0);
            }
            .line.active {
                stroke-dasharray: 6 10;
                animation: flow var(--flow-duration, 2s) linear infinite;
            }
            .line.reverse {
                animation-direction: reverse;
            }
            @keyframes flow {
                to {
                    stroke-dashoffset: -16;
                }
            }
        `];
		}
		static getConfigForm() {
			return I((e) => [
				F({
					name: "show_strings",
					fallback: jy
				}),
				F({
					name: "show_optional_equipment",
					fallback: My
				}),
				h_({
					name: "scope",
					options: Py.map((t) => ({
						value: t,
						label: e(`option_scope_${t}`)
					})),
					fallback: Ny
				})
			]);
		}
		static getStubConfig(e) {
			return {
				...L(e),
				scope: Ny
			};
		}
		get scope() {
			return this.config?.scope ?? Ny;
		}
		drawnNodes(e) {
			let { scope: t } = this, n = this.config?.show_optional_equipment ?? My, r = Yy.flatMap((r) => {
				let i = e.get(r.keys[t]);
				return i === void 0 || r.optional && !n ? [] : [{
					spec: r,
					entity: i
				}];
			}), i = r.filter(({ spec: e }) => e.optional).length, a = 0;
			return r.map(({ spec: n, entity: r }) => {
				let o = mv(r), s = n.secondaryKeys?.[t], c = n.position ?? this.optionalPosition({
					index: a++,
					count: i
				});
				return {
					spec: n,
					entity: r,
					secondaryEntity: s === void 0 ? void 0 : e.get(s),
					watts: o,
					position: c,
					flow: n.kind === null || o === null ? eb : dv({
						kind: n.kind,
						watts: o
					})
				};
			});
		}
		optionalPosition({ index: e, count: t }) {
			return {
				x: 400 * (e + 1) / (t + 1),
				y: Ky
			};
		}
		stringEntities(e) {
			return this.config?.show_strings ?? jy ? [...e.values()].filter((e) => Zy.test(e.key)).sort((e, t) => this.stringNumber(e) - this.stringNumber(t)) : [];
		}
		stringNumber(e) {
			return Number(e.key.replace(Qy, ""));
		}
		hasScopedReadings(e) {
			let { scope: t } = this;
			return Yy.some(({ keys: n }) => n.system !== n.parallel && e.has(n[t]));
		}
		shownEntities(e) {
			if (this.scope === "parallel" && !this.hasScopedReadings(e)) return [];
			let t = e.get(Xy);
			return [
				...t === void 0 ? [] : [t],
				...this.drawnNodes(e).map(({ entity: e }) => e),
				...this.stringEntities(e)
			];
		}
		renderBody(e) {
			let t = this.drawnNodes(e.entities), n = e.entities.get(Xy), r = this.stringEntities(e.entities);
			return x`<svg
            class=${e.dimmed ? "dimmed" : ""}
            viewBox="0 0 ${400} ${520}"
            role="group"
        >
            ${t.map((e) => this.renderLine(e))}
            ${t.map((t) => this.renderNode({
				node: t,
				context: e
			}))}
            ${n === void 0 ? w : this.renderHub({
				entity: n,
				context: e
			})}
            ${r.map((t, n) => this.renderString({
				entity: t,
				index: n,
				context: e
			}))}
        </svg>`;
		}
		renderLine(e) {
			let { flow: t, position: n, watts: r } = e, i = t.line !== "none" && r !== null, a = [
				"line",
				i ? "active" : "idle",
				t.line === "from_inverter" ? "reverse" : ""
			].join(" ");
			return S`<line
            class=${a}
            x1=${n.x}
            y1=${n.y}
            x2=${qy.x}
            y2=${qy.y}
            style=${i ? `--flow-duration: ${String(fv(r))}s; stroke: ${$y[t.state]}` : ""}
        ></line>`;
		}
		renderNode({ node: e, context: t }) {
			let { spec: n, entity: r, flow: i, position: a } = e, o = n.flowWords ? hv[i.state] : void 0, s = [...e.secondaryEntity === void 0 ? [] : [this.valueText({
				context: t,
				entity: e.secondaryEntity
			})], ...o === void 0 || e.watts === null ? [] : [this.text(o)]].join(Gy);
			return this.renderTarget({
				entity: r,
				position: a,
				icon: n.icon,
				label: this.text(n.labelKey),
				value: this.valueText({
					context: t,
					entity: r,
					absolute: n.absolute
				}),
				secondary: s
			});
		}
		renderHub({ entity: e, context: t }) {
			return this.renderTarget({
				entity: e,
				position: qy,
				icon: "inverter",
				label: this.text("inverter"),
				value: this.valueText({
					context: t,
					entity: e
				}),
				secondary: "",
				colour: G(E_(e.state.state))
			});
		}
		renderTarget({ entity: e, position: t, icon: n, label: r, value: i, secondary: a, colour: o }) {
			let { x: s, y: c } = t;
			return this.renderTap({
				entity: e,
				label: `${r} ${i} ${a}`.trim(),
				content: S`<rect
                class="box"
                x=${s - Fy / 2}
                y=${c - Iy / 2}
                width=${Fy}
                height=${Iy}
                rx=${Ly}
            ></rect>
            <path
                class="icon"
                d=${q_[n]}
                transform="translate(${s - Ry / 2} ${c + zy})"
            ></path>
            <text
                class="value"
                x=${s}
                y=${c + By}
                text-anchor="middle"
                style=${o === void 0 ? "" : `fill: ${o}`}
            >${i}</text>
            <text class="label" x=${s} y=${c + Vy} text-anchor="middle">${r}</text>
            <text class="secondary" x=${s} y=${c + Hy} text-anchor="middle">${a}</text>`
			});
		}
		renderString({ entity: e, index: t, context: n }) {
			let r = `${this.nameOf({
				context: n,
				entity: e
			})}: ${this.valueText({
				context: n,
				entity: e
			})}`;
			return this.renderTap({
				entity: e,
				label: r,
				content: S`<text
                class="string"
                x=${Jy.x}
                y=${Jy.y + Iy / 2 + Wy + t * Uy}
                text-anchor="middle"
            >${r}</text>`
			});
		}
		renderTap({ entity: e, label: t, content: n }) {
			let r = () => {
				ct({
					host: this,
					entityId: e.entityId
				});
			};
			return S`<g
            class="node"
            role="button"
            tabindex="0"
            aria-label=${t}
            @click=${r}
            @keydown=${(e) => {
				tb(e) && (e.preventDefault(), r());
			}}
        >${n}</g>`;
		}
	}, customElements.define(ky, nb), z({
		type: ky,
		nameKey: "power_flow_card_name",
		descriptionKey: "power_flow_card_description",
		preview: !0
	});
})), ib = /* @__PURE__ */ n({
	STATUS_CARD_TYPE: () => ab,
	SajLocalStatusCard: () => mb
}), ab, ob, sb, cb, lb, ub, db, fb, pb, mb, hb = t((() => {
	D(), B(), P(), w_(), D_(), q(), R(), Z(), ab = "saj-local-status-card", ob = 5, sb = !0, cb = [
		{
			key: "battery_soc",
			icon: "battery"
		},
		{
			key: "inverter_temperature",
			icon: "temperature"
		},
		{
			key: "battery_temperature",
			icon: "temperature"
		},
		{
			key: "off_grid_mode",
			icon: "grid"
		}
	], lb = [
		"pv_energy_today",
		"load_energy_today",
		"grid_import_energy_today",
		"grid_export_energy_today",
		"battery_charge_energy_today",
		"battery_discharge_energy_today"
	], ub = "operating_mode", db = "application_mode", fb = "application_mode_active", pb = "control_allowed", mb = class extends X {
		constructor(...e) {
			super(...e), this.cardRows = ob;
		}
		static {
			this.styles = [K, d`
            .section {
                padding: 4px 0;
            }
            .section + .section {
                border-top: 1px solid var(--divider-color, #e0e0e0);
            }
        `];
		}
		static getConfigForm() {
			return I(() => [F({
				name: "show_energy",
				fallback: sb
			})]);
		}
		static getStubConfig(e) {
			return L(e);
		}
		get showEnergy() {
			return this.config?.show_energy ?? sb;
		}
		shownEntities(e) {
			return Y({
				entities: e,
				keys: [
					ub,
					db,
					fb,
					...cb.map(({ key: e }) => e),
					...this.showEnergy ? lb : [],
					...V.map(({ summaryKey: e }) => e),
					pb
				]
			});
		}
		renderBody(e) {
			return x`${this.section(this.renderState(e))}${this.section(this.renderMode(e))}${this.section(this.renderReadings(e))}${this.section(this.showEnergy ? this.renderToday(e) : [])}${this.section([...this.renderFaults(e), ...this.renderChanges(e)])}`;
		}
		section(e) {
			return e.length === 0 ? w : x`<div class="section">${e}</div>`;
		}
		renderState(e) {
			let t = e.entities.get(ub);
			return t === void 0 ? [] : [this.valueRow({
				context: e,
				entity: t,
				icon: "inverter",
				tone: E_(t.state.state)
			})];
		}
		renderMode(e) {
			let t = e.entities.get(db);
			if (t === void 0) return [];
			let n = e.entities.get(fb);
			return [this.valueRow({
				context: e,
				entity: t,
				icon: "settings"
			}), ...n === void 0 || n.state.state === t.state.state ? [] : [this.valueRow({
				context: e,
				entity: n,
				icon: "settings",
				label: this.text("mode_running_now")
			})]];
		}
		renderReadings(e) {
			return cb.flatMap(({ key: t, icon: n }) => {
				let r = e.entities.get(t);
				return r === void 0 ? [] : [this.valueRow({
					context: e,
					entity: r,
					icon: n
				})];
			});
		}
		renderToday(e) {
			return Y({
				entities: e.entities,
				keys: lb
			}).map((t) => this.valueRow({
				context: e,
				entity: t,
				icon: "info"
			}));
		}
		renderFaults(e) {
			if (Y({
				entities: e.entities,
				keys: V.map(({ summaryKey: e }) => e)
			}).length === 0) return [];
			let t = C_(e.entities), [n] = t, r = t.length;
			return [x`<saj-value-row
                .label=${this.text("faults")}
                .value=${r === 0 ? this.text("no_faults") : this.text("faults_count", { count: r })}
                .icon=${r === 0 ? "ok" : "fault"}
                .tone=${r === 0 ? void 0 : "error"}
                .entityId=${n?.entityId}
                .dimmed=${e.dimmed}
            ></saj-value-row>`];
		}
		renderChanges(e) {
			let t = e.entities.get(pb);
			if (t === void 0) return [];
			let n = N(t), r = e.lock.modelUnverified ? "changes_model_unverified" : "changes_off";
			return [this.valueRow({
				context: e,
				entity: t,
				icon: "lock",
				label: this.text("changes"),
				tone: n ? "success" : "warning",
				value: j(t) ? this.text("unavailable") : this.text(n ? "changes_allowed" : r)
			})];
		}
	}, customElements.define(ab, mb), z({
		type: ab,
		nameKey: "status_card_name",
		descriptionKey: "status_card_description",
		preview: !0
	});
})), gb, _b = t((() => {
	Ke(), gb = (e) => e ?? w;
})), vb = t((() => {
	_b();
})), yb, bb, xb = t((() => {
	D(), vb(), $(), yb = ({ mode: e, range: t }) => {
		if (e !== "auto") return e;
		let { min: n, max: r, step: i } = t;
		return n === void 0 || r === void 0 || i === void 0 ? "box" : (r - n) / i <= 256 ? "slider" : "box";
	}, bb = class extends Q {
		static {
			this.properties = {
				...Q.properties,
				value: { type: Number },
				min: { type: Number },
				max: { type: Number },
				step: { type: Number },
				unit: { type: String },
				displayValue: { type: String },
				mode: { type: String },
				draft: { state: !0 }
			};
		}
		constructor() {
			super(), this.onInput = (e) => {
				let t = Number.parseFloat(e.target.value);
				this.draft = Number.isFinite(t) ? t : null;
			}, this.onKeyDown = (e) => {
				e.key === "Enter" && this.onFinish(e);
			}, this.onFinish = (e) => {
				let t = e.target, n = this.draft;
				this.draft = null, t.value = String(this.value), n !== null && this.commit(n);
			}, this.value = 0, this.unit = "", this.displayValue = "", this.mode = "auto", this.draft = null;
		}
		render() {
			let e = yb({
				mode: this.mode,
				range: {
					min: this.min,
					max: this.max,
					step: this.step
				}
			}) === "slider";
			return this.renderFrame(x`<input
                    type=${e ? "range" : "number"}
                    min=${gb(this.min)}
                    max=${gb(this.max)}
                    step=${gb(this.step)}
                    aria-label=${this.label}
                    .value=${e ? this.draftOrValue : String(this.value)}
                    ?disabled=${this.inactive}
                    @input=${this.onInput}
                    @pointerup=${e ? this.onFinish : w}
                    @keydown=${this.onKeyDown}
                    @blur=${this.onFinish}
                />${e ? x`<span class="value"
                              >${this.draft === null ? this.displayValue : `${String(this.draft)} ${this.unit}`}</span
                          >` : x`<span class="unit">${this.unit}</span>`}`);
		}
		get draftOrValue() {
			return String(this.draft ?? this.value);
		}
	}, customElements.define("saj-number-control", bb);
})), Sb, Cb = t((() => {
	D(), $(), Sb = class extends Q {
		render() {
			return this.renderFrame(x`<button
                type="button"
                aria-label=${this.label}
                ?disabled=${this.inactive}
                @click=${() => {
				this.commit(null);
			}}
            >
                ${this.text("press")}
            </button>`);
		}
	}, customElements.define("saj-press-control", Sb);
})), wb, Tb = t((() => {
	D(), $(), wb = class extends Q {
		static {
			this.properties = {
				...Q.properties,
				value: { type: String },
				options: { attribute: !1 }
			};
		}
		constructor() {
			super(), this.value = "", this.options = [];
		}
		render() {
			return this.renderFrame(x`<select
                aria-label=${this.label}
                ?disabled=${this.inactive}
                @change=${(e) => {
				let t = e.target, n = t.value;
				t.value = this.value, this.commit(n);
			}}
            >
                ${this.options.map((e) => x`<option
                            value=${e.value}
                            .selected=${e.value === this.value}
                        >
                            ${e.label}
                        </option>`)}
            </select>`);
		}
	}, customElements.define("saj-select-control", wb);
})), Eb, Db = t((() => {
	D(), $(), Eb = class extends Q {
		static {
			this.properties = {
				...Q.properties,
				checked: { type: Boolean }
			};
		}
		static {
			this.styles = [...yy, d`
            button {
                position: relative;
                width: 36px;
                height: 20px;
                padding: 0;
                background: var(--disabled-text-color, #bdbdbd);
                border: none;
                border-radius: 10px;
                cursor: pointer;
            }
            button[aria-checked="true"] {
                background: var(--primary-color, #03a9f4);
            }
            button:disabled {
                opacity: 0.5;
                cursor: default;
            }
            .thumb {
                position: absolute;
                top: 2px;
                left: 2px;
                width: 16px;
                height: 16px;
                background: #fff;
                border-radius: 50%;
                transition: transform 0.15s;
            }
            button[aria-checked="true"] .thumb {
                transform: translateX(16px);
            }
        `];
		}
		constructor() {
			super(), this.checked = !1;
		}
		render() {
			return this.renderFrame(x`<button
                type="button"
                role="switch"
                aria-checked=${String(this.checked)}
                aria-label=${this.label}
                ?disabled=${this.inactive}
                @click=${() => {
				this.commit(!this.checked);
			}}
            >
                <span class="thumb"></span>
            </button>`);
		}
	}, customElements.define("saj-switch", Eb);
})), Ob, kb, Ab = t((() => {
	D(), $(), Ob = 5, kb = class extends Q {
		static {
			this.properties = {
				...Q.properties,
				value: { type: String },
				draft: { state: !0 }
			};
		}
		constructor() {
			super(), this.onChange = (e) => {
				this.draft = e.target.value;
			}, this.onKeyDown = (e) => {
				e.key === "Enter" && this.finish();
			}, this.onBlur = () => {
				this.finish();
			}, this.value = "", this.draft = null;
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this.finish();
		}
		get shownText() {
			return this.value.slice(0, Ob);
		}
		willUpdate(e) {
			this.disabled && this.draft !== null && (this.draft = null), super.willUpdate(e);
		}
		render() {
			return this.renderFrame(x`<input
                type="time"
                aria-label=${this.label}
                .value=${this.draft ?? this.shownText}
                ?disabled=${this.inactive}
                @change=${this.onChange}
                @keydown=${this.onKeyDown}
                @blur=${this.onBlur}
            />`);
		}
		finish() {
			let e = this.draft;
			this.draft = null, e !== null && e !== "" && e !== this.shownText && this.commit(e);
		}
	}, customElements.define("saj-time-control", kb);
})), jb, Mb, Nb, Pb = t((() => {
	D(), J(), P(), xb(), Cb(), Tb(), Db(), Ab(), Nv(), jb = [{ type: "entity" }], Mb = ({ hass: e, entity: t }) => e.formatEntityName(t.state, jb), Nb = ({ context: e, entity: t, labelHidden: n = !1 }) => {
		let { hass: r, lock: i, tracker: a } = e, { attributes: o } = t.state, s = Mb({
			hass: r,
			entity: t
		}), c = i.locked || j(t), l = a.isBusy(t.entityId), u = a.errorOf(t.entityId) ?? "", d = (e) => {
			a.submit({
				entityId: t.entityId,
				request: e
			});
		};
		switch (t.domain) {
			case "number": return x`<saj-number-control
                .hass=${r}
                .label=${s}
                .labelHidden=${n}
                .disabled=${c}
                .busy=${l}
                .error=${u}
                .value=${M(t) ?? 0}
                .min=${o.min}
                .max=${o.max}
                .step=${o.step}
                .unit=${o.unit_of_measurement ?? ""}
                .mode=${o.mode ?? "auto"}
                .displayValue=${r.formatEntityState(t.state)}
                @saj-commit=${(e) => {
				d(Iv(e.detail));
			}}
            ></saj-number-control>`;
			case "select": return x`<saj-select-control
                .hass=${r}
                .label=${s}
                .labelHidden=${n}
                .disabled=${c}
                .busy=${l}
                .error=${u}
                .value=${t.state.state}
                .options=${(o.options ?? []).map((e) => ({
				value: e,
				label: r.formatEntityState(t.state, e)
			}))}
                @saj-commit=${(e) => {
				d(Lv(e.detail));
			}}
            ></saj-select-control>`;
			case "switch": return x`<saj-switch
                .hass=${r}
                .label=${s}
                .labelHidden=${n}
                .disabled=${c}
                .busy=${l}
                .error=${u}
                .checked=${t.state.state === "on"}
                @saj-commit=${(e) => {
				d(zv(e.detail));
			}}
            ></saj-switch>`;
			case "time": return x`<saj-time-control
                .hass=${r}
                .label=${s}
                .labelHidden=${n}
                .disabled=${c}
                .busy=${l}
                .error=${u}
                .value=${t.state.state}
                @saj-commit=${(e) => {
				d(Rv(e.detail));
			}}
            ></saj-time-control>`;
			case "button": return x`<saj-press-control
                .hass=${r}
                .label=${s}
                .labelHidden=${n}
                .disabled=${c}
                .busy=${l}
                .error=${u}
                @saj-commit=${() => {
				d(Bv());
			}}
            ></saj-press-control>`;
			default: return x`<saj-value-row
                .label=${s}
                .value=${r.formatEntityState(t.state)}
                .entityId=${t.entityId}
            ></saj-value-row>`;
		}
	};
})), Fb = /* @__PURE__ */ n({
	CONTROLS_CARD_TAG: () => Ib,
	SECTION_IDS: () => Lb,
	SajControlsCard: () => Wb
}), Ib, Lb, Rb, zb, Bb, Vb, Hb, Ub, Wb, Gb = t((() => {
	D(), B(), P(), Z(), q(), R(), Pb(), Ib = "saj-local-controls-card", Lb = [
		"mode",
		"battery",
		"grid",
		"power_control",
		"ev_charger",
		"device"
	], Rb = {
		mode: [
			"application_mode",
			"time_of_use_idle_mode",
			"time_of_use_grid_discharge"
		],
		battery: [
			"backup_reserve_soc",
			"battery_charge_soc_limit",
			"battery_discharge_soc_limit_on_grid",
			"battery_discharge_soc_limit_off_grid",
			"battery_charge_power_limit",
			"battery_discharge_power_limit",
			"battery_forced_charge_power_limit"
		],
		grid: [
			"export_limit_mode",
			"export_limit_power",
			"export_limit_current",
			"grid_import_power_limit",
			"grid_export_power_limit"
		],
		ev_charger: [
			"ev_enabled",
			"ev_mode",
			"ev_charge_power"
		],
		device: [
			"buzzer",
			"led_mode",
			"synchronise_clock"
		]
	}, zb = [
		{
			id: "battery",
			signHintKey: "sign_battery"
		},
		{
			id: "grid",
			signHintKey: "sign_grid"
		},
		{
			id: "inverter",
			signHintKey: "sign_inverter"
		}
	], Bb = ({ entities: e, keys: t }) => t.flatMap((t) => {
		let n = e.get(t);
		return n === void 0 ? [] : [{
			kind: "entity",
			entity: n
		}];
	}), Vb = (e) => zb.flatMap((t) => {
		let n = e.get(`${t.id}_power_control`), r = e.get(`${t.id}_power_target`);
		return n === void 0 && r === void 0 ? [] : [{
			kind: "power",
			power: t,
			control: n,
			target: r
		}];
	}), Hb = ({ entities: e, sections: t }) => Lb.filter((e) => t.includes(e)).map((t) => ({
		id: t,
		rows: t === "power_control" ? Vb(e) : Bb({
			entities: e,
			keys: Rb[t]
		})
	})).filter((e) => e.rows.length > 0), Ub = (e) => e.kind === "entity" ? [e.entity] : [e.control, e.target].filter((e) => e !== void 0), Wb = class extends X {
		constructor(...e) {
			super(...e), this.hasControls = !0, this.entityKindKey = "entity_kind_configuration";
		}
		static {
			this.styles = [K, d`
            h3 {
                margin: 12px 0 4px;
                font-size: 0.95rem;
                font-weight: 500;
            }
            .power-row {
                padding: 4px 0;
            }
            .power-name {
                font-weight: 500;
            }
            .power-controls {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 8px;
            }
            .sign-hint {
                color: var(--secondary-text-color, #727272);
                font-size: 0.85rem;
            }
        `];
		}
		static getConfigForm() {
			return I((e) => [$v({
				name: "sections",
				options: Lb.map((t) => ({
					value: t,
					label: e(`section_${t}`)
				}))
			})]);
		}
		static getStubConfig(e) {
			return {
				...L(e),
				sections: [...Lb]
			};
		}
		get cardRows() {
			let { hass: e, config: t } = this;
			return e === void 0 || t?.device === void 0 ? 1 : Hb({
				entities: A({
					hass: e,
					deviceId: t.device
				}),
				sections: this.sections
			}).reduce((e, t) => e + 1 + t.rows.length, 1);
		}
		shownEntities(e) {
			return Hb({
				entities: e,
				sections: this.sections
			}).flatMap((e) => e.rows.flatMap(Ub));
		}
		renderBody(e) {
			let t = Hb({
				entities: e.entities,
				sections: this.sections
			});
			return this.dimmedBody({
				context: e,
				content: x`${this.renderLockedBanner(e)}${t.map((t) => this.renderSection({
					context: e,
					section: t
				}))}`
			});
		}
		get sections() {
			return this.config?.sections ?? Lb;
		}
		renderSection({ context: e, section: t }) {
			return x`<h3>${this.text(`section_${t.id}`)}</h3>
            ${t.rows.map((t) => this.renderRow({
				context: e,
				row: t
			}))}`;
		}
		renderRow({ context: e, row: t }) {
			if (t.kind === "entity") return Nb({
				context: e,
				entity: t.entity
			});
			let n = (t) => t === void 0 ? w : Nb({
				context: e,
				entity: t,
				labelHidden: !0
			});
			return x`<div class="power-row">
            <div class="power-name">${this.text(t.power.id)}</div>
            <div class="power-controls">
                ${n(t.control)}${n(t.target)}
            </div>
            ${t.target === void 0 ? w : x`<div class="sign-hint">
                          ${this.text(t.power.signHintKey)}
                      </div>`}
        </div>`;
		}
	}, customElements.define(Ib, Wb), z({
		type: Ib,
		nameKey: "controls_card_name",
		descriptionKey: "controls_card_description",
		preview: !0
	});
})), Kb, qb, Jb, Yb, Xb, Zb, Qb, $b, ex, tx, nx, rx = t((() => {
	Kb = Date.UTC(2024, 0, 1), qb = 864e5, Jb = {
		monday: 0,
		tuesday: 1,
		wednesday: 2,
		thursday: 3,
		friday: 4,
		saturday: 5,
		sunday: 6
	}, Yb = () => Array.from({ length: 7 }, (e, t) => t), Xb = (e) => Yb().filter((t) => (e >> t) % 2 == 1), Zb = (e) => {
		let t = 0;
		for (let n of new Set(e)) t += 2 ** n;
		return t;
	}, Qb = ({ value: e, day: t }) => {
		let n = new Set(Xb(e));
		return n.has(t) ? n.delete(t) : n.add(t), Zb(n);
	}, $b = (e) => {
		let t = new Intl.Locale(e), n = t.getWeekInfo?.() ?? t.weekInfo;
		return n === void 0 ? 0 : n.firstDay - 1;
	}, ex = ({ language: e, locale: t }) => Jb[t.first_weekday] ?? $b(e), tx = (e) => {
		let t = ex(e);
		return Yb().map((e) => (t + e) % 7);
	}, nx = ({ day: e, language: t, width: n }) => new Intl.DateTimeFormat(t, {
		weekday: n,
		timeZone: "UTC"
	}).format(Kb + e * qb);
})), ix, ax, ox, sx, cx, lx, ux, dx, fx, px, mx, hx, gx, _x, vx, yx, bx, xx, Sx, Cx, wx, Tx, Ex, Dx = t((() => {
	P(), rx(), ix = 1440, ax = ["time_of_use", "time_of_use_bms"], ox = "application_mode", sx = 60, cx = 2, lx = [
		"charge",
		"discharge",
		"ev_charger"
	], ux = {
		charge: "charge",
		discharge: "discharge",
		ev_charger: "ev"
	}, dx = [
		"start",
		"end",
		"days",
		"power"
	], fx = [...dx, "enabled"], px = [
		...dx,
		"mode",
		"grid_charging",
		"battery_discharge"
	], mx = [
		"#307ce8",
		"#f42828",
		"#1a9224",
		"#b76c20",
		"#b153e1",
		"#198c8c",
		"#f21182"
	], hx = (e) => {
		let t = (e - 1) % mx.length;
		return mx.slice(t, t + 1).join("");
	}, gx = (e) => e === "ev_charger" ? px : fx, _x = () => Array.from({ length: 7 }, (e, t) => t + 1), vx = ({ kind: e, number: t }) => `${ux[e]}_slot_${String(t)}`, yx = ({ entities: e, kind: t, number: n }) => {
		let r = vx({
			kind: t,
			number: n
		}), i = gx(t).map((t) => e.get(`${r}_${t}`)), a = i.filter((e) => e !== void 0);
		if (a.length === 0) return {
			slot: null,
			partial: !1
		};
		let o = (t) => e.get(`${r}_${t}`) ?? null, s = o("start"), c = o("end"), l = o("days"), u = o("power");
		return a.length !== i.length || !s || !c || !l || !u ? {
			slot: null,
			partial: !0
		} : {
			slot: {
				kind: t,
				number: n,
				stem: r,
				start: s,
				end: c,
				days: l,
				power: u,
				enabled: o("enabled"),
				mode: o("mode"),
				gridCharging: o("grid_charging"),
				batteryDischarge: o("battery_discharge")
			},
			partial: !1
		};
	}, bx = ({ entities: e, kinds: t }) => {
		let n = [], r = 0;
		for (let i of lx.filter((e) => t.includes(e))) for (let t of _x()) {
			let a = yx({
				entities: e,
				kind: i,
				number: t
			});
			a.slot !== null && n.push(a.slot), a.partial && (r += 1);
		}
		return {
			slots: n,
			leftOut: r
		};
	}, xx = (e) => e.enabled === null || e.enabled.state.state === "on", Sx = (e) => {
		let [t, n] = e.state.state.split(":").map(Number);
		return t === void 0 || n === void 0 || !Number.isFinite(t) || !Number.isFinite(n) ? null : t * sx + n;
	}, Cx = (e) => {
		let t = [];
		for (let n of e) {
			let e = Sx(n.start), r = Sx(n.end), i = M(n.days);
			if (e === null || r === null || i === null) continue;
			let a = !xx(n), o = (e) => {
				t.push({
					...e,
					slot: n,
					disabled: a
				});
			};
			for (let t = 0; t < 7; t += 1) if ((i >> t) % 2 == 1 && e !== r) {
				if (r > e) {
					o({
						day: t,
						startMinute: e,
						endMinute: r,
						continuation: !1
					});
					continue;
				}
				o({
					day: t,
					startMinute: e,
					endMinute: ix,
					continuation: !1
				}), o({
					day: (t + 1) % 7,
					startMinute: 0,
					endMinute: r,
					continuation: !0
				});
			}
		}
		return t;
	}, wx = ({ day: e, bars: t }) => {
		let n = [...new Set(t.flatMap((e) => [e.startMinute, e.endMinute]))].sort((e, t) => e - t), r = [];
		for (let [i, a] of n.entries()) {
			let o = n[i + 1];
			if (o === void 0) break;
			let s = t.filter((e) => e.startMinute <= a && e.endMinute >= o).map((e) => e.slot).sort((e, t) => e.number - t.number);
			s.length >= cx && r.push({
				day: e,
				startMinute: a,
				endMinute: o,
				slots: s
			});
		}
		return r;
	}, Tx = (e) => Array.from({ length: 7 }, (e, t) => t).flatMap((t) => wx({
		day: t,
		bars: e.filter((e) => e.day === t && !e.disabled)
	})), Ex = ({ entities: e, slots: t }) => {
		let n = e.get(ox);
		return t.some((e) => e.kind !== "ev_charger") && n !== void 0 && !ax.includes(n.state.state);
	};
})), Ox, kx = t((() => {
	D(), J(), rx(), $(), Ox = class extends Q {
		static {
			this.properties = {
				...Q.properties,
				value: { type: Number },
				draft: { state: !0 }
			};
		}
		static {
			this.styles = [...yy, d`
            :host {
                display: block;
            }
            .input {
                flex: 1;
                min-width: 0;
            }
            .days {
                display: flex;
                flex: 1;
                min-width: 0;
                container-type: inline-size;
                gap: var(--feature-button-spacing, 4px);
            }
            button {
                flex: 1 1 0;
                min-width: 0;
                height: var(--feature-height, 36px);
                padding: 0 2px;
                overflow: hidden;
                background: var(--secondary-background-color, #e5e5e5);
                border: none;
                border-radius: var(--feature-border-radius, 8px);
                cursor: pointer;
            }
            button[aria-pressed="true"] {
                background: var(--primary-color, #03a9f4);
                color: var(--text-primary-color, #fff);
            }
            .narrow {
                display: none;
            }
            @container (max-width: 280px) {
                .short {
                    display: none;
                }
                .narrow {
                    display: inline;
                }
            }
            button:disabled {
                opacity: 0.5;
                cursor: default;
            }
        `];
		}
		constructor() {
			super(), this.delayedCommit = new Wv({
				delayMilliseconds: Pv,
				commit: (e) => {
					this.draft = null, this.commit(e);
				}
			}), this.onFocusOut = (e) => {
				e.currentTarget.contains(e.relatedTarget) || this.delayedCommit.flush();
			}, this.value = 0, this.draft = null;
		}
		disconnectedCallback() {
			super.disconnectedCallback(), this.delayedCommit.flush();
		}
		render() {
			let { hass: e } = this;
			if (e === void 0) return x``;
			let { language: t } = e, n = new Set(Xb(this.draft ?? this.value)), r = tx(e);
			return this.renderFrame(x`<div
                class="days"
                role="group"
                aria-label=${this.label}
                @focusout=${this.onFocusOut}
            >
                ${r.map((e) => x`<button
                            type="button"
                            aria-pressed=${String(n.has(e))}
                            aria-label=${nx({
				day: e,
				language: t,
				width: "long"
			})}
                            ?disabled=${this.inactive}
                            @click=${() => {
				this.press(e);
			}}
                        >
                            <span class="short"
                                >${nx({
				day: e,
				language: t,
				width: "short"
			})}</span
                            ><span class="narrow"
                                >${nx({
				day: e,
				language: t,
				width: "narrow"
			})}</span
                            >
                        </button>`)}
            </div>`);
		}
		press(e) {
			this.draft = Qb({
				value: this.draft ?? this.value,
				day: e
			}), this.delayedCommit.push(this.draft);
		}
	}, customElements.define("saj-weekday-buttons", Ox);
})), Ax, jx, Mx, Nx, Px, Fx, Ix, Lx, Rx = t((() => {
	D(), it(), J(), P(), Dx(), q(), rx(), H(), kx(), Pb(), Z(), R(), Ax = 4, jx = !0, Mx = 4, Nx = "-45deg", Px = (e) => e / ix * 100, Fx = (e) => [...e.filter((e) => e.disabled), ...e.filter((e) => !e.disabled)], Ix = (e) => `repeating-linear-gradient(${Nx}, ${e.map((e, t) => `${e} ${String(t * Mx)}px ${String((t + 1) * Mx)}px`).join(", ")})`, Lx = class extends X {
		static {
			this.properties = {
				...X.properties,
				expanded: { state: !0 }
			};
		}
		static {
			this.styles = [K, d`
            .timeline {
                display: flex;
                flex-direction: column;
                gap: 4px;
                margin-bottom: 12px;
            }
            .day {
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .day-name {
                width: 36px;
                color: var(--secondary-text-color, #727272);
                font-size: 0.8rem;
            }
            .track {
                position: relative;
                flex: 1;
                height: 16px;
                background: var(--divider-color, #e0e0e0);
                border-radius: 4px;
            }
            .bar {
                position: absolute;
                top: 0;
                height: 100%;
                min-width: 4px;
                padding: 0;
                background: var(--bar-colour);
                border: none;
                border-radius: 4px;
                cursor: pointer;
            }
            .bar.disabled {
                box-sizing: border-box;
                background: none;
                border: 2px solid var(--bar-colour);
            }
            .overlap {
                position: absolute;
                top: 0;
                height: 100%;
                border-radius: 4px;
                cursor: pointer;
            }
            .colour-mark {
                flex: none;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: var(--mark-colour);
            }
            h3 {
                margin: 12px 0 4px;
                font-size: 0.95rem;
                font-weight: 500;
            }
            .slot-header {
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .summary {
                display: flex;
                flex: 1;
                align-items: center;
                gap: 8px;
                padding: 6px 0;
                background: none;
                border: none;
                cursor: pointer;
                text-align: start;
            }
            .summary .slot-name {
                font-weight: 500;
            }
            .summary .slot-detail {
                color: var(--secondary-text-color, #727272);
            }
            .summary[aria-expanded="true"] saj-icon {
                transform: rotate(180deg);
            }
            .editor {
                padding: 4px 0 8px 32px;
            }
            .left-out {
                margin-top: 8px;
                color: var(--secondary-text-color, #727272);
                font-size: 0.85rem;
            }
        `];
		}
		static getConfigForm() {
			return I(() => [F({
				name: "show_timeline",
				fallback: jx
			})]);
		}
		static getStubConfig(e) {
			return L(e);
		}
		constructor() {
			super(), this.hasControls = !0, this.entityKindKey = "entity_kind_schedule", this.expanded = /* @__PURE__ */ new Set();
		}
		get cardRows() {
			let { hass: e, config: t } = this;
			if (e === void 0 || t?.device === void 0) return 1;
			let { slots: n } = this.scheduleFor(A({
				hass: e,
				deviceId: t.device
			}));
			return 1 + n.length + (this.showTimeline ? Ax : 0);
		}
		shownEntities(e) {
			return this.scheduleFor(e).slots.flatMap((e) => this.slotEntities(e));
		}
		emptyMessage(e) {
			let { leftOut: t } = this.scheduleFor(e.entities);
			return t === 0 ? "" : this.text("slots_left_out", { count: t });
		}
		renderBody(e) {
			let { slots: t, leftOut: n } = this.scheduleFor(e.entities);
			return this.dimmedBody({
				context: e,
				content: x`<h3>${this.text(`option_kind_${this.kind}`)}</h3>
                ${this.renderLockedBanner(e)}${this.renderNotice(e, t)}${this.showTimeline ? this.renderTimeline(e, t) : w}${t.map((t) => this.renderSlot({
					context: e,
					slot: t
				}))}${n === 0 ? w : x`<div class="left-out">
                              ${this.text("slots_left_out", { count: n })}
                          </div>`}`
			});
		}
		scheduleFor(e) {
			return this.scheduled?.entities !== e && (this.scheduled = {
				entities: e,
				schedule: bx({
					entities: e,
					kinds: [this.kind]
				})
			}), this.scheduled.schedule;
		}
		get showTimeline() {
			return this.config?.show_timeline ?? jx;
		}
		slotEntities(e) {
			return [
				e.start,
				e.end,
				e.days,
				e.power,
				e.enabled,
				e.mode,
				e.gridCharging,
				e.batteryDischarge
			].filter((e) => e !== null);
		}
		renderNotice(e, t) {
			let n = e.entities.get(ox);
			return n === void 0 || !Ex({
				entities: e.entities,
				slots: t
			}) ? w : x`<saj-notice
            tone="warning"
            .message=${this.text("time_of_use_notice")}
            >${Nb({
				context: e,
				entity: n,
				labelHidden: !0
			})}</saj-notice
        >`;
		}
		renderTimeline(e, t) {
			let n = Cx(t), r = Tx(n), { language: i } = e.hass;
			return x`<div
            class="timeline"
            role="group"
            aria-label=${this.text("week_timeline")}
        >
            ${tx(e.hass).map((e) => x`<div class="day">
                        <span class="day-name"
                            >${nx({
				day: e,
				language: i,
				width: "short"
			})}</span
                        >
                        <div class="track">
                            ${Fx(n.filter((t) => t.day === e)).map((e) => this.renderBar(e))}${r.filter((t) => t.day === e).map((e) => this.renderOverlap(e))}
                        </div>
                    </div>`)}
        </div>`;
		}
		renderBar(e) {
			let { slot: t } = e;
			return x`<button
            type="button"
            class=${e.disabled ? "bar disabled" : "bar"}
            style=${O({
				left: `${String(Px(e.startMinute))}%`,
				width: `${String(Px(e.endMinute - e.startMinute))}%`,
				"--bar-colour": hx(t.number)
			})}
            aria-label=${this.slotName(t)}
            @click=${() => {
				this.expand([t.stem]);
			}}
        ></button>`;
		}
		renderOverlap(e) {
			return x`<div
            class="overlap"
            aria-hidden="true"
            style=${O({
				left: `${String(Px(e.startMinute))}%`,
				width: `${String(Px(e.endMinute - e.startMinute))}%`,
				background: Ix(e.slots.map((e) => hx(e.number)))
			})}
            @click=${() => {
				this.expand(e.slots.slice(0, 1).map(({ stem: e }) => e));
			}}
        ></div>`;
		}
		slotName(e) {
			return `${this.text(`option_kind_${e.kind}`)} ${this.text("slot_number", { number: e.number })}`;
		}
		renderSlot({ context: e, slot: t }) {
			let { hass: n } = e, r = this.expanded.has(t.stem), i = M(t.days) ?? 0, a = new Set(Xb(i)), o = tx(n).filter((e) => a.has(e)).map((e) => nx({
				day: e,
				language: n.language,
				width: "short"
			})).join(" ");
			return x`<div class="slot">
            <div class="slot-header">
                <button
                    type="button"
                    class="summary"
                    aria-expanded=${String(r)}
                    @click=${() => {
				this.toggle(t.stem);
			}}
                >
                    <saj-icon name="expand"></saj-icon>
                    <span
                        class="colour-mark"
                        aria-hidden="true"
                        style=${O({ "--mark-colour": hx(t.number) })}
                    ></span>
                    <span class="slot-name"
                        >${this.text("slot_number", { number: t.number })}</span
                    >
                    <span class="slot-detail"
                        >${n.formatEntityState(t.start.state)} -
                        ${n.formatEntityState(t.end.state)}</span
                    >
                    <span class="slot-detail">${o}</span>
                    <span class="slot-detail"
                        >${n.formatEntityState(t.power.state)}</span
                    >
                </button>
                ${t.enabled === null ? w : Nb({
				context: e,
				entity: t.enabled,
				labelHidden: !0
			})}
            </div>
            ${r ? this.renderEditor({
				context: e,
				slot: t
			}) : w}
        </div>`;
		}
		renderEditor({ context: e, slot: t }) {
			let { hass: n, lock: r } = e, i = (t) => t === null ? w : Nb({
				context: e,
				entity: t
			}), { days: a } = t;
			return x`<div class="editor">
            ${i(t.start)}${i(t.end)}${i(t.power)}
            <saj-weekday-buttons
                .hass=${n}
                .label=${this.text("weekdays")}
                .value=${M(a) ?? 0}
                .disabled=${r.locked || j(a)}
                .busy=${this.tracker.isBusy(a.entityId)}
                .error=${this.tracker.errorOf(a.entityId) ?? ""}
                @saj-commit=${(e) => {
				this.tracker.submit({
					entityId: a.entityId,
					request: Iv(e.detail)
				});
			}}
            ></saj-weekday-buttons>
            ${i(t.mode)}${i(t.gridCharging)}${i(t.batteryDischarge)}
        </div>`;
		}
		toggle(e) {
			let t = new Set(this.expanded);
			t.delete(e) || t.add(e), this.expanded = t;
		}
		expand(e) {
			this.expanded = /* @__PURE__ */ new Set([...this.expanded, ...e]);
		}
	};
})), zx = /* @__PURE__ */ n({
	CHARGE_SCHEDULE_CARD_TAG: () => Bx,
	SajChargeScheduleCard: () => Vx
}), Bx, Vx, Hx = t((() => {
	B(), Rx(), Bx = "saj-local-charge-schedule-card", Vx = class extends Lx {
		constructor(...e) {
			super(...e), this.kind = "charge";
		}
	}, customElements.define(Bx, Vx), z({
		type: Bx,
		nameKey: "charge_schedule_card_name",
		descriptionKey: "charge_schedule_card_description",
		preview: !0
	});
})), Ux = /* @__PURE__ */ n({
	DISCHARGE_SCHEDULE_CARD_TAG: () => Wx,
	SajDischargeScheduleCard: () => Gx
}), Wx, Gx, Kx = t((() => {
	B(), Rx(), Wx = "saj-local-discharge-schedule-card", Gx = class extends Lx {
		constructor(...e) {
			super(...e), this.kind = "discharge";
		}
	}, customElements.define(Wx, Gx), z({
		type: Wx,
		nameKey: "discharge_schedule_card_name",
		descriptionKey: "discharge_schedule_card_description",
		preview: !0
	});
})), qx = /* @__PURE__ */ n({
	EV_CHARGER_SCHEDULE_CARD_TAG: () => Jx,
	SajEvChargerScheduleCard: () => Yx
}), Jx, Yx, Xx = t((() => {
	B(), Rx(), Jx = "saj-local-ev-charger-schedule-card", Yx = class extends Lx {
		constructor(...e) {
			super(...e), this.kind = "ev_charger";
		}
	}, customElements.define(Jx, Yx), z({
		type: Jx,
		nameKey: "ev_charger_schedule_card_name",
		descriptionKey: "ev_charger_schedule_card_description",
		preview: !0
	});
})), Zx = /* @__PURE__ */ n({
	SajWeekdaysFeature: () => nS,
	WEEKDAYS_FEATURE_TAG: () => Qx,
	supportsWeekdays: () => tS
}), Qx, $x, eS, tS, nS, rS = t((() => {
	D(), B(), J(), P(), $_(), kx(), Pb(), Qx = "saj-local-weekdays-feature", $x = "number.", eS = "_days", tS = ({ hass: e, context: t }) => {
		let n = t.entity_id ?? "";
		return n.startsWith($x) && (p_({
			hass: e,
			entityId: n
		})?.key.endsWith(eS) ?? !1);
	}, nS = class extends W {
		constructor(...e) {
			super(...e), this.tracker = new Uv(this, () => this.hass);
		}
		static {
			this.properties = {
				...W.properties,
				context: { attribute: !1 },
				config: { attribute: !1 }
			};
		}
		static getStubConfig() {
			return { type: `custom:${Qx}` };
		}
		setConfig(e) {
			this.config = e;
		}
		watchedDeviceId() {
			let { hass: e, context: t } = this, n = t?.entity_id;
			return e === void 0 || n === void 0 ? void 0 : p_({
				hass: e,
				entityId: n
			})?.deviceId;
		}
		render() {
			let { hass: e, context: t } = this, n = t?.entity_id;
			if (e === void 0 || n === void 0) return x``;
			let r = p_({
				hass: e,
				entityId: n
			});
			if (r === null) return x``;
			let i = A({
				hass: e,
				deviceId: r.deviceId
			}), a = i.get(r.key);
			if (a === void 0) return x``;
			let o = Fv(i);
			return x`<div
            @click=${(e) => {
				e.stopPropagation();
			}}
        >
            <saj-weekday-buttons
                .hass=${e}
                .label=${Mb({
				hass: e,
				entity: a
			})}
                .labelHidden=${!0}
                .value=${M(a) ?? 0}
                .disabled=${o.locked || j(a)}
                .lockReason=${this.lockReasonText(o)}
                .busy=${this.tracker.isBusy(n)}
                .error=${this.tracker.errorOf(n) ?? ""}
                @saj-commit=${(e) => {
				this.tracker.submit({
					entityId: n,
					request: Iv(e.detail)
				});
			}}
            ></saj-weekday-buttons>
        </div>`;
		}
		lockReasonText(e) {
			return e.locked ? this.text(e.modelUnverified ? "locked_model_unverified" : "locked_message") : "";
		}
	}, customElements.define(Qx, nS), __({
		type: Qx,
		nameKey: "weekdays_feature_name",
		isSupported: (e, t) => tS({
			hass: e,
			context: t
		}),
		configurable: !1
	});
}));
//#endregion
//#region src/index.ts
i().then(() => Promise.all([
	Promise.resolve().then(() => (ov(), tv)),
	Promise.resolve().then(() => (_y(), ey)),
	Promise.resolve().then(() => (Dy(), by)),
	Promise.resolve().then(() => (rb(), Oy)),
	Promise.resolve().then(() => (hb(), ib)),
	Promise.resolve().then(() => (Gb(), Fb)),
	Promise.resolve().then(() => (Hx(), zx)),
	Promise.resolve().then(() => (Kx(), Ux)),
	Promise.resolve().then(() => (Xx(), qx)),
	Promise.resolve().then(() => (rS(), Zx))
]));
//#endregion
