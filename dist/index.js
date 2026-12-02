//#region src/rt.ts
var e, t;
function n(n) {
	t = n, e = n.react;
}
//#endregion
//#region src/styles.ts
var r = (e) => `${e * .25}rem`, i = (e, t) => `color-mix(in oklab, ${e} ${t}%, transparent)`;
function a(e) {
	return {
		absolute: "position: absolute",
		relative: "position: relative",
		"inset-x-1.5": `inset-inline: ${r(1.5)}`,
		"-bottom-px": "bottom: -1px",
		"@container": "container-type: inline-size",
		block: "display: block",
		flex: "display: flex",
		grid: "display: grid",
		"grid-cols-[auto_1fr]": "grid-template-columns: auto 1fr",
		"flex-1": "flex: 1",
		grow: "flex-grow: 1",
		"basis-40": `flex-basis: ${r(40)}`,
		"flex-col": "flex-direction: column",
		"flex-wrap": "flex-wrap: wrap",
		"shrink-0": "flex-shrink: 0",
		"items-baseline": "align-items: baseline",
		"items-center": "align-items: center",
		"justify-between": "justify-content: space-between",
		"justify-center": "justify-content: center",
		"justify-end": "justify-content: flex-end",
		"gap-0.5": `gap: ${r(.5)}`,
		"gap-1": `gap: ${r(1)}`,
		"gap-1.5": `gap: ${r(1.5)}`,
		"gap-2": `gap: ${r(2)}`,
		"gap-4": `gap: ${r(4)}`,
		"gap-x-2": `column-gap: ${r(2)}`,
		"gap-x-2.5": `column-gap: ${r(2.5)}`,
		"gap-x-3": `column-gap: ${r(3)}`,
		"gap-y-0.5": `row-gap: ${r(.5)}`,
		"w-3": `width: ${r(3)}`,
		"w-36": `width: ${r(36)}`,
		"w-56": `width: ${r(56)}`,
		"w-1/2": "width: 50%",
		"w-full": "width: 100%",
		"min-w-0": "min-width: 0",
		"h-0.5": `height: ${r(.5)}`,
		"h-40": `height: ${r(40)}`,
		"h-[38px]": "height: 38px",
		"h-[420px]": "height: 420px",
		"h-full": "height: 100%",
		"h-screen": "height: 100vh",
		"min-h-0": "min-height: 0",
		"max-h-32": `max-height: ${r(32)}`,
		"max-h-64": `max-height: ${r(64)}`,
		"m-auto": "margin: auto",
		"my-1": `margin-block: ${r(1)}`,
		"mb-1": `margin-bottom: ${r(1)}`,
		"ml-1": `margin-left: ${r(1)}`,
		"ml-1.5": `margin-left: ${r(1.5)}`,
		"ml-2": `margin-left: ${r(2)}`,
		"ml-auto": "margin-left: auto",
		"mr-1": `margin-right: ${r(1)}`,
		"mr-auto": "margin-right: auto",
		"mt-0.5": `margin-top: ${r(.5)}`,
		"mt-1": `margin-top: ${r(1)}`,
		"mt-1.5": `margin-top: ${r(1.5)}`,
		"p-1.5": `padding: ${r(1.5)}`,
		"p-2": `padding: ${r(2)}`,
		"p-3": `padding: ${r(3)}`,
		"px-1": `padding-inline: ${r(1)}`,
		"px-1.5": `padding-inline: ${r(1.5)}`,
		"px-2": `padding-inline: ${r(2)}`,
		"px-2.5": `padding-inline: ${r(2.5)}`,
		"px-3": `padding-inline: ${r(3)}`,
		"px-6": `padding-inline: ${r(6)}`,
		"py-0.5": `padding-block: ${r(.5)}`,
		"py-1": `padding-block: ${r(1)}`,
		"py-1.5": `padding-block: ${r(1.5)}`,
		"py-2": `padding-block: ${r(2)}`,
		"py-4": `padding-block: ${r(4)}`,
		"pl-3": `padding-left: ${r(3)}`,
		"pl-6": `padding-left: ${r(6)}`,
		"pr-1": `padding-right: ${r(1)}`,
		"pr-2": `padding-right: ${r(2)}`,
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
		"border-border-subtle/50": `border-color: ${i(e.borderSubtle, 50)}`,
		"bg-transparent": "background-color: transparent",
		"bg-surface-1": `background-color: ${e.surface1}`,
		"bg-surface-2": `background-color: ${e.surface2}`,
		"bg-surface-3": `background-color: ${e.surface3}`,
		"bg-accent": `background-color: ${e.accent}`,
		"bg-label-red/5": `background-color: ${i(e.labelRed, 5)}`,
		"bg-label-yellow/5": `background-color: ${i(e.labelYellow, 5)}`,
		"font-code": `font-family: ${e.fontCode}`,
		"font-normal": "font-weight: 400",
		"font-medium": "font-weight: 500",
		"text-[11px]": `font-size: ${e.textSm}`,
		"text-[12px]": "font-size: 12px",
		"tracking-wide": "letter-spacing: 0.025em",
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
		"transition-colors": "transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms",
		group: "",
		"space-y-px": ""
	};
}
var o = [
	"group-hover:opacity-100",
	"placeholder:text-text-muted",
	"hover:bg-surface-2",
	"hover:bg-surface-3",
	"hover:text-text-primary",
	"hover:text-text-secondary",
	"focus:bg-surface-3",
	"@max-lg:flex-col",
	"@max-lg:w-full",
	"@max-lg:max-h-32",
	"@max-lg:border-r-0",
	"@max-lg:border-b"
], s = (e) => "sldt-" + e.replace(/[^a-zA-Z0-9-]/g, "_");
function c(e) {
	return e.split(" ").map((e) => s(e)).join(" ");
}
function l(...e) {
	return e.filter(Boolean).join(" ");
}
function u(e, t) {
	let n = `.${s(e)}`;
	return e.startsWith("group-hover:") ? `@media (hover: hover) { :where(.${s("group")}:hover ${n}) { ${t}; } }` : e.startsWith("placeholder:") ? `:where(${n})::placeholder { ${t}; }` : e.startsWith("focus:") ? `:where(${n}:focus) { ${t}; }` : e.startsWith("@max-lg:") ? `@container (width < 32rem) { :where(${n}) { ${t}; } }` : `@media (hover: hover) { :where(${n}:hover) { ${t}; } }`;
}
function d(e) {
	let t = a(e), n = Object.entries(t).filter(([, e]) => e !== "").map(([e, t]) => `:where(.${s(e)}) { ${t}; }`), r = o.map((e) => u(e, t[e.slice(e.indexOf(":") + 1)])), i = (e) => `.${s(e)}`;
	return [
		...n,
		`:where(${i("space-y-px")} > :not(:last-child)) { margin-block-end: 1px; }`,
		...r,
		""
	].join("\n");
}
//#endregion
//#region src/dev/phases.ts
var f = [
	"geometry",
	"decode",
	"noise-reduction",
	"scene-linear",
	"tone-map",
	"display-adjust",
	"effects",
	"output-encode"
], p = [...f, "other"], m = {
	geometry: "Geometry",
	decode: "Decode",
	"noise-reduction": "Noise reduction",
	"scene-linear": "Scene-linear",
	"tone-map": "Tone map",
	"display-adjust": "Display adjust",
	effects: "Effects",
	"output-encode": "Output encode",
	other: "Other"
}, h = new Set(f);
function g(e) {
	return h.has(e);
}
function _(e) {
	return g(e) ? e : "other";
}
function v(e) {
	return p.indexOf(e);
}
//#endregion
//#region src/dev/status.ts
var y = {
	crashed: "Crashed",
	quarantined: "Quarantined",
	"left-out": "Left out",
	overflowed: "Overflowed",
	"not-built": "Not built",
	running: "Running",
	registered: "Registered"
}, b = {
	crashed: "failure",
	quarantined: "failure",
	"left-out": "problem",
	overflowed: "problem",
	"not-built": "dim",
	running: "running",
	registered: "neutral"
}, ee = /@\d+$/;
function x(e) {
	return e.replace(ee, "");
}
function te(e, t, n) {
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
function S(e) {
	return e.split("\n").find((e) => e.trim() !== "") ?? e;
}
function C(e, t, n = 0, r = 0, i = null) {
	return {
		status: e,
		tone: b[e],
		label: y[e],
		reason: t,
		copies: n,
		dormantCopies: r,
		failure: i
	};
}
var ne = (e) => `${e} mask ${e === 1 ? "copy" : "copies"}`;
function re(e, t) {
	let n = t.failures.get(e.id);
	if (n?.crashed) return C("crashed", `Lost the GPU: ${S(n.log)}`, 0, 0, n);
	if (n) return C("quarantined", `Taken out after a failure: ${S(n.log)}`, 0, 0, n);
	if (!t.live) return C("registered", "No live view: open Develop, or pop out Dev, to see what runs.");
	let r = t.program.has(e.id), i = (e.consumes ?? []).filter((e) => !t.produced.has(e));
	if (!r && i.length > 0) return C("left-out", `Left out: no stage the renderer can build produces ${i.map((e) => `isv_${e}`).join(", ")}.`);
	if (t.overflowed.has(e.id)) return C("overflowed", "Didn't fit in the last frame's limits.");
	if (t.dormant.has(e.id)) return C("not-built", "Not built this session: no frame has needed it since the renderer started.");
	if (r) {
		let n = t.copies.get(e.id) ?? 0, r = t.dormantCopies.get(e.id) ?? 0, i = [...n > 0 ? [`with ${ne(n)}`] : [], ...r > 0 ? [`${ne(r)} not built`] : []];
		return C("running", `In the live program${i.length > 0 ? `, ${i.join("; ")}` : ""}.`, n, r);
	}
	return C("registered", "Not in the live program.");
}
function ie(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView) && !(e instanceof BigInt64Array) && !(e instanceof BigUint64Array);
}
function ae(e) {
	return Array.isArray(e) ? e : ie(e) ? Array.from(e) : null;
}
function oe(e, t) {
	if (!Array.isArray(e)) return e === t;
	let n = ae(t);
	return n !== null && e.length === n.length && e.every((e, t) => e === n[t]);
}
function se(e, t) {
	let n = e.dormantWhen;
	if (!n || !t) return !1;
	let r = Object.keys(n);
	return r.length !== 0 && r.every((r) => {
		let i = r in t ? t[r] : t[`${e.id}.${r}`];
		return i !== void 0 && oe(n[r], i);
	});
}
function ce(e) {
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
var w = "core", le = "core", ue = "header", de = (e) => `band:${e}`, fe = (e) => `stage:${e}`, pe = {
	"to-extensions": "to extensions",
	"from-extensions": "from extensions",
	"to-stages": "to stages",
	"from-stages": "from stages"
}, me = [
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
], he = /* @__PURE__ */ new Set([
	"uniforms",
	"derived",
	"prepass",
	"textures",
	"brush",
	"mask"
]), ge = {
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
}, _e = {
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
}, ve = [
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
], ye = /* @__PURE__ */ new Set([
	"coverage",
	"atlas",
	"paint"
]);
function be(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
function xe(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		return t || (t = {
			stages: [],
			contributions: /* @__PURE__ */ new Map()
		}, n.set(e, t)), t;
	};
	for (let e of t ?? []) r(e.id);
	for (let { kind: t } of ve) for (let [n, i] of Object.entries(e[t])) be(r(i.extensionId).contributions, t, n);
	for (let t of Object.values(e.processingStages)) {
		let e = r(t.extensionId);
		e.stages.push(t), be(e.contributions, "processingStages", t.id);
	}
	return n;
}
function Se(e, t) {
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
	let o = e.textures ?? [], s = o.filter((e) => ye.has(e.kind)).length;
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
function Ce(e) {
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
var we = (e, t) => [...e.contributions.keys()].some((e) => t.has(e)), Te = (e) => new Set(ve.filter((t) => t.port === e).map((e) => e.kind)), Ee = Te("ui"), De = Te("catalogue"), Oe = Te("settings"), ke = {
	running: 0,
	neutral: 1,
	dim: 2,
	problem: 3,
	failure: 4
}, Ae = (e, t) => ke[e] >= ke[t] ? e : t, je = (e) => e === "problem" || e === "failure";
function Me(e) {
	let { registry: t, extensions: n } = e, r = new Map((n ?? []).map((e) => [e.id, e])), i = xe(t, n), a = Object.values(t.processingStages), o = te(e.live, e.failures, a), s = /* @__PURE__ */ new Map();
	e.rows.forEach((e, t) => {
		e.kind === "stage" && !s.has(e.id) && s.set(e.id, t);
	});
	let c = new Map(a.map((e) => [e.id, [
		v(_(e.phase)),
		o.program.get(e.id) ?? Infinity,
		s.get(e.id) ?? Infinity,
		e.priority ?? 100
	]])), l = [...a].sort((e, t) => {
		let n = c.get(e.id) ?? [], r = c.get(t.id) ?? [];
		for (let e = 0; e < n.length; e++) if (n[e] !== r[e]) return n[e] - r[e];
		return e.id < t.id ? -1 : +(e.id > t.id);
	}).map((e, t) => {
		let n = e.phase === "geometry";
		return {
			id: fe(e.id),
			stageId: e.id,
			name: e.name,
			extensionId: e.extensionId,
			bandId: de(e.extensionId),
			lane: _(e.phase),
			anchor: e.anchor ?? null,
			geometry: n,
			stage: e,
			...Se(e, n),
			state: re(e, o),
			rank: t
		};
	}), u = /* @__PURE__ */ new Map();
	for (let e of l) be(u, e.extensionId, e);
	let d = /* @__PURE__ */ new Map();
	for (let e of l) for (let t of e.stage.produces ?? []) d.has(t.name) || d.set(t.name, e);
	let f = Ce(e.variables), p = [...i.entries()].map(([t, n]) => {
		let i = r.get(t) ?? null, a = t === le, o = u.get(t) ?? [], s = f.subscribed.get(t) ?? [], c = f.written.get(t) ?? [], l = [], d = [], p = (e) => l.push({
			id: e,
			label: ge[e].label
		}), m = (e) => d.push({
			id: e,
			label: _e[e].label
		});
		o.some((e) => e.inPorts.some((e) => e.id === "uniforms")) && p("params"), we(n, De) && p("catalogue"), we(n, Oe) && p("settings"), s.length > 0 && p("variables"), we(n, Ee) && m("ui"), c.length > 0 && m("settings-variables"), o.some((e) => (e.stage.textures?.length ?? 0) > 0) && m("stage-texture"), o.length > 0 && m("stage-declaration");
		let h = ce(i), g = new Map(ve.map((e) => [e.kind, e.label]));
		return g.set("processingStages", "Processing stages"), {
			id: de(t),
			extensionId: t,
			name: i?.name ?? (a ? "Safelight" : t),
			version: i?.version ?? (a ? e.appVersion : null),
			source: i?.source ?? (a ? "builtin" : null),
			info: i,
			status: h,
			stages: o,
			inPorts: l,
			outPorts: d,
			contributions: [...n.contributions.entries()].map(([e, t]) => ({
				kind: e,
				label: g.get(e) ?? e,
				ids: t
			})),
			subscribed: s,
			written: c,
			problem: je(h.tone) || o.some((e) => je(e.state.tone))
		};
	});
	p.sort((e, t) => e.extensionId === "core" || t.extensionId === "core" ? e.extensionId === "core" ? -1 : 1 : e.name.localeCompare(t.name, void 0, { sensitivity: "base" }) || (e.extensionId < t.extensionId ? -1 : 1));
	let m = {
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
	for (let e of p) e.status.kind === "running" || e.status.kind === "callback-failures" ? m.extensions.running++ : e.status.kind === "failed" || e.status.kind === "dev-error" ? m.extensions.failed++ : e.status.kind === "off" && m.extensions.off++;
	for (let e of l) e.state.status === "running" ? m.stages.running++ : e.state.status === "not-built" ? m.stages.notBuilt++ : je(e.state.tone) && m.stages.problems++;
	return {
		bands: p,
		stages: l,
		producers: d,
		stats: m
	};
}
function Ne(e, t) {
	return t[e.id] ?? e.stages.length === 0;
}
function Pe(e, t) {
	let n = (e) => e.toLowerCase().includes(t);
	return n(e.name) || n(e.extensionId) || e.stages.some((e) => n(e.name) || n(e.stageId));
}
function Fe(e, t) {
	if (!e || e.kind === "edge") return null;
	let n = e.kind === "node" ? e.id : e.node;
	return n.startsWith("band:") ? n : t.stages.find((e) => e.id === n)?.bandId ?? null;
}
var Ie = (e) => `${e.node}.${e.port}`;
function Le(e, t) {
	let n = t.search.trim().toLowerCase(), r = e.bands.filter((e) => n ? Pe(e, n) : t.showAll || e.stages.length > 0 || e.problem).map((e) => ({
		...e,
		collapsed: Ne(e, t.collapsed)
	})), i = new Map(r.map((e) => [e.id, e])), a = e.stages.filter((e) => i.has(e.bandId)), o = (e, t) => i.get(e.bandId)?.collapsed ? {
		node: e.bandId,
		port: ue
	} : {
		node: e.id,
		port: t
	}, s = [], c = /* @__PURE__ */ new Set(), l = (e, t, n, r, i, a) => {
		if (t.node === n.node && t.port === n.port) return;
		let o = `${e}:${Ie(t)}>${Ie(n)}`;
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
		let t = d ? Ae(d.state.tone, e.state.tone) : e.state.tone;
		l("colour", d ? o(d, "colour") : u("image"), o(e, "colour"), e.extensionId, t, "colour"), d = e;
	}
	d && l("colour", o(d, "colour"), u("display-export"), d.extensionId, d.state.tone, "colour");
	for (let t of a) for (let n of t.stage.consumes ?? []) {
		let r = e.producers.get(n);
		if (!r || !i.has(r.bandId)) continue;
		let a = Ae(r.state.tone, t.state.tone);
		l("isv", o(r, `produces:${n}`), o(t, `consumes:${n}`), t.extensionId, a, `isv_${n}`);
	}
	for (let e of a) for (let t of e.inPorts) he.has(t.id) && l("resource", u(t.id), o(e, t.id), e.extensionId, e.state.tone, t.id);
	for (let e of a) e.geometry && l("geometry", o(e, "geometry"), u("geometry"), e.extensionId, e.state.tone, "geometry");
	let h = i.get(Fe(t.selection, e) ?? "");
	if (h) {
		let e = (e) => h.collapsed ? {
			node: h.id,
			port: ue
		} : {
			node: h.id,
			port: e
		}, t = h.status.tone;
		for (let n of h.inPorts) l("registration", u(ge[n.id].core), e(n.id), h.extensionId, t, n.label);
		for (let n of h.outPorts) l("registration", e(n.id), u(_e[n.id].core), h.extensionId, t, n.label);
	}
	let g = /* @__PURE__ */ new Map(), _ = !1;
	for (let e of a) e.lane === "other" && (_ = !0), i.get(e.bandId)?.collapsed || g.set(e.lane, (g.get(e.lane) ?? 0) + 1);
	let v = (_ ? p : f).map((e) => ({
		id: e,
		label: m[e],
		stages: g.get(e) ?? 0
	})), y = /* @__PURE__ */ new Set();
	for (let e of s) e.from.node === "core" && y.add(e.from.port), e.to.node === "core" && y.add(e.to.port);
	return {
		lanes: v,
		core: me.map((e) => ({
			...e,
			used: y.has(e.id)
		})),
		bands: r,
		edges: s
	};
}
function Re(e, t) {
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
var ze = 420, Be = 18, Ve = 16, He = 10, Ue = 6, We = 14, Ge = 10, Ke = 18, qe = 14, Je = 8, Ye = 34, Xe = 20, Ze = 8, Qe = 24, T = (e, t) => `${e}|${t}`, E = (e) => String(Math.round(e * 10) / 10);
function D(e, ...t) {
	return t.reduce((e, t, n) => `${e} ${n % 2 == 0 ? "H" : "V"} ${E(t)}`, `M ${E(e.x)} ${E(e.y)}`);
}
function $e(e) {
	let t = e.x + e.facing * 6;
	return `M ${E(e.x)} ${E(e.y)} L ${E(t)} ${E(e.y - 3)} L ${E(t)} ${E(e.y + 3)} Z`;
}
var et = (e) => 24 + Math.max(e.inPorts.length, e.outPorts.length, 1) * 16 + Ue, tt = (e) => 180 + e * 5;
function nt(e, t) {
	let n = /* @__PURE__ */ new Map(), r = ze, i = e.lanes.map((e) => {
		let n = e.stages === 0, i = n && !t.showEmptyPhases ? 26 : 220, a = {
			id: e.id,
			label: e.label,
			x: r,
			w: i,
			empty: n
		};
		return r += i, a;
	}), a = r + Qe, o = Math.max(0, ...i.filter((e) => e.w < 184).map((e) => e.label.length)), s = Math.max(30, o * 9 + Ve), c = s + He, l = new Map(i.map((e) => [e.id, e])), u = c, d = [], f = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map();
	for (let t of e.bands) {
		p.set(t.id, u);
		let e = {
			x: 288,
			y: u,
			w: a - Qe - 288,
			h: 28
		};
		if (n.set(T(t.id, ue), {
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
		let r = u + 28 + Ge, i = [...t.inPorts.map((e) => ({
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
			let a = o.get(e.lane) ?? r, c = et(e), u = {
				x: i.x + Be,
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
			})), o.set(e.lane, a + c + We), s = Math.max(s, a + c - r);
		}
		let c = 38 + Math.max(i.length * 16, s) + Ke;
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
		}), m.set(t.id, u + c), u += c + qe;
	}
	let h = [], g = [], _ = c + Ye, v = null;
	for (let t of e.core) {
		t.group !== v && (v !== null && (_ += Ze), v = t.group, h.push({
			label: pe[t.group],
			y: _
		}), _ += Xe);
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
	let y = d.length > 0 ? u - qe : c, b = {
		x: 0,
		y: c,
		w: 168,
		h: Math.max(_ + 10, y) - c
	}, ee = Math.max(b.y + b.h, y) + Qe, x = new Map(e.core.map((e, t) => [e.id, t])), te = new Map(f.map((e) => [e.id, e])), S = /* @__PURE__ */ new Map();
	for (let e of f) {
		let t = S.get(e.band);
		t ? t.push(e) : S.set(e.band, [e]);
	}
	let C = (e) => (m.get(e) ?? 0) + qe / 2, ne = (e) => (p.get(e) ?? c) - qe / 2, re = (e) => (l.get(e.lane)?.x ?? e.rect.x - Be) + 6, ie = (e, t, n, r, i) => !(S.get(r) ?? []).some((r) => r.id !== i && r.rect.y < e && e < r.rect.y + r.rect.h && r.rect.x < Math.max(t, n) && r.rect.x + r.rect.w > Math.min(t, n)), ae = [];
	for (let t of e.edges) {
		let e = n.get(T(t.from.node, t.from.port)), r = n.get(T(t.to.node, t.to.port));
		if (!e || !r) continue;
		let i = t.from.node === w, a = t.to.node === w, o = tt(x.get(i ? t.from.port : t.to.port) ?? 0), s = te.get(t.from.node), c = te.get(t.to.node), l;
		if (s && a) l = D(e, e.x + Je, C(s.band), o, r.y, r.x);
		else if (s && c) {
			let t = re(c);
			l = t >= e.x + Je && ie(e.y, e.x, t, s.band, s.id) ? D(e, t, r.y, r.x) : D(e, e.x + Je, C(s.band), t, r.y, r.x);
		} else if (s) l = D(e, e.x + Je, C(s.band), 280, r.y, r.x);
		else if (c) {
			let t = i ? o : 280;
			l = ie(r.y, t, r.x, c.band, c.id) ? D(e, t, r.y, r.x) : D(e, t, ne(c.band), re(c), r.y, r.x);
		} else l = D(e, i || a ? o : 280, r.y, r.x);
		ae.push({
			id: t.id,
			edge: t,
			d: l,
			arrow: $e(r)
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
		edges: ae
	};
}
//#endregion
//#region src/dev/palette.ts
var rt = 110, it = 240;
function at(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return rt + (t >>> 0) % it;
}
function O(e, t) {
	return e === "core" ? t.accent : `oklch(64% 0.13 ${at(e)})`;
}
function ot(e, t, n) {
	return e === "failure" ? n.labelRed : e === "problem" ? n.labelYellow : t;
}
function k(e, t, n) {
	return `color-mix(in oklab, ${e} ${n}%, ${t})`;
}
//#endregion
//#region src/dev/store.ts
var st = () => ({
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
}), ct = null;
function A() {
	return ct ??= t.stores.create()((e) => ({
		...st(),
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
	})), ct;
}
//#endregion
//#region src/dev/hold-text-selection.ts
function lt(e = document) {
	let t = (e) => e.preventDefault();
	e.addEventListener("selectstart", t, !0);
	let n = !0;
	return () => {
		n && (n = !1, e.removeEventListener("selectstart", t, !0));
	};
}
//#endregion
//#region src/dev/view-math.ts
var ut = .1, dt = (e) => Math.min(3, Math.max(ut, e));
function ft(e, t, n) {
	let r = dt(e.k * n), i = r / e.k;
	return {
		x: t.x - (t.x - e.x) * i,
		y: t.y - (t.y - e.y) * i,
		k: r
	};
}
function pt(e, t) {
	let n = t === 1 ? e * 16 : t === 2 ? e * 400 : e;
	return Math.exp(-n * .002);
}
function mt(e, t) {
	let n = dt(Math.min(1, Math.min(t.width / e.width, t.height / e.height) * .95));
	return {
		x: (t.width - e.width * n) / 2,
		y: (t.height - e.height * n) / 2,
		k: n
	};
}
var ht = 16;
function gt(e, t) {
	let n = mt(e, t);
	return n.k >= 1 ? n : {
		x: ht,
		y: ht,
		k: 1
	};
}
function _t(e, t, n) {
	return {
		x: t.width / 2 - e.x * n,
		y: t.height / 2 - e.y * n,
		k: n
	};
}
//#endregion
//#region src/dev/GraphView.tsx
var vt = "[data-hit], button, input", yt = (e) => e instanceof Element && e.closest(vt) !== null;
function bt({ layout: n, linked: r, selection: i }) {
	let a = e.useRef(null), o = A(), s = o((e) => e.view), l = o((e) => e.fitRequest), u = o((e) => e.focus), [d, f] = e.useState(!1), p = e.useRef(null), m = e.useRef(n);
	m.current = n;
	let h = Ot(), g = e.useCallback((e = !1) => {
		let t = a.current;
		if (!t || t.offsetWidth === 0 || t.offsetHeight === 0) return;
		let { width: n, height: r } = m.current, i = e ? gt : mt;
		A().getState().setView(i({
			width: n,
			height: r
		}, {
			width: t.offsetWidth,
			height: t.offsetHeight
		}));
	}, []);
	e.useEffect(() => g(l === 0), [g, l]), e.useEffect(() => {
		let e = a.current;
		if (!u || !e || e.offsetWidth === 0) return;
		let t = m.current, n = t.nodes.find((e) => e.id === u.id)?.rect ?? t.bands.find((e) => e.id === u.id)?.header;
		if (!n) return;
		let r = A().getState(), i = {
			x: n.x + n.w / 2,
			y: n.y + n.h / 2
		};
		r.setView(_t(i, {
			width: e.offsetWidth,
			height: e.offsetHeight
		}, r.view.k));
	}, [u]), e.useEffect(() => {
		let e = a.current;
		if (!e) return;
		let n = (n) => {
			n.preventDefault();
			let r = A().getState();
			r.setView(ft(r.view, t.develop.framePoint(e, n.clientX, n.clientY), pt(n.deltaY, n.deltaMode)));
		};
		return e.addEventListener("wheel", n, { passive: !1 }), () => e.removeEventListener("wheel", n);
	}, []);
	let _ = e.useRef(null), v = () => {
		_.current?.(), _.current = null;
	};
	e.useEffect(() => v, []);
	let y = (e) => {
		if (e.button !== 0 || yt(e.target)) return;
		v(), _.current = lt();
		let n = e.currentTarget;
		p.current = {
			pointer: e.pointerId,
			start: t.develop.framePoint(n, e.clientX, e.clientY),
			view: A().getState().view,
			moved: !1
		}, n.setPointerCapture?.(e.pointerId), f(!0);
	}, b = (e) => {
		let n = p.current;
		if (!n || e.pointerId !== n.pointer) return;
		let r = t.develop.framePoint(e.currentTarget, e.clientX, e.clientY), i = r.x - n.start.x, a = r.y - n.start.y;
		Math.abs(i) + Math.abs(a) > 2 && (n.moved = !0), A().getState().setView({
			x: n.view.x + i,
			y: n.view.y + a,
			k: n.view.k
		});
	}, ee = (e) => {
		let t = p.current;
		if (!t || e.pointerId !== t.pointer) return;
		p.current = null, v();
		let n = e.currentTarget;
		n.hasPointerCapture?.(e.pointerId) && n.releasePointerCapture(e.pointerId), f(!1), !t.moved && e.type === "pointerup" && A().getState().select(null);
	};
	return /* @__PURE__ */ e.createElement("div", {
		ref: a,
		"data-testid": "dev-viewport",
		tabIndex: 0,
		"aria-label": "Extension graph",
		className: c("relative h-full w-full overflow-hidden outline-none"),
		style: {
			cursor: d ? t.cursors.resolve("panning") : void 0,
			touchAction: "none"
		},
		onPointerDown: y,
		onPointerMove: b,
		onPointerUp: ee,
		onPointerCancel: ee,
		onDoubleClick: (e) => {
			yt(e.target) || g();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && A().getState().select(null);
		}
	}, /* @__PURE__ */ e.createElement("div", {
		"data-testid": "dev-world",
		style: {
			position: "absolute",
			left: 0,
			top: 0,
			transformOrigin: "0 0",
			transform: `translate(${s.x}px, ${s.y}px) scale(${s.k})`
		}
	}, /* @__PURE__ */ e.createElement(h, {
		layout: n,
		linked: r,
		selection: i
	})));
}
var xt = {
	builtin: "built-in",
	installed: "installed",
	dev: "dev folder"
}, St = .5, Ct = (e) => ({
	left: e.x,
	top: e.y,
	width: e.w,
	height: e.h
});
function wt(e, n) {
	let r = t.ui.tokens;
	return e === "running" ? n : e === "dim" ? r.textMuted : e === "neutral" ? r.border : ot(e, n, r);
}
function Tt({ state: n }) {
	let r = t.ui.tokens, i = wt(n.tone, r.accent);
	return /* @__PURE__ */ e.createElement("span", {
		className: c("shrink-0 rounded-full px-1.5 text-[11px] text-text-primary"),
		style: { background: k(i, "transparent", 28) },
		title: n.message ?? void 0
	}, n.label);
}
function Et({ side: t, colour: n }) {
	return /* @__PURE__ */ e.createElement("span", {
		"data-dot": "",
		className: c("absolute rounded-full"),
		style: {
			[t]: -3,
			top: 5,
			width: 6,
			height: 6,
			background: n
		}
	});
}
var Dt = null;
function Ot() {
	return Dt ??= e.memo(kt), Dt;
}
function kt({ layout: n, linked: r, selection: i }) {
	let a = t.ui.tokens, o = A().getState().select, s = (e) => r ? !r.nodes.has(e) : !1, l = (e, t) => i?.kind === "port" && i.node === e && i.port === t, u = (e) => i?.kind === "node" && i.id === e, d = n.lanes[n.lanes.length - 1];
	return /* @__PURE__ */ e.createElement("div", {
		className: c("relative text-[11px]"),
		style: {
			width: n.width,
			height: n.height
		}
	}, n.lanes.map((t) => /* @__PURE__ */ e.createElement("div", {
		key: t.id,
		className: c("absolute"),
		style: {
			left: t.x,
			top: 0,
			width: t.w,
			height: n.height,
			borderLeft: `1px dashed ${a.borderSubtle}`,
			borderRight: t === d ? `1px dashed ${a.borderSubtle}` : void 0
		}
	}, /* @__PURE__ */ e.createElement("div", {
		title: t.label,
		className: c("truncate px-2 py-2 text-[11px] uppercase tracking-widest text-text-secondary"),
		style: t.empty && t.w < 184 ? {
			writingMode: "vertical-rl",
			padding: "8px 4px",
			maxHeight: n.laneHeadH
		} : void 0
	}, t.label))), n.bands.map((t) => /* @__PURE__ */ e.createElement("div", {
		key: t.id,
		className: c("absolute rounded border border-border-subtle"),
		style: {
			...Ct(t.rect),
			background: k(O(t.band.extensionId, a), "transparent", 5),
			opacity: s(t.id) ? St : 1
		}
	})), /* @__PURE__ */ e.createElement("svg", {
		width: n.width,
		height: n.height,
		className: c("absolute"),
		style: {
			left: 0,
			top: 0,
			overflow: "visible",
			pointerEvents: "none"
		}
	}, n.edges.map((t) => /* @__PURE__ */ e.createElement(At, {
		key: t.id,
		laid: t,
		dimmed: r ? !r.edges.has(t.id) : !1,
		emphasised: r?.edges.has(t.id) ?? !1,
		selected: i?.kind === "edge" && i.id === t.id
	}))), /* @__PURE__ */ e.createElement(Mt, {
		layout: n,
		dimmed: s(w),
		selected: u(w),
		portSelected: (e) => l(w, e)
	}), n.bands.map((t) => /* @__PURE__ */ e.createElement(Pt, {
		key: t.id,
		laid: t,
		dimmed: s(t.id),
		selected: u(t.id),
		portSelected: (e) => l(t.id, e)
	})), n.nodes.map((t) => /* @__PURE__ */ e.createElement(It, {
		key: t.id,
		laid: t,
		dimmed: s(t.id),
		selected: u(t.id),
		portSelected: (e) => l(t.id, e),
		onSelect: o
	})));
}
function At({ laid: n, dimmed: r, emphasised: i, selected: a }) {
	let o = t.ui.tokens, s = n.edge, c = a ? o.accent : ot(s.tone, O(s.owner, o), o), l = s.tone === "dim" || s.tone === "neutral", u = s.kind === "resource", d = r ? St : i ? 1 : l ? .75 : u ? .7 : 1, f = a ? 2.5 : u && !i ? 1 : 1.5;
	return /* @__PURE__ */ e.createElement("g", {
		"data-edge": s.id,
		"data-dimmed": String(r),
		style: { opacity: d }
	}, /* @__PURE__ */ e.createElement("path", {
		"data-hit": "",
		d: n.d,
		fill: "none",
		stroke: "transparent",
		strokeWidth: 9,
		style: {
			pointerEvents: "stroke",
			cursor: "pointer"
		},
		onClick: () => A().getState().select({
			kind: "edge",
			id: s.id
		})
	}, /* @__PURE__ */ e.createElement("title", null, s.label)), /* @__PURE__ */ e.createElement("path", {
		d: n.d,
		fill: "none",
		stroke: c,
		strokeWidth: f,
		strokeDasharray: l ? "4 3" : void 0,
		strokeLinejoin: "round"
	}), /* @__PURE__ */ e.createElement("path", {
		d: n.arrow,
		fill: c
	}));
}
function jt(e, t, n) {
	e.stopPropagation(), A().getState().select({
		kind: "port",
		node: t,
		port: n
	});
}
function Mt({ layout: n, dimmed: r, selected: i, portSelected: a }) {
	let o = t.ui.tokens, { core: s } = n;
	return /* @__PURE__ */ e.createElement("div", {
		"data-node": w,
		"data-hit": "",
		"data-dimmed": String(r),
		className: c("absolute rounded border bg-surface-2"),
		style: {
			...Ct(s),
			borderColor: i ? o.accent : o.border,
			opacity: r ? St : 1
		},
		onClick: () => A().getState().select({
			kind: "node",
			id: w
		})
	}, /* @__PURE__ */ e.createElement("div", {
		className: c("border-b border-border-subtle px-2 py-1.5 text-[12px] font-medium text-text-primary"),
		style: { background: k(o.accent, o.surface3, 22) }
	}, "Safelight core"), n.coreGroups.map((t) => /* @__PURE__ */ e.createElement("div", {
		key: t.label,
		className: c("absolute text-right text-[11px] uppercase tracking-widest text-text-secondary"),
		style: {
			top: t.y - s.y + 6,
			right: 10
		}
	}, t.label)), n.corePorts.map((t) => /* @__PURE__ */ e.createElement(Nt, {
		key: t.id,
		port: t,
		top: t.y - s.y - 8,
		selected: a(t.id)
	})));
}
function Nt({ port: n, top: r, selected: i }) {
	let a = t.ui.tokens;
	return /* @__PURE__ */ e.createElement("div", {
		"data-hit": "",
		"data-port": n.id,
		"data-used": String(n.used),
		className: c("absolute flex items-center justify-end pr-2 text-[11px]"),
		style: {
			top: r,
			left: 8,
			right: 0,
			height: 16
		},
		onClick: (e) => jt(e, w, n.id)
	}, /* @__PURE__ */ e.createElement("span", {
		className: l(c("truncate"), n.used ? c("text-text-primary") : c("text-text-muted")),
		style: i ? { color: a.accent } : void 0
	}, n.label), /* @__PURE__ */ e.createElement(Et, {
		side: "right",
		colour: n.used ? a.textSecondary : a.border
	}));
}
function Pt({ laid: n, dimmed: r, selected: i, portSelected: a }) {
	let o = t.ui.tokens, s = n.band, l = O(s.extensionId, o), u = r ? St : 1, d = (e) => {
		e.stopPropagation(), A().getState().setCollapsed([s.id], !n.collapsed);
	};
	return /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement("div", {
		"data-band": s.extensionId,
		"data-node": s.id,
		"data-hit": "",
		"data-dimmed": String(r),
		className: c("absolute flex items-center gap-1.5 rounded px-2"),
		style: {
			...Ct(n.header),
			background: k(l, o.surface2, 26),
			borderLeft: `3px solid ${l}`,
			outline: i ? `1px solid ${o.accent}` : void 0,
			opacity: u
		},
		onClick: () => A().getState().select({
			kind: "node",
			id: s.id
		})
	}, /* @__PURE__ */ e.createElement("button", {
		type: "button",
		"aria-label": `${n.collapsed ? "Expand" : "Collapse"} ${s.name}`,
		onClick: d,
		className: c("shrink-0 rounded px-1 font-code text-text-secondary hover:bg-surface-3 hover:text-text-primary")
	}, n.collapsed ? "[+]" : "[-]"), /* @__PURE__ */ e.createElement("span", { className: c("min-w-0 truncate text-[12px] font-medium text-text-primary") }, s.name), s.name !== s.extensionId && /* @__PURE__ */ e.createElement("span", { className: c("min-w-0 truncate font-code text-[11px] text-text-secondary") }, s.extensionId), s.version && /* @__PURE__ */ e.createElement("span", { className: c("shrink-0 text-[11px] text-text-secondary") }, "v", s.version), s.source && /* @__PURE__ */ e.createElement("span", { className: c("shrink-0 text-[11px] text-text-secondary") }, xt[s.source]), /* @__PURE__ */ e.createElement(Tt, { state: s.status }), s.stages.length > 0 && /* @__PURE__ */ e.createElement("span", { className: c("ml-auto shrink-0 text-[11px] text-text-secondary") }, s.stages.length, " ", s.stages.length === 1 ? "stage" : "stages")), n.ports.map((t) => /* @__PURE__ */ e.createElement("div", {
		key: t.id,
		"data-hit": "",
		"data-port": t.id,
		"data-band-port": `${s.id}|${t.id}`,
		className: c("absolute flex items-center px-2 text-[11px]"),
		style: {
			left: t.x,
			top: t.y - 8,
			width: 124,
			height: 16,
			opacity: u
		},
		onClick: (e) => jt(e, s.id, t.id)
	}, /* @__PURE__ */ e.createElement(Et, {
		side: "left",
		colour: l
	}), /* @__PURE__ */ e.createElement("span", {
		className: c("truncate text-text-primary"),
		style: a(t.id) ? { color: o.accent } : void 0
	}, t.side === "in" ? "→ " : "← ", t.label))));
}
function Ft({ ports: n, side: r, other: i, node: a, portSelected: o }) {
	let s = t.ui.tokens;
	return /* @__PURE__ */ e.createElement(e.Fragment, null, n.map((t, n) => {
		let u = n < i, d = {
			top: 24 + n * 16,
			height: 16,
			left: r === "in" ? 0 : u ? 92 : 8,
			right: r === "out" ? 0 : u ? 92 : 8
		};
		return /* @__PURE__ */ e.createElement("div", {
			key: t.id,
			"data-hit": "",
			"data-port": t.id,
			className: l(c("absolute flex items-center text-[11px]"), c(r === "out" ? "justify-end pr-2" : "px-2")),
			style: d,
			onClick: (e) => jt(e, a, t.id)
		}, /* @__PURE__ */ e.createElement(Et, {
			side: r === "in" ? "left" : "right",
			colour: s.textSecondary
		}), /* @__PURE__ */ e.createElement("span", {
			className: c("truncate text-text-primary"),
			title: t.label,
			style: o(t.id) ? { color: s.accent } : void 0
		}, t.label));
	}));
}
function It({ laid: n, dimmed: r, selected: i, portSelected: a, onSelect: o }) {
	let s = t.ui.tokens, l = n.stage, u = O(l.extensionId, s), d = wt(l.state.tone, u), f = l.state.tone === "failure" || l.state.tone === "problem";
	return /* @__PURE__ */ e.createElement("div", {
		"data-node": l.id,
		"data-hit": "",
		"data-status": l.state.status,
		"data-dimmed": String(r),
		className: c("absolute rounded border bg-surface-2"),
		style: {
			...Ct(n.rect),
			borderColor: i ? s.accent : f ? d : s.border,
			borderStyle: l.state.tone === "dim" || l.state.tone === "neutral" ? "dashed" : "solid",
			opacity: r ? St : 1
		},
		onClick: () => o({
			kind: "node",
			id: l.id
		})
	}, /* @__PURE__ */ e.createElement("div", {
		className: c("flex items-center gap-1 rounded px-2"),
		style: {
			height: 24,
			background: k(u, s.surface3, 22)
		},
		title: `${l.stageId}: ${l.state.label}. ${l.state.reason}`
	}, /* @__PURE__ */ e.createElement("span", {
		className: c("shrink-0 rounded-full"),
		style: {
			width: 7,
			height: 7,
			background: d
		}
	}), /* @__PURE__ */ e.createElement("span", { className: c("min-w-0 flex-1 truncate text-[12px] font-medium text-text-primary") }, l.name), l.anchor && /* @__PURE__ */ e.createElement("span", { className: c("shrink-0 rounded bg-surface-3 px-1 text-[11px] text-text-secondary") }, "at ", l.anchor), l.state.copies > 0 && /* @__PURE__ */ e.createElement("span", { className: c("shrink-0 text-[11px] text-text-secondary") }, "×", l.state.copies)), /* @__PURE__ */ e.createElement(Ft, {
		ports: l.inPorts,
		side: "in",
		other: l.outPorts.length,
		node: l.id,
		portSelected: a
	}), /* @__PURE__ */ e.createElement(Ft, {
		ports: l.outPorts,
		side: "out",
		other: l.inPorts.length,
		node: l.id,
		portSelected: a
	}));
}
//#endregion
//#region src/dev/relay.ts
var Lt = "safelight-devtools-live", Rt = 2e3, zt = 5e3, Bt = 2e3;
function Vt(e = Lt) {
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
var j = (e) => typeof e == "object" && !!e && !Array.isArray(e), M = (e) => typeof e == "string", N = (e) => typeof e == "number" && Number.isFinite(e), Ht = (e) => Array.isArray(e) && e.every(M), Ut = (e) => e === 1 || e === 2 || e === 3;
function Wt(e) {
	if (!j(e)) return null;
	let { at: t, photoId: n, processVersion: r, programStages: i, dormant: a, overflowed: o, frameMs: s, lastError: c } = e;
	if (!N(t) || !(n === null || M(n)) || !Ut(r) || !Ht(i) || !Ht(a) || !Ht(o) || !(s === null || N(s))) return null;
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
function Gt(e) {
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
function Kt(e) {
	if (!j(e) || !M(e.from)) return null;
	let t = e.from;
	switch (e.type) {
		case "hello": return {
			type: "hello",
			from: t
		};
		case "live": {
			let n = Wt(e.live), r = Gt(e.failures);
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
function qt({ port: e, windowId: t, windowLabel: n, render: r }) {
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
	}, g = () => Date.now() - u <= zt, _ = () => {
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
		let n = Kt(e);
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
			}, Bt);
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
function Jt(e, t) {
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
var Yt = Math.random().toString(36).slice(2, 10);
function Xt() {
	let e = t.navigation.ownModule();
	return e ? `the ${e.charAt(0).toUpperCase()}${e.slice(1)} window` : new URLSearchParams(window.location.search).get("devtools") === "1" ? "the Developer Tools window" : "the main window";
}
var Zt = {
	post: () => void 0,
	listen: () => void 0,
	close: () => void 0
}, Qt = null, $t = null, en = !1;
function tn() {
	return en ? ($t ??= qt({
		port: Zt,
		windowId: Yt,
		windowLabel: "",
		render: void 0
	}), $t) : (Qt ??= qt({
		port: Vt() ?? Zt,
		windowId: Yt,
		windowLabel: Xt(),
		render: t.devtools?.render
	}), Qt);
}
function nn() {
	en = !1, tn();
}
function rn() {
	Qt?.close(), Qt = null, en = !0, P = null, wn = null, pn = null, mn = !1;
}
function an() {
	e.useEffect(() => {
		let e = () => tn().hello();
		e();
		let t = setInterval(e, Rt);
		return () => clearInterval(t);
	}, []);
}
var on = {}, sn = [], cn = [], ln = () => () => void 0, un = () => 0;
function dn(t, n) {
	let r = e.useCallback((e) => t ? t.subscribe(e) : () => void 0, [t]), i = e.useCallback(() => t ? t.get() : n, [t, n]);
	return e.useSyncExternalStore(r, i);
}
function fn() {
	let e = t.devtools?.pipeline;
	return e ? e.useRows(e.useOpenVersion().version) : sn;
}
var pn = null, mn = !1, hn = /* @__PURE__ */ new Set();
function gn(e) {
	return hn.add(e), mn || (mn = !0, t.devtools?.appVersion().then((e) => {
		pn = e;
		for (let e of [...hn]) e();
	})), () => void hn.delete(e);
}
var _n = () => pn, vn = (e) => e;
function yn() {
	let n = t.devtools?.render, r = dn(n?.live, null), i = dn(n?.stageFailures, on), a = tn(), o = e.useSyncExternalStore(a.subscribe, a.remotes);
	return e.useMemo(() => Jt({
		live: r,
		failures: i
	}, o), [
		r,
		i,
		o
	]);
}
var bn = (e, t) => e.registry === t.registry && e.extensions === t.extensions && e.rows === t.rows && e.live === t.live && e.failures === t.failures && e.variables === t.variables && e.appVersion === t.appVersion, xn = (e) => e ? [
	e.programStages,
	e.dormant,
	e.overflowed
].map((e) => e.join(",")).join("|") : "", Sn = (e) => e.map((e) => e.kind === "stage" ? e.id : "").join(","), P = null;
function Cn() {
	let n = t.registry.use(vn), r = dn(t.devtools?.extensions, null), i = fn(), a = t.devtools?.variables, o = e.useSyncExternalStore(a?.subscribeChanges ?? ln, a?.changeCount ?? un), s = e.useSyncExternalStore(gn, _n), c = yn(), l = c?.live ?? null, u = c?.failures ?? on, d = {
		registry: n,
		extensions: r,
		rows: Sn(i),
		live: xn(l),
		failures: JSON.stringify(u),
		variables: o,
		appVersion: s
	};
	return (!P || !bn(P.key, d)) && (P = {
		key: d,
		model: Me({
			registry: n,
			extensions: r,
			rows: i,
			live: l,
			failures: u,
			variables: a?.inspect() ?? cn,
			appVersion: s
		})
	}), P.model;
}
var wn = null;
function Tn(t) {
	let n = A(), r = n((e) => e.showAll), i = n((e) => e.search), a = n((e) => e.collapsed), o = n((e) => e.selection), s = n((e) => e.registrationBand), c = Fe(o, t), l = o === null ? null : c ?? s;
	e.useEffect(() => {
		let e = A().getState();
		c && c !== e.registrationBand && e.setRegistrationBand(c);
	}, [c]);
	let u = wn;
	if (u && u.model === t && u.band === l && u.options.showAll === r && u.options.search === i && u.options.collapsed === a) return u.graph;
	let d = {
		showAll: r,
		search: i,
		collapsed: a,
		selection: l ? {
			kind: "node",
			id: l
		} : null
	};
	return wn = {
		model: t,
		options: d,
		band: l,
		graph: Le(t, d)
	}, wn.graph;
}
function En(e, n) {
	return e.windowId === null ? Promise.resolve(t.devtools?.render?.liveValues(n) ?? null) : tn().requestValues(e.windowId, n);
}
function Dn(t, n) {
	let [r, i] = e.useState(null), a = n?.live.at, o = e.useRef(n);
	return o.current = n, e.useEffect(() => {
		let e = o.current;
		if (!t || !e) return;
		let n = !0;
		return En(e, t).then((e) => n && i({
			stageId: t,
			values: e
		})), () => {
			n = !1;
		};
	}, [
		t,
		n?.windowId,
		a
	]), r?.stageId === t ? r.values : null;
}
//#endregion
//#region src/dev/DevModule.tsx
function On({ bandIds: n }) {
	let r = A(), i = r((e) => e.search), a = r((e) => e.showAll), o = r((e) => e.showEmpty), s = r.getState();
	return /* @__PURE__ */ e.createElement("div", { className: c("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle bg-surface-2 px-2 py-1.5") }, /* @__PURE__ */ e.createElement("span", { className: c("w-56 min-w-0") }, /* @__PURE__ */ e.createElement(t.ui.TextInput, {
		value: i,
		onChange: s.setSearch,
		placeholder: "Search extensions and stages…",
		className: c("bg-surface-1 focus:bg-surface-3")
	})), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: a,
		"aria-pressed": a,
		onClick: s.toggleShowAll
	}, "All extensions"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: o,
		"aria-pressed": o,
		onClick: s.toggleShowEmpty
	}, "Empty phases"), /* @__PURE__ */ e.createElement("span", { className: c("flex-1") }), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: s.requestFit
	}, "Fit"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => s.setCollapsed(n, !0)
	}, "Collapse all"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => s.setCollapsed(n, !1)
	}, "Expand all"));
}
function kn() {
	an();
	let t = Cn(), n = Tn(t), r = A(), i = r((e) => e.showEmpty), a = r((e) => e.selection), o = e.useMemo(() => nt(n, { showEmptyPhases: i }), [n, i]), s = e.useMemo(() => Re(n, a), [n, a]), l = e.useMemo(() => t.bands.map((e) => e.id), [t]);
	return /* @__PURE__ */ e.createElement("div", { className: c("flex h-full w-full flex-col bg-surface-1 text-[11px] text-text-primary") }, /* @__PURE__ */ e.createElement(On, { bandIds: l }), /* @__PURE__ */ e.createElement("div", { className: c("relative min-h-0 flex-1") }, /* @__PURE__ */ e.createElement(bt, {
		layout: o,
		linked: s,
		selection: a
	})));
}
//#endregion
//#region src/detach.ts
var F = "core.devtools", An = "devtools", jn = "safelight-devtools", Mn = "safelight-devtools-ctl";
function Nn() {
	return new URLSearchParams(window.location.search).get(An) === "1";
}
var I = null, L = null, Pn = "right";
function Fn(e) {
	Pn = e;
}
function In() {
	if (t.dock.isPanelOpen("core.devtools")) return;
	let e = Pn === "float" ? void 0 : { direction: Pn };
	t.dock.togglePanel(F, e);
}
function Ln() {
	t.dock.isPanelOpen("core.devtools") && t.dock.togglePanel(F);
}
function Rn() {
	if (I && !I.closed) {
		I.focus();
		return;
	}
	let e = `${window.location.origin}${window.location.pathname}?${An}=1`, t = window.open(e, jn, "width=760,height=600");
	t && (I = t, Ln(), t.focus());
}
function zn() {
	(L ?? new BroadcastChannel("safelight-devtools-ctl")).postMessage({ type: "reattach" }), window.close();
}
function Bn() {
	L || (L = new BroadcastChannel(Mn), L.onmessage = (e) => {
		e.data?.type === "reattach" && !Nn() && (I = null, In());
	});
}
function Vn() {
	L?.close(), L = null, Pn = "right";
}
//#endregion
//#region src/format-arg.ts
function Hn(e, t = 0) {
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
var Un = 2e3, Wn = null;
function R() {
	return Wn ??= t.stores.create()(() => ({ entries: [] })), Wn;
}
var Gn = "safelight-devtools-log", Kn = Math.random().toString(36).slice(2, 8), qn = 1, z = null;
function Jn(e) {
	let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
	t.length && R().setState((e) => {
		let n = new Set(e.entries.map((e) => e.id)), r = t.filter((e) => !n.has(e.id));
		if (!r.length) return e;
		let i = [...e.entries, ...r].sort((e, t) => e.time - t.time);
		return { entries: i.length > 2e3 ? i.slice(i.length - Un) : i };
	});
}
function B(e, t, n) {
	let r = {
		id: `${Kn}-${qn++}`,
		level: e,
		parts: t,
		stack: n,
		time: Date.now()
	};
	Jn(r), z?.postMessage({
		kind: "entry",
		entry: r
	});
}
function Yn() {
	R().setState({ entries: [] });
}
var Xn = (e) => e.map((e) => Hn(e)), Zn = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
], Qn = !1, $n = /* @__PURE__ */ new Map(), V = null, H = null;
function er() {
	if (!Qn) {
		Qn = !0;
		try {
			z = new BroadcastChannel(Gn), z.onmessage = (e) => {
				let t = e.data;
				if (t.kind === "entry") Jn(t.entry);
				else if (t.kind === "sync-response") Jn(t.entries);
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
		for (let e of Zn) {
			let t = console[e];
			$n.set(e, t), console[e] = (...n) => {
				try {
					B(e, Xn(n));
				} catch {}
				t.apply(console, n);
			};
		}
		V = (e) => {
			let t = e.error instanceof Error ? e.error : null;
			B("exception", [t ? `${t.name}: ${t.message}` : e.message || "Uncaught error"], t?.stack ?? (e.filename ? `at ${e.filename}:${e.lineno}:${e.colno}` : void 0));
		}, H = (e) => {
			let t = e.reason, n = t instanceof Error ? t : null;
			B("exception", [`Unhandled rejection: ${n ? `${n.name}: ${n.message}` : Hn(t)}`], n?.stack);
		}, window.addEventListener("error", V), window.addEventListener("unhandledrejection", H);
	}
}
function tr() {
	if (Qn) {
		Qn = !1;
		for (let e of Zn) {
			let t = $n.get(e);
			t && (console[e] = t);
		}
		$n.clear(), V && window.removeEventListener("error", V), H && window.removeEventListener("unhandledrejection", H), V = null, H = null, z?.close(), z = null;
	}
}
//#endregion
//#region src/Unavailable.tsx
var nr = "Not available in this version of Safelight.";
function rr() {
	return /* @__PURE__ */ e.createElement("div", { className: c("p-3 text-text-muted") }, nr);
}
//#endregion
//#region src/PipelineTab.tsx
var ir = [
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
function ar(e, t) {
	return `${e?.encoding ?? (t === "scene" ? "linear" : "perceptual")}/${e?.primaries === "rec2020" ? "rec2020" : "rec709"}`;
}
var or = {
	input: "input",
	result: "result",
	"pass-input": "what its passes read, not the frame"
}, sr = {
	always: "always",
	"while-active": "while in use",
	"per-mask": "inside each mask that uses it, blended by coverage",
	"fallback-preview": "fallback preview only",
	"non-srgb-output": "only when the output isn't sRGB",
	"no-float-targets": "only without float render targets or mipmaps"
};
function cr(e) {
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
var lr = c("rounded bg-surface-3 px-1 text-text-secondary");
function ur({ row: t }) {
	let { domain: n } = t, r = [
		t.owner ?? "Safelight",
		`${t.phase}, priority ${t.priority}`,
		...n ? [t.space ? ar(t.space, n) : `${n} values`] : [],
		...t.reads === "current" ? ["reads the current image"] : [],
		...t.maskable && t.copies ? [`per mask, ${t.copies} ${t.copies === 1 ? "copy" : "copies"}`] : [],
		...t.maskable && !t.copies ? ["maskable"] : []
	];
	return /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement("div", { className: c("flex flex-wrap items-baseline gap-x-2") }, /* @__PURE__ */ e.createElement("span", { className: c("text-text-primary") }, t.name), /* @__PURE__ */ e.createElement("span", { className: c("font-code text-[11px] text-text-secondary") }, t.id)), /* @__PURE__ */ e.createElement("div", { className: c("flex flex-wrap gap-x-2.5 text-[11px] text-text-secondary") }, r.map((t) => /* @__PURE__ */ e.createElement("span", { key: t }, t))), t.note && /* @__PURE__ */ e.createElement("div", { className: c("text-[11px] text-text-secondary") }, t.note), t.floors.map((t, n) => /* @__PURE__ */ e.createElement("div", {
		key: n,
		className: c("font-code text-[11px] text-label-yellow")
	}, `found in GLSL: ${t}`)));
}
function dr({ row: t, screen: n }) {
	return /* @__PURE__ */ e.createElement("div", null, /* @__PURE__ */ e.createElement("span", { className: lr }, `${or[t.where]} · ${sr[t.when]}`), t.when === "non-srgb-output" && /* @__PURE__ */ e.createElement("span", { className: l(c("ml-1.5"), n.profile ? c("text-label-yellow") : c("text-text-muted")) }, n.profile ? "Runs for this screen's monitor profile." : "Doesn't run for this screen."), /* @__PURE__ */ e.createElement("span", { className: c("ml-1.5 text-text-muted") }, t.detail));
}
function fr({ row: t, screen: n }) {
	let r = n.profile ? `${n.profile} (monitor profile)` : ir.find((e) => e.value === n.space)?.label ?? n.space;
	return /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement("div", { className: c("flex items-baseline gap-2") }, /* @__PURE__ */ e.createElement("span", { className: c("text-text-muted") }, "Output"), /* @__PURE__ */ e.createElement("span", { className: l(lr, c("text-[11px]")) }, t.mapped ? "mapped" : "clipped")), /* @__PURE__ */ e.createElement("div", { className: c("text-[11px] text-text-secondary") }, t.detail), t.mapped && /* @__PURE__ */ e.createElement("div", { className: c("text-[11px] text-text-secondary") }, `On this screen: ${r}`));
}
function pr({ row: t, screen: n }) {
	switch (t.kind) {
		case "core": return /* @__PURE__ */ e.createElement("div", { className: c("text-text-secondary") }, /* @__PURE__ */ e.createElement("span", null, t.label), t.note && /* @__PURE__ */ e.createElement("span", { className: c("ml-2 text-[11px]") }, t.note));
		case "stage": return /* @__PURE__ */ e.createElement(ur, { row: t });
		case "convert": return /* @__PURE__ */ e.createElement("div", { className: c("pl-3 font-code text-[11px] text-text-secondary") }, t.elided ? `stays in ${t.to}` : `${t.from} → ${t.to}`);
		case "clamp": return /* @__PURE__ */ e.createElement(dr, {
			row: t,
			screen: n
		});
		case "transform": return /* @__PURE__ */ e.createElement("div", { className: c("flex flex-wrap gap-x-2.5 text-text-secondary") }, /* @__PURE__ */ e.createElement("span", null, `Transform: ${t.id ?? "Built-in"}`), t.flags.map((t) => /* @__PURE__ */ e.createElement("span", {
			key: t.flag,
			className: t.honoured ? void 0 : c("text-label-yellow")
		}, `${t.flag}: ${t.honoured ? "honoured" : "ignored on this version"}`)));
		case "output": return /* @__PURE__ */ e.createElement(fr, {
			row: t,
			screen: n
		});
	}
}
function mr({ rows: n, versions: r, version: i, onVersion: a, photoVersion: o = null, screen: s = {
	space: "srgb",
	profile: null
}, popped: l = !1 }) {
	let u = e.useMemo(() => cr(n), [n]), d = o ? `Open photo: v${o}` : l ? "Dock Developer Tools to see the open photo." : "No photo open";
	return /* @__PURE__ */ e.createElement("div", { className: c("flex h-full flex-col") }, /* @__PURE__ */ e.createElement("div", { className: c("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5") }, /* @__PURE__ */ e.createElement("span", { className: c("text-text-muted") }, "Process version"), /* @__PURE__ */ e.createElement("div", { className: c("shrink-0") }, /* @__PURE__ */ e.createElement(t.ui.SegmentedControl, {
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
	})), /* @__PURE__ */ e.createElement("span", { className: c("ml-auto text-text-muted") }, d)), /* @__PURE__ */ e.createElement("ol", {
		"aria-label": "Pipeline",
		className: c("wrap-anywhere min-h-0 flex-1 overflow-y-auto")
	}, u.map(({ head: t, under: n }, r) => /* @__PURE__ */ e.createElement("li", {
		key: r,
		className: c("border-b border-border-subtle/50 px-2 py-1")
	}, /* @__PURE__ */ e.createElement(pr, {
		row: t,
		screen: s
	}), n.length > 0 && /* @__PURE__ */ e.createElement("ul", { className: c("mt-0.5 space-y-px pl-3 text-[11px]") }, n.map((t, n) => /* @__PURE__ */ e.createElement("li", { key: n }, /* @__PURE__ */ e.createElement(pr, {
		row: t,
		screen: s
	}))))))));
}
function hr() {
	let n = t.devtools?.pipeline;
	return n ? /* @__PURE__ */ e.createElement(gr, { pipeline: n }) : /* @__PURE__ */ e.createElement(rr, null);
}
function gr({ pipeline: t }) {
	let { photoId: n, version: r } = t.useOpenVersion(), [i, a] = e.useState(null), o = `${n}:${r}`;
	i && i.on !== o && a(null);
	let s = i?.on === o ? i.version : r, c = t.useRows(s), l = t.useScreen();
	return /* @__PURE__ */ e.createElement(mr, {
		rows: c,
		versions: t.versions,
		version: s,
		onVersion: (e) => a({
			version: e,
			on: o
		}),
		photoVersion: n ? r : null,
		screen: l,
		popped: Nn()
	});
}
//#endregion
//#region src/VariablesTab.tsx
var _r = 2e5;
function vr(e) {
	return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`;
}
function U(e, t) {
	return `${t.extension} (${e.windowName(t.window)})`;
}
function yr() {
	let n = t.devtools?.variables;
	return n ? /* @__PURE__ */ e.createElement(br, {
		inspector: n,
		variables: t.variables
	}) : /* @__PURE__ */ e.createElement(rr, null);
}
function br({ inspector: n, variables: r }) {
	let i = e.useSyncExternalStore(n.subscribeChanges, n.changeCount), a = e.useMemo(() => n.inspect(), [n, i]), [o, s] = e.useState(null), u = a.find((e) => e.snapshot.name === o) ?? a[0] ?? null;
	return u ? /* @__PURE__ */ e.createElement("div", { className: c("@container h-full min-h-0") }, /* @__PURE__ */ e.createElement("div", { className: c("flex h-full min-h-0 @max-lg:flex-col") }, /* @__PURE__ */ e.createElement("ul", {
		"aria-label": "Variables",
		className: c("w-56 shrink-0 overflow-y-auto border-r border-border-subtle @max-lg:w-full @max-lg:max-h-32 @max-lg:border-r-0 @max-lg:border-b")
	}, a.map((r) => {
		let i = r.snapshot.name, a = r.history.filter((e) => e.outcome !== "accepted").length, o = u.snapshot.name === i;
		return /* @__PURE__ */ e.createElement("li", { key: i }, /* @__PURE__ */ e.createElement("button", {
			type: "button",
			onClick: () => s(i),
			"aria-current": o,
			className: l(c("flex w-full flex-col px-2 py-1 text-left hover:bg-surface-3"), c(o ? "bg-surface-3 text-text-primary" : "text-text-secondary"))
		}, /* @__PURE__ */ e.createElement("span", { className: c("flex w-full items-center gap-1") }, /* @__PURE__ */ e.createElement("span", { className: c("min-w-0 flex-1 truncate font-code") }, i), /* @__PURE__ */ e.createElement("span", { className: c("shrink-0 text-text-muted") }, "rev ", r.snapshot.revision.n, " · ", vr(r.size)), a > 0 && /* @__PURE__ */ e.createElement("span", {
			className: c("shrink-0"),
			"aria-label": `${a} refused or lost`
		}, /* @__PURE__ */ e.createElement(t.ui.Badge, { color: t.ui.tokens.labelYellow }, a))), /* @__PURE__ */ e.createElement("span", { className: c("block truncate text-text-muted") }, U(n, r.snapshot.writer))));
	})), /* @__PURE__ */ e.createElement(xr, {
		key: u.snapshot.name,
		v: u,
		inspector: n,
		variables: r
	}))) : /* @__PURE__ */ e.createElement("div", { className: c("p-3 text-text-muted") }, "No shared variables yet. Extensions create them with api.variables.register().");
}
var W = c("text-text-muted");
function xr({ v: n, inspector: r, variables: i }) {
	let [a, o] = e.useState(null), [s, l] = e.useState(null), u = n.snapshot, d = e.useMemo(() => JSON.stringify(u.value, null, 2), [u.value]), f = d.length > _r ? `${d.slice(0, _r)}\n… cut off: ${vr(d.length)} of JSON` : d, p = [...n.history].reverse().find((e) => e.outcome === "accepted"), m = () => {
		let e = i.get(u.name);
		o(JSON.stringify(e?.value ?? null, null, 2)), l(null);
	}, h = () => {
		let e;
		try {
			e = JSON.parse(a ?? "");
		} catch (e) {
			l(`Not valid JSON: ${e instanceof Error ? e.message : String(e)}`);
			return;
		}
		let t = i.set(u.name, e);
		t.ok ? (o(null), l(`Saved as revision ${t.revision.n}.`)) : t.reason === "stale" ? l(`${U(r, t.current.writer)} changed it since you opened the editor. Cancel and edit again to start from the new value.`) : t.reason === "invalid" ? l(`Refused: ${t.message}.`) : l("Refused: nobody has registered this variable.");
	}, g = (e) => {
		switch (e.outcome) {
			case "accepted": return "accepted";
			case "stale": return `refused: hadn't seen rev ${e.revision.n}${e.other ? ` by ${U(r, e.other)}` : ""}`;
			case "invalid": return `refused: ${e.message ?? "not JSON data"}`;
			case "lost": return `lost to ${e.other ? U(r, e.other) : "another window"}`;
		}
	};
	return /* @__PURE__ */ e.createElement("div", { className: c("flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-y-auto p-2 wrap-anywhere") }, /* @__PURE__ */ e.createElement("dl", { className: c("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5") }, /* @__PURE__ */ e.createElement("dt", { className: W }, "Name"), /* @__PURE__ */ e.createElement("dd", { className: c("font-code") }, u.name), u.description && /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement("dt", { className: W }, "Description"), /* @__PURE__ */ e.createElement("dd", null, u.description)), /* @__PURE__ */ e.createElement("dt", { className: W }, "Registered by"), /* @__PURE__ */ e.createElement("dd", null, U(r, u.registeredBy)), /* @__PURE__ */ e.createElement("dt", { className: W }, "Last write"), /* @__PURE__ */ e.createElement("dd", null, U(r, u.writer), ", revision ", u.revision.n, p ? `, ${new Date(p.time).toLocaleTimeString()}` : ""), /* @__PURE__ */ e.createElement("dt", { className: W }, "Subscribers here"), /* @__PURE__ */ e.createElement("dd", null, n.subscribers.length > 0 ? n.subscribers.join(", ") : "none")), /* @__PURE__ */ e.createElement("details", { open: !0 }, /* @__PURE__ */ e.createElement("summary", { className: c("cursor-pointer text-text-muted") }, "Value"), /* @__PURE__ */ e.createElement("div", { className: c("my-1 flex items-center gap-2") }, a === null ? /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: m
	}, "Edit value") : /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "primary",
		onClick: h
	}, "Save"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => {
			o(null), l(null);
		}
	}, "Cancel"))), a === null ? /* @__PURE__ */ e.createElement("pre", { className: c("max-h-64 overflow-auto rounded bg-surface-2 p-1.5 font-code text-[11px]") }, f) : /* @__PURE__ */ e.createElement(t.ui.TextArea, {
		mono: !0,
		"aria-label": "New value (JSON)",
		value: a,
		onChange: o,
		className: c("h-40")
	}), s && /* @__PURE__ */ e.createElement("p", { className: c("mt-1 text-text-secondary") }, s)), /* @__PURE__ */ e.createElement("section", null, /* @__PURE__ */ e.createElement("div", { className: c("mb-1 text-text-muted") }, "History (newest first)"), /* @__PURE__ */ e.createElement("table", { className: c("w-full") }, /* @__PURE__ */ e.createElement("tbody", null, [...n.history].reverse().map((t, n) => /* @__PURE__ */ e.createElement("tr", {
		key: `${t.time}-${n}`,
		className: t.outcome === "accepted" ? void 0 : c("text-label-yellow")
	}, /* @__PURE__ */ e.createElement("td", { className: c("pr-2 align-top text-text-muted") }, new Date(t.time).toLocaleTimeString()), /* @__PURE__ */ e.createElement("td", { className: c("pr-2 align-top") }, U(r, t.writer)), /* @__PURE__ */ e.createElement("td", { className: c("pr-2 align-top") }, "rev ", t.revision.n), /* @__PURE__ */ e.createElement("td", { className: c("align-top") }, g(t))))))));
}
//#endregion
//#region src/DevToolsPanel.tsx
var Sr = [
	"Console",
	"Issues",
	"System",
	"Storage",
	"Variables",
	"Pipeline",
	"Native"
], Cr = {
	log: c("text-text-primary"),
	info: c("text-label-blue"),
	debug: c("text-text-muted"),
	warn: c("text-label-yellow"),
	error: c("text-label-red"),
	exception: c("text-label-red"),
	input: c("text-accent"),
	result: c("text-label-green")
}, wr = {
	log: "",
	info: "ⓘ",
	debug: "",
	warn: "▲",
	error: "✕",
	exception: "✕",
	input: "›",
	result: "‹"
}, Tr = (e) => e.level === "warn" || e.level === "error" || e.level === "exception";
function Er() {
	return Nn() ? /* @__PURE__ */ e.createElement(jr, null) : /* @__PURE__ */ e.createElement(Dr, null);
}
function Dr() {
	let { side: n } = t.dock.usePanelPlacement();
	return e.useEffect(() => Fn(n), [n]), /* @__PURE__ */ e.createElement(Or, null);
}
function Or({ fill: n = !1 } = {}) {
	let [r, i] = e.useState("Console"), a = R()((e) => e.entries), o = e.useMemo(() => a.filter(Tr).length, [a]), s = !Nn() && !t.devtools?.native && !t.devtools?.electron;
	return /* @__PURE__ */ e.createElement("div", { className: l(c("flex flex-col text-[11px]"), c(n ? "h-full" : "h-[420px]")) }, /* @__PURE__ */ e.createElement("div", { className: c("flex shrink-0 flex-wrap items-center gap-0.5 border-b border-border-subtle bg-surface-2 px-1") }, Sr.map((n) => /* @__PURE__ */ e.createElement("button", {
		key: n,
		onClick: () => i(n),
		className: l(c("relative shrink-0 whitespace-nowrap px-2.5 py-1.5 tracking-wide transition-colors"), c(r === n ? "text-text-primary" : "text-text-muted hover:text-text-secondary"))
	}, n, n === "Issues" && o > 0 && /* @__PURE__ */ e.createElement("span", { className: c("ml-1") }, /* @__PURE__ */ e.createElement(t.ui.Badge, { color: t.ui.tokens.labelRed }, o > 999 ? "999+" : o)), r === n && /* @__PURE__ */ e.createElement("span", { className: c("absolute inset-x-1.5 -bottom-px h-0.5 rounded bg-accent") }))), /* @__PURE__ */ e.createElement("div", { className: c("flex-1") }), s && /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		className: c("mr-1"),
		title: "Open in a separate window",
		onClick: Rn
	}, "⧉")), /* @__PURE__ */ e.createElement("div", { className: c("min-h-0 flex-1") }, r === "Console" && /* @__PURE__ */ e.createElement(Nr, { entries: a }), r === "Issues" && /* @__PURE__ */ e.createElement(Nr, {
		entries: a,
		issuesOnly: !0
	}), r === "System" && /* @__PURE__ */ e.createElement(Fr, null), r === "Storage" && /* @__PURE__ */ e.createElement(Ir, null), r === "Variables" && /* @__PURE__ */ e.createElement(yr, null), r === "Pipeline" && /* @__PURE__ */ e.createElement(hr, null), r === "Native" && /* @__PURE__ */ e.createElement(zr, null)));
}
function kr(e) {
	return {
		WebkitAppRegion: "drag",
		...e === "darwin" ? { paddingLeft: 78 } : { paddingRight: 138 }
	};
}
var Ar = { WebkitAppRegion: "no-drag" };
function jr() {
	return t.titleBar.useOverlay("--color-surface-2"), e.useEffect(() => {
		document.title = "Safelight — Developer Tools";
	}, []), /* @__PURE__ */ e.createElement("div", { className: c("flex h-screen flex-col bg-surface-1 text-text-primary") }, /* @__PURE__ */ e.createElement("div", {
		className: c("flex h-[38px] shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3"),
		style: kr(t.devtools?.native?.platform)
	}, /* @__PURE__ */ e.createElement("span", { className: c("text-[11px] uppercase tracking-widest text-text-secondary") }, "Developer Tools"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		style: Ar,
		title: "Close and re-dock in the main window",
		onClick: zn
	}, "⧉ Re-dock")), /* @__PURE__ */ e.createElement("div", { className: c("min-h-0 flex-1") }, /* @__PURE__ */ e.createElement(Or, { fill: !0 })));
}
var Mr = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
];
function Nr({ entries: n, issuesOnly: r = !1 }) {
	let [i, a] = e.useState(""), [o, s] = e.useState(new Set(Mr)), [u, d] = e.useState(!0), [f, p] = e.useState(null), m = e.useRef(null), h = e.useMemo(() => {
		let e = i.trim().toLowerCase();
		return n.filter((t) => {
			if (r) {
				if (!Tr(t)) return !1;
			} else if (!o.has(t.level) && t.level !== "exception" && t.level !== "input" && t.level !== "result") return !1;
			return !(e && !t.parts.join(" ").toLowerCase().includes(e));
		});
	}, [
		n,
		i,
		o,
		r
	]), g = h[h.length - 1]?.id;
	e.useEffect(() => {
		u && m.current && (m.current.scrollTop = m.current.scrollHeight);
	}, [
		h.length,
		g,
		u
	]);
	let _ = (e) => s((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	return /* @__PURE__ */ e.createElement("div", { className: c("flex h-full flex-col") }, /* @__PURE__ */ e.createElement("div", { className: c("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5") }, /* @__PURE__ */ e.createElement(t.ui.TextInput, {
		value: i,
		onChange: a,
		placeholder: "Filter…",
		className: c("min-w-0 grow basis-40")
	}), !r && Mr.map((n) => /* @__PURE__ */ e.createElement(t.ui.Button, {
		key: n,
		size: "sm",
		variant: "ghost",
		active: o.has(n),
		"aria-pressed": o.has(n),
		title: `Toggle ${n}`,
		onClick: () => _(n)
	}, n)), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: u,
		"aria-pressed": u,
		title: "Autoscroll to newest",
		onClick: () => d((e) => !e)
	}, "↓"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		title: "Clear log",
		onClick: Yn
	}, "🗑")), /* @__PURE__ */ e.createElement("div", {
		ref: m,
		className: c("min-h-0 flex-1 overflow-y-auto font-code")
	}, h.length === 0 ? /* @__PURE__ */ e.createElement("div", { className: c("px-3 py-4 text-center text-text-muted") }, r ? "No warnings or errors." : "No console output yet.") : h.map((t) => {
		let n = !!t.stack, r = f === t.id;
		return /* @__PURE__ */ e.createElement("div", {
			key: t.id,
			onClick: () => n && p(r ? null : t.id),
			className: l(c("flex gap-1.5 border-b border-border-subtle/50 px-2 py-1"), t.level === "error" || t.level === "exception" ? c("bg-label-red/5") : t.level === "warn" ? c("bg-label-yellow/5") : null, n && c("cursor-pointer"))
		}, /* @__PURE__ */ e.createElement("span", { className: l(c("w-3 shrink-0 text-center"), Cr[t.level]) }, wr[t.level]), /* @__PURE__ */ e.createElement("span", { className: c("shrink-0 text-text-muted") }, Br(t.time)), /* @__PURE__ */ e.createElement("div", { className: c("min-w-0 flex-1") }, /* @__PURE__ */ e.createElement("span", { className: l(c("whitespace-pre-wrap break-words"), Cr[t.level]) }, t.parts.join(" ")), n && r && /* @__PURE__ */ e.createElement("pre", { className: c("mt-1 whitespace-pre-wrap break-words text-[11px] text-text-muted") }, t.stack)));
	})), !r && /* @__PURE__ */ e.createElement(Pr, null));
}
function Pr() {
	let [t, n] = e.useState(""), [r, i] = e.useState([]), [a, o] = e.useState(-1), s = () => {
		let e = t.trim();
		if (e) {
			B("input", [e]), i((t) => [...t, e]), o(-1), n("");
			try {
				B("result", [Hn((0, eval)(e))]);
			} catch (e) {
				B("exception", [e instanceof Error ? `${e.name}: ${e.message}` : Hn(e)], e instanceof Error ? e.stack : void 0);
			}
		}
	};
	return /* @__PURE__ */ e.createElement("div", { className: c("flex shrink-0 items-center gap-1.5 border-t border-border-subtle bg-surface-2 px-2 py-1") }, /* @__PURE__ */ e.createElement("span", { className: c("text-accent") }, "›"), /* @__PURE__ */ e.createElement("input", {
		value: t,
		onChange: (e) => n(e.target.value),
		onKeyDown: (e) => {
			if (e.key === "Enter") e.preventDefault(), s();
			else if (e.key === "ArrowUp" && r.length) {
				e.preventDefault();
				let t = a < 0 ? r.length - 1 : Math.max(0, a - 1);
				o(t), n(r[t]);
			} else if (e.key === "ArrowDown" && a >= 0) {
				e.preventDefault();
				let t = a + 1;
				t >= r.length ? (o(-1), n("")) : (o(t), n(r[t]));
			}
		},
		placeholder: "Evaluate JavaScript…",
		spellCheck: !1,
		autoComplete: "off",
		className: c("min-w-0 flex-1 bg-transparent font-code text-text-primary outline-none placeholder:text-text-muted")
	}));
}
var G = c("border-b border-border-subtle px-2 py-1.5");
function Fr() {
	let [n, r] = e.useState([]), [i, a] = e.useState(null), o = e.useCallback(async () => {
		let e = t.devtools, n = e?.native, i = [], o = e ? await e.appVersion() : "";
		i.push({
			label: "App version",
			value: o || "unknown"
		}), i.push({
			label: "Runtime",
			value: n ? `Electron ${n.versions.electron} · Chromium ${n.versions.chrome}` : "Browser (no Electron bridge)"
		}), i.push({
			label: "Platform",
			value: n?.platform ?? navigator.platform
		}), i.push({
			label: "User agent",
			value: navigator.userAgent
		}), i.push({
			label: "Language",
			value: navigator.language
		});
		let s = window.crossOriginIsolated === !0;
		i.push({
			label: "Cross-origin isolated",
			value: String(s) + (s ? " (SharedArrayBuffer OK)" : " — RAW decode degraded")
		}), i.push({
			label: "Hardware threads",
			value: String(navigator.hardwareConcurrency ?? "?")
		}), i.push({
			label: "Screen",
			value: `${screen.width}×${screen.height} · DPR ${window.devicePixelRatio} · ${window.innerWidth}×${window.innerHeight} viewport`
		});
		let c = e?.webglInfo() ?? null;
		c ? (i.push({
			label: "WebGL vendor",
			value: c.vendor
		}), i.push({
			label: "WebGL renderer",
			value: c.renderer
		}), i.push({
			label: "GLSL version",
			value: c.glsl
		}), i.push({
			label: "Max texture size",
			value: String(c.maxTexture)
		})) : i.push({
			label: "WebGL",
			value: "unavailable"
		});
		let l = performance.memory;
		if (l && i.push({
			label: "JS heap",
			value: `${Vr(l.usedJSHeapSize)} / ${Vr(l.jsHeapSizeLimit)} limit`
		}), i.push({
			label: "localStorage keys",
			value: String(localStorage.length)
		}), r(i), n?.gpuInfo) try {
			a(await n.gpuInfo());
		} catch {
			a(null);
		}
	}, []);
	return e.useEffect(() => {
		o();
	}, [o]), /* @__PURE__ */ e.createElement("div", { className: c("h-full overflow-y-auto") }, /* @__PURE__ */ e.createElement("div", { className: G }, /* @__PURE__ */ e.createElement(t.ui.Section, {
		title: "Environment",
		right: /* @__PURE__ */ e.createElement(t.ui.Button, {
			size: "sm",
			variant: "ghost",
			onClick: () => void o()
		}, "↻ Refresh")
	}, /* @__PURE__ */ e.createElement("table", { className: c("w-full") }, /* @__PURE__ */ e.createElement("tbody", null, n.map((t) => /* @__PURE__ */ e.createElement("tr", {
		key: t.label,
		className: c("border-b border-border-subtle/50 align-top")
	}, /* @__PURE__ */ e.createElement("td", { className: c("w-36 shrink-0 px-2 py-1 text-text-secondary") }, t.label), /* @__PURE__ */ e.createElement("td", { className: c("px-2 py-1 font-code text-text-primary") }, /* @__PURE__ */ e.createElement("span", { className: c("break-all") }, t.value)))))))), i && /* @__PURE__ */ e.createElement("div", { className: G }, /* @__PURE__ */ e.createElement(t.ui.Section, { title: "GPU feature status" }, /* @__PURE__ */ e.createElement("table", { className: c("w-full") }, /* @__PURE__ */ e.createElement("tbody", null, Object.entries(i).map(([t, n]) => /* @__PURE__ */ e.createElement("tr", {
		key: t,
		className: c("border-b border-border-subtle/50")
	}, /* @__PURE__ */ e.createElement("td", { className: c("wrap-anywhere px-2 py-1 text-text-secondary") }, t), /* @__PURE__ */ e.createElement("td", { className: l(c("whitespace-nowrap px-2 py-1 font-code"), /software|disabled|unavailable/i.test(n) ? c("text-label-yellow") : c("text-label-green")) }, n))))))));
}
function Ir() {
	let [n, r] = e.useState([]), [i, a] = e.useState(null), [o, s] = e.useState(""), [u, d] = e.useState(null), f = e.useCallback(() => {
		let e = [];
		for (let t = 0; t < localStorage.length; t++) {
			let n = localStorage.key(t);
			n && e.push(n);
		}
		e.sort(), r(e);
	}, []);
	e.useEffect(f, [f]);
	let p = (e) => {
		a(e), s(localStorage.getItem(e) ?? ""), d(null);
	}, m = () => {
		if (i != null) try {
			localStorage.setItem(i, o), d(null), f();
		} catch (e) {
			d(`Save failed: ${e instanceof Error ? e.message : String(e)}`);
		}
	}, h = (e) => {
		localStorage.removeItem(e), i === e && a(null), f();
	};
	return /* @__PURE__ */ e.createElement("div", { className: c("flex h-full flex-col") }, /* @__PURE__ */ e.createElement("div", { className: l(c("shrink-0"), G) }, /* @__PURE__ */ e.createElement(t.ui.Section, {
		title: `localStorage · ${n.length} keys`,
		right: /* @__PURE__ */ e.createElement(t.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: "Refresh keys",
			onClick: f
		}, "↻")
	}, null)), /* @__PURE__ */ e.createElement("div", { className: c("flex min-h-0 flex-1") }, /* @__PURE__ */ e.createElement("div", { className: c("w-1/2 shrink-0 overflow-y-auto border-r border-border-subtle") }, n.map((n) => /* @__PURE__ */ e.createElement("div", {
		key: n,
		onClick: () => p(n),
		className: l(c("group flex items-center justify-between gap-1 px-2 py-1"), c(i === n ? "bg-surface-3" : "hover:bg-surface-2"))
	}, /* @__PURE__ */ e.createElement("span", {
		className: l(c("min-w-0 flex-1 cursor-pointer truncate font-code"), n.startsWith("sl_") ? c("text-text-primary") : c("text-text-muted")),
		title: n
	}, n), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "danger",
		title: "Delete key",
		"aria-label": `Delete ${n}`,
		className: c("shrink-0 opacity-0 group-hover:opacity-100"),
		onClick: (e) => {
			e.stopPropagation(), h(n);
		}
	}, "×")))), /* @__PURE__ */ e.createElement("div", { className: c("flex min-w-0 flex-1 flex-col p-2") }, i == null ? /* @__PURE__ */ e.createElement("div", { className: c("m-auto text-text-muted") }, "Select a key to inspect.") : /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement("div", {
		className: c("mb-1 truncate font-code text-text-secondary"),
		title: i
	}, i), /* @__PURE__ */ e.createElement(t.ui.TextArea, {
		mono: !0,
		value: o,
		onChange: s,
		className: c("min-h-0 flex-1")
	}), /* @__PURE__ */ e.createElement("div", { className: c("mt-1.5 flex items-center justify-end gap-1.5") }, u && /* @__PURE__ */ e.createElement("span", { className: c("mr-auto text-label-red") }, u), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "secondary",
		onClick: () => void navigator.clipboard?.writeText(o)
	}, "Copy"), /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "primary",
		onClick: m
	}, "Save"))))));
}
function K({ onClick: n, title: r, children: i }) {
	return /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "secondary",
		title: r,
		onClick: n
	}, i);
}
var Lr = c("px-2 py-1 text-right font-normal"), Rr = c("px-2 py-1 text-right text-text-secondary");
function zr() {
	let n = t.devtools?.electron, r = t.devtools?.native, [i, a] = e.useState(null), [o, s] = e.useState(null), l = e.useCallback(async () => {
		if (r?.metrics) try {
			a(await r.metrics());
		} catch {
			a(null);
		}
	}, [r]);
	if (e.useEffect(() => {
		l();
	}, [l]), !n && !r) return /* @__PURE__ */ e.createElement("div", { className: c("flex h-full items-center justify-center px-6 text-center text-text-muted") }, "Native tools require the Safelight desktop app. In a browser, use your browser's own DevTools (F12).");
	let u = async (e, t) => {
		try {
			await e(), s(null);
		} catch (e) {
			s(`${t} failed: ${e instanceof Error ? e.message : String(e)}`);
		}
	};
	return /* @__PURE__ */ e.createElement("div", { className: c("flex h-full flex-col overflow-y-auto") }, /* @__PURE__ */ e.createElement("div", { className: G }, /* @__PURE__ */ e.createElement(t.ui.Section, { title: "DevTools" }, /* @__PURE__ */ e.createElement("div", { className: c("flex flex-wrap gap-1.5") }, n ? /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement(K, {
		title: "Open DevTools in its own window",
		onClick: () => void u(() => n.open("detach"), "Open DevTools")
	}, "Open ⧉"), /* @__PURE__ */ e.createElement(K, {
		title: "Open DevTools docked along the bottom of this window",
		onClick: () => void u(() => n.open("bottom"), "Dock bottom")
	}, "Dock bottom"), /* @__PURE__ */ e.createElement(K, {
		title: "Show or hide DevTools",
		onClick: () => void u(() => n.toggle(), "Toggle")
	}, "Toggle"), /* @__PURE__ */ e.createElement(K, {
		title: "Close DevTools",
		onClick: () => void u(() => n.close(), "Close")
	}, "Close")) : /* @__PURE__ */ e.createElement("span", { className: c("text-text-muted") }, "DevTools control unavailable (older desktop build).")))), /* @__PURE__ */ e.createElement("div", { className: G }, /* @__PURE__ */ e.createElement(t.ui.Section, { title: "Renderer" }, /* @__PURE__ */ e.createElement("div", { className: c("flex flex-wrap gap-1.5") }, /* @__PURE__ */ e.createElement(K, { onClick: () => n ? void u(() => n.reload(!1), "Reload") : location.reload() }, "Reload"), n && /* @__PURE__ */ e.createElement(K, { onClick: () => void u(() => n.reload(!0), "Hard reload") }, "Hard reload")))), /* @__PURE__ */ e.createElement("div", { className: G }, /* @__PURE__ */ e.createElement(t.ui.Section, {
		title: "Process metrics",
		right: /* @__PURE__ */ e.createElement(t.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: "Refresh metrics",
			onClick: () => void l()
		}, "↻")
	}, i ? /* @__PURE__ */ e.createElement("table", { className: c("w-full font-code") }, /* @__PURE__ */ e.createElement("thead", null, /* @__PURE__ */ e.createElement("tr", { className: c("text-text-muted") }, /* @__PURE__ */ e.createElement("th", { className: c("px-2 py-1 text-left font-normal") }, "Process"), /* @__PURE__ */ e.createElement("th", { className: Lr }, "PID"), /* @__PURE__ */ e.createElement("th", { className: Lr }, "CPU %"), /* @__PURE__ */ e.createElement("th", { className: Lr }, "Memory"))), /* @__PURE__ */ e.createElement("tbody", null, i.map((t) => /* @__PURE__ */ e.createElement("tr", {
		key: t.pid,
		className: c("border-t border-border-subtle/50")
	}, /* @__PURE__ */ e.createElement("td", { className: c("px-2 py-1 text-text-primary") }, t.type), /* @__PURE__ */ e.createElement("td", { className: Rr }, t.pid), /* @__PURE__ */ e.createElement("td", { className: Rr }, t.cpuPercent.toFixed(1)), /* @__PURE__ */ e.createElement("td", { className: Rr }, t.memoryMB.toFixed(0), " MB"))))) : /* @__PURE__ */ e.createElement("div", { className: c("text-text-muted") }, "Metrics unavailable (older desktop build)."))), o && /* @__PURE__ */ e.createElement("div", { className: c("px-2 py-2 text-label-yellow") }, o));
}
function Br(e) {
	let t = new Date(e), n = (e, t = 2) => String(e).padStart(t, "0");
	return `${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}.${n(t.getMilliseconds(), 3)}`;
}
var Vr = (e) => `${(e / 1048576).toFixed(1)} MB`;
//#endregion
//#region src/dev/panels/TabPanels.tsx
function Hr({ children: t }) {
	return /* @__PURE__ */ e.createElement("div", { className: c("h-full text-[11px] text-text-primary") }, t);
}
function Ur() {
	return /* @__PURE__ */ e.createElement(Hr, null, /* @__PURE__ */ e.createElement(yr, null));
}
function Wr() {
	return /* @__PURE__ */ e.createElement(Hr, null, /* @__PURE__ */ e.createElement(hr, null));
}
function Gr() {
	let t = R()((e) => e.entries);
	return /* @__PURE__ */ e.createElement(Hr, null, /* @__PURE__ */ e.createElement(Nr, { entries: t }));
}
//#endregion
//#region src/dev/panels/ExtensionsPanel.tsx
var Kr = {
	running: c("text-accent"),
	neutral: c("text-text-secondary"),
	dim: c("text-text-secondary"),
	problem: c("text-label-yellow"),
	failure: c("text-label-red")
}, qr = c("flex w-full min-w-0 items-baseline gap-1.5 text-left hover:bg-surface-3");
function Jr() {
	let n = Cn(), r = Tn(n), i = A()((e) => e.selection), a = i?.kind === "node" ? i.id : null, o = e.useMemo(() => new Map(r.bands.map((e) => [e.id, e])), [r]), s = t.devtools?.extensions?.reloadDev, u = (e, t) => {
		let n = A().getState(), r = o.get(e.id);
		r || (n.setSearch(""), n.setShowAll(!0)), t !== e.id && (r?.collapsed ?? Ne(e, n.collapsed)) && n.setCollapsed([e.id], !1), n.select({
			kind: "node",
			id: t
		}), n.focusOn(t);
	};
	return /* @__PURE__ */ e.createElement("div", { className: c("h-full overflow-y-auto py-1 text-[11px]") }, /* @__PURE__ */ e.createElement("ul", { "aria-label": "Extensions" }, n.bands.map((n) => /* @__PURE__ */ e.createElement("li", { key: n.id }, /* @__PURE__ */ e.createElement("div", { className: c("flex items-center gap-1 pr-1") }, /* @__PURE__ */ e.createElement("button", {
		type: "button",
		"aria-current": a === n.id,
		onClick: () => u(n, n.id),
		className: l(qr, c("px-2 py-1"), a === n.id && c("bg-surface-3"))
	}, /* @__PURE__ */ e.createElement("span", {
		className: c("shrink-0 rounded-full"),
		style: {
			width: 8,
			height: 8,
			background: O(n.extensionId, t.ui.tokens)
		}
	}), /* @__PURE__ */ e.createElement("span", { className: c("min-w-0 truncate text-text-primary") }, n.name), /* @__PURE__ */ e.createElement("span", { className: l(c("ml-auto shrink-0 text-[11px]"), Kr[n.status.tone]) }, n.status.label)), n.source === "dev" && s && /* @__PURE__ */ e.createElement(t.ui.Button, {
		size: "sm",
		variant: "ghost",
		className: c("shrink-0"),
		"aria-label": `Reload ${n.name}`,
		title: "Reload from the dev folder",
		onClick: () => void s(n.extensionId)
	}, "↻")), n.status.message && /* @__PURE__ */ e.createElement("div", { className: c("break-words pl-3 pr-2 text-[11px] text-label-red") }, n.status.message), n.stages.length > 0 && /* @__PURE__ */ e.createElement("ul", null, n.stages.map((t) => /* @__PURE__ */ e.createElement(Yr, {
		key: t.id,
		stage: t,
		selected: a === t.id,
		onClick: () => u(n, t.id)
	})))))));
}
function Yr({ stage: t, selected: n, onClick: r }) {
	let { tone: i, label: a, reason: o } = t.state, s = i === "failure" || i === "problem";
	return /* @__PURE__ */ e.createElement("li", null, /* @__PURE__ */ e.createElement("button", {
		type: "button",
		"aria-current": n,
		title: `${t.stageId}: ${o}`,
		onClick: r,
		className: l(qr, c("py-0.5 pl-3 pr-2"), n && c("bg-surface-3"))
	}, /* @__PURE__ */ e.createElement("span", { className: c("min-w-0 truncate pl-3 text-text-secondary") }, t.name), /* @__PURE__ */ e.createElement("span", { className: l(c("ml-auto shrink-0 text-[11px]"), Kr[i]) }, a)), s && /* @__PURE__ */ e.createElement("div", { className: l(c("break-words pl-6 pr-2 text-[11px]"), Kr[i]) }, o));
}
//#endregion
//#region src/dev/panels/InspectorPanel.tsx
var q = c("text-text-secondary"), J = c("font-code text-[11px]");
function Y({ title: n, children: r }) {
	return /* @__PURE__ */ e.createElement("section", { className: c("border-b border-border-subtle/50 px-2 py-1.5") }, /* @__PURE__ */ e.createElement(t.ui.Section, { title: n }, r));
}
function X({ rows: t }) {
	return /* @__PURE__ */ e.createElement("dl", { className: c("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5") }, t.map(([t, n, r]) => /* @__PURE__ */ e.createElement(e.Fragment, { key: t }, /* @__PURE__ */ e.createElement("dt", {
		className: q,
		title: r
	}, t), /* @__PURE__ */ e.createElement("dd", { className: c("min-w-0 break-words") }, n))));
}
var Z = "—", Xr = (e) => e ? "yes" : "no";
function Zr(e) {
	return String(Number.isInteger(e) ? e : Number(e.toPrecision(4)));
}
function Qr(e) {
	if (e == null) return Z;
	if (typeof e == "number") return Zr(e);
	if (typeof e == "boolean") return String(e);
	let t = ae(e);
	if (t) return `[${t.slice(0, 8).map((e) => typeof e == "number" ? Zr(e) : String(e)).join(", ")}${t.length > 8 ? `, … ${t.length} in all` : ""}]`;
	let n = JSON.stringify(e) ?? String(e);
	return n.length > 120 ? `${n.slice(0, 120)}…` : n;
}
var $r = (e, t, n) => e ? n in e ? e[n] : e[`${t}.${n}`] : void 0;
function ei() {
	let t = Cn(), n = Tn(t), r = A()((e) => e.selection), i = yn(), a;
	if (!r) a = /* @__PURE__ */ e.createElement("div", { className: c("p-3 text-text-muted") }, "Select a node, port or edge in the graph.");
	else if (r.kind === "edge") {
		let i = n.edges.find((e) => e.id === r.id);
		a = i ? /* @__PURE__ */ e.createElement(ui, {
			edge: i,
			model: t
		}) : /* @__PURE__ */ e.createElement(ti, null);
	} else {
		let o = r.kind === "node" ? r.id : r.node, s = /* @__PURE__ */ e.createElement(ni, {
			id: o,
			model: t,
			graph: n,
			source: i
		});
		a = r.kind === "port" ? /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement(di, {
			node: o,
			port: r.port,
			graph: n,
			model: t
		}), s) : s;
	}
	return /* @__PURE__ */ e.createElement("div", { className: c("h-full overflow-y-auto text-[11px]") }, a);
}
function ti() {
	return /* @__PURE__ */ e.createElement("div", { className: c("p-3 text-text-muted") }, "The selection is no longer in the graph.");
}
function ni({ id: t, model: n, graph: r, source: i }) {
	if (t === "core") return /* @__PURE__ */ e.createElement(ri, { graph: r });
	let a = n.bands.find((e) => e.id === t);
	if (a) return /* @__PURE__ */ e.createElement(ai, { band: a });
	let o = n.stages.find((e) => e.id === t);
	return o ? /* @__PURE__ */ e.createElement(si, {
		node: o,
		source: i
	}) : /* @__PURE__ */ e.createElement(ti, null);
}
function Q(e, t) {
	if (e === "core") return "Safelight core";
	let n = t.bands.find((t) => t.id === e);
	return n ? n.name : t.stages.find((t) => t.id === e)?.name ?? e;
}
function ri({ graph: t }) {
	let n = Object.entries(pe);
	return /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement(Y, { title: "Node" }, /* @__PURE__ */ e.createElement("div", {
		className: c("font-medium text-text-primary"),
		title: "What core hands extensions and stages, and what it takes back from them."
	}, "Safelight core")), n.map(([n, r]) => /* @__PURE__ */ e.createElement(Y, {
		key: n,
		title: r
	}, /* @__PURE__ */ e.createElement("ul", null, t.core.filter((e) => e.group === n).map((t) => /* @__PURE__ */ e.createElement("li", {
		key: t.id,
		className: t.used ? void 0 : q
	}, t.label, !t.used && " (nothing in the graph uses it)"))))));
}
var ii = {
	builtin: "built-in",
	installed: "installed",
	dev: "dev folder"
};
function ai({ band: t }) {
	let n = t.info;
	return /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement(Y, { title: "Extension" }, /* @__PURE__ */ e.createElement("div", { className: c("font-medium text-text-primary") }, t.name), /* @__PURE__ */ e.createElement("div", { className: J }, t.extensionId), /* @__PURE__ */ e.createElement("div", { className: c("mt-1 flex flex-wrap items-center gap-1.5") }, /* @__PURE__ */ e.createElement(Tt, { state: t.status }), t.version && /* @__PURE__ */ e.createElement("span", { className: q }, "v", t.version), t.source && /* @__PURE__ */ e.createElement("span", { className: q }, ii[t.source])), t.status.message && /* @__PURE__ */ e.createElement("p", { className: c("mt-1 break-words text-label-red") }, t.status.message)), /* @__PURE__ */ e.createElement(Y, { title: "Contributions" }, t.contributions.length === 0 ? /* @__PURE__ */ e.createElement("div", { className: q }, "Nothing registered in this window.") : /* @__PURE__ */ e.createElement(X, { rows: t.contributions.map((t) => [t.label, /* @__PURE__ */ e.createElement("span", {
		key: t.kind,
		className: J
	}, t.ids.join(", "))]) })), /* @__PURE__ */ e.createElement(Y, { title: "Variables" }, /* @__PURE__ */ e.createElement(X, { rows: [["Subscribed", t.subscribed.length > 0 ? t.subscribed.join(", ") : "none"], [
		"Written",
		t.written.length > 0 ? t.written.join(", ") : "none",
		"Writers come from each variable's recent history, so an older write may not show."
	]] })), n && /* @__PURE__ */ e.createElement(Y, { title: "Failures" }, /* @__PURE__ */ e.createElement(X, { rows: [
		["Start", n.failure ? `${n.failure.reason}: ${n.failure.message}` : "none"],
		["Callbacks", n.callbackFailures > 0 ? "one has failed" : "none failed"],
		["Dev folder", n.devError ?? "none"]
	] })));
}
function oi(e, t) {
	let n = e.stage, r = n.uniforms.map((e) => ({
		key: e.key,
		decl: e,
		where: ""
	}));
	(n.passes ?? []).forEach((e, t) => {
		for (let n of e.uniforms ?? []) r.push({
			key: n.key,
			decl: n,
			where: `pass ${t + 1}`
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
function si({ node: t, source: n }) {
	let r = t.stage, i = Dn(t.stageId, n), a = t.state.status === "running" && r.dormantWhen ? i ? se(r, i) : null : void 0, o = (r.passes ?? []).map((e) => e.iterations === void 0 ? "1" : typeof e.iterations == "number" ? String(e.iterations) : `${e.iterations.key} (up to ${e.iterations.max})`);
	return /* @__PURE__ */ e.createElement(e.Fragment, null, /* @__PURE__ */ e.createElement(Y, { title: "Stage" }, /* @__PURE__ */ e.createElement("div", { className: c("font-medium text-text-primary") }, t.name), /* @__PURE__ */ e.createElement("div", { className: J }, t.stageId), /* @__PURE__ */ e.createElement("div", { className: c("mt-1") }, /* @__PURE__ */ e.createElement("span", { className: Kr[t.state.tone] }, t.state.label), /* @__PURE__ */ e.createElement("span", { className: c("ml-1.5 text-text-secondary") }, t.state.reason)), t.state.failure && /* @__PURE__ */ e.createElement("pre", { className: c("mt-1 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded bg-surface-2 p-1.5 font-code text-[11px] text-label-red") }, t.state.failure.log)), /* @__PURE__ */ e.createElement(Y, { title: "Declaration" }, /* @__PURE__ */ e.createElement(X, { rows: [
		["Extension", t.extensionId],
		["Phase", r.phase],
		["Priority", String(r.priority ?? 100)],
		["Anchor", r.anchor ?? Z],
		["After", r.after?.length ? r.after.join(", ") : Z],
		["Reads", r.reads ?? "source"],
		["Space", r.space ? `${r.space.encoding}/${r.space.primaries ?? "rec709"}` : Z],
		["Mask", r.mask?.maskable ? "maskable" : "no"],
		["Geometry", r.geometry ? `region ${r.geometry.region}, inverse ${r.geometry.inverse}` : "no"],
		["View only", Xr(r.viewOnly)],
		["Keeps detail", Xr(r.keepsDetail)],
		["Dormant when", r.dormantWhen ? Qr(r.dormantWhen) : Z],
		["At rest", a === void 0 ? Z : a === null ? "waiting for the drawn values" : a ? "yes: idle, every listed uniform at its rest value" : "no"]
	] })), /* @__PURE__ */ e.createElement(Y, { title: "Uniforms" }, /* @__PURE__ */ e.createElement(ci, {
		node: t,
		values: i,
		source: n
	})), (r.passes?.length ?? 0) > 0 && /* @__PURE__ */ e.createElement(Y, { title: "Passes" }, /* @__PURE__ */ e.createElement("div", null, r.passes?.length, " ", r.passes?.length === 1 ? "pass" : "passes", ", draws: ", o.join(", "))), (r.textures?.length ?? 0) > 0 && /* @__PURE__ */ e.createElement(Y, { title: "Textures" }, /* @__PURE__ */ e.createElement(X, { rows: (r.textures ?? []).map((e) => [e.key, e.kind]) })), ((r.produces?.length ?? 0) > 0 || (r.consumes?.length ?? 0) > 0) && /* @__PURE__ */ e.createElement(Y, { title: "Inter-stage values" }, /* @__PURE__ */ e.createElement(X, { rows: [["Produces", r.produces?.map((e) => `isv_${e.name} (${e.glslType})`).join(", ") || Z], ["Consumes", r.consumes?.map((e) => `isv_${e}`).join(", ") || Z]] })));
}
function ci({ node: t, values: n, source: r }) {
	let i = oi(t, n);
	if (i.length === 0) return /* @__PURE__ */ e.createElement("div", { className: q }, "None.");
	let a = t.stage.derive !== void 0;
	return /* @__PURE__ */ e.createElement("table", { className: c("w-full") }, /* @__PURE__ */ e.createElement("thead", null, /* @__PURE__ */ e.createElement("tr", { className: q }, /* @__PURE__ */ e.createElement("th", { className: c("pr-2 text-left font-normal") }, "Key"), /* @__PURE__ */ e.createElement("th", { className: c("pr-2 text-left font-normal") }, "Type"), /* @__PURE__ */ e.createElement("th", { className: c("pr-2 text-left font-normal") }, "Default"), /* @__PURE__ */ e.createElement("th", {
		className: c("text-left font-normal"),
		title: r ? `Live values from ${r.window}` : "Live values show while a window has a live develop view"
	}, a ? "Live (derived)" : "Live"))), /* @__PURE__ */ e.createElement("tbody", { className: J }, i.map((r) => /* @__PURE__ */ e.createElement("tr", {
		key: `${r.where}:${r.key}`,
		className: c("align-top")
	}, /* @__PURE__ */ e.createElement("td", { className: c("pr-2 break-all") }, r.key, r.where && /* @__PURE__ */ e.createElement("span", { className: c("ml-1 text-text-secondary") }, r.where)), /* @__PURE__ */ e.createElement("td", { className: c("pr-2 text-text-secondary") }, r.decl ? r.decl.glslType : Z), /* @__PURE__ */ e.createElement("td", { className: c("pr-2 text-text-secondary") }, r.decl ? Qr(r.decl.default) : Z), /* @__PURE__ */ e.createElement("td", { className: l(c("break-all"), c(n ? "text-text-primary" : "text-text-secondary")) }, Qr($r(n, t.stageId, r.key)))))));
}
var li = {
	colour: "Colour, from one stage to the next",
	isv: "An inter-stage value",
	resource: "A resource core hands the stage",
	geometry: "The stage's coordinate mapping, back to core",
	registration: "A registration between the extension and core"
};
function ui({ edge: t, model: n }) {
	return /* @__PURE__ */ e.createElement(Y, { title: "Edge" }, /* @__PURE__ */ e.createElement(X, { rows: [
		["From", `${Q(t.from.node, n)} · ${t.from.port}`],
		["To", `${Q(t.to.node, n)} · ${t.to.port}`],
		["Kind", li[t.kind]],
		["Carries", t.label],
		["Owner", Q(`band:${t.owner}`, n)]
	] }));
}
function di({ node: t, port: n, graph: r, model: i }) {
	let a = r.edges.filter((e) => e.from.node === t && e.from.port === n || e.to.node === t && e.to.port === n);
	return /* @__PURE__ */ e.createElement(Y, { title: "Port" }, /* @__PURE__ */ e.createElement("div", { className: c("text-text-primary") }, Q(t, i), " · ", /* @__PURE__ */ e.createElement("span", { className: J }, n)), a.length === 0 ? /* @__PURE__ */ e.createElement("div", { className: q }, "No edges in the graph end here.") : /* @__PURE__ */ e.createElement("ul", { className: c("mt-1") }, a.map((r) => {
		let a = r.from.node === t && r.from.port === n ? r.to : r.from;
		return /* @__PURE__ */ e.createElement("li", {
			key: r.id,
			className: c("text-text-secondary")
		}, r.label, " ", r.from.node === t ? "to" : "from", " ", Q(a.node, i));
	})));
}
//#endregion
//#region src/dev/StatusBar.tsx
var fi = 3e3, pi = (e, t, n = `${t}s`) => `${e} ${e === 1 ? t : n}`;
function mi(e, t) {
	if (!e) return "Open Develop, or pop out Dev, to see what runs";
	let n = t - e.live.at;
	if (n < fi) return `live from ${e.window}`;
	let r = Math.round(n / 1e3);
	return r < 120 ? `${r} s ago` : `${Math.round(r / 60)} min ago`;
}
function hi(t) {
	let [n, r] = e.useState(() => Date.now());
	return e.useEffect(() => {
		let e = setInterval(() => r(Date.now()), t);
		return () => clearInterval(e);
	}, [t]), n;
}
function gi() {
	let { stats: t } = Cn(), n = yn(), r = Math.max(hi(1e3), n?.live.at ?? 0), i = n?.live.frameMs ?? null, { extensions: a, stages: o } = t;
	return /* @__PURE__ */ e.createElement("div", { className: c("flex min-w-0 items-center gap-4 text-[11px] text-text-secondary") }, /* @__PURE__ */ e.createElement("span", null, "Extensions: ", a.running, " running · ", a.failed, " failed · ", a.off, " off"), /* @__PURE__ */ e.createElement("span", null, "Stages: ", o.running, " running · ", o.notBuilt, " not built · ", pi(o.problems, "problem")), i !== null && /* @__PURE__ */ e.createElement("span", null, "Frame ", Math.round(i), " ms"), /* @__PURE__ */ e.createElement("span", { className: c("truncate") }, mi(n, r)));
}
//#endregion
//#region src/DevSettings.tsx
var _i = c("text-[11px] text-text-muted");
function vi() {
	let n = t.devtools;
	return /* @__PURE__ */ e.createElement(t.ui.Field, {
		label: "Development extensions folder",
		hint: /* @__PURE__ */ e.createElement(e.Fragment, null, "Point Safelight at a local folder of built extensions to load them live, without installing through GitHub. Point at a single extension's folder — a ", /* @__PURE__ */ e.createElement("code", null, "safelight.json"), " manifest plus its built bundle, the same layout an installed extension uses — or at a parent folder whose immediate subfolders are each one. Loaded extensions appear under Extensions ▸ Dev.")
	}, n ? n.electron ? /* @__PURE__ */ e.createElement(n.devFolder.Controls, { variant: "settings" }) : /* @__PURE__ */ e.createElement("p", { className: _i }, "Loading extensions from a folder requires the desktop app.") : /* @__PURE__ */ e.createElement("p", { className: _i }, nr));
}
//#endregion
//#region src/index.tsx
var yi = "core.devtools.toggle", bi = "safelight.devtools.styles", xi = "dev", Si = "safelight.devtools.go", $ = {
	extensions: "safelight.devtools.extensions",
	inspector: "safelight.devtools.inspector",
	variables: "safelight.devtools.variables",
	pipeline: "safelight.devtools.pipeline",
	console: "safelight.devtools.console"
}, Ci = { rails: [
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
function wi(e) {
	e.registerModule({
		id: "dev",
		label: "Dev",
		order: 900,
		component: kn,
		statusBar: gi,
		defaultLayout: Ci
	}), e.registerPanel({
		id: $.extensions,
		title: "Extensions",
		component: Jr,
		fill: !0
	}), e.registerPanel({
		id: $.inspector,
		title: "Inspector",
		component: ei,
		fill: !0
	}), e.registerPanel({
		id: $.variables,
		title: "Variables",
		component: Ur,
		fill: !0
	}), e.registerPanel({
		id: $.pipeline,
		title: "Pipeline",
		component: Wr,
		fill: !0
	}), e.registerPanel({
		id: $.console,
		title: "Console",
		component: Gr,
		allowBottomDock: !0
	}), e.registerKeybinding({
		id: Si,
		label: "Go to Dev",
		category: "General",
		defaultCombo: "",
		handler: () => e.navigation.goTo("dev")
	});
}
function Ti(e) {
	n(e), e.registerStylesheet({
		id: bi,
		css: d(e.ui.tokens)
	}), er(), Bn(), e.devtools?.devFolder.init(), e.registerPanel({
		id: F,
		title: "Developer Tools",
		component: Er
	}), e.registerSettings({
		title: "Developer Tools",
		fields: [],
		component: vi
	}), e.registerKeybinding({
		id: yi,
		label: "Toggle Developer Tools Panel",
		category: "General",
		defaultCombo: "Ctrl+Alt+I",
		handler: () => e.dock.togglePanel(F)
	}), wi(e), nn();
}
function Ei() {
	tr(), Vn(), rn(), t.devtools?.devFolder.teardown();
}
//#endregion
export { Si as DEV_KEYBINDING_ID, xi as DEV_MODULE_ID, $ as DEV_PANELS, yi as KEYBINDING_ID, F as PANEL_ID, bi as STYLESHEET_ID, Ti as activate, Ei as deactivate };

//# sourceMappingURL=index.js.map