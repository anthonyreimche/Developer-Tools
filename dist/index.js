//#region src/rt.ts
var e = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t?.[n] === void 0 ? e : String(t[n])), t, n;
function r(e) {
	n = e, t = e.react;
}
//#endregion
//#region src/styles.ts
var i = "sldt-", a = (e) => `${e * .25}rem`, o = (e, t) => `color-mix(in oklab, ${e} ${t}%, transparent)`;
function s(e) {
	return {
		absolute: "position: absolute",
		relative: "position: relative",
		"@container": "container-type: inline-size",
		block: "display: block",
		flex: "display: flex",
		grid: "display: grid",
		"grid-cols-[auto_1fr]": "grid-template-columns: auto 1fr",
		"flex-1": "flex: 1",
		grow: "flex-grow: 1",
		"basis-40": `flex-basis: ${a(40)}`,
		"flex-col": "flex-direction: column",
		"flex-wrap": "flex-wrap: wrap",
		"shrink-0": "flex-shrink: 0",
		"items-baseline": "align-items: baseline",
		"items-center": "align-items: center",
		"justify-between": "justify-content: space-between",
		"justify-center": "justify-content: center",
		"justify-end": "justify-content: flex-end",
		"gap-1": `gap: ${a(1)}`,
		"gap-1.5": `gap: ${a(1.5)}`,
		"gap-2": `gap: ${a(2)}`,
		"gap-4": `gap: ${a(4)}`,
		"gap-x-2": `column-gap: ${a(2)}`,
		"gap-x-2.5": `column-gap: ${a(2.5)}`,
		"gap-x-3": `column-gap: ${a(3)}`,
		"gap-y-0.5": `row-gap: ${a(.5)}`,
		"w-3": `width: ${a(3)}`,
		"w-36": `width: ${a(36)}`,
		"w-56": `width: ${a(56)}`,
		"w-1/2": "width: 50%",
		"w-full": "width: 100%",
		"min-w-0": "min-width: 0",
		"h-40": `height: ${a(40)}`,
		"h-[38px]": "height: 38px",
		"h-[420px]": "height: 420px",
		"h-full": "height: 100%",
		"h-screen": "height: 100vh",
		"min-h-0": "min-height: 0",
		"max-h-32": `max-height: ${a(32)}`,
		"max-h-64": `max-height: ${a(64)}`,
		"m-auto": "margin: auto",
		"my-1": `margin-block: ${a(1)}`,
		"mb-1": `margin-bottom: ${a(1)}`,
		"ml-1": `margin-left: ${a(1)}`,
		"ml-1.5": `margin-left: ${a(1.5)}`,
		"ml-2": `margin-left: ${a(2)}`,
		"ml-auto": "margin-left: auto",
		"mr-auto": "margin-right: auto",
		"mt-0.5": `margin-top: ${a(.5)}`,
		"mt-1": `margin-top: ${a(1)}`,
		"mt-1.5": `margin-top: ${a(1.5)}`,
		"p-1.5": `padding: ${a(1.5)}`,
		"p-2": `padding: ${a(2)}`,
		"p-3": `padding: ${a(3)}`,
		"px-1": `padding-inline: ${a(1)}`,
		"px-1.5": `padding-inline: ${a(1.5)}`,
		"px-2": `padding-inline: ${a(2)}`,
		"px-3": `padding-inline: ${a(3)}`,
		"px-6": `padding-inline: ${a(6)}`,
		"py-1": `padding-block: ${a(1)}`,
		"py-1.5": `padding-block: ${a(1.5)}`,
		"py-2": `padding-block: ${a(2)}`,
		"py-4": `padding-block: ${a(4)}`,
		"pl-3": `padding-left: ${a(3)}`,
		"pr-2": `padding-right: ${a(2)}`,
		"overflow-auto": "overflow: auto",
		"overflow-hidden": "overflow: hidden",
		"overflow-y-auto": "overflow-y: auto",
		truncate: "overflow: hidden; text-overflow: ellipsis; white-space: nowrap",
		"whitespace-nowrap": "white-space: nowrap",
		"whitespace-pre-wrap": "white-space: pre-wrap",
		"break-all": "word-break: break-all",
		"break-words": "overflow-wrap: break-word",
		"wrap-anywhere": "overflow-wrap: anywhere",
		"align-top": "vertical-align: top",
		"text-center": "text-align: center",
		"text-left": "text-align: left",
		"text-right": "text-align: right",
		"cursor-pointer": "cursor: pointer",
		"outline-none": "outline-style: none",
		rounded: "border-radius: 0.25rem",
		"rounded-full": "border-radius: 9999px",
		border: "border-style: solid; border-width: 1px",
		"border-b": "border-bottom-style: solid; border-bottom-width: 1px",
		"border-r": "border-right-style: solid; border-right-width: 1px",
		"border-r-0": "border-right-width: 0",
		"border-t": "border-top-style: solid; border-top-width: 1px",
		"border-border": `border-color: ${e.border}`,
		"border-border-subtle": `border-color: ${e.borderSubtle}`,
		"border-border-subtle/50": `border-color: ${o(e.borderSubtle, 50)}`,
		"bg-surface-1": `background-color: ${e.surface1}`,
		"bg-surface-2": `background-color: ${e.surface2}`,
		"bg-surface-3": `background-color: ${e.surface3}`,
		"bg-label-red/5": `background-color: ${o(e.labelRed, 5)}`,
		"bg-label-yellow/5": `background-color: ${o(e.labelYellow, 5)}`,
		"font-code": `font-family: ${e.fontCode}`,
		"font-normal": "font-weight: 400",
		"font-medium": "font-weight: 500",
		"text-[11px]": `font-size: ${e.textSm}`,
		"text-[12px]": "font-size: 12px",
		"tracking-widest": `letter-spacing: ${e.headingTracking}`,
		uppercase: `text-transform: ${e.headingCase}`,
		"text-text-primary": `color: ${e.textPrimary}`,
		"text-text-secondary": `color: ${e.textSecondary}`,
		"text-text-muted": `color: ${e.textMuted}`,
		"text-accent": `color: ${e.accent}`,
		"text-label-blue": `color: ${e.labelBlue}`,
		"text-label-yellow": `color: ${e.labelYellow}`,
		"text-label-red": `color: ${e.labelRed}`,
		"text-label-green": `color: ${e.labelGreen}`,
		"opacity-0": "opacity: 0",
		"opacity-100": "opacity: 1",
		group: "",
		"space-y-px": ""
	};
}
var c = [
	"group-hover:opacity-100",
	"hover:bg-surface-2",
	"focus:bg-surface-3",
	"@max-lg:flex-col",
	"@max-lg:w-full",
	"@max-lg:max-h-32",
	"@max-lg:border-r-0",
	"@max-lg:border-b"
], l = (e) => i + e.replace(/[^a-zA-Z0-9-]/g, "_");
function u(e) {
	return e.split(" ").map((e) => l(e)).join(" ");
}
function d(...e) {
	return e.filter(Boolean).join(" ");
}
function f(e, t) {
	let n = `.${l(e)}`;
	return e.startsWith("group-hover:") ? `@media (hover: hover) { :where(.${l("group")}:hover ${n}) { ${t}; } }` : e.startsWith("focus:") ? `:where(${n}:focus) { ${t}; }` : e.startsWith("@max-lg:") ? `@container (width < 32rem) { :where(${n}) { ${t}; } }` : `@media (hover: hover) { :where(${n}:hover) { ${t}; } }`;
}
function p(e) {
	let t = s(e), n = Object.entries(t).filter(([, e]) => e !== "").map(([e, t]) => `:where(.${l(e)}) { ${t}; }`), r = c.map((e) => f(e, t[e.slice(e.indexOf(":") + 1)])), i = (e) => `.${l(e)}`;
	return [
		...n,
		`:where(${i("space-y-px")} > :not(:last-child)) { margin-block-end: 1px; }`,
		...r,
		""
	].join("\n");
}
//#endregion
//#region src/dev/phases.ts
var m = [
	"geometry",
	"decode",
	"noise-reduction",
	"scene-linear",
	"tone-map",
	"display-adjust",
	"effects",
	"output-encode"
], h = [...m, "other"], g = {
	geometry: "Geometry",
	decode: "Decode",
	"noise-reduction": "Noise reduction",
	"scene-linear": "Scene-linear",
	"tone-map": "Tone map",
	"display-adjust": "Display adjust",
	effects: "Effects",
	"output-encode": "Output encode",
	other: "Other"
}, _ = new Set(m);
function v(e) {
	return _.has(e);
}
function y(e) {
	return v(e) ? e : "other";
}
function b(e) {
	return h.indexOf(e);
}
//#endregion
//#region src/dev/status.ts
var ee = {
	crashed: "Crashed",
	quarantined: "Quarantined",
	"left-out": "Left out",
	overflowed: "Overflowed",
	"not-built": "Not built",
	running: "Running",
	registered: "Registered"
}, te = {
	crashed: "failure",
	quarantined: "failure",
	"left-out": "problem",
	overflowed: "problem",
	"not-built": "dim",
	running: "running",
	registered: "neutral"
}, ne = /@\d+$/;
function x(e) {
	return e.replace(ne, "");
}
function re(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	e?.programStages.forEach((e, t) => {
		let n = x(e);
		r.has(n) || r.set(n, t), n !== e && i.set(n, (i.get(n) ?? 0) + 1);
	});
	let a = /* @__PURE__ */ new Map();
	for (let [e, n] of Object.entries(t)) {
		let t = x(e);
		a.get(t)?.crashed || a.set(t, n);
	}
	let o = /* @__PURE__ */ new Set();
	for (let e of n) if (!a.has(e.id)) for (let t of e.produces ?? []) o.add(t.name);
	let s = /* @__PURE__ */ new Map();
	for (let t of e?.dormant ?? []) {
		let e = x(t);
		e !== t && s.set(e, (s.get(e) ?? 0) + 1);
	}
	return {
		live: e,
		program: r,
		copies: i,
		dormant: new Set(e?.dormant),
		dormantCopies: s,
		overflowed: new Set(e?.overflowed.map(x)),
		failures: a,
		produced: o
	};
}
function ie(e) {
	return e.split("\n").find((e) => e.trim() !== "") ?? e;
}
function S(e, t, n = 0, r = 0, i = null) {
	return {
		status: e,
		tone: te[e],
		label: ee[e],
		reason: t,
		copies: n,
		dormantCopies: r,
		failure: i
	};
}
var ae = (e) => e === 0 ? "none" : e === 1 ? "one" : "many", C = {
	crashed: "Lost the GPU: {log}",
	quarantined: "Taken out after a failure: {log}",
	noLiveView: "No live view: open Develop, or pop out Dev, to see what runs.",
	leftOut: "Left out: no stage the renderer can build produces {values}.",
	overflowed: "Didn't fit in the last frame's limits.",
	notBuilt: "Not built this session: no frame has needed it since the renderer started.",
	notInProgram: "Not in the live program.",
	running: {
		none: {
			none: "In the live program.",
			one: "In the live program, 1 mask copy not built.",
			many: "In the live program, {idle} mask copies not built."
		},
		one: {
			none: "In the live program, with 1 mask copy.",
			one: "In the live program, with 1 mask copy; 1 mask copy not built.",
			many: "In the live program, with 1 mask copy; {idle} mask copies not built."
		},
		many: {
			none: "In the live program, with {copies} mask copies.",
			one: "In the live program, with {copies} mask copies; 1 mask copy not built.",
			many: "In the live program, with {copies} mask copies; {idle} mask copies not built."
		}
	}
};
function oe(t, n, r = e) {
	let i = n.failures.get(t.id);
	if (i?.crashed) return S("crashed", r(C.crashed, { log: ie(i.log) }), 0, 0, i);
	if (i) return S("quarantined", r(C.quarantined, { log: ie(i.log) }), 0, 0, i);
	if (!n.live) return S("registered", r(C.noLiveView));
	let a = n.program.has(t.id), o = (t.consumes ?? []).filter((e) => !n.produced.has(e));
	if (!a && o.length > 0) return S("left-out", r(C.leftOut, { values: o.map((e) => `isv_${e}`).join(", ") }));
	if (n.overflowed.has(t.id)) return S("overflowed", r(C.overflowed));
	if (n.dormant.has(t.id)) return S("not-built", r(C.notBuilt));
	if (a) {
		let e = n.copies.get(t.id) ?? 0, i = n.dormantCopies.get(t.id) ?? 0;
		return S("running", r(C.running[ae(e)][ae(i)], {
			copies: e,
			idle: i
		}), e, i);
	}
	return S("registered", r(C.notInProgram));
}
function se(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView) && !(e instanceof BigInt64Array) && !(e instanceof BigUint64Array);
}
function ce(e) {
	return Array.isArray(e) ? e : se(e) ? Array.from(e) : null;
}
function le(e, t) {
	if (!Array.isArray(e)) return e === t;
	let n = ce(t);
	return n !== null && e.length === n.length && e.every((e, t) => e === n[t]);
}
function ue(e, t) {
	let n = e.dormantWhen;
	if (!n || !t) return !1;
	let r = Object.keys(n);
	return r.length !== 0 && r.every((r) => {
		let i = r in t ? t[r] : t[`${e.id}.${r}`];
		return i !== void 0 && le(n[r], i);
	});
}
function de(e) {
	return e ? e.failure ? {
		kind: "failed",
		tone: "failure",
		label: "Failed to start",
		message: e.failure.message
	} : e.devError ? {
		kind: "dev-error",
		tone: "failure",
		label: "Dev folder error",
		message: e.devError
	} : e.enabled ? e.callbackFailures > 0 ? {
		kind: "callback-failures",
		tone: "problem",
		label: "A callback failed",
		message: null
	} : e.running ? {
		kind: "running",
		tone: "running",
		label: "Running",
		message: null
	} : {
		kind: "installed",
		tone: "neutral",
		label: "Installed, not running",
		message: null
	} : {
		kind: "off",
		tone: "dim",
		label: "Turned off",
		message: null
	} : {
		kind: "running",
		tone: "running",
		label: "Running",
		message: null
	};
}
//#endregion
//#region src/dev/model.ts
var w = "core", fe = "core", pe = "header", me = (e) => `band:${e}`, he = (e) => `stage:${e}`, ge = {
	"to-extensions": "to extensions",
	"from-extensions": "from extensions",
	"to-stages": "to stages",
	"from-stages": "from stages"
}, _e = [
	{
		id: "param-bag",
		label: "param bag",
		group: "to-extensions"
	},
	{
		id: "catalogue",
		label: "catalogue",
		group: "to-extensions"
	},
	{
		id: "renderer",
		label: "renderer",
		group: "to-extensions"
	},
	{
		id: "ui-shell",
		label: "UI shell",
		group: "to-extensions"
	},
	{
		id: "settings-variables-out",
		label: "settings + variables",
		group: "to-extensions"
	},
	{
		id: "ui-registrations",
		label: "UI registrations",
		group: "from-extensions"
	},
	{
		id: "settings-variables-in",
		label: "settings + variables",
		group: "from-extensions"
	},
	{
		id: "stage-textures",
		label: "stage textures",
		group: "from-extensions"
	},
	{
		id: "stage-declarations",
		label: "stage declarations",
		group: "from-extensions"
	},
	{
		id: "image",
		label: "image",
		group: "to-stages"
	},
	{
		id: "uniforms",
		label: "uniforms",
		group: "to-stages"
	},
	{
		id: "derived",
		label: "derived",
		group: "to-stages"
	},
	{
		id: "prepass",
		label: "prepass",
		group: "to-stages"
	},
	{
		id: "textures",
		label: "textures",
		group: "to-stages"
	},
	{
		id: "brush",
		label: "brush",
		group: "to-stages"
	},
	{
		id: "mask",
		label: "mask",
		group: "to-stages"
	},
	{
		id: "geometry",
		label: "geometry",
		group: "from-stages"
	},
	{
		id: "display-export",
		label: "display + export",
		group: "from-stages"
	}
], ve = /* @__PURE__ */ new Set([
	"uniforms",
	"derived",
	"prepass",
	"textures",
	"brush",
	"mask"
]), ye = {
	params: {
		label: "params",
		core: "param-bag"
	},
	catalogue: {
		label: "photo / catalogue",
		core: "catalogue"
	},
	settings: {
		label: "settings",
		core: "settings-variables-out"
	},
	variables: {
		label: "variables",
		core: "settings-variables-out"
	}
}, be = {
	ui: {
		label: "UI register",
		core: "ui-registrations"
	},
	"settings-variables": {
		label: "settings + variables",
		core: "settings-variables-in"
	},
	"stage-texture": {
		label: "stage texture",
		core: "stage-textures"
	},
	"stage-declaration": {
		label: "stage declaration",
		core: "stage-declarations"
	}
}, xe = [
	{
		kind: "panels",
		label: "Panels",
		port: "ui"
	},
	{
		kind: "modules",
		label: "Modules",
		port: "ui"
	},
	{
		kind: "slots",
		label: "Slots",
		port: "ui"
	},
	{
		kind: "stylesheets",
		label: "Stylesheets",
		port: "ui"
	},
	{
		kind: "themes",
		label: "Themes",
		port: "ui"
	},
	{
		kind: "layouts",
		label: "Layouts",
		port: "ui"
	},
	{
		kind: "panelHeaderAccessories",
		label: "Panel header accessories",
		port: "ui"
	},
	{
		kind: "sliderIcons",
		label: "Slider icons",
		port: "ui"
	},
	{
		kind: "catalogHooks",
		label: "Catalogue hooks",
		port: "catalogue"
	},
	{
		kind: "gridFilters",
		label: "Grid filters",
		port: "catalogue"
	},
	{
		kind: "gridMenuItems",
		label: "Grid menu items",
		port: "catalogue"
	},
	{
		kind: "librarySorts",
		label: "Library sorts",
		port: "catalogue"
	},
	{
		kind: "settings",
		label: "Settings",
		port: "settings"
	},
	{
		kind: "pipelines",
		label: "Display transforms",
		port: null
	},
	{
		kind: "exportProcessors",
		label: "Export processors",
		port: null
	},
	{
		kind: "filenameTemplates",
		label: "Filename templates",
		port: null
	},
	{
		kind: "presetImporters",
		label: "Preset importers",
		port: null
	}
], Se = /* @__PURE__ */ new Set([
	"coverage",
	"atlas",
	"paint"
]);
function Ce(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
function we(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		return t || (t = {
			stages: [],
			contributions: /* @__PURE__ */ new Map()
		}, n.set(e, t)), t;
	};
	for (let e of t ?? []) r(e.id);
	for (let { kind: t } of xe) for (let [n, i] of Object.entries(e[t])) Ce(r(i.extensionId).contributions, t, n);
	for (let t of Object.values(e.processingStages)) {
		let e = r(t.extensionId);
		e.stages.push(t), Ce(e.contributions, "processingStages", t.id);
	}
	return n;
}
function Te(e, t) {
	let n = [], r = [];
	t || n.push({
		id: "colour",
		label: "colour in"
	});
	for (let t of e.consumes ?? []) n.push({
		id: `consumes:${t}`,
		label: `consumes ${t}`
	});
	let i = e.uniforms.length + (e.passes ?? []).reduce((e, t) => e + (t.uniforms?.length ?? 0), 0);
	i > 0 && n.push({
		id: "uniforms",
		label: `uniforms (${i})`
	}), e.derive && n.push({
		id: "derived",
		label: "derived"
	});
	let a = e.passes?.length ?? 0;
	a > 0 && n.push({
		id: "prepass",
		label: `prepass (${a})`
	});
	let o = e.textures ?? [], s = o.filter((e) => Se.has(e.kind)).length;
	o.length > s && n.push({
		id: "textures",
		label: `textures (${o.length - s})`
	}), s > 0 && n.push({
		id: "brush",
		label: `brush (${s})`
	}), e.mask?.maskable && n.push({
		id: "mask",
		label: "mask"
	}), t || r.push({
		id: "colour",
		label: "colour out"
	});
	for (let t of e.produces ?? []) r.push({
		id: `produces:${t.name}`,
		label: `produces ${t.name}`
	});
	return t && r.push({
		id: "geometry",
		label: "geometry"
	}), {
		inPorts: n,
		outPorts: r
	};
}
function Ee(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e, t, n) => {
		let r = e.get(t) ?? [];
		r.includes(n) || r.push(n), e.set(t, r);
	};
	for (let i of e) {
		let e = i.snapshot.name;
		for (let n of i.subscribers) r(t, n, e);
		r(n, i.snapshot.registeredBy.extension, e), r(n, i.snapshot.writer.extension, e);
		for (let t of i.history) t.outcome === "accepted" && r(n, t.writer.extension, e);
	}
	return {
		subscribed: t,
		written: n
	};
}
var De = (e, t) => [...e.contributions.keys()].some((e) => t.has(e)), Oe = (e) => new Set(xe.filter((t) => t.port === e).map((e) => e.kind)), ke = Oe("ui"), Ae = Oe("catalogue"), je = Oe("settings"), Me = {
	running: 0,
	neutral: 1,
	dim: 2,
	problem: 3,
	failure: 4
}, Ne = (e, t) => Me[e] >= Me[t] ? e : t, Pe = (e) => e === "problem" || e === "failure";
function Fe(t, n = e) {
	let { registry: r, extensions: i } = t, a = new Map((i ?? []).map((e) => [e.id, e])), o = we(r, i), s = Object.values(r.processingStages), c = re(t.live, t.failures, s), l = /* @__PURE__ */ new Map();
	t.rows.forEach((e, t) => {
		e.kind === "stage" && !l.has(e.id) && l.set(e.id, t);
	});
	let u = new Map(s.map((e) => [e.id, [
		b(y(e.phase)),
		c.program.get(e.id) ?? Infinity,
		l.get(e.id) ?? Infinity,
		e.priority ?? 100
	]])), d = [...s].sort((e, t) => {
		let n = u.get(e.id) ?? [], r = u.get(t.id) ?? [];
		for (let e = 0; e < n.length; e++) if (n[e] !== r[e]) return n[e] - r[e];
		return e.id < t.id ? -1 : +(e.id > t.id);
	}).map((e, t) => {
		let r = e.phase === "geometry";
		return {
			id: he(e.id),
			stageId: e.id,
			name: e.name,
			extensionId: e.extensionId,
			bandId: me(e.extensionId),
			lane: y(e.phase),
			anchor: e.anchor ?? null,
			geometry: r,
			stage: e,
			...Te(e, r),
			state: oe(e, c, n),
			rank: t
		};
	}), f = /* @__PURE__ */ new Map();
	for (let e of d) Ce(f, e.extensionId, e);
	let p = /* @__PURE__ */ new Map();
	for (let e of d) for (let t of e.stage.produces ?? []) p.has(t.name) || p.set(t.name, e);
	let m = Ee(t.variables), h = [...o.entries()].map(([e, n]) => {
		let r = a.get(e) ?? null, i = e === fe, o = f.get(e) ?? [], s = m.subscribed.get(e) ?? [], c = m.written.get(e) ?? [], l = [], u = [], d = (e) => l.push({
			id: e,
			label: ye[e].label
		}), p = (e) => u.push({
			id: e,
			label: be[e].label
		});
		o.some((e) => e.inPorts.some((e) => e.id === "uniforms")) && d("params"), De(n, Ae) && d("catalogue"), De(n, je) && d("settings"), s.length > 0 && d("variables"), De(n, ke) && p("ui"), c.length > 0 && p("settings-variables"), o.some((e) => (e.stage.textures?.length ?? 0) > 0) && p("stage-texture"), o.length > 0 && p("stage-declaration");
		let h = de(r), g = new Map(xe.map((e) => [e.kind, e.label]));
		return g.set("processingStages", "Processing stages"), {
			id: me(e),
			extensionId: e,
			name: r?.name ?? (i ? "Safelight" : e),
			version: r?.version ?? (i ? t.appVersion : null),
			source: r?.source ?? (i ? "builtin" : null),
			info: r,
			status: h,
			stages: o,
			inPorts: l,
			outPorts: u,
			contributions: [...n.contributions.entries()].map(([e, t]) => ({
				kind: e,
				label: g.get(e) ?? e,
				ids: t
			})),
			subscribed: s,
			written: c,
			problem: Pe(h.tone) || o.some((e) => Pe(e.state.tone))
		};
	});
	h.sort((e, t) => e.extensionId === "core" || t.extensionId === "core" ? e.extensionId === "core" ? -1 : 1 : e.name.localeCompare(t.name, void 0, { sensitivity: "base" }) || (e.extensionId < t.extensionId ? -1 : 1));
	let g = {
		extensions: {
			running: 0,
			failed: 0,
			off: 0
		},
		stages: {
			running: 0,
			notBuilt: 0,
			problems: 0
		}
	};
	for (let e of h) e.status.kind === "running" || e.status.kind === "callback-failures" ? g.extensions.running++ : e.status.kind === "failed" || e.status.kind === "dev-error" ? g.extensions.failed++ : e.status.kind === "off" && g.extensions.off++;
	for (let e of d) e.state.status === "running" ? g.stages.running++ : e.state.status === "not-built" ? g.stages.notBuilt++ : Pe(e.state.tone) && g.stages.problems++;
	return {
		bands: h,
		stages: d,
		producers: p,
		stats: g
	};
}
function Ie(e, t) {
	return t[e.id] ?? e.stages.length === 0;
}
function Le(e, t) {
	let n = (e) => e.toLowerCase().includes(t);
	return n(e.name) || n(e.extensionId) || e.stages.some((e) => n(e.name) || n(e.stageId));
}
function Re(e, t) {
	if (!e || e.kind === "edge") return null;
	let n = e.kind === "node" ? e.id : e.node;
	return n.startsWith("band:") ? n : t.stages.find((e) => e.id === n)?.bandId ?? null;
}
var ze = (e) => `${e.node}.${e.port}`;
function Be(e, t) {
	let n = t.search.trim().toLowerCase(), r = e.bands.filter((e) => n ? Le(e, n) : t.showAll || e.stages.length > 0 || e.problem).map((e) => ({
		...e,
		collapsed: Ie(e, t.collapsed)
	})), i = new Map(r.map((e) => [e.id, e])), a = e.stages.filter((e) => i.has(e.bandId)), o = (e, t) => i.get(e.bandId)?.collapsed ? {
		node: e.bandId,
		port: pe
	} : {
		node: e.id,
		port: t
	}, s = [], c = /* @__PURE__ */ new Set(), l = (e, t, n, r, i, a) => {
		if (t.node === n.node && t.port === n.port) return;
		let o = `${e}:${ze(t)}>${ze(n)}`;
		c.has(o) || (c.add(o), s.push({
			id: o,
			kind: e,
			from: t,
			to: n,
			owner: r,
			tone: i,
			label: a
		}));
	}, u = (e) => ({
		node: w,
		port: e
	}), d = null;
	for (let e of a) {
		if (e.geometry) continue;
		let t = d ? Ne(d.state.tone, e.state.tone) : e.state.tone;
		l("colour", d ? o(d, "colour") : u("image"), o(e, "colour"), e.extensionId, t, "colour"), d = e;
	}
	d && l("colour", o(d, "colour"), u("display-export"), d.extensionId, d.state.tone, "colour");
	for (let t of a) for (let n of t.stage.consumes ?? []) {
		let r = e.producers.get(n);
		if (!r || !i.has(r.bandId)) continue;
		let a = Ne(r.state.tone, t.state.tone);
		l("isv", o(r, `produces:${n}`), o(t, `consumes:${n}`), t.extensionId, a, `isv_${n}`);
	}
	for (let e of a) for (let t of e.inPorts) ve.has(t.id) && l("resource", u(t.id), o(e, t.id), e.extensionId, e.state.tone, t.id);
	for (let e of a) e.geometry && l("geometry", o(e, "geometry"), u("geometry"), e.extensionId, e.state.tone, "geometry");
	let f = i.get(Re(t.selection, e) ?? "");
	if (f) {
		let e = (e) => f.collapsed ? {
			node: f.id,
			port: pe
		} : {
			node: f.id,
			port: e
		}, t = f.status.tone;
		for (let n of f.inPorts) l("registration", u(ye[n.id].core), e(n.id), f.extensionId, t, n.label);
		for (let n of f.outPorts) l("registration", e(n.id), u(be[n.id].core), f.extensionId, t, n.label);
	}
	let p = /* @__PURE__ */ new Map(), _ = !1;
	for (let e of a) e.lane === "other" && (_ = !0), i.get(e.bandId)?.collapsed || p.set(e.lane, (p.get(e.lane) ?? 0) + 1);
	let v = (_ ? h : m).map((e) => ({
		id: e,
		label: g[e],
		stages: p.get(e) ?? 0
	})), y = /* @__PURE__ */ new Set();
	for (let e of s) e.from.node === "core" && y.add(e.from.port), e.to.node === "core" && y.add(e.to.port);
	return {
		lanes: v,
		core: _e.map((e) => ({
			...e,
			used: y.has(e.id)
		})),
		bands: r,
		edges: s
	};
}
function Ve(e, t) {
	if (!t) return null;
	let n = /* @__PURE__ */ new Map();
	for (let t of e.bands) for (let e of t.stages) n.set(e.id, t.id);
	let r = /* @__PURE__ */ new Set(), i;
	if (t.kind === "edge") i = (e) => e.id === t.id;
	else if (t.kind === "port") r.add(t.node), i = (e) => e.from.node === t.node && e.from.port === t.port || e.to.node === t.node && e.to.port === t.port;
	else {
		let n = e.bands.find((e) => e.id === t.id);
		r.add(t.id);
		for (let e of n?.stages ?? []) r.add(e.id);
		let a = new Set(r);
		i = (e) => a.has(e.from.node) || a.has(e.to.node);
	}
	let a = /* @__PURE__ */ new Set();
	for (let t of e.edges) i(t) && (a.add(t.id), r.add(t.from.node), r.add(t.to.node));
	for (let e of [...r]) {
		let t = n.get(e);
		t && r.add(t);
	}
	return {
		nodes: r,
		edges: a
	};
}
var He = 420, Ue = 18, We = 16, Ge = 10, Ke = 6, qe = 14, Je = 10, Ye = 18, Xe = 14, Ze = 8, Qe = 34, $e = 20, et = 8, tt = 24, T = (e, t) => `${e}|${t}`, E = (e) => String(Math.round(e * 10) / 10);
function D(e, ...t) {
	return t.reduce((e, t, n) => `${e} ${n % 2 == 0 ? "H" : "V"} ${E(t)}`, `M ${E(e.x)} ${E(e.y)}`);
}
function nt(e) {
	let t = e.x + e.facing * 6;
	return `M ${E(e.x)} ${E(e.y)} L ${E(t)} ${E(e.y - 3)} L ${E(t)} ${E(e.y + 3)} Z`;
}
var rt = (e) => 24 + Math.max(e.inPorts.length, e.outPorts.length, 1) * 16 + Ke, it = (e) => 180 + e * 5;
function at(e, t) {
	let n = /* @__PURE__ */ new Map(), r = He, i = e.lanes.map((e) => {
		let n = e.stages === 0, i = n && !t.showEmptyPhases ? 26 : 220, a = {
			id: e.id,
			label: e.label,
			x: r,
			w: i,
			empty: n
		};
		return r += i, a;
	}), a = r + tt, o = Math.max(0, ...i.filter((e) => e.w < 184).map((e) => e.label.length)), s = Math.max(30, o * 9 + We), c = s + Ge, l = new Map(i.map((e) => [e.id, e])), u = c, d = [], f = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map();
	for (let t of e.bands) {
		p.set(t.id, u);
		let e = {
			x: 288,
			y: u,
			w: a - tt - 288,
			h: 28
		};
		if (n.set(T(t.id, pe), {
			x: 288,
			y: u + 14,
			facing: -1
		}), t.collapsed) {
			d.push({
				id: t.id,
				band: t,
				rect: { ...e },
				header: e,
				collapsed: !0,
				ports: []
			}), m.set(t.id, u + 28), u += 42;
			continue;
		}
		let r = u + 28 + Je, i = [...t.inPorts.map((e) => ({
			...e,
			side: "in"
		})), ...t.outPorts.map((e) => ({
			...e,
			side: "out"
		}))].map((e, t) => ({
			...e,
			x: 288,
			y: r + t * 16 + 8
		}));
		for (let e of i) n.set(T(t.id, e.id), {
			x: e.x,
			y: e.y,
			facing: -1
		});
		let o = /* @__PURE__ */ new Map(), s = 0;
		for (let e of t.stages) {
			let i = l.get(e.lane);
			if (!i) continue;
			let a = o.get(e.lane) ?? r, c = rt(e), u = {
				x: i.x + Ue,
				y: a,
				w: 184,
				h: c
			};
			f.push({
				id: e.id,
				band: t.id,
				lane: e.lane,
				stage: e,
				rect: u
			}), e.inPorts.forEach((t, r) => n.set(T(e.id, t.id), {
				x: u.x,
				y: u.y + 24 + r * 16 + 8,
				facing: -1
			})), e.outPorts.forEach((t, r) => n.set(T(e.id, t.id), {
				x: u.x + 184,
				y: u.y + 24 + r * 16 + 8,
				facing: 1
			})), o.set(e.lane, a + c + qe), s = Math.max(s, a + c - r);
		}
		let c = 38 + Math.max(i.length * 16, s) + Ye;
		d.push({
			id: t.id,
			band: t,
			rect: {
				...e,
				h: c
			},
			header: e,
			collapsed: !1,
			ports: i
		}), m.set(t.id, u + c), u += c + Xe;
	}
	let h = [], g = [], _ = c + Qe, v = null;
	for (let t of e.core) {
		t.group !== v && (v !== null && (_ += et), v = t.group, h.push({
			label: ge[t.group],
			y: _
		}), _ += $e);
		let e = _ + 8;
		g.push({
			...t,
			y: e
		}), n.set(T(w, t.id), {
			x: 168,
			y: e,
			facing: 1
		}), _ += 16;
	}
	let y = d.length > 0 ? u - Xe : c, b = {
		x: 0,
		y: c,
		w: 168,
		h: Math.max(_ + 10, y) - c
	}, ee = Math.max(b.y + b.h, y) + tt, te = new Map(e.core.map((e, t) => [e.id, t])), ne = new Map(f.map((e) => [e.id, e])), x = /* @__PURE__ */ new Map();
	for (let e of f) {
		let t = x.get(e.band);
		t ? t.push(e) : x.set(e.band, [e]);
	}
	let re = (e) => (m.get(e) ?? 0) + Xe / 2, ie = (e) => (p.get(e) ?? c) - Xe / 2, S = (e) => (l.get(e.lane)?.x ?? e.rect.x - Ue) + 6, ae = (e, t, n, r, i) => !(x.get(r) ?? []).some((r) => r.id !== i && r.rect.y < e && e < r.rect.y + r.rect.h && r.rect.x < Math.max(t, n) && r.rect.x + r.rect.w > Math.min(t, n)), C = [];
	for (let t of e.edges) {
		let e = n.get(T(t.from.node, t.from.port)), r = n.get(T(t.to.node, t.to.port));
		if (!e || !r) continue;
		let i = t.from.node === w, a = t.to.node === w, o = it(te.get(i ? t.from.port : t.to.port) ?? 0), s = ne.get(t.from.node), c = ne.get(t.to.node), l;
		if (s && a) l = D(e, e.x + Ze, re(s.band), o, r.y, r.x);
		else if (s && c) {
			let t = S(c);
			l = t >= e.x + Ze && ae(e.y, e.x, t, s.band, s.id) ? D(e, t, r.y, r.x) : D(e, e.x + Ze, re(s.band), t, r.y, r.x);
		} else if (s) l = D(e, e.x + Ze, re(s.band), 280, r.y, r.x);
		else if (c) {
			let t = i ? o : 280;
			l = ae(r.y, t, r.x, c.band, c.id) ? D(e, t, r.y, r.x) : D(e, t, ie(c.band), S(c), r.y, r.x);
		} else l = D(e, i || a ? o : 280, r.y, r.x);
		C.push({
			id: t.id,
			edge: t,
			d: l,
			arrow: nt(r)
		});
	}
	return {
		width: a,
		height: ee,
		laneHeadH: s,
		lanes: i,
		core: b,
		corePorts: g,
		coreGroups: h,
		bands: d,
		nodes: f,
		ports: n,
		edges: C
	};
}
//#endregion
//#region src/dev/palette.ts
var ot = 110, st = 240;
function ct(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return ot + (t >>> 0) % st;
}
function O(e, t) {
	return e === "core" ? t.accent : `oklch(64% 0.13 ${ct(e)})`;
}
function lt(e, t, n) {
	return e === "failure" ? n.labelRed : e === "problem" ? n.labelYellow : t;
}
function ut(e, t, n) {
	return `color-mix(in oklab, ${e} ${n}%, ${t})`;
}
//#endregion
//#region src/dev/store.ts
var dt = () => ({
	selection: null,
	registrationBand: null,
	showAll: !1,
	showEmpty: !1,
	search: "",
	collapsed: {},
	view: {
		x: 24,
		y: 24,
		k: 1
	},
	fitRequest: 0,
	focus: null
}), ft = null;
function k() {
	return ft ??= n.stores.create()((e) => ({
		...dt(),
		select: (t) => e(t === null ? {
			selection: t,
			registrationBand: null
		} : { selection: t }),
		setRegistrationBand: (t) => e({ registrationBand: t }),
		setSearch: (t) => e({ search: t }),
		toggleShowAll: () => e((e) => ({ showAll: !e.showAll })),
		setShowAll: (t) => e({ showAll: t }),
		toggleShowEmpty: () => e((e) => ({ showEmpty: !e.showEmpty })),
		setCollapsed: (t, n) => e((e) => ({ collapsed: {
			...e.collapsed,
			...Object.fromEntries(t.map((e) => [e, n]))
		} })),
		setView: (t) => e({ view: t }),
		requestFit: () => e((e) => ({ fitRequest: e.fitRequest + 1 })),
		focusOn: (t) => e((e) => ({ focus: {
			id: t,
			n: (e.focus?.n ?? 0) + 1
		} }))
	})), ft;
}
//#endregion
//#region src/dev/hold-text-selection.ts
function pt(e = document) {
	let t = (e) => e.preventDefault();
	e.addEventListener("selectstart", t, !0);
	let n = !0;
	return () => {
		n && (n = !1, e.removeEventListener("selectstart", t, !0));
	};
}
//#endregion
//#region src/dev/view-math.ts
var mt = .1, ht = (e) => Math.min(3, Math.max(mt, e));
function gt(e, t, n) {
	let r = ht(e.k * n), i = r / e.k;
	return {
		x: t.x - (t.x - e.x) * i,
		y: t.y - (t.y - e.y) * i,
		k: r
	};
}
function _t(e, t) {
	let n = t === 1 ? e * 16 : t === 2 ? e * 400 : e;
	return Math.exp(-n * .002);
}
function vt(e, t) {
	let n = ht(Math.min(1, Math.min(t.width / e.width, t.height / e.height) * .95));
	return {
		x: (t.width - e.width * n) / 2,
		y: (t.height - e.height * n) / 2,
		k: n
	};
}
var yt = 16;
function bt(e, t) {
	let n = vt(e, t);
	return n.k >= 1 ? n : {
		x: yt,
		y: yt,
		k: 1
	};
}
function xt(e, t, n) {
	return {
		x: t.width / 2 - e.x * n,
		y: t.height / 2 - e.y * n,
		k: n
	};
}
//#endregion
//#region src/dev/GraphView.tsx
var St = "[data-hit], button, input", Ct = (e) => e instanceof Element && e.closest(St) !== null;
function wt({ layout: e, linked: r, selection: i }) {
	let a = t.useRef(null), o = n.i18n.useT(), s = k(), c = s((e) => e.view), l = s((e) => e.fitRequest), d = s((e) => e.focus), [f, p] = t.useState(!1), m = t.useRef(null), h = t.useRef(e);
	h.current = e;
	let g = jt(), _ = t.useCallback((e = !1) => {
		let t = a.current;
		if (!t || t.offsetWidth === 0 || t.offsetHeight === 0) return;
		let { width: n, height: r } = h.current, i = e ? bt : vt;
		k().getState().setView(i({
			width: n,
			height: r
		}, {
			width: t.offsetWidth,
			height: t.offsetHeight
		}));
	}, []);
	t.useEffect(() => _(l === 0), [_, l]), t.useEffect(() => {
		let e = a.current;
		if (!d || !e || e.offsetWidth === 0) return;
		let t = h.current, n = t.nodes.find((e) => e.id === d.id)?.rect ?? t.bands.find((e) => e.id === d.id)?.header;
		if (!n) return;
		let r = k().getState(), i = {
			x: n.x + n.w / 2,
			y: n.y + n.h / 2
		};
		r.setView(xt(i, {
			width: e.offsetWidth,
			height: e.offsetHeight
		}, r.view.k));
	}, [d]), t.useEffect(() => {
		let e = a.current;
		if (!e) return;
		let t = (t) => {
			t.preventDefault();
			let r = k().getState();
			r.setView(gt(r.view, n.develop.framePoint(e, t.clientX, t.clientY), _t(t.deltaY, t.deltaMode)));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []);
	let v = t.useRef(null), y = () => {
		v.current?.(), v.current = null;
	};
	t.useEffect(() => y, []);
	let b = (e) => {
		if (e.button !== 0 || Ct(e.target)) return;
		y(), v.current = pt();
		let t = e.currentTarget;
		m.current = {
			pointer: e.pointerId,
			start: n.develop.framePoint(t, e.clientX, e.clientY),
			view: k().getState().view,
			moved: !1
		}, t.setPointerCapture?.(e.pointerId), p(!0);
	}, ee = (e) => {
		let t = m.current;
		if (!t || e.pointerId !== t.pointer) return;
		let r = n.develop.framePoint(e.currentTarget, e.clientX, e.clientY), i = r.x - t.start.x, a = r.y - t.start.y;
		Math.abs(i) + Math.abs(a) > 2 && (t.moved = !0), k().getState().setView({
			x: t.view.x + i,
			y: t.view.y + a,
			k: t.view.k
		});
	}, te = (e) => {
		let t = m.current;
		if (!t || e.pointerId !== t.pointer) return;
		m.current = null, y();
		let n = e.currentTarget;
		n.hasPointerCapture?.(e.pointerId) && n.releasePointerCapture(e.pointerId), p(!1), !t.moved && e.type === "pointerup" && k().getState().select(null);
	};
	return /* @__PURE__ */ t.createElement("div", {
		ref: a,
		"data-testid": "dev-viewport",
		tabIndex: 0,
		"aria-label": o("Extension graph"),
		className: u("relative h-full w-full overflow-hidden outline-none"),
		style: {
			cursor: f ? n.cursors.resolve("panning") : void 0,
			touchAction: "none"
		},
		onPointerDown: b,
		onPointerMove: ee,
		onPointerUp: te,
		onPointerCancel: te,
		onDoubleClick: (e) => {
			Ct(e.target) || _();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && k().getState().select(null);
		}
	}, /* @__PURE__ */ t.createElement("div", {
		"data-testid": "dev-world",
		style: {
			position: "absolute",
			left: 0,
			top: 0,
			transformOrigin: "0 0",
			transform: `translate(${c.x}px, ${c.y}px) scale(${c.k})`
		}
	}, /* @__PURE__ */ t.createElement(g, {
		layout: e,
		linked: r,
		selection: i
	})));
}
var Tt = {
	builtin: "built-in",
	installed: "installed",
	dev: "dev folder"
}, A = .5, Et = (e) => ({
	left: e.x,
	top: e.y,
	width: e.w,
	height: e.h
});
function Dt(e, t) {
	let r = n.ui.tokens;
	return e === "running" ? t : e === "dim" ? r.textMuted : e === "neutral" ? r.border : lt(e, t, r);
}
function Ot({ state: e }) {
	let r = n.ui.tokens, i = n.i18n.useT(), a = Dt(e.tone, r.accent);
	return /* @__PURE__ */ t.createElement("span", {
		className: u("shrink-0 rounded-full px-1.5 text-[11px] text-text-primary"),
		style: { background: ut(a, "transparent", 28) },
		title: e.message ?? void 0
	}, i(e.label));
}
function kt({ side: e, colour: n }) {
	return /* @__PURE__ */ t.createElement("span", {
		"data-dot": "",
		className: u("absolute rounded-full"),
		style: {
			[e]: -3,
			top: 5,
			width: 6,
			height: 6,
			background: n
		}
	});
}
var At = null;
function jt() {
	return At ??= t.memo(Mt), At;
}
function Mt({ layout: e, linked: r, selection: i }) {
	let a = n.ui.tokens, o = n.i18n.useT(), s = k().getState().select, c = (e) => r ? !r.nodes.has(e) : !1, l = (e, t) => i?.kind === "port" && i.node === e && i.port === t, d = (e) => i?.kind === "node" && i.id === e, f = e.lanes[e.lanes.length - 1];
	return /* @__PURE__ */ t.createElement("div", {
		className: u("relative text-[11px]"),
		style: {
			width: e.width,
			height: e.height
		}
	}, e.lanes.map((n) => /* @__PURE__ */ t.createElement("div", {
		key: n.id,
		className: u("absolute"),
		style: {
			left: n.x,
			top: 0,
			width: n.w,
			height: e.height,
			borderLeft: `1px dashed ${a.borderSubtle}`,
			borderRight: n === f ? `1px dashed ${a.borderSubtle}` : void 0
		}
	}, /* @__PURE__ */ t.createElement("div", {
		title: o(n.label),
		className: u("truncate px-2 py-2 text-[11px] uppercase tracking-widest text-text-secondary"),
		style: n.empty && n.w < 184 ? {
			writingMode: "vertical-rl",
			padding: "8px 4px",
			maxHeight: e.laneHeadH
		} : void 0
	}, o(n.label)))), e.bands.map((e) => /* @__PURE__ */ t.createElement("div", {
		key: e.id,
		className: u("absolute rounded border border-border-subtle"),
		style: {
			...Et(e.rect),
			background: ut(O(e.band.extensionId, a), "transparent", 5),
			opacity: c(e.id) ? A : 1
		}
	})), /* @__PURE__ */ t.createElement("svg", {
		width: e.width,
		height: e.height,
		className: u("absolute"),
		style: {
			left: 0,
			top: 0,
			overflow: "visible",
			pointerEvents: "none"
		}
	}, e.edges.map((e) => /* @__PURE__ */ t.createElement(Nt, {
		key: e.id,
		laid: e,
		dimmed: r ? !r.edges.has(e.id) : !1,
		emphasised: r?.edges.has(e.id) ?? !1,
		selected: i?.kind === "edge" && i.id === e.id
	}))), /* @__PURE__ */ t.createElement(Ft, {
		layout: e,
		dimmed: c(w),
		selected: d(w),
		portSelected: (e) => l(w, e)
	}), e.bands.map((e) => /* @__PURE__ */ t.createElement(Lt, {
		key: e.id,
		laid: e,
		dimmed: c(e.id),
		selected: d(e.id),
		portSelected: (t) => l(e.id, t)
	})), e.nodes.map((e) => /* @__PURE__ */ t.createElement(zt, {
		key: e.id,
		laid: e,
		dimmed: c(e.id),
		selected: d(e.id),
		portSelected: (t) => l(e.id, t),
		onSelect: s
	})));
}
function Nt({ laid: e, dimmed: r, emphasised: i, selected: a }) {
	let o = n.ui.tokens, s = e.edge, c = a ? o.accent : lt(s.tone, O(s.owner, o), o), l = s.tone === "dim" || s.tone === "neutral", u = s.kind === "resource", d = r ? A : i ? 1 : l ? .75 : u ? .7 : 1, f = a ? 2.5 : u && !i ? 1 : 1.5;
	return /* @__PURE__ */ t.createElement("g", {
		"data-edge": s.id,
		"data-dimmed": String(r),
		style: { opacity: d }
	}, /* @__PURE__ */ t.createElement("path", {
		"data-hit": "",
		d: e.d,
		fill: "none",
		stroke: "transparent",
		strokeWidth: 9,
		style: {
			pointerEvents: "stroke",
			cursor: "pointer"
		},
		onClick: () => k().getState().select({
			kind: "edge",
			id: s.id
		})
	}, /* @__PURE__ */ t.createElement("title", null, s.label)), /* @__PURE__ */ t.createElement("path", {
		d: e.d,
		fill: "none",
		stroke: c,
		strokeWidth: f,
		strokeDasharray: l ? "4 3" : void 0,
		strokeLinejoin: "round"
	}), /* @__PURE__ */ t.createElement("path", {
		d: e.arrow,
		fill: c
	}));
}
function Pt(e, t, n) {
	e.stopPropagation(), k().getState().select({
		kind: "port",
		node: t,
		port: n
	});
}
function Ft({ layout: e, dimmed: r, selected: i, portSelected: a }) {
	let o = n.ui.tokens, s = n.i18n.useT(), { core: c } = e;
	return /* @__PURE__ */ t.createElement("div", {
		"data-node": w,
		"data-hit": "",
		"data-dimmed": String(r),
		className: u("absolute rounded border bg-surface-2"),
		style: {
			...Et(c),
			borderColor: i ? o.accent : o.border,
			opacity: r ? A : 1
		},
		onClick: () => k().getState().select({
			kind: "node",
			id: w
		})
	}, /* @__PURE__ */ t.createElement("div", {
		className: u("border-b border-border-subtle px-2 py-1.5 text-[12px] font-medium text-text-primary"),
		style: { background: ut(o.accent, o.surface3, 22) }
	}, s("Safelight core")), e.coreGroups.map((e) => /* @__PURE__ */ t.createElement("div", {
		key: e.label,
		className: u("absolute text-right text-[11px] uppercase tracking-widest text-text-secondary"),
		style: {
			top: e.y - c.y + 6,
			right: 10
		}
	}, s(e.label))), e.corePorts.map((e) => /* @__PURE__ */ t.createElement(It, {
		key: e.id,
		port: e,
		top: e.y - c.y - 8,
		selected: a(e.id)
	})));
}
function It({ port: e, top: r, selected: i }) {
	let a = n.ui.tokens;
	return /* @__PURE__ */ t.createElement("div", {
		"data-hit": "",
		"data-port": e.id,
		"data-used": String(e.used),
		className: u("absolute flex items-center justify-end pr-2 text-[11px]"),
		style: {
			top: r,
			left: 8,
			right: 0,
			height: 16
		},
		onClick: (t) => Pt(t, w, e.id)
	}, /* @__PURE__ */ t.createElement("span", {
		className: d(u("truncate"), e.used ? u("text-text-primary") : u("text-text-muted")),
		style: i ? { color: a.accent } : void 0
	}, e.label), /* @__PURE__ */ t.createElement(kt, {
		side: "right",
		colour: e.used ? a.textSecondary : a.border
	}));
}
function Lt({ laid: e, dimmed: r, selected: i, portSelected: a }) {
	let o = n.ui.tokens, s = n.i18n.useT(), c = e.band, l = O(c.extensionId, o), d = r ? A : 1, f = (t) => {
		t.stopPropagation(), k().getState().setCollapsed([c.id], !e.collapsed);
	};
	return /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("div", {
		"data-band": c.extensionId,
		"data-node": c.id,
		"data-hit": "",
		"data-dimmed": String(r),
		className: u("absolute flex items-center gap-1.5 rounded px-2"),
		style: {
			...Et(e.header),
			background: ut(l, o.surface2, 26),
			borderLeft: `3px solid ${l}`,
			outline: i ? `1px solid ${o.accent}` : void 0,
			opacity: d
		},
		onClick: () => k().getState().select({
			kind: "node",
			id: c.id
		})
	}, /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		"aria-label": e.collapsed ? s("Expand {name}", { name: c.name }) : s("Collapse {name}", { name: c.name }),
		onClick: f,
		className: u("shrink-0 font-code")
	}, e.collapsed ? "[+]" : "[-]"), /* @__PURE__ */ t.createElement("span", { className: u("min-w-0 truncate text-[12px] font-medium text-text-primary") }, c.name), c.name !== c.extensionId && /* @__PURE__ */ t.createElement("span", { className: u("min-w-0 truncate font-code text-[11px] text-text-secondary") }, c.extensionId), c.version && /* @__PURE__ */ t.createElement("span", { className: u("shrink-0 text-[11px] text-text-secondary") }, "v", c.version), c.source && /* @__PURE__ */ t.createElement("span", { className: u("shrink-0 text-[11px] text-text-secondary") }, s(Tt[c.source])), /* @__PURE__ */ t.createElement(Ot, { state: c.status }), c.stages.length > 0 && /* @__PURE__ */ t.createElement("span", { className: u("ml-auto shrink-0 text-[11px] text-text-secondary") }, c.stages.length, " ", c.stages.length === 1 ? "stage" : "stages")), e.ports.map((e) => /* @__PURE__ */ t.createElement("div", {
		key: e.id,
		"data-hit": "",
		"data-port": e.id,
		"data-band-port": `${c.id}|${e.id}`,
		className: u("absolute flex items-center px-2 text-[11px]"),
		style: {
			left: e.x,
			top: e.y - 8,
			width: 124,
			height: 16,
			opacity: d
		},
		onClick: (t) => Pt(t, c.id, e.id)
	}, /* @__PURE__ */ t.createElement(kt, {
		side: "left",
		colour: l
	}), /* @__PURE__ */ t.createElement("span", {
		className: u("truncate text-text-primary"),
		style: a(e.id) ? { color: o.accent } : void 0
	}, e.side === "in" ? "→ " : "← ", e.label))));
}
function Rt({ ports: e, side: r, other: i, node: a, portSelected: o }) {
	let s = n.ui.tokens;
	return /* @__PURE__ */ t.createElement(t.Fragment, null, e.map((e, n) => {
		let c = n < i, l = {
			top: 24 + n * 16,
			height: 16,
			left: r === "in" ? 0 : c ? 92 : 8,
			right: r === "out" ? 0 : c ? 92 : 8
		};
		return /* @__PURE__ */ t.createElement("div", {
			key: e.id,
			"data-hit": "",
			"data-port": e.id,
			className: d(u("absolute flex items-center text-[11px]"), u(r === "out" ? "justify-end pr-2" : "px-2")),
			style: l,
			onClick: (t) => Pt(t, a, e.id)
		}, /* @__PURE__ */ t.createElement(kt, {
			side: r === "in" ? "left" : "right",
			colour: s.textSecondary
		}), /* @__PURE__ */ t.createElement("span", {
			className: u("truncate text-text-primary"),
			title: e.label,
			style: o(e.id) ? { color: s.accent } : void 0
		}, e.label));
	}));
}
function zt({ laid: e, dimmed: r, selected: i, portSelected: a, onSelect: o }) {
	let s = n.ui.tokens, c = n.i18n.useT(), l = e.stage, d = O(l.extensionId, s), f = Dt(l.state.tone, d), p = l.state.tone === "failure" || l.state.tone === "problem";
	return /* @__PURE__ */ t.createElement("div", {
		"data-node": l.id,
		"data-hit": "",
		"data-status": l.state.status,
		"data-dimmed": String(r),
		className: u("absolute rounded border bg-surface-2"),
		style: {
			...Et(e.rect),
			borderColor: i ? s.accent : p ? f : s.border,
			borderStyle: l.state.tone === "dim" || l.state.tone === "neutral" ? "dashed" : "solid",
			opacity: r ? A : 1
		},
		onClick: () => o({
			kind: "node",
			id: l.id
		})
	}, /* @__PURE__ */ t.createElement("div", {
		className: u("flex items-center gap-1 rounded px-2"),
		style: {
			height: 24,
			background: ut(d, s.surface3, 22)
		},
		title: c("{stage}: {status}. {reason}", {
			stage: l.stageId,
			status: c(l.state.label),
			reason: l.state.reason
		})
	}, /* @__PURE__ */ t.createElement("span", {
		className: u("shrink-0 rounded-full"),
		style: {
			width: 7,
			height: 7,
			background: f
		}
	}), /* @__PURE__ */ t.createElement("span", { className: u("min-w-0 flex-1 truncate text-[12px] font-medium text-text-primary") }, l.name), l.anchor && /* @__PURE__ */ t.createElement("span", { className: u("shrink-0 rounded bg-surface-3 px-1 text-[11px] text-text-secondary") }, c("at {anchor}", { anchor: l.anchor })), l.state.copies > 0 && /* @__PURE__ */ t.createElement("span", { className: u("shrink-0 text-[11px] text-text-secondary") }, "×", l.state.copies)), /* @__PURE__ */ t.createElement(Rt, {
		ports: l.inPorts,
		side: "in",
		other: l.outPorts.length,
		node: l.id,
		portSelected: a
	}), /* @__PURE__ */ t.createElement(Rt, {
		ports: l.outPorts,
		side: "out",
		other: l.inPorts.length,
		node: l.id,
		portSelected: a
	}));
}
//#endregion
//#region src/dev/relay.ts
var Bt = "safelight-devtools-live", Vt = 2e3, Ht = 5e3, Ut = 2e3;
function Wt(e = Bt) {
	if (typeof BroadcastChannel > "u") return null;
	let t = new BroadcastChannel(e);
	return {
		post: (e) => t.postMessage(e),
		listen: (e) => {
			t.onmessage = (t) => e(t.data);
		},
		close: () => t.close()
	};
}
var j = (e) => typeof e == "object" && !!e && !Array.isArray(e), M = (e) => typeof e == "string", N = (e) => typeof e == "number" && Number.isFinite(e), Gt = (e) => Array.isArray(e) && e.every(M), Kt = (e) => e === 1 || e === 2 || e === 3;
function qt(e) {
	if (!j(e)) return null;
	let { at: t, photoId: n, processVersion: r, programStages: i, dormant: a, overflowed: o, frameMs: s, lastError: c } = e;
	if (!N(t) || !(n === null || M(n)) || !Kt(r) || !Gt(i) || !Gt(a) || !Gt(o) || !(s === null || N(s))) return null;
	let l = null;
	if (c !== null) {
		if (!j(c) || !N(c.at) || !M(c.message)) return null;
		l = {
			at: c.at,
			message: c.message
		};
	}
	return {
		at: t,
		photoId: n,
		processVersion: r,
		programStages: i,
		dormant: a,
		overflowed: o,
		frameMs: s,
		lastError: l
	};
}
function Jt(e) {
	if (!j(e)) return null;
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		if (!j(r) || !M(r.log) || typeof r.crashed != "boolean") return null;
		t[n] = {
			log: r.log,
			crashed: r.crashed
		};
	}
	return t;
}
function Yt(e) {
	if (!j(e) || !M(e.from)) return null;
	let t = e.from;
	switch (e.type) {
		case "hello": return {
			type: "hello",
			from: t
		};
		case "live": {
			let n = qt(e.live), r = Jt(e.failures);
			return !M(e.window) || !n || !r ? null : {
				type: "live",
				from: t,
				window: e.window,
				live: n,
				failures: r
			};
		}
		case "values": return !M(e.to) || !N(e.id) || !M(e.stageId) ? null : {
			type: "values",
			from: t,
			to: e.to,
			id: e.id,
			stageId: e.stageId
		};
		case "values-answer": {
			let { to: n, id: r, stageId: i, values: a } = e;
			return !M(n) || !N(r) || !M(i) || a !== null && !j(a) ? null : {
				type: "values-answer",
				from: t,
				to: n,
				id: r,
				stageId: i,
				values: a
			};
		}
		default: return null;
	}
}
function Xt({ port: e, windowId: t, windowLabel: n, render: r }) {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = 1, c = !1, l = (t) => {
		c || e.post(t);
	}, u = -Infinity, d = -Infinity, f = null, p = null, m = () => {
		let e = r?.live.get();
		r && e && (d = Date.now(), l({
			type: "live",
			from: t,
			window: n,
			live: e,
			failures: r.stageFailures.get()
		}));
	}, h = () => {
		p?.(), p = null, f && clearTimeout(f), f = null;
	}, g = () => Date.now() - u <= Ht, _ = () => {
		if (!g()) {
			h();
			return;
		}
		if (f) return;
		let e = d + 250 - Date.now();
		e <= 0 ? m() : f = setTimeout(() => {
			f = null, g() && m();
		}, e);
	}, v = () => {
		if (p || !r) return;
		let e = r.live.subscribe(_), t = r.stageFailures.subscribe(_);
		p = () => {
			e(), t();
		};
	}, y = (e, n, i) => {
		let a = r?.liveValues(i) ?? null;
		try {
			l({
				type: "values-answer",
				from: t,
				to: e,
				id: n,
				stageId: i,
				values: a
			});
		} catch {
			l({
				type: "values-answer",
				from: t,
				to: e,
				id: n,
				stageId: i,
				values: null
			});
		}
	};
	return e.listen((e) => {
		let n = Yt(e);
		if (n && n.from !== t) switch (n.type) {
			case "hello":
				u = Date.now(), m(), v();
				break;
			case "live": {
				let e = new Map(i);
				e.set(n.from, {
					windowId: n.from,
					window: n.window,
					live: n.live,
					failures: n.failures
				}), i = e;
				for (let e of [...a]) e();
				break;
			}
			case "values":
				n.to === t && y(n.from, n.id, n.stageId);
				break;
			case "values-answer": {
				let e = n.to === t ? o.get(n.id) : void 0;
				if (!e) break;
				clearTimeout(e.timer), o.delete(n.id), e.resolve(n.values);
				break;
			}
		}
	}), {
		hello: () => l({
			type: "hello",
			from: t
		}),
		remotes: () => i,
		subscribe: (e) => (a.add(e), () => void a.delete(e)),
		requestValues: (e, n) => new Promise((r) => {
			if (c) {
				r(null);
				return;
			}
			let i = s++, a = setTimeout(() => {
				o.delete(i), r(null);
			}, Ut);
			o.set(i, {
				resolve: r,
				timer: a
			}), l({
				type: "values",
				from: t,
				to: e,
				id: i,
				stageId: n
			});
		}),
		close: () => {
			c = !0, h();
			for (let { resolve: e, timer: t } of o.values()) clearTimeout(t), e(null);
			o.clear(), a.clear(), e.close();
		}
	};
}
function Zt(e, t) {
	let n = e?.live ? {
		windowId: null,
		window: "this window",
		live: e.live,
		failures: e.failures
	} : null;
	for (let e of t.values()) (!n || e.live.at > n.live.at) && (n = { ...e });
	return n;
}
//#endregion
//#region src/dev/sources.ts
var Qt = Math.random().toString(36).slice(2, 10);
function $t() {
	let e = n.navigation.ownModule();
	return e ? `the ${e.charAt(0).toUpperCase()}${e.slice(1)} window` : new URLSearchParams(window.location.search).get("devtools") === "1" ? "the Developer Tools window" : "the main window";
}
var en = {
	post: () => void 0,
	listen: () => void 0,
	close: () => void 0
}, tn = null, nn = null, rn = !1;
function an() {
	return rn ? (nn ??= Xt({
		port: en,
		windowId: Qt,
		windowLabel: "",
		render: void 0
	}), nn) : (tn ??= Xt({
		port: Wt() ?? en,
		windowId: Qt,
		windowLabel: $t(),
		render: n.devtools?.render
	}), tn);
}
function on() {
	rn = !1, an();
}
function sn() {
	tn?.close(), tn = null, rn = !0, P = null, Dn = null, gn = null, _n = !1;
}
function cn() {
	t.useEffect(() => {
		let e = () => an().hello();
		e();
		let t = setInterval(e, Vt);
		return () => clearInterval(t);
	}, []);
}
var ln = {}, un = [], dn = [], fn = () => () => void 0, pn = () => 0;
function mn(e, n) {
	let r = t.useCallback((t) => e ? e.subscribe(t) : () => void 0, [e]), i = t.useCallback(() => e ? e.get() : n, [e, n]);
	return t.useSyncExternalStore(r, i);
}
function hn() {
	let e = n.devtools?.pipeline;
	return e ? e.useRows(e.useOpenVersion().version) : un;
}
var gn = null, _n = !1, vn = /* @__PURE__ */ new Set();
function yn(e) {
	return vn.add(e), _n || (_n = !0, n.devtools?.appVersion().then((e) => {
		gn = e;
		for (let e of [...vn]) e();
	})), () => void vn.delete(e);
}
var bn = () => gn, xn = (e) => e;
function Sn() {
	let e = n.devtools?.render, r = mn(e?.live, null), i = mn(e?.stageFailures, ln), a = an(), o = t.useSyncExternalStore(a.subscribe, a.remotes);
	return t.useMemo(() => Zt({
		live: r,
		failures: i
	}, o), [
		r,
		i,
		o
	]);
}
var Cn = (e, t) => e.registry === t.registry && e.extensions === t.extensions && e.rows === t.rows && e.live === t.live && e.failures === t.failures && e.variables === t.variables && e.appVersion === t.appVersion && e.language === t.language, wn = (e) => e ? [
	e.programStages,
	e.dormant,
	e.overflowed
].map((e) => e.join(",")).join("|") : "", Tn = (e) => e.map((e) => e.kind === "stage" ? e.id : "").join(","), P = null;
function En() {
	let e = n.registry.use(xn), r = mn(n.devtools?.extensions, null), i = hn(), a = n.devtools?.variables, o = t.useSyncExternalStore(a?.subscribeChanges ?? fn, a?.changeCount ?? pn), s = t.useSyncExternalStore(yn, bn), c = Sn(), l = c?.live ?? null, u = c?.failures ?? ln, d = n.i18n.useT(), f = n.i18n.useLanguage(), p = {
		registry: e,
		extensions: r,
		rows: Tn(i),
		live: wn(l),
		failures: JSON.stringify(u),
		variables: o,
		appVersion: s,
		language: f
	};
	return (!P || !Cn(P.key, p)) && (P = {
		key: p,
		model: Fe({
			registry: e,
			extensions: r,
			rows: i,
			live: l,
			failures: u,
			variables: a?.inspect() ?? dn,
			appVersion: s
		}, d)
	}), P.model;
}
var Dn = null;
function On(e) {
	let n = k(), r = n((e) => e.showAll), i = n((e) => e.search), a = n((e) => e.collapsed), o = n((e) => e.selection), s = n((e) => e.registrationBand), c = Re(o, e), l = o === null ? null : c ?? s;
	t.useEffect(() => {
		let e = k().getState();
		c && c !== e.registrationBand && e.setRegistrationBand(c);
	}, [c]);
	let u = Dn;
	if (u && u.model === e && u.band === l && u.options.showAll === r && u.options.search === i && u.options.collapsed === a) return u.graph;
	let d = {
		showAll: r,
		search: i,
		collapsed: a,
		selection: l ? {
			kind: "node",
			id: l
		} : null
	};
	return Dn = {
		model: e,
		options: d,
		band: l,
		graph: Be(e, d)
	}, Dn.graph;
}
function kn(e, t) {
	return e.windowId === null ? Promise.resolve(n.devtools?.render?.liveValues(t) ?? null) : an().requestValues(e.windowId, t);
}
function An(e, n) {
	let [r, i] = t.useState(null), a = n?.live.at, o = t.useRef(n);
	return o.current = n, t.useEffect(() => {
		let t = o.current;
		if (!e || !t) return;
		let n = !0;
		return kn(t, e).then((t) => n && i({
			stageId: e,
			values: t
		})), () => {
			n = !1;
		};
	}, [
		e,
		n?.windowId,
		a
	]), r?.stageId === e ? r.values : null;
}
//#endregion
//#region src/dev/DevModule.tsx
function jn({ bandIds: e }) {
	let r = k(), i = r((e) => e.search), a = r((e) => e.showAll), o = r((e) => e.showEmpty), s = r.getState(), c = n.i18n.useT();
	return /* @__PURE__ */ t.createElement("div", { className: u("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle bg-surface-2 px-2 py-1.5") }, /* @__PURE__ */ t.createElement("span", { className: u("w-56 min-w-0") }, /* @__PURE__ */ t.createElement(n.ui.TextInput, {
		value: i,
		onChange: s.setSearch,
		placeholder: c("Search extensions and stages…"),
		className: u("bg-surface-1 focus:bg-surface-3")
	})), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: a,
		"aria-pressed": a,
		onClick: s.toggleShowAll
	}, c("All extensions")), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: o,
		"aria-pressed": o,
		onClick: s.toggleShowEmpty
	}, c("Empty phases")), /* @__PURE__ */ t.createElement("span", { className: u("flex-1") }), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: s.requestFit
	}, c("Fit")), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => s.setCollapsed(e, !0)
	}, c("Collapse all")), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => s.setCollapsed(e, !1)
	}, c("Expand all")));
}
function Mn() {
	cn();
	let e = En(), n = On(e), r = k(), i = r((e) => e.showEmpty), a = r((e) => e.selection), o = t.useMemo(() => at(n, { showEmptyPhases: i }), [n, i]), s = t.useMemo(() => Ve(n, a), [n, a]), c = t.useMemo(() => e.bands.map((e) => e.id), [e]);
	return /* @__PURE__ */ t.createElement("div", { className: u("flex h-full w-full flex-col bg-surface-1 text-[11px] text-text-primary") }, /* @__PURE__ */ t.createElement(jn, { bandIds: c }), /* @__PURE__ */ t.createElement("div", { className: u("relative min-h-0 flex-1") }, /* @__PURE__ */ t.createElement(wt, {
		layout: o,
		linked: s,
		selection: a
	})));
}
//#endregion
//#region src/detach.ts
var F = "core.devtools", Nn = "devtools", Pn = "safelight-devtools", Fn = "safelight-devtools-ctl";
function In() {
	return new URLSearchParams(window.location.search).get(Nn) === "1";
}
var I = null, L = null, Ln = "right";
function Rn(e) {
	Ln = e;
}
function zn() {
	if (n.dock.isPanelOpen("core.devtools")) return;
	let e = Ln === "float" ? void 0 : { direction: Ln };
	n.dock.togglePanel(F, e);
}
function Bn() {
	n.dock.isPanelOpen("core.devtools") && n.dock.togglePanel(F);
}
function Vn() {
	if (I && !I.closed) {
		I.focus();
		return;
	}
	let e = `${window.location.origin}${window.location.pathname}?${Nn}=1`, t = window.open(e, Pn, "width=760,height=600");
	t && (I = t, Bn(), t.focus());
}
function Hn() {
	(L ?? new BroadcastChannel("safelight-devtools-ctl")).postMessage({ type: "reattach" }), window.close();
}
function Un() {
	L || (L = new BroadcastChannel(Fn), L.onmessage = (e) => {
		e.data?.type === "reattach" && !In() && (I = null, zn());
	});
}
function Wn() {
	L?.close(), L = null, Ln = "right";
}
//#endregion
//#region src/format-arg.ts
function Gn(e, t = 0) {
	if (e === null) return "null";
	if (e === void 0) return "undefined";
	let n = typeof e;
	if (n === "string") return e;
	if (n === "number" || n === "boolean" || n === "bigint") return String(e);
	if (n === "function") return `ƒ ${e.name || "anonymous"}()`;
	if (n === "symbol") return e.toString();
	if (e instanceof Error) return e.stack || `${e.name}: ${e.message}`;
	if (typeof Element < "u" && e instanceof Element) {
		let t = e.id ? `#${e.id}` : "", n = e.className && typeof e.className == "string" ? `.${e.className.trim().split(/\s+/).join(".")}` : "";
		return `<${e.tagName.toLowerCase()}${t}${n}>`;
	}
	if (t > 2) return Array.isArray(e) ? "[…]" : "{…}";
	try {
		let t = /* @__PURE__ */ new WeakSet(), n = JSON.stringify(e, (e, n) => {
			if (typeof n == "object" && n) {
				if (t.has(n)) return "[Circular]";
				t.add(n);
			}
			return typeof n == "bigint" ? `${n}n` : typeof n == "function" ? `ƒ ${n.name || "anonymous"}()` : n;
		}, 0);
		return n === void 0 ? String(e) : n.length > 2e3 ? `${n.slice(0, 2e3)}…` : n;
	} catch {
		return String(e);
	}
}
//#endregion
//#region src/log-capture.ts
var Kn = 2e3, qn = null;
function R() {
	return qn ??= n.stores.create()(() => ({ entries: [] })), qn;
}
var Jn = "safelight-devtools-log", Yn = Math.random().toString(36).slice(2, 8), Xn = 1, z = null;
function Zn(e) {
	let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
	t.length && R().setState((e) => {
		let n = new Set(e.entries.map((e) => e.id)), r = t.filter((e) => !n.has(e.id));
		if (!r.length) return e;
		let i = [...e.entries, ...r].sort((e, t) => e.time - t.time);
		return { entries: i.length > 2e3 ? i.slice(i.length - Kn) : i };
	});
}
function B(e, t, n) {
	let r = {
		id: `${Yn}-${Xn++}`,
		level: e,
		parts: t,
		stack: n,
		time: Date.now()
	};
	Zn(r), z?.postMessage({
		kind: "entry",
		entry: r
	});
}
function Qn() {
	R().setState({ entries: [] });
}
var $n = (e) => e.map((e) => Gn(e)), er = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
], tr = !1, nr = /* @__PURE__ */ new Map(), V = null, H = null;
function rr() {
	if (!tr) {
		tr = !0;
		try {
			z = new BroadcastChannel(Jn), z.onmessage = (e) => {
				let t = e.data;
				if (t.kind === "entry") Zn(t.entry);
				else if (t.kind === "sync-response") Zn(t.entries);
				else if (t.kind === "sync-request") {
					let e = R().getState().entries;
					e.length && z?.postMessage({
						kind: "sync-response",
						entries: e.slice(-500)
					});
				}
			}, z.postMessage({ kind: "sync-request" });
		} catch {
			z = null;
		}
		for (let e of er) {
			let t = console[e];
			nr.set(e, t), console[e] = (...n) => {
				try {
					B(e, $n(n));
				} catch {}
				t.apply(console, n);
			};
		}
		V = (e) => {
			let t = e.error instanceof Error ? e.error : null;
			B("exception", [t ? `${t.name}: ${t.message}` : e.message || "Uncaught error"], t?.stack ?? (e.filename ? `at ${e.filename}:${e.lineno}:${e.colno}` : void 0));
		}, H = (e) => {
			let t = e.reason, n = t instanceof Error ? t : null;
			B("exception", [`Unhandled rejection: ${n ? `${n.name}: ${n.message}` : Gn(t)}`], n?.stack);
		}, window.addEventListener("error", V), window.addEventListener("unhandledrejection", H);
	}
}
function ir() {
	if (tr) {
		tr = !1;
		for (let e of er) {
			let t = nr.get(e);
			t && (console[e] = t);
		}
		nr.clear(), V && window.removeEventListener("error", V), H && window.removeEventListener("unhandledrejection", H), V = null, H = null, z?.close(), z = null;
	}
}
//#endregion
//#region src/Unavailable.tsx
var ar = "Not available in this version of Safelight.";
function or() {
	let e = n.i18n.useT();
	return /* @__PURE__ */ t.createElement("div", { className: u("p-3 text-text-muted") }, e(ar));
}
//#endregion
//#region src/PipelineTab.tsx
var sr = [
	{
		value: "srgb",
		label: "sRGB"
	},
	{
		value: "display-p3",
		label: "Display P3"
	},
	{
		value: "adobe-rgb",
		label: "Adobe RGB"
	},
	{
		value: "prophoto-rgb",
		label: "ProPhoto RGB"
	}
];
function cr(e, t) {
	return `${e?.encoding ?? (t === "scene" ? "linear" : "perceptual")}/${e?.primaries === "rec2020" ? "rec2020" : "rec709"}`;
}
var lr = {
	input: "input",
	result: "result",
	"pass-input": "what its passes read, not the frame"
}, ur = {
	always: "always",
	"while-active": "while in use",
	"per-mask": "inside each mask that uses it, blended by coverage",
	"fallback-preview": "fallback preview only",
	"non-srgb-output": "only when the output isn't sRGB",
	"no-float-targets": "only without float render targets or mipmaps"
};
function dr(e) {
	let t = [], n = /* @__PURE__ */ new Map(), r = [], i;
	for (let a of e) if (a.kind === "clamp" && a.reason !== "core") r.push(a);
	else if (i && (a.kind === "transform" || a.kind === "clamp")) i.under.push(a);
	else {
		let e = {
			head: a,
			under: []
		};
		t.push(e), a.kind === "core" && (i = e), a.kind === "stage" && n.set(a.id, e);
	}
	let a = t.find((e) => e.head.kind === "output");
	for (let e of r) {
		let r = "stageId" in e ? n.get(e.stageId) : a;
		r ? r.under.push(e) : t.push({
			head: e,
			under: []
		});
	}
	return t;
}
var fr = u("rounded bg-surface-3 px-1 text-text-secondary");
function pr({ row: e }) {
	let { domain: r } = e, i = n.i18n.useT(), a = [
		e.owner ?? "Safelight",
		i("{phase}, priority {priority}", {
			phase: e.phase,
			priority: e.priority
		}),
		...r ? [e.space ? cr(e.space, r) : i("{domain} values", { domain: r })] : [],
		...e.reads === "current" ? [i("reads the current image")] : [],
		...e.maskable && e.copies ? [e.copies === 1 ? i("per mask, 1 copy") : i("per mask, {count} copies", { count: e.copies })] : [],
		...e.maskable && !e.copies ? [i("maskable")] : []
	];
	return /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("div", { className: u("flex flex-wrap items-baseline gap-x-2") }, /* @__PURE__ */ t.createElement("span", { className: u("text-text-primary") }, e.name), /* @__PURE__ */ t.createElement("span", { className: u("font-code text-[11px] text-text-secondary") }, e.id)), /* @__PURE__ */ t.createElement("div", { className: u("flex flex-wrap gap-x-2.5 text-[11px] text-text-secondary") }, a.map((e) => /* @__PURE__ */ t.createElement("span", { key: e }, e))), e.note && /* @__PURE__ */ t.createElement("div", { className: u("text-[11px] text-text-secondary") }, e.note), e.floors.map((e, n) => /* @__PURE__ */ t.createElement("div", {
		key: n,
		className: u("font-code text-[11px] text-label-yellow")
	}, i("found in GLSL: {floor}", { floor: e }))));
}
function mr({ row: e, screen: r }) {
	let i = n.i18n.useT();
	return /* @__PURE__ */ t.createElement("div", null, /* @__PURE__ */ t.createElement("span", { className: fr }, `${i(lr[e.where])} · ${i(ur[e.when])}`), e.when === "non-srgb-output" && /* @__PURE__ */ t.createElement("span", { className: d(u("ml-1.5"), r.profile ? u("text-label-yellow") : u("text-text-muted")) }, r.profile ? i("Runs for this screen's monitor profile.") : i("Doesn't run for this screen.")), /* @__PURE__ */ t.createElement("span", { className: u("ml-1.5 text-text-muted") }, e.detail));
}
function hr({ row: e, screen: r }) {
	let i = n.i18n.useT(), a = r.profile ? i("{profile} (monitor profile)", { profile: r.profile }) : sr.find((e) => e.value === r.space)?.label ?? r.space;
	return /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("div", { className: u("flex items-baseline gap-2") }, /* @__PURE__ */ t.createElement("span", { className: u("text-text-muted") }, i("Output")), /* @__PURE__ */ t.createElement("span", { className: d(fr, u("text-[11px]")) }, e.mapped ? i("mapped") : i("clipped"))), /* @__PURE__ */ t.createElement("div", { className: u("text-[11px] text-text-secondary") }, e.detail), e.mapped && /* @__PURE__ */ t.createElement("div", { className: u("text-[11px] text-text-secondary") }, i("On this screen: {target}", { target: a })));
}
function gr({ row: e, screen: r }) {
	let i = n.i18n.useT();
	switch (e.kind) {
		case "core": return /* @__PURE__ */ t.createElement("div", { className: u("text-text-secondary") }, /* @__PURE__ */ t.createElement("span", null, e.label), e.note && /* @__PURE__ */ t.createElement("span", { className: u("ml-2 text-[11px]") }, e.note));
		case "stage": return /* @__PURE__ */ t.createElement(pr, { row: e });
		case "convert": return /* @__PURE__ */ t.createElement("div", { className: u("pl-3 font-code text-[11px] text-text-secondary") }, e.elided ? i("stays in {space}", { space: e.to }) : `${e.from} → ${e.to}`);
		case "clamp": return /* @__PURE__ */ t.createElement(mr, {
			row: e,
			screen: r
		});
		case "transform": return /* @__PURE__ */ t.createElement("div", { className: u("flex flex-wrap gap-x-2.5 text-text-secondary") }, /* @__PURE__ */ t.createElement("span", null, e.id === null ? i("Transform: Built-in") : i("Transform: {id}", { id: e.id })), e.flags.map((e) => /* @__PURE__ */ t.createElement("span", {
			key: e.flag,
			className: e.honoured ? void 0 : u("text-label-yellow")
		}, e.honoured ? i("{flag}: honoured", { flag: e.flag }) : i("{flag}: ignored on this version", { flag: e.flag }))));
		case "output": return /* @__PURE__ */ t.createElement(hr, {
			row: e,
			screen: r
		});
	}
}
function _r({ rows: e, versions: r, version: i, onVersion: a, photoVersion: o = null, screen: s = {
	space: "srgb",
	profile: null
}, popped: c = !1 }) {
	let l = t.useMemo(() => dr(e), [e]), d = n.i18n.useT(), f = o ? d("Open photo: v{version}", { version: o }) : d(c ? "Dock Developer Tools to see the open photo." : "No photo open");
	return /* @__PURE__ */ t.createElement("div", { className: u("flex h-full flex-col") }, /* @__PURE__ */ t.createElement("div", { className: u("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5") }, /* @__PURE__ */ t.createElement("span", { className: u("text-text-muted") }, d("Process version")), /* @__PURE__ */ t.createElement("div", { className: u("shrink-0") }, /* @__PURE__ */ t.createElement(n.ui.SegmentedControl, {
		size: "sm",
		value: String(i),
		onChange: (e) => {
			let t = r.find((t) => String(t) === e);
			t !== void 0 && a(t);
		},
		options: r.map((e) => ({
			value: String(e),
			label: `v${e}`
		}))
	})), /* @__PURE__ */ t.createElement("span", { className: u("ml-auto text-text-muted") }, f)), /* @__PURE__ */ t.createElement("ol", {
		"aria-label": d("Pipeline"),
		className: u("wrap-anywhere min-h-0 flex-1 overflow-y-auto")
	}, l.map(({ head: e, under: n }, r) => /* @__PURE__ */ t.createElement("li", {
		key: r,
		className: u("border-b border-border-subtle/50 px-2 py-1")
	}, /* @__PURE__ */ t.createElement(gr, {
		row: e,
		screen: s
	}), n.length > 0 && /* @__PURE__ */ t.createElement("ul", { className: u("mt-0.5 space-y-px pl-3 text-[11px]") }, n.map((e, n) => /* @__PURE__ */ t.createElement("li", { key: n }, /* @__PURE__ */ t.createElement(gr, {
		row: e,
		screen: s
	}))))))));
}
function vr() {
	let e = n.devtools?.pipeline;
	return e ? /* @__PURE__ */ t.createElement(yr, { pipeline: e }) : /* @__PURE__ */ t.createElement(or, null);
}
function yr({ pipeline: e }) {
	let { photoId: n, version: r } = e.useOpenVersion(), [i, a] = t.useState(null), o = `${n}:${r}`;
	i && i.on !== o && a(null);
	let s = i?.on === o ? i.version : r, c = e.useRows(s), l = e.useScreen();
	return /* @__PURE__ */ t.createElement(_r, {
		rows: c,
		versions: e.versions,
		version: s,
		onVersion: (e) => a({
			version: e,
			on: o
		}),
		photoVersion: n ? r : null,
		screen: l,
		popped: In()
	});
}
//#endregion
//#region src/VariablesTab.tsx
var br = 2e5;
function xr(e) {
	return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`;
}
var Sr = "this window";
function U(e, t, n) {
	let r = e.windowName(t.window);
	return r === Sr ? n("{extension} (this window)", { extension: t.extension }) : `${t.extension} (${r})`;
}
function Cr(e, t) {
	return new Date(e).toLocaleTimeString(t);
}
function wr() {
	let e = n.devtools?.variables;
	return e ? /* @__PURE__ */ t.createElement(Tr, {
		inspector: e,
		variables: n.variables
	}) : /* @__PURE__ */ t.createElement(or, null);
}
function Tr({ inspector: e, variables: r }) {
	let i = t.useSyncExternalStore(e.subscribeChanges, e.changeCount), a = t.useMemo(() => e.inspect(), [e, i]), [o, s] = t.useState(null), c = a.find((e) => e.snapshot.name === o) ?? a[0] ?? null, l = n.i18n.useT();
	return c ? /* @__PURE__ */ t.createElement("div", { className: u("@container h-full min-h-0") }, /* @__PURE__ */ t.createElement("div", { className: u("flex h-full min-h-0 @max-lg:flex-col") }, /* @__PURE__ */ t.createElement("div", { className: u("w-56 shrink-0 overflow-y-auto border-r border-border-subtle @max-lg:w-full @max-lg:max-h-32 @max-lg:border-r-0 @max-lg:border-b") }, /* @__PURE__ */ t.createElement(n.ui.List, { ariaLabel: l("Variables") }, a.map((r) => {
		let i = r.snapshot.name, a = r.history.filter((e) => e.outcome !== "accepted").length;
		return /* @__PURE__ */ t.createElement(n.ui.ListRow, {
			key: i,
			label: /* @__PURE__ */ t.createElement("span", { className: u("font-code") }, i),
			detail: /* @__PURE__ */ t.createElement(t.Fragment, null, l("rev {revision} · {size}", {
				revision: r.snapshot.revision.n,
				size: xr(r.size)
			}), a > 0 && /* @__PURE__ */ t.createElement("span", {
				className: u("ml-1"),
				"aria-label": l("{count} refused or lost", { count: a })
			}, /* @__PURE__ */ t.createElement(n.ui.Badge, { color: n.ui.tokens.labelYellow }, a))),
			subtitle: U(e, r.snapshot.writer, l),
			selected: c.snapshot.name === i,
			onClick: () => s(i)
		});
	}))), /* @__PURE__ */ t.createElement(Er, {
		key: c.snapshot.name,
		v: c,
		inspector: e,
		variables: r
	}))) : /* @__PURE__ */ t.createElement("div", { className: u("p-3 text-text-muted") }, l("No shared variables yet. Extensions create them with api.variables.register()."));
}
var W = u("text-text-muted");
function Er({ v: e, inspector: r, variables: i }) {
	let [a, o] = t.useState(null), [s, c] = t.useState(null), l = n.i18n.useT(), d = n.i18n.useLanguage(), f = e.snapshot, p = t.useMemo(() => JSON.stringify(f.value, null, 2), [f.value]), m = p.length > br ? `${p.slice(0, br)}\n${l("… cut off: {size} of JSON", { size: xr(p.length) })}` : p, h = [...e.history].reverse().find((e) => e.outcome === "accepted"), g = () => {
		let e = i.get(f.name);
		o(JSON.stringify(e?.value ?? null, null, 2)), c(null);
	}, _ = () => {
		let e;
		try {
			e = JSON.parse(a ?? "");
		} catch (e) {
			c(l("Not valid JSON: {message}", { message: e instanceof Error ? e.message : String(e) }));
			return;
		}
		let t = i.set(f.name, e);
		t.ok ? (o(null), c(l("Saved as revision {revision}.", { revision: t.revision.n }))) : t.reason === "stale" ? c(l("{writer} changed it since you opened the editor. Cancel and edit again to start from the new value.", { writer: U(r, t.current.writer, l) })) : t.reason === "invalid" ? c(l("Refused: {message}.", { message: t.message })) : c(l("Refused: nobody has registered this variable."));
	}, v = (e) => {
		switch (e.outcome) {
			case "accepted": return l("accepted");
			case "stale": return e.other ? l("refused: hadn't seen rev {revision} by {writer}", {
				revision: e.revision.n,
				writer: U(r, e.other, l)
			}) : l("refused: hadn't seen rev {revision}", { revision: e.revision.n });
			case "invalid": return e.message === void 0 ? l("refused: not JSON data") : l("refused: {message}", { message: e.message });
			case "lost": return e.other ? l("lost to {writer}", { writer: U(r, e.other, l) }) : l("lost to another window");
		}
	};
	return /* @__PURE__ */ t.createElement("div", { className: u("flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-y-auto p-2 wrap-anywhere") }, /* @__PURE__ */ t.createElement("dl", { className: u("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5") }, /* @__PURE__ */ t.createElement("dt", { className: W }, l("Name")), /* @__PURE__ */ t.createElement("dd", { className: u("font-code") }, f.name), f.description && /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("dt", { className: W }, l("Description")), /* @__PURE__ */ t.createElement("dd", null, f.description)), /* @__PURE__ */ t.createElement("dt", { className: W }, l("Registered by")), /* @__PURE__ */ t.createElement("dd", null, U(r, f.registeredBy, l)), /* @__PURE__ */ t.createElement("dt", { className: W }, l("Last write")), /* @__PURE__ */ t.createElement("dd", null, h ? l("{writer}, revision {revision}, {time}", {
		writer: U(r, f.writer, l),
		revision: f.revision.n,
		time: Cr(h.time, d)
	}) : l("{writer}, revision {revision}", {
		writer: U(r, f.writer, l),
		revision: f.revision.n
	})), /* @__PURE__ */ t.createElement("dt", { className: W }, l("Subscribers here")), /* @__PURE__ */ t.createElement("dd", null, e.subscribers.length > 0 ? e.subscribers.join(", ") : l("none"))), /* @__PURE__ */ t.createElement("details", { open: !0 }, /* @__PURE__ */ t.createElement("summary", { className: u("cursor-pointer text-text-muted") }, l("Value")), /* @__PURE__ */ t.createElement("div", { className: u("my-1 flex items-center gap-2") }, a === null ? /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: g
	}, l("Edit value")) : /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "primary",
		onClick: _
	}, l("Save")), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => {
			o(null), c(null);
		}
	}, l("Cancel")))), a === null ? /* @__PURE__ */ t.createElement("pre", { className: u("max-h-64 overflow-auto rounded bg-surface-2 p-1.5 font-code text-[11px]") }, m) : /* @__PURE__ */ t.createElement(n.ui.TextArea, {
		mono: !0,
		"aria-label": l("New value (JSON)"),
		value: a,
		onChange: o,
		className: u("h-40")
	}), s && /* @__PURE__ */ t.createElement("p", { className: u("mt-1 text-text-secondary") }, s)), /* @__PURE__ */ t.createElement("section", null, /* @__PURE__ */ t.createElement("div", { className: u("mb-1 text-text-muted") }, l("History (newest first)")), /* @__PURE__ */ t.createElement("table", { className: u("w-full") }, /* @__PURE__ */ t.createElement("tbody", null, [...e.history].reverse().map((e, n) => /* @__PURE__ */ t.createElement("tr", {
		key: `${e.time}-${n}`,
		className: e.outcome === "accepted" ? void 0 : u("text-label-yellow")
	}, /* @__PURE__ */ t.createElement("td", { className: u("pr-2 align-top text-text-muted") }, Cr(e.time, d)), /* @__PURE__ */ t.createElement("td", { className: u("pr-2 align-top") }, U(r, e.writer, l)), /* @__PURE__ */ t.createElement("td", { className: u("pr-2 align-top") }, l("rev {revision}", { revision: e.revision.n })), /* @__PURE__ */ t.createElement("td", { className: u("align-top") }, v(e))))))));
}
//#endregion
//#region src/DevToolsPanel.tsx
var Dr = [
	"Console",
	"Issues",
	"System",
	"Storage",
	"Variables",
	"Pipeline",
	"Native"
], Or = (e) => Dr.find((t) => t === e) ?? "Console", kr = {
	log: u("text-text-primary"),
	info: u("text-label-blue"),
	debug: u("text-text-muted"),
	warn: u("text-label-yellow"),
	error: u("text-label-red"),
	exception: u("text-label-red"),
	input: u("text-accent"),
	result: u("text-label-green")
}, Ar = {
	log: "",
	info: "ⓘ",
	debug: "",
	warn: "▲",
	error: "✕",
	exception: "✕",
	input: "›",
	result: "‹"
}, jr = (e) => e.level === "warn" || e.level === "error" || e.level === "exception";
function Mr() {
	return In() ? /* @__PURE__ */ t.createElement(Lr, null) : /* @__PURE__ */ t.createElement(Nr, null);
}
function Nr() {
	let { side: e } = n.dock.usePanelPlacement();
	return t.useEffect(() => Rn(e), [e]), /* @__PURE__ */ t.createElement(Pr, null);
}
function Pr({ fill: e = !1 } = {}) {
	let [r, i] = t.useState("Console"), a = R()((e) => e.entries), o = t.useMemo(() => a.filter(jr).length, [a]), s = !In() && !n.devtools?.native && !n.devtools?.electron, c = n.i18n.useT();
	return /* @__PURE__ */ t.createElement("div", { className: d(u("flex flex-col text-[11px]"), u(e ? "h-full" : "h-[420px]")) }, /* @__PURE__ */ t.createElement("div", { className: u("shrink-0 bg-surface-2") }, /* @__PURE__ */ t.createElement(n.ui.Tabs, {
		ariaLabel: c("Developer Tools"),
		value: r,
		onChange: (e) => i(Or(e)),
		tabs: Dr.map((e) => ({
			value: e,
			label: e === "Issues" && o > 0 ? /* @__PURE__ */ t.createElement(t.Fragment, null, c(e), /* @__PURE__ */ t.createElement("span", { className: u("ml-1") }, /* @__PURE__ */ t.createElement(n.ui.Badge, { color: n.ui.tokens.labelRed }, o > 999 ? "999+" : o))) : c(e)
		})),
		right: s ? /* @__PURE__ */ t.createElement(n.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: c("Open in a separate window"),
			onClick: Vn
		}, "⧉") : void 0
	})), /* @__PURE__ */ t.createElement("div", { className: u("min-h-0 flex-1") }, r === "Console" && /* @__PURE__ */ t.createElement(zr, { entries: a }), r === "Issues" && /* @__PURE__ */ t.createElement(zr, {
		entries: a,
		issuesOnly: !0
	}), r === "System" && /* @__PURE__ */ t.createElement(Vr, null), r === "Storage" && /* @__PURE__ */ t.createElement(Hr, null), r === "Variables" && /* @__PURE__ */ t.createElement(wr, null), r === "Pipeline" && /* @__PURE__ */ t.createElement(vr, null), r === "Native" && /* @__PURE__ */ t.createElement(Gr, null)));
}
function Fr(e) {
	return {
		WebkitAppRegion: "drag",
		...e === "darwin" ? { paddingLeft: 78 } : { paddingRight: 138 }
	};
}
var Ir = { WebkitAppRegion: "no-drag" };
function Lr() {
	n.titleBar.useOverlay("--color-surface-2");
	let e = n.i18n.useT();
	return t.useEffect(() => {
		document.title = e("Safelight — Developer Tools");
	}, [e]), /* @__PURE__ */ t.createElement("div", { className: u("flex h-screen flex-col bg-surface-1 text-text-primary") }, /* @__PURE__ */ t.createElement("div", {
		className: u("flex h-[38px] shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3"),
		style: Fr(n.devtools?.native?.platform)
	}, /* @__PURE__ */ t.createElement("span", { className: u("text-[11px] uppercase tracking-widest text-text-secondary") }, e("Developer Tools")), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		style: Ir,
		title: e("Close and re-dock in the main window"),
		onClick: Hn
	}, "⧉ ", e("Re-dock"))), /* @__PURE__ */ t.createElement("div", { className: u("min-h-0 flex-1") }, /* @__PURE__ */ t.createElement(Pr, { fill: !0 })));
}
var Rr = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
];
function zr({ entries: e, issuesOnly: r = !1 }) {
	let [i, a] = t.useState(""), [o, s] = t.useState(new Set(Rr)), [c, l] = t.useState(!0), [f, p] = t.useState(null), m = t.useRef(null), h = n.i18n.useT(), g = t.useMemo(() => {
		let t = i.trim().toLowerCase();
		return e.filter((e) => {
			if (r) {
				if (!jr(e)) return !1;
			} else if (!o.has(e.level) && e.level !== "exception" && e.level !== "input" && e.level !== "result") return !1;
			return !(t && !e.parts.join(" ").toLowerCase().includes(t));
		});
	}, [
		e,
		i,
		o,
		r
	]), _ = g[g.length - 1]?.id;
	t.useEffect(() => {
		c && m.current && (m.current.scrollTop = m.current.scrollHeight);
	}, [
		g.length,
		_,
		c
	]);
	let v = (e) => s((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	return /* @__PURE__ */ t.createElement("div", { className: u("flex h-full flex-col") }, /* @__PURE__ */ t.createElement("div", { className: u("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5") }, /* @__PURE__ */ t.createElement(n.ui.TextInput, {
		value: i,
		onChange: a,
		placeholder: h("Filter…"),
		className: u("min-w-0 grow basis-40")
	}), !r && Rr.map((e) => /* @__PURE__ */ t.createElement(n.ui.Button, {
		key: e,
		size: "sm",
		variant: "ghost",
		active: o.has(e),
		"aria-pressed": o.has(e),
		title: h("Toggle {level}", { level: e }),
		onClick: () => v(e)
	}, e)), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: c,
		"aria-pressed": c,
		title: h("Autoscroll to newest"),
		onClick: () => l((e) => !e)
	}, "↓"), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "ghost",
		title: h("Clear log"),
		onClick: Qn
	}, h("Clear"))), /* @__PURE__ */ t.createElement("div", {
		ref: m,
		className: u("min-h-0 flex-1 overflow-y-auto font-code")
	}, g.length === 0 ? /* @__PURE__ */ t.createElement("div", { className: u("px-3 py-4 text-center text-text-muted") }, h(r ? "No warnings or errors." : "No console output yet.")) : g.map((e) => {
		let n = !!e.stack, r = f === e.id;
		return /* @__PURE__ */ t.createElement("div", {
			key: e.id,
			onClick: () => n && p(r ? null : e.id),
			className: d(u("flex gap-1.5 border-b border-border-subtle/50 px-2 py-1"), e.level === "error" || e.level === "exception" ? u("bg-label-red/5") : e.level === "warn" ? u("bg-label-yellow/5") : null, n && u("cursor-pointer"))
		}, /* @__PURE__ */ t.createElement("span", { className: d(u("w-3 shrink-0 text-center"), kr[e.level]) }, Ar[e.level]), /* @__PURE__ */ t.createElement("span", { className: u("shrink-0 text-text-muted") }, Kr(e.time)), /* @__PURE__ */ t.createElement("div", { className: u("min-w-0 flex-1") }, /* @__PURE__ */ t.createElement("span", { className: d(u("whitespace-pre-wrap break-words"), kr[e.level]) }, e.parts.join(" ")), n && r && /* @__PURE__ */ t.createElement("pre", { className: u("mt-1 whitespace-pre-wrap break-words text-[11px] text-text-muted") }, e.stack)));
	})), !r && /* @__PURE__ */ t.createElement(Br, null));
}
function Br() {
	let [e, r] = t.useState(""), [i, a] = t.useState([]), [o, s] = t.useState(-1), c = n.i18n.useT(), l = () => {
		let t = e.trim();
		if (t) {
			B("input", [t]), a((e) => [...e, t]), s(-1), r("");
			try {
				B("result", [Gn((0, eval)(t))]);
			} catch (e) {
				B("exception", [e instanceof Error ? `${e.name}: ${e.message}` : Gn(e)], e instanceof Error ? e.stack : void 0);
			}
		}
	};
	return /* @__PURE__ */ t.createElement("div", { className: u("flex shrink-0 items-center gap-1.5 border-t border-border-subtle bg-surface-2 px-2 py-1") }, /* @__PURE__ */ t.createElement("span", { className: u("text-accent") }, "›"), /* @__PURE__ */ t.createElement(n.ui.TextInput, {
		value: e,
		onChange: r,
		onKeyDown: (e) => {
			if (e.key === "Enter") e.preventDefault(), l();
			else if (e.key === "ArrowUp" && i.length) {
				e.preventDefault();
				let t = o < 0 ? i.length - 1 : Math.max(0, o - 1);
				s(t), r(i[t]);
			} else if (e.key === "ArrowDown" && o >= 0) {
				e.preventDefault();
				let t = o + 1;
				t >= i.length ? (s(-1), r("")) : (s(t), r(i[t]));
			}
		},
		placeholder: c("Evaluate JavaScript…"),
		"aria-label": c("Evaluate JavaScript"),
		spellCheck: !1,
		autoComplete: "off",
		className: u("min-w-0 flex-1 font-code")
	}));
}
var G = u("border-b border-border-subtle px-2 py-1.5");
function Vr() {
	let [e, r] = t.useState([]), [i, a] = t.useState(null), o = n.i18n.useT(), s = t.useCallback(async () => {
		let e = n.devtools, t = e?.native, i = [], s = e ? await e.appVersion() : "";
		i.push({
			label: o("App version"),
			value: s || o("unknown")
		}), i.push({
			label: o("Runtime"),
			value: t ? `Electron ${t.versions.electron} · Chromium ${t.versions.chrome}` : o("Browser (no Electron bridge)")
		}), i.push({
			label: o("Platform"),
			value: t?.platform ?? navigator.platform
		}), i.push({
			label: o("User agent"),
			value: navigator.userAgent
		}), i.push({
			label: o("Language"),
			value: navigator.language
		});
		let c = window.crossOriginIsolated === !0;
		i.push({
			label: o("Cross-origin isolated"),
			value: o(c ? "true (SharedArrayBuffer OK)" : "false — RAW decode degraded")
		}), i.push({
			label: o("Hardware threads"),
			value: String(navigator.hardwareConcurrency ?? "?")
		}), i.push({
			label: o("Screen"),
			value: o("{width}×{height} · DPR {dpr} · {innerWidth}×{innerHeight} viewport", {
				width: screen.width,
				height: screen.height,
				dpr: window.devicePixelRatio,
				innerWidth: window.innerWidth,
				innerHeight: window.innerHeight
			})
		});
		let l = e?.webglInfo() ?? null;
		l ? (i.push({
			label: o("WebGL vendor"),
			value: l.vendor
		}), i.push({
			label: o("WebGL renderer"),
			value: l.renderer
		}), i.push({
			label: o("GLSL version"),
			value: l.glsl
		}), i.push({
			label: o("Max texture size"),
			value: String(l.maxTexture)
		})) : i.push({
			label: "WebGL",
			value: o("unavailable")
		});
		let u = performance.memory;
		if (u && i.push({
			label: o("JS heap"),
			value: o("{used} / {limit} limit", {
				used: qr(u.usedJSHeapSize),
				limit: qr(u.jsHeapSizeLimit)
			})
		}), i.push({
			label: o("localStorage keys"),
			value: String(localStorage.length)
		}), r(i), t?.gpuInfo) try {
			a(await t.gpuInfo());
		} catch {
			a(null);
		}
	}, [o]);
	return t.useEffect(() => {
		s();
	}, [s]), /* @__PURE__ */ t.createElement("div", { className: u("h-full overflow-y-auto") }, /* @__PURE__ */ t.createElement("div", { className: G }, /* @__PURE__ */ t.createElement(n.ui.Section, {
		title: o("Environment"),
		right: /* @__PURE__ */ t.createElement(n.ui.Button, {
			size: "sm",
			variant: "ghost",
			onClick: () => void s()
		}, "↻ ", o("Refresh"))
	}, /* @__PURE__ */ t.createElement("table", { className: u("w-full") }, /* @__PURE__ */ t.createElement("tbody", null, e.map((e) => /* @__PURE__ */ t.createElement("tr", {
		key: e.label,
		className: u("border-b border-border-subtle/50 align-top")
	}, /* @__PURE__ */ t.createElement("td", { className: u("w-36 shrink-0 px-2 py-1 text-text-secondary") }, e.label), /* @__PURE__ */ t.createElement("td", { className: u("px-2 py-1 font-code text-text-primary") }, /* @__PURE__ */ t.createElement("span", { className: u("break-all") }, e.value)))))))), i && /* @__PURE__ */ t.createElement("div", { className: G }, /* @__PURE__ */ t.createElement(n.ui.Section, { title: o("GPU feature status") }, /* @__PURE__ */ t.createElement("table", { className: u("w-full") }, /* @__PURE__ */ t.createElement("tbody", null, Object.entries(i).map(([e, n]) => /* @__PURE__ */ t.createElement("tr", {
		key: e,
		className: u("border-b border-border-subtle/50")
	}, /* @__PURE__ */ t.createElement("td", { className: u("wrap-anywhere px-2 py-1 text-text-secondary") }, e), /* @__PURE__ */ t.createElement("td", { className: d(u("whitespace-nowrap px-2 py-1 font-code"), /software|disabled|unavailable/i.test(n) ? u("text-label-yellow") : u("text-label-green")) }, n))))))));
}
function Hr() {
	let [e, r] = t.useState([]), [i, a] = t.useState(null), [o, s] = t.useState(""), [c, l] = t.useState(null), f = n.i18n.useT(), p = t.useCallback(() => {
		let e = [];
		for (let t = 0; t < localStorage.length; t++) {
			let n = localStorage.key(t);
			n && e.push(n);
		}
		e.sort(), r(e);
	}, []);
	t.useEffect(p, [p]);
	let m = (e) => {
		a(e), s(localStorage.getItem(e) ?? ""), l(null);
	}, h = () => {
		if (i != null) try {
			localStorage.setItem(i, o), l(null), p();
		} catch (e) {
			l(f("Save failed: {message}", { message: e instanceof Error ? e.message : String(e) }));
		}
	}, g = (e) => {
		localStorage.removeItem(e), i === e && a(null), p();
	};
	return /* @__PURE__ */ t.createElement("div", { className: u("flex h-full flex-col") }, /* @__PURE__ */ t.createElement("div", { className: d(u("shrink-0"), G) }, /* @__PURE__ */ t.createElement(n.ui.Section, {
		title: f("localStorage · {count} keys", { count: e.length }),
		right: /* @__PURE__ */ t.createElement(n.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: f("Refresh keys"),
			onClick: p
		}, "↻")
	}, null)), /* @__PURE__ */ t.createElement("div", { className: u("flex min-h-0 flex-1") }, /* @__PURE__ */ t.createElement("div", { className: u("w-1/2 shrink-0 overflow-y-auto border-r border-border-subtle") }, e.map((e) => /* @__PURE__ */ t.createElement("div", {
		key: e,
		onClick: () => m(e),
		className: d(u("group flex items-center justify-between gap-1 px-2 py-1"), u(i === e ? "bg-surface-3" : "hover:bg-surface-2"))
	}, /* @__PURE__ */ t.createElement("span", {
		className: d(u("min-w-0 flex-1 cursor-pointer truncate font-code"), e.startsWith("sl_") ? u("text-text-primary") : u("text-text-muted")),
		title: e
	}, e), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "danger",
		title: f("Delete key"),
		"aria-label": f("Delete {key}", { key: e }),
		className: u("shrink-0 opacity-0 group-hover:opacity-100"),
		onClick: (t) => {
			t.stopPropagation(), g(e);
		}
	}, "×")))), /* @__PURE__ */ t.createElement("div", { className: u("flex min-w-0 flex-1 flex-col p-2") }, i == null ? /* @__PURE__ */ t.createElement("div", { className: u("m-auto text-text-muted") }, f("Select a key to inspect.")) : /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement("div", {
		className: u("mb-1 truncate font-code text-text-secondary"),
		title: i
	}, i), /* @__PURE__ */ t.createElement(n.ui.TextArea, {
		mono: !0,
		value: o,
		onChange: s,
		className: u("min-h-0 flex-1")
	}), /* @__PURE__ */ t.createElement("div", { className: u("mt-1.5 flex items-center justify-end gap-1.5") }, c && /* @__PURE__ */ t.createElement("span", { className: u("mr-auto text-label-red") }, c), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "secondary",
		onClick: () => void navigator.clipboard?.writeText(o)
	}, f("Copy")), /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "primary",
		onClick: h
	}, f("Save")))))));
}
function K({ onClick: e, title: r, children: i }) {
	return /* @__PURE__ */ t.createElement(n.ui.Button, {
		size: "sm",
		variant: "secondary",
		title: r,
		onClick: e
	}, i);
}
var Ur = u("px-2 py-1 text-right font-normal"), Wr = u("px-2 py-1 text-right text-text-secondary");
function Gr() {
	let e = n.devtools?.electron, r = n.devtools?.native, [i, a] = t.useState(null), [o, s] = t.useState(null), c = n.i18n.useT(), l = t.useCallback(async () => {
		if (r?.metrics) try {
			a(await r.metrics());
		} catch {
			a(null);
		}
	}, [r]);
	if (t.useEffect(() => {
		l();
	}, [l]), !e && !r) return /* @__PURE__ */ t.createElement("div", { className: u("flex h-full items-center justify-center px-6 text-center text-text-muted") }, c("Native tools require the Safelight desktop app. In a browser, use your browser's own DevTools (F12)."));
	let d = async (e, t) => {
		try {
			await e(), s(null);
		} catch (e) {
			s(c("{action} failed: {message}", {
				action: t,
				message: e instanceof Error ? e.message : String(e)
			}));
		}
	};
	return /* @__PURE__ */ t.createElement("div", { className: u("flex h-full flex-col overflow-y-auto") }, /* @__PURE__ */ t.createElement("div", { className: G }, /* @__PURE__ */ t.createElement(n.ui.Section, { title: "DevTools" }, /* @__PURE__ */ t.createElement("div", { className: u("flex flex-wrap gap-1.5") }, e ? /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement(K, {
		title: c("Open DevTools in its own window"),
		onClick: () => void d(() => e.open("detach"), c("Open DevTools"))
	}, c("Open"), " ⧉"), /* @__PURE__ */ t.createElement(K, {
		title: c("Open DevTools docked along the bottom of this window"),
		onClick: () => void d(() => e.open("bottom"), c("Dock bottom"))
	}, c("Dock bottom")), /* @__PURE__ */ t.createElement(K, {
		title: c("Show or hide DevTools"),
		onClick: () => void d(() => e.toggle(), c("Toggle"))
	}, c("Toggle")), /* @__PURE__ */ t.createElement(K, {
		title: c("Close DevTools"),
		onClick: () => void d(() => e.close(), c("Close"))
	}, c("Close"))) : /* @__PURE__ */ t.createElement("span", { className: u("text-text-muted") }, c("DevTools control unavailable (older desktop build)."))))), /* @__PURE__ */ t.createElement("div", { className: G }, /* @__PURE__ */ t.createElement(n.ui.Section, { title: c("Renderer") }, /* @__PURE__ */ t.createElement("div", { className: u("flex flex-wrap gap-1.5") }, /* @__PURE__ */ t.createElement(K, { onClick: () => e ? void d(() => e.reload(!1), c("Reload")) : location.reload() }, c("Reload")), e && /* @__PURE__ */ t.createElement(K, { onClick: () => void d(() => e.reload(!0), c("Hard reload")) }, c("Hard reload"))))), /* @__PURE__ */ t.createElement("div", { className: G }, /* @__PURE__ */ t.createElement(n.ui.Section, {
		title: c("Process metrics"),
		right: /* @__PURE__ */ t.createElement(n.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: c("Refresh metrics"),
			onClick: () => void l()
		}, "↻")
	}, i ? /* @__PURE__ */ t.createElement("table", { className: u("w-full font-code") }, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", { className: u("text-text-muted") }, /* @__PURE__ */ t.createElement("th", { className: u("px-2 py-1 text-left font-normal") }, c("Process")), /* @__PURE__ */ t.createElement("th", { className: Ur }, "PID"), /* @__PURE__ */ t.createElement("th", { className: Ur }, c("CPU %")), /* @__PURE__ */ t.createElement("th", { className: Ur }, c("Memory")))), /* @__PURE__ */ t.createElement("tbody", null, i.map((e) => /* @__PURE__ */ t.createElement("tr", {
		key: e.pid,
		className: u("border-t border-border-subtle/50")
	}, /* @__PURE__ */ t.createElement("td", { className: u("px-2 py-1 text-text-primary") }, e.type), /* @__PURE__ */ t.createElement("td", { className: Wr }, e.pid), /* @__PURE__ */ t.createElement("td", { className: Wr }, e.cpuPercent.toFixed(1)), /* @__PURE__ */ t.createElement("td", { className: Wr }, e.memoryMB.toFixed(0), " MB"))))) : /* @__PURE__ */ t.createElement("div", { className: u("text-text-muted") }, c("Metrics unavailable (older desktop build).")))), o && /* @__PURE__ */ t.createElement("div", { className: u("px-2 py-2 text-label-yellow") }, o));
}
function Kr(e) {
	let t = new Date(e), n = (e, t = 2) => String(e).padStart(t, "0");
	return `${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}.${n(t.getMilliseconds(), 3)}`;
}
var qr = (e) => `${(e / 1048576).toFixed(1)} MB`;
//#endregion
//#region src/dev/panels/TabPanels.tsx
function Jr({ children: e }) {
	return /* @__PURE__ */ t.createElement("div", { className: u("h-full text-[11px] text-text-primary") }, e);
}
function Yr() {
	return /* @__PURE__ */ t.createElement(Jr, null, /* @__PURE__ */ t.createElement(wr, null));
}
function Xr() {
	return /* @__PURE__ */ t.createElement(Jr, null, /* @__PURE__ */ t.createElement(vr, null));
}
function Zr() {
	let e = R()((e) => e.entries);
	return /* @__PURE__ */ t.createElement(Jr, null, /* @__PURE__ */ t.createElement(zr, { entries: e }));
}
//#endregion
//#region src/dev/panels/ExtensionsPanel.tsx
var Qr = {
	running: u("text-accent"),
	neutral: u("text-text-secondary"),
	dim: u("text-text-secondary"),
	problem: u("text-label-yellow"),
	failure: u("text-label-red")
};
function $r() {
	let e = En(), r = On(e), i = k()((e) => e.selection), a = i?.kind === "node" ? i.id : null, o = t.useMemo(() => new Map(r.bands.map((e) => [e.id, e])), [r]), s = n.devtools?.extensions?.reloadDev, c = n.i18n.useT(), l = (e, t) => {
		let n = k().getState(), r = o.get(e.id);
		r || (n.setSearch(""), n.setShowAll(!0)), t !== e.id && (r?.collapsed ?? Ie(e, n.collapsed)) && n.setCollapsed([e.id], !1), n.select({
			kind: "node",
			id: t
		}), n.focusOn(t);
	};
	return /* @__PURE__ */ t.createElement("div", { className: u("h-full overflow-y-auto py-1 text-[11px]") }, /* @__PURE__ */ t.createElement(n.ui.List, { ariaLabel: c("Extensions") }, e.bands.flatMap((e) => [/* @__PURE__ */ t.createElement(n.ui.ListRow, {
		key: e.id,
		leading: /* @__PURE__ */ t.createElement("span", {
			className: u("shrink-0 rounded-full"),
			style: {
				width: 8,
				height: 8,
				background: O(e.extensionId, n.ui.tokens)
			}
		}),
		label: /* @__PURE__ */ t.createElement("span", { className: u("text-text-primary") }, e.name),
		detail: /* @__PURE__ */ t.createElement("span", { className: Qr[e.status.tone] }, c(e.status.label)),
		subtitle: e.status.message ? /* @__PURE__ */ t.createElement("span", { className: u("text-label-red") }, e.status.message) : void 0,
		selected: a === e.id,
		onClick: () => l(e, e.id),
		actions: e.source === "dev" && s ? [{
			label: c("Reload {name}", { name: e.name }),
			icon: "↻",
			title: c("Reload from the dev folder"),
			onClick: () => void s(e.extensionId)
		}] : void 0
	}), ...e.stages.map((n) => /* @__PURE__ */ t.createElement(ei, {
		key: n.id,
		stage: n,
		selected: a === n.id,
		onClick: () => l(e, n.id)
	}))])));
}
function ei({ stage: e, selected: r, onClick: i }) {
	let { tone: a, label: o, reason: s } = e.state, c = a === "failure" || a === "problem", l = n.i18n.useT();
	return /* @__PURE__ */ t.createElement(n.ui.ListRow, {
		indent: 1,
		title: `${e.stageId}: ${s}`,
		label: e.name,
		detail: /* @__PURE__ */ t.createElement("span", { className: Qr[a] }, l(o)),
		subtitle: c ? /* @__PURE__ */ t.createElement("span", { className: Qr[a] }, s) : void 0,
		selected: r,
		onClick: i
	});
}
//#endregion
//#region src/dev/panels/InspectorPanel.tsx
var q = u("text-text-secondary"), J = u("font-code text-[11px]");
function Y({ title: e, children: r }) {
	return /* @__PURE__ */ t.createElement("section", { className: u("border-b border-border-subtle/50 px-2 py-1.5") }, /* @__PURE__ */ t.createElement(n.ui.Section, { title: e }, r));
}
function X({ rows: e }) {
	return /* @__PURE__ */ t.createElement("dl", { className: u("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5") }, e.map(([e, n, r]) => /* @__PURE__ */ t.createElement(t.Fragment, { key: e }, /* @__PURE__ */ t.createElement("dt", {
		className: q,
		title: r
	}, e), /* @__PURE__ */ t.createElement("dd", { className: u("min-w-0 break-words") }, n))));
}
var Z = "—";
function ti(e) {
	return String(Number.isInteger(e) ? e : Number(e.toPrecision(4)));
}
function ni(t, n = e) {
	if (t == null) return Z;
	if (typeof t == "number") return ti(t);
	if (typeof t == "boolean") return String(t);
	let r = ce(t);
	if (r) {
		let e = r.slice(0, 8).map((e) => typeof e == "number" ? ti(e) : String(e)).join(", ");
		return r.length > 8 ? n("[{values}, … {count} in all]", {
			values: e,
			count: r.length
		}) : `[${e}]`;
	}
	let i = JSON.stringify(t) ?? String(t);
	return i.length > 120 ? `${i.slice(0, 120)}…` : i;
}
var ri = (e, t, n) => e ? n in e ? e[n] : e[`${t}.${n}`] : void 0;
function ii() {
	let e = En(), r = On(e), i = k()((e) => e.selection), a = Sn(), o = n.i18n.useT(), s;
	if (!i) s = /* @__PURE__ */ t.createElement("div", { className: u("p-3 text-text-muted") }, o("Select a node, port or edge in the graph."));
	else if (i.kind === "edge") {
		let n = r.edges.find((e) => e.id === i.id);
		s = n ? /* @__PURE__ */ t.createElement(mi, {
			edge: n,
			model: e
		}) : /* @__PURE__ */ t.createElement(ai, null);
	} else {
		let n = i.kind === "node" ? i.id : i.node, o = /* @__PURE__ */ t.createElement(oi, {
			id: n,
			model: e,
			graph: r,
			source: a
		});
		s = i.kind === "port" ? /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement(hi, {
			node: n,
			port: i.port,
			graph: r,
			model: e
		}), o) : o;
	}
	return /* @__PURE__ */ t.createElement("div", { className: u("h-full overflow-y-auto text-[11px]") }, s);
}
function ai() {
	let e = n.i18n.useT();
	return /* @__PURE__ */ t.createElement("div", { className: u("p-3 text-text-muted") }, e("The selection is no longer in the graph."));
}
function oi({ id: e, model: n, graph: r, source: i }) {
	if (e === "core") return /* @__PURE__ */ t.createElement(si, { graph: r });
	let a = n.bands.find((t) => t.id === e);
	if (a) return /* @__PURE__ */ t.createElement(li, { band: a });
	let o = n.stages.find((t) => t.id === e);
	return o ? /* @__PURE__ */ t.createElement(di, {
		node: o,
		source: i
	}) : /* @__PURE__ */ t.createElement(ai, null);
}
function Q(e, t, n) {
	if (e === "core") return n("Safelight core");
	let r = t.bands.find((t) => t.id === e);
	return r ? r.name : t.stages.find((t) => t.id === e)?.name ?? e;
}
function si({ graph: e }) {
	let r = Object.entries(ge), i = n.i18n.useT();
	return /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement(Y, { title: i("Node") }, /* @__PURE__ */ t.createElement("div", {
		className: u("font-medium text-text-primary"),
		title: i("What core hands extensions and stages, and what it takes back from them.")
	}, i("Safelight core"))), r.map(([n, r]) => /* @__PURE__ */ t.createElement(Y, {
		key: n,
		title: i(r)
	}, /* @__PURE__ */ t.createElement("ul", null, e.core.filter((e) => e.group === n).map((e) => /* @__PURE__ */ t.createElement("li", {
		key: e.id,
		className: e.used ? void 0 : q
	}, e.label, !e.used && ` ${i("(nothing in the graph uses it)")}`))))));
}
var ci = {
	builtin: "built-in",
	installed: "installed",
	dev: "dev folder"
};
function li({ band: e }) {
	let r = e.info, i = n.i18n.useT(), a = i("none");
	return /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement(Y, { title: i("Extension") }, /* @__PURE__ */ t.createElement("div", { className: u("font-medium text-text-primary") }, e.name), /* @__PURE__ */ t.createElement("div", { className: J }, e.extensionId), /* @__PURE__ */ t.createElement("div", { className: u("mt-1 flex flex-wrap items-center gap-1.5") }, /* @__PURE__ */ t.createElement(Ot, { state: e.status }), e.version && /* @__PURE__ */ t.createElement("span", { className: q }, "v", e.version), e.source && /* @__PURE__ */ t.createElement("span", { className: q }, i(ci[e.source]))), e.status.message && /* @__PURE__ */ t.createElement("p", { className: u("mt-1 break-words text-label-red") }, e.status.message)), /* @__PURE__ */ t.createElement(Y, { title: i("Contributions") }, e.contributions.length === 0 ? /* @__PURE__ */ t.createElement("div", { className: q }, i("Nothing registered in this window.")) : /* @__PURE__ */ t.createElement(X, { rows: e.contributions.map((e) => [i(e.label), /* @__PURE__ */ t.createElement("span", {
		key: e.kind,
		className: J
	}, e.ids.join(", "))]) })), /* @__PURE__ */ t.createElement(Y, { title: i("Variables") }, /* @__PURE__ */ t.createElement(X, { rows: [[i("Subscribed"), e.subscribed.length > 0 ? e.subscribed.join(", ") : a], [
		i("Written"),
		e.written.length > 0 ? e.written.join(", ") : a,
		i("Writers come from each variable's recent history, so an older write may not show.")
	]] })), r && /* @__PURE__ */ t.createElement(Y, { title: i("Failures") }, /* @__PURE__ */ t.createElement(X, { rows: [
		[i("Start"), r.failure ? `${r.failure.reason}: ${r.failure.message}` : a],
		[i("Callbacks"), r.callbackFailures > 0 ? i("one has failed") : i("none failed")],
		[i("Dev folder"), r.devError ?? a]
	] })));
}
function ui(e, t) {
	let n = e.stage, r = n.uniforms.map((e) => ({
		key: e.key,
		decl: e,
		where: null
	}));
	(n.passes ?? []).forEach((e, t) => {
		for (let n of e.uniforms ?? []) r.push({
			key: n.key,
			decl: n,
			where: t + 1
		});
	});
	let i = new Set(r.map((e) => e.key)), a = `${n.id}.`;
	for (let e of Object.keys(t ?? {})) {
		let t = e.startsWith(a) ? e.slice(a.length) : e;
		i.has(t) || (i.add(t), r.push({
			key: t,
			decl: null,
			where: "derived"
		}));
	}
	return r;
}
function di({ node: e, source: r }) {
	let i = e.stage, a = An(e.stageId, r), o = e.state.status === "running" && i.dormantWhen ? a ? ue(i, a) : null : void 0, s = n.i18n.useT(), c = (e) => s(e ? "yes" : "no"), l = (i.passes ?? []).map((e) => e.iterations === void 0 ? "1" : typeof e.iterations == "number" ? String(e.iterations) : s("{key} (up to {max})", {
		key: e.iterations.key,
		max: e.iterations.max
	})), d = i.passes?.length ?? 0;
	return /* @__PURE__ */ t.createElement(t.Fragment, null, /* @__PURE__ */ t.createElement(Y, { title: s("Stage") }, /* @__PURE__ */ t.createElement("div", { className: u("font-medium text-text-primary") }, e.name), /* @__PURE__ */ t.createElement("div", { className: J }, e.stageId), /* @__PURE__ */ t.createElement("div", { className: u("mt-1") }, /* @__PURE__ */ t.createElement("span", { className: Qr[e.state.tone] }, s(e.state.label)), /* @__PURE__ */ t.createElement("span", { className: u("ml-1.5 text-text-secondary") }, e.state.reason)), e.state.failure && /* @__PURE__ */ t.createElement("pre", { className: u("mt-1 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded bg-surface-2 p-1.5 font-code text-[11px] text-label-red") }, e.state.failure.log)), /* @__PURE__ */ t.createElement(Y, { title: s("Declaration") }, /* @__PURE__ */ t.createElement(X, { rows: [
		[s("Extension"), e.extensionId],
		[s("Phase"), i.phase],
		[s("Priority"), String(i.priority ?? 100)],
		[s("Anchor"), i.anchor ?? Z],
		[s("After"), i.after?.length ? i.after.join(", ") : Z],
		[s("Reads"), i.reads ?? "source"],
		[s("Space"), i.space ? `${i.space.encoding}/${i.space.primaries ?? "rec709"}` : Z],
		[s("Mask"), i.mask?.maskable ? s("maskable") : s("no")],
		[s("Geometry"), i.geometry ? s("region {region}, inverse {inverse}", {
			region: i.geometry.region,
			inverse: i.geometry.inverse
		}) : s("no")],
		[s("View only"), c(i.viewOnly)],
		[s("Keeps detail"), c(i.keepsDetail)],
		[s("Dormant when"), i.dormantWhen ? ni(i.dormantWhen, s) : Z],
		[s("At rest"), o === void 0 ? Z : s(o === null ? "waiting for the drawn values" : o ? "yes: idle, every listed uniform at its rest value" : "no")]
	] })), /* @__PURE__ */ t.createElement(Y, { title: s("Uniforms") }, /* @__PURE__ */ t.createElement(fi, {
		node: e,
		values: a,
		source: r
	})), d > 0 && /* @__PURE__ */ t.createElement(Y, { title: s("Passes") }, /* @__PURE__ */ t.createElement("div", null, d === 1 ? s("1 pass, draws: {draws}", { draws: l.join(", ") }) : s("{count} passes, draws: {draws}", {
		count: d,
		draws: l.join(", ")
	}))), (i.textures?.length ?? 0) > 0 && /* @__PURE__ */ t.createElement(Y, { title: s("Textures") }, /* @__PURE__ */ t.createElement(X, { rows: (i.textures ?? []).map((e) => [e.key, e.kind]) })), ((i.produces?.length ?? 0) > 0 || (i.consumes?.length ?? 0) > 0) && /* @__PURE__ */ t.createElement(Y, { title: s("Inter-stage values") }, /* @__PURE__ */ t.createElement(X, { rows: [[s("Produces"), i.produces?.map((e) => `isv_${e.name} (${e.glslType})`).join(", ") || Z], [s("Consumes"), i.consumes?.map((e) => `isv_${e}`).join(", ") || Z]] })));
}
function fi({ node: e, values: r, source: i }) {
	let a = ui(e, r), o = n.i18n.useT();
	if (a.length === 0) return /* @__PURE__ */ t.createElement("div", { className: q }, o("None."));
	let s = e.stage.derive !== void 0, c = (e) => e.where === null ? null : e.where === "derived" ? o("derived") : o("pass {number}", { number: e.where });
	return /* @__PURE__ */ t.createElement("table", { className: u("w-full") }, /* @__PURE__ */ t.createElement("thead", null, /* @__PURE__ */ t.createElement("tr", { className: q }, /* @__PURE__ */ t.createElement("th", { className: u("pr-2 text-left font-normal") }, o("Key")), /* @__PURE__ */ t.createElement("th", { className: u("pr-2 text-left font-normal") }, o("Type")), /* @__PURE__ */ t.createElement("th", { className: u("pr-2 text-left font-normal") }, o("Default")), /* @__PURE__ */ t.createElement("th", {
		className: u("text-left font-normal"),
		title: i ? o("Live values from {window}", { window: i.window }) : o("Live values show while a window has a live develop view")
	}, o(s ? "Live (derived)" : "Live")))), /* @__PURE__ */ t.createElement("tbody", { className: J }, a.map((n) => /* @__PURE__ */ t.createElement("tr", {
		key: `${n.where}:${n.key}`,
		className: u("align-top")
	}, /* @__PURE__ */ t.createElement("td", { className: u("pr-2 break-all") }, n.key, n.where !== null && /* @__PURE__ */ t.createElement("span", { className: u("ml-1 text-text-secondary") }, c(n))), /* @__PURE__ */ t.createElement("td", { className: u("pr-2 text-text-secondary") }, n.decl ? n.decl.glslType : Z), /* @__PURE__ */ t.createElement("td", { className: u("pr-2 text-text-secondary") }, n.decl ? ni(n.decl.default, o) : Z), /* @__PURE__ */ t.createElement("td", { className: d(u("break-all"), u(r ? "text-text-primary" : "text-text-secondary")) }, ni(ri(r, e.stageId, n.key), o))))));
}
var pi = {
	colour: "Colour, from one stage to the next",
	isv: "An inter-stage value",
	resource: "A resource core hands the stage",
	geometry: "The stage's coordinate mapping, back to core",
	registration: "A registration between the extension and core"
};
function mi({ edge: e, model: r }) {
	let i = n.i18n.useT();
	return /* @__PURE__ */ t.createElement(Y, { title: i("Edge") }, /* @__PURE__ */ t.createElement(X, { rows: [
		[i("From"), `${Q(e.from.node, r, i)} · ${e.from.port}`],
		[i("To"), `${Q(e.to.node, r, i)} · ${e.to.port}`],
		[i("Kind"), i(pi[e.kind])],
		[i("Carries"), e.label],
		[i("Owner"), Q(`band:${e.owner}`, r, i)]
	] }));
}
function hi({ node: e, port: r, graph: i, model: a }) {
	let o = i.edges.filter((t) => t.from.node === e && t.from.port === r || t.to.node === e && t.to.port === r), s = n.i18n.useT();
	return /* @__PURE__ */ t.createElement(Y, { title: s("Port") }, /* @__PURE__ */ t.createElement("div", { className: u("text-text-primary") }, Q(e, a, s), " · ", /* @__PURE__ */ t.createElement("span", { className: J }, r)), o.length === 0 ? /* @__PURE__ */ t.createElement("div", { className: q }, s("No edges in the graph end here.")) : /* @__PURE__ */ t.createElement("ul", { className: u("mt-1") }, o.map((n) => {
		let i = n.from.node === e && n.from.port === r ? n.to : n.from;
		return /* @__PURE__ */ t.createElement("li", {
			key: n.id,
			className: u("text-text-secondary")
		}, n.from.node === e ? s("{carries} to {node}", {
			carries: n.label,
			node: Q(i.node, a, s)
		}) : s("{carries} from {node}", {
			carries: n.label,
			node: Q(i.node, a, s)
		}));
	})));
}
//#endregion
//#region src/dev/StatusBar.tsx
var gi = 3e3;
function _i(t, n, r = e) {
	if (!t) return r("Open Develop, or pop out Dev, to see what runs");
	let i = n - t.live.at;
	if (i < gi) return r("live from {window}", { window: t.window });
	let a = Math.round(i / 1e3);
	return a < 120 ? r("{seconds} s ago", { seconds: a }) : r("{minutes} min ago", { minutes: Math.round(a / 60) });
}
function vi(e) {
	let [n, r] = t.useState(() => Date.now());
	return t.useEffect(() => {
		let t = setInterval(() => r(Date.now()), e);
		return () => clearInterval(t);
	}, [e]), n;
}
function yi() {
	let { stats: e } = En(), r = Sn(), i = Math.max(vi(1e3), r?.live.at ?? 0), a = r?.live.frameMs ?? null, { extensions: o, stages: s } = e, c = n.i18n.useT(), l = {
		running: s.running,
		notBuilt: s.notBuilt,
		problems: s.problems
	};
	return /* @__PURE__ */ t.createElement("div", { className: u("flex min-w-0 items-center gap-4 text-[11px] text-text-secondary") }, /* @__PURE__ */ t.createElement("span", null, c("Extensions: {running} running · {failed} failed · {off} off", {
		running: o.running,
		failed: o.failed,
		off: o.off
	})), /* @__PURE__ */ t.createElement("span", null, s.problems === 1 ? c("Stages: {running} running · {notBuilt} not built · 1 problem", l) : c("Stages: {running} running · {notBuilt} not built · {problems} problems", l)), a !== null && /* @__PURE__ */ t.createElement("span", null, c("Frame {ms} ms", { ms: Math.round(a) })), /* @__PURE__ */ t.createElement("span", { className: u("truncate") }, _i(r, i, c)));
}
//#endregion
//#region src/DevSettings.tsx
var bi = u("text-[11px] text-text-muted"), xi = "Point Safelight at a local folder of built extensions to load them live, without installing through GitHub. Point at a single extension's folder — a {manifest} manifest plus its built bundle, the same layout an installed extension uses — or at a parent folder whose immediate subfolders are each one. Loaded extensions appear under Extensions ▸ Dev.";
function Si() {
	let e = n.devtools, r = n.i18n.useT(), [i, a] = r(xi).split("{manifest}");
	return /* @__PURE__ */ t.createElement(n.ui.Field, {
		label: r("Development extensions folder"),
		hint: /* @__PURE__ */ t.createElement(t.Fragment, null, i, /* @__PURE__ */ t.createElement("code", null, "safelight.json"), a)
	}, e ? e.electron ? /* @__PURE__ */ t.createElement(e.devFolder.Controls, { variant: "settings" }) : /* @__PURE__ */ t.createElement("p", { className: bi }, r("Loading extensions from a folder requires the desktop app.")) : /* @__PURE__ */ t.createElement("p", { className: bi }, r(ar)));
}
//#endregion
//#region src/index.tsx
var Ci = "core.devtools.toggle", wi = "safelight.devtools.styles", Ti = "dev", Ei = "safelight.devtools.go", $ = {
	extensions: "safelight.devtools.extensions",
	inspector: "safelight.devtools.inspector",
	variables: "safelight.devtools.variables",
	pipeline: "safelight.devtools.pipeline",
	console: "safelight.devtools.console"
}, Di = { rails: [
	{
		side: "left",
		width: 260,
		panels: [$.extensions, $.pipeline]
	},
	{
		side: "right",
		width: 320,
		panels: [$.inspector, $.variables]
	},
	{
		side: "bottom",
		height: 200,
		panels: [$.console]
	}
] };
function Oi(e) {
	e.registerModule({
		id: "dev",
		label: "Dev",
		order: 900,
		component: Mn,
		statusBar: yi,
		defaultLayout: Di
	}), e.registerPanel({
		id: $.extensions,
		title: "Extensions",
		component: $r,
		fill: !0
	}), e.registerPanel({
		id: $.inspector,
		title: "Inspector",
		component: ii,
		fill: !0
	}), e.registerPanel({
		id: $.variables,
		title: "Variables",
		component: Yr,
		fill: !0
	}), e.registerPanel({
		id: $.pipeline,
		title: "Pipeline",
		component: Xr,
		fill: !0
	}), e.registerPanel({
		id: $.console,
		title: "Console",
		component: Zr,
		allowBottomDock: !0
	}), e.registerKeybinding({
		id: Ei,
		label: "Go to Dev",
		category: "General",
		defaultCombo: "",
		handler: () => e.navigation.goTo("dev")
	});
}
function ki(e) {
	r(e), e.registerStylesheet({
		id: wi,
		css: p(e.ui.tokens)
	}), rr(), Un(), e.devtools?.devFolder.init(), e.registerPanel({
		id: F,
		title: "Developer Tools",
		component: Mr
	}), e.registerSettings({
		title: "Developer Tools",
		fields: [],
		component: Si
	}), e.registerKeybinding({
		id: Ci,
		label: "Toggle Developer Tools Panel",
		category: "General",
		defaultCombo: "Ctrl+Alt+I",
		handler: () => e.dock.togglePanel(F)
	}), Oi(e), on();
}
function Ai() {
	ir(), Wn(), sn(), n.devtools?.devFolder.teardown();
}
//#endregion
export { Ei as DEV_KEYBINDING_ID, Ti as DEV_MODULE_ID, $ as DEV_PANELS, Ci as KEYBINDING_ID, F as PANEL_ID, wi as STYLESHEET_ID, ki as activate, Ai as deactivate };

//# sourceMappingURL=index.js.map