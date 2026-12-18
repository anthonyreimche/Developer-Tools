//#region src/commands/args.ts
var e = /* @__PURE__ */ new Set([
	"level",
	"grep",
	"limit",
	"timeout",
	"quiet",
	"point",
	"edge",
	"times"
]);
function t(t) {
	let n = {
		words: [],
		flags: /* @__PURE__ */ new Set(),
		options: /* @__PURE__ */ new Map()
	};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		if (!i.startsWith("--") || i.length === 2) {
			n.words.push(i);
			continue;
		}
		let a = i.slice(2);
		if (!e.has(a)) {
			n.flags.add(a);
			continue;
		}
		let o = t[r + 1];
		if (o === void 0) throw Error(`Give a value after ${i}.`);
		n.options.set(a, o), r++;
	}
	return n;
}
function n(e, t, n, r = 1) {
	let i = e.options.get(t);
	if (i === void 0) return n;
	let a = Number(i);
	if (!Number.isInteger(a) || a < r) throw Error(`--${t} takes a whole number from ${r}, not "${i}".`);
	return a;
}
//#endregion
//#region src/commands/regions.ts
var r = "canvas | panel:<id> | el:<selector> | rect:x,y,w,h";
function i(e) {
	if (e === "canvas") return { kind: "canvas" };
	let t = e.indexOf(":"), n = t < 0 ? "" : e.slice(0, t), i = e.slice(t + 1);
	if (n === "panel" && i) return {
		kind: "panel",
		id: i
	};
	if (n === "el" && i) return {
		kind: "el",
		selector: i
	};
	if (n === "rect") {
		let e = i.split(",").map(Number);
		if (e.length === 4 && e.every(Number.isFinite) && e[2] > 0 && e[3] > 0) return {
			kind: "rect",
			rect: {
				x: e[0],
				y: e[1],
				width: e[2],
				height: e[3]
			}
		};
	}
	throw Error(`"${e}" isn't a region: ${r}.`);
}
var a = (e, t, n) => .2126 * e + .7152 * t + .0722 * n, o = (e) => Math.round(e * 1e3) / 1e3;
function s(e) {
	let { data: t, width: n, height: r } = e, i = Array.from({ length: 256 }, () => ({
		total: 0,
		n: 0
	})), s = 0, c = 0, l = Infinity, u = -Infinity, d = [
		0,
		0,
		0
	];
	for (let e = 0; e < r; e++) {
		let o = Math.min(15, Math.floor(e * 16 / r));
		for (let r = 0; r < n; r++) {
			let f = (e * n + r) * 4, p = a(t[f], t[f + 1], t[f + 2]);
			s += p, c += p * p, l = Math.min(l, p), u = Math.max(u, p), d[0] += t[f], d[1] += t[f + 1], d[2] += t[f + 2];
			let m = i[o * 16 + Math.min(15, Math.floor(r * 16 / n))];
			m.total += p, m.n++;
		}
	}
	let f = n * r, p = s / f;
	return {
		width: n,
		height: r,
		point: e.point,
		luma: {
			mean: o(p),
			sd: o(Math.sqrt(Math.max(0, c / f - p * p))),
			min: o(l),
			max: o(u)
		},
		rgb: [
			o(d[0] / f),
			o(d[1] / f),
			o(d[2] / f)
		],
		grid: Array.from({ length: 16 }, (e, t) => i.slice(t * 16, (t + 1) * 16).map((e) => o(e.n ? e.total / e.n : 0)))
	};
}
function c(e, t) {
	let n = 0, r = 0;
	for (let i = 0; i < 16; i++) for (let a = 0; a < 16; a++) {
		let o = Math.round(Math.abs(t.grid[i][a] - e.grid[i][a]) * 100);
		o >= 1 && n++, r = Math.max(r, o);
	}
	return {
		mean: o(t.luma.mean - e.luma.mean),
		cells: n,
		most: r
	};
}
function l(e) {
	return e.map((e) => e.map((e) => String(Math.max(0, Math.min(99, Math.round(e * 99)))).padStart(2, "0")).join(" "));
}
//#endregion
//#region src/commands/dev-command.ts
var u = 50, d = 240, f = [
	"pre-output",
	"output",
	"scene",
	"decode",
	"mask",
	"stage-input"
], p = [
	"commands",
	"shortcuts",
	"params",
	"stages"
], m = {
	commands: "command",
	shortcuts: "shortcut",
	params: "param",
	stages: "stage"
}, h = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`, g = (e) => e.level === "error" || e.level === "exception", _ = {
	log: "L",
	info: "I",
	warn: "W",
	error: "E",
	debug: "D",
	exception: "E",
	input: ">",
	result: "<"
};
function v(e) {
	let t = e.replace(/\s+/g, " ").trim();
	return t.length > d ? `${t.slice(0, 239)}…` : t;
}
function y(e) {
	let t = new Date(e), n = (e) => String(e).padStart(2, "0");
	return `${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}.${String(t.getMilliseconds()).padStart(3, "0")}`;
}
var b = (e) => `${y(e.time)} ${_[e.level]} ${v(e.parts.join(" "))}`;
async function x(e, t, n) {
	let r = e.now();
	for (;;) {
		let i = n();
		if (i !== null) return i;
		if (e.now() - r >= t) return null;
		await e.sleep(u);
	}
}
function S(e, t) {
	if (!t) throw Error("Give an extension id. Type dev ext list to see them.");
	let n = e.extensions.get().find((e) => e.id === t);
	if (!n) throw Error(`No extension "${t}". Type dev ext list to see them.`);
	return n;
}
var C = (e) => e.failure?.message ?? e.devError ?? (e.callbackFailures > 0 ? "a callback threw" : null);
function ee(e) {
	let t = e.failure?.message ?? e.devError;
	if (t) return `FAILED: ${v(t)}`;
	let n = e.enabled ? e.running ? "on" : "not running" : "off";
	return e.callbackFailures > 0 ? `${n} · a callback threw` : n;
}
var w = (e) => p.map((t) => h(e[t].length, m[t])).join(", ");
function te(e) {
	return p.some((t) => e[t].length > 0) ? e : null;
}
function ne(e) {
	return e ? p.filter((t) => e[t].length > 0).map((t) => {
		let n = e[t], r = n.slice(0, 5).join(", ") + (n.length > 5 ? ", …" : "");
		return `${h(n.length, m[t])} (${r})`;
	}).join("; ") : "nothing";
}
function re(e, t) {
	return p.every((n) => e[n].length === t[n].length);
}
var T = (e, t) => e.panels.filter((e) => !t.panels.includes(e));
function ie(e, t) {
	return e.log().filter((e) => e.time >= t && g(e));
}
async function E(e, t, n, r) {
	let i = e.now();
	if (await e.setEnabled(t, n), !await x(e, r, () => {
		let r = e.extensions.get().find((e) => e.id === t);
		if (n && r?.failure) throw Error(`${t} failed to start: ${r.failure.message}`);
		return r && r.running === n ? !0 : null;
	})) throw Error(`${t} didn't ${n ? "start" : "stop"} within ${r} ms.`);
	return e.now() - i;
}
var ae = async (e, t, n, r) => {
	let i = r.mark ?? 0, a = e.log().filter((e) => e.time >= i), o = a.filter(g), s = a.filter((e) => e.level === "warn"), c = [...o, ...s].sort((e, t) => e.time - t.time).slice(-3), l = e.live.get(), u = e.stageFailures(), d = e.extensions.get().filter((e) => C(e) !== null), f = e.develop.get().editError, p = e.heap(), m = await e.appVersion(), _ = e.webgl()?.renderer ?? null, y = o.length === 0 && Object.keys(u).length === 0 && !l?.lastError && d.length === 0 && !f, x = (e) => Math.round(e / 1048576), S = [
		y ? "ok" : "PROBLEMS",
		`Safelight ${m}`,
		_ ?? "no WebGL",
		l?.frameMs == null ? "no frame yet" : `frame ${Math.round(l.frameMs)} ms`,
		p ? `heap ${x(p.used)}/${x(p.limit)} MB` : null
	].filter((e) => e !== null), ee = r.mark === null ? "since launch" : `since mark (${Math.round((e.now() - r.mark) / 1e3)} s)`, w = [S.join(" · "), `${ee}: ${h(o.length, "error")}, ${h(s.length, "warning")}`];
	for (let e of c) w.push(`  ${b(e)}`);
	for (let [e, t] of Object.entries(u)) w.push(`stage ${e} failed${t.crashed ? " (crashed)" : ""}: ${v(t.log.split("\n")[0] ?? "")}`);
	l?.lastError && w.push(`render error: ${v(l.lastError.message)}`);
	for (let e of d) w.push(`extension ${e.id}: ${v(C(e) ?? "")}`);
	return f && w.push(`edit error: ${v(f)}`), {
		text: w.join("\n"),
		result: {
			ok: y,
			version: m,
			gpu: _,
			frameMs: l?.frameMs ?? null,
			heapMB: p ? {
				used: x(p.used),
				limit: x(p.limit)
			} : null,
			since: r.mark,
			errors: o.length,
			warnings: s.length,
			recent: c.map(b),
			failedStages: Object.keys(u),
			renderError: l?.lastError?.message ?? null,
			failedExtensions: d.map((e) => e.id),
			editError: f
		}
	};
}, oe = async (e, t, n, r) => (r.mark = e.now(), {
	text: `Mark set at ${y(r.mark)}.`,
	result: { mark: r.mark }
}), se = {
	all: () => !0,
	warn: (e) => e.level === "warn" || g(e),
	error: g
}, ce = async (e, t, r, i) => {
	let a = t.options.get("level") ?? "all", o = se[a];
	if (!o) throw Error(`--level is error, warn or all, not "${a}".`);
	let s = t.flags.has("since-mark") ? i.mark ?? 0 : 0, c = t.options.get("grep")?.toLowerCase(), l = n(t, "limit", 30), u = e.log().filter((e) => e.time >= s && o(e) && (!c || e.parts.join(" ").toLowerCase().includes(c))).slice(-l);
	u.length === 0 && r.info("Nothing logged.");
	let d = u.map(b);
	return {
		text: d.length ? d.join("\n") : null,
		result: d
	};
}, le = async (e, t, r) => {
	let [i, a] = t.words, o = n(t, "timeout", 1e4);
	switch (i) {
		case "list": {
			let n = e.extensions.get(), i = t.flags.has("problems") ? n.filter((e) => C(e) !== null) : n;
			return i.length === 0 && r.info(n.length ? "No extension has a problem." : "No extensions."), {
				text: i.length ? i.map((e) => `${e.id} ${e.version} ${ee(e)}${e.source === "dev" ? " (dev)" : ""}`).join("\n") : null,
				result: i.map((e) => ({
					id: e.id,
					version: e.version,
					source: e.source,
					enabled: e.enabled,
					running: e.running,
					problem: C(e)
				}))
			};
		}
		case "state": {
			let t = S(e, a), n = e.owned(t.id), r = e.live.get()?.programStages ?? [], i = n.stages.filter((e) => r.includes(e)), o = [`${t.id} ${t.version} ${t.source} · ${t.enabled ? "on" : "off"} · ${t.running ? "running" : "stopped"}`, `owns: ${w(n)} (${i.length} in the live program)`], s = C(t);
			return s && o.push(`problem: ${v(s)}`), {
				text: o.join("\n"),
				result: {
					...t,
					owned: n,
					inProgram: i
				}
			};
		}
		case "disable": {
			let t = S(e, a), n = e.now(), r = e.page(), i = await E(e, t.id, !1, o), s = te(e.owned(t.id)), c = T(r, e.page()), l = c.length ? ` · panels gone: ${c.join(", ")}` : "";
			return {
				text: ue(e, n, `${t.id} off in ${i} ms · left behind: ${ne(s)}${l}`),
				result: {
					id: t.id,
					running: !1,
					ms: i,
					leftovers: s,
					panelsGone: c,
					errors: ie(e, n).length
				}
			};
		}
		case "enable": {
			let t = S(e, a), n = e.now(), r = e.page(), i = await E(e, t.id, !0, o), s = e.owned(t.id), c = T(e.page(), r), l = c.length ? ` · panels back: ${c.join(", ")}` : "";
			return {
				text: ue(e, n, `${t.id} on in ${i} ms · owns: ${w(s)}${l}`),
				result: {
					id: t.id,
					running: !0,
					ms: i,
					owned: s,
					panelsBack: c,
					errors: ie(e, n).length
				}
			};
		}
		case "reload": {
			let t = S(e, a), n = e.now();
			t.source === "dev" ? await e.reloadDev(t.id) : (await E(e, t.id, !1, o), await E(e, t.id, !0, o));
			let r = e.now() - n, i = t.source === "dev" ? "from the dev folder" : "off and on";
			return {
				text: ue(e, n, `${t.id} reloaded ${i} in ${r} ms`),
				result: {
					id: t.id,
					ms: r,
					dev: t.source === "dev",
					errors: ie(e, n).length
				}
			};
		}
		case "cycle": return de(e, S(e, a), n(t, "times", 1), o);
		default: throw Error("dev ext list [--problems] | state <id> | enable <id> | disable <id> | reload <id> | cycle <id> [--times n]");
	}
};
function ue(e, t, n) {
	let r = ie(e, t);
	return r.length === 0 ? n : [n, `${h(r.length, "error")}, newest: ${b(r[r.length - 1])}`].join("\n");
}
async function de(e, t, n, r) {
	let i = e.now(), a = e.owned(t.id), o = e.page(), s = 0, c = 0, l = null, u = [];
	for (let i = 0; i < n; i++) s = Math.max(s, await E(e, t.id, !1, r)), l ??= te(e.owned(t.id)), i === 0 && (u = T(o, e.page())), c = Math.max(c, await E(e, t.id, !0, r));
	let d = e.owned(t.id), f = re(a, d), p = e.page(), m = {
		styles: p.styles - o.styles,
		nodes: p.nodes - o.nodes
	}, g = T(o, p), _ = (e) => e >= 0 ? `+${e}` : String(e), v = ie(e, i);
	return {
		text: [
			`${t.id} cycled ${n}× · slowest off ${s} ms, on ${c} ms`,
			`left behind while off: ${ne(l)}`,
			`back on: ${w(d)} (${f ? "as before" : `before: ${w(a)}`})`,
			`page: styles ${_(m.styles)}, nodes ${_(m.nodes)}`,
			`panels while off: ${u.length ? `${u.join(", ")} gone` : "none gone"}, ${g.length ? `not back: ${g.join(", ")}` : "all back"}`,
			v.length ? `${h(v.length, "error")}, newest: ${b(v[v.length - 1])}` : "no errors"
		].join("\n"),
		result: {
			id: t.id,
			times: n,
			offMs: s,
			onMs: c,
			leftovers: l,
			restored: f,
			owned: d,
			page: m,
			panelsGone: u,
			panelsMissing: g,
			errors: v.length
		}
	};
}
var fe = async (e, t, r) => {
	let i = t.options.get("grep")?.toLowerCase(), a = n(t, "limit", 50), o = e.photos().map((e, t) => ({
		n: t + 1,
		...e
	})).filter((e) => !i || e.name.toLowerCase().includes(i)).slice(0, a);
	return o.length === 0 && r.info("No photos."), {
		text: o.length ? o.map((e) => `${e.n} ${e.name}`).join("\n") : null,
		result: o
	};
};
function pe(e, t) {
	if (!t) throw Error("Give a photo's number or part of its name. Type dev photos to list them.");
	let n = e.photos(), r = /^\d+$/.test(t) ? Number(t) - 1 : n.findIndex((e) => e.name.toLowerCase().includes(t.toLowerCase())), i = n[r];
	if (!i) throw Error(`No photo ${t}. Type dev photos to list them.`);
	return {
		n: r + 1,
		photo: i
	};
}
var me = async (e, t, r) => {
	let { n: i, photo: a } = pe(e, t.words[0]), o = n(t, "timeout", 3e4), s = e.now();
	e.open(a.id), e.goTo("develop");
	let c = await x(e, o, () => {
		let t = e.live.get();
		return t && t.photoId === a.id && t.at >= s ? t : null;
	}), l = e.now() - s, u = `Opened ${a.name} (${i}) in Develop`;
	return c || r.warn(`No frame of ${a.name} within ${o} ms.`), {
		text: c ? `${u} · first frame ${l} ms` : `${u} · no frame within ${o} ms`,
		result: {
			id: a.id,
			name: a.name,
			n: i,
			firstFrameMs: c ? l : null
		}
	};
}, he = async (e, t) => {
	let n = t.words[0];
	n && e.goTo(n);
	let r = e.module();
	return {
		text: r,
		result: { module: r }
	};
}, ge = async (e, t) => {
	let [n, r] = t.words;
	if (!n) throw Error("dev panel <id> [show|hide]");
	if (r !== void 0 && r !== "show" && r !== "hide") throw Error(`Give show or hide, not "${r}".`);
	r && e.panelOpen(n) !== (r === "show") && e.togglePanel(n);
	let i = e.panelOpen(n);
	return {
		text: `${n} ${i ? "open" : "closed"}`,
		result: {
			id: n,
			open: i
		}
	};
}, _e = async (e, t) => {
	let [r] = t.words, i = e.now();
	if (r === "render") {
		let r = n(t, "timeout", 1e4), a = e.editedAt(), o = e.live.get(), s = (e) => e == null ? "" : ` (render ${Math.round(e)} ms)`;
		if (o && o.at >= a) {
			let e = i - o.at;
			return {
				text: `up to date: last frame ${e} ms ago${s(o.frameMs)}`,
				result: {
					ms: 0,
					ago: e,
					frameMs: o.frameMs
				}
			};
		}
		let c = await x(e, r, () => {
			let t = e.live.get();
			return t && t.at >= a ? t : null;
		});
		if (!c) throw Error(`No frame of the last edit within ${r} ms.`);
		let l = e.now() - i;
		return {
			text: `frame after ${l} ms${s(c.frameMs)}`,
			result: {
				ms: l,
				frameMs: c.frameMs
			}
		};
	}
	if (r === "idle") {
		let r = n(t, "timeout", 15e3), a = n(t, "quiet", 750), o = e.live.get()?.at, s = e.log().length, c = i;
		if (!await x(e, r, () => {
			let t = e.live.get()?.at, n = e.log().length;
			return (t !== o || n !== s) && (o = t, s = n, c = e.now()), e.now() - c >= a || null;
		})) throw Error(`Still busy after ${r} ms.`);
		let l = e.now() - i;
		return {
			text: `idle after ${l} ms`,
			result: { ms: l }
		};
	}
	throw Error("dev wait render|idle [--timeout ms] [--quiet ms]");
}, ve = async (e, t, r, i) => {
	let a = t.options.get("point") ?? "output";
	if (!f.includes(a)) throw Error(`--point is one of ${f.join(", ")}.`);
	let o = await e.captureFloat(a, n(t, "edge", 256, 16));
	if (!o) throw Error("No Develop view to read: open a photo in Develop first.");
	let u = s(o), d = i.stats ? c(i.stats, u) : null;
	i.stats = u;
	let p = (e) => e.toFixed(3), { luma: m, rgb: g } = u, _ = [`${u.width}×${u.height} ${u.point} · luma mean ${p(m.mean)} sd ${p(m.sd)} min ${p(m.min)} max ${p(m.max)} · rgb ${g.map(p).join(" ")}`];
	if (d) {
		let e = d.mean >= 0 ? "+" : "";
		_.push(`vs last: mean ${e}${p(d.mean)}, ${h(d.cells, "cell")} moved, most ${d.most}`);
	}
	return _.push(...l(u.grid)), {
		text: _.join("\n"),
		result: {
			...u,
			change: d
		}
	};
}, ye = async (e, t) => {
	let n = t.words[0];
	if (!n) throw Error(`dev rect <${r}>`);
	let a = i(n), o = a.kind === "rect" ? a.rect : e.rect(a), s = e.devicePixelRatio(), c = Math.round;
	return {
		text: `${c(o.x)},${c(o.y)} ${c(o.width)}×${c(o.height)} dpr ${s}`,
		result: {
			...o,
			dpr: s
		}
	};
}, be = 2e3, xe = [
	{
		name: "health",
		summary: "errors, failed stages and extensions, GPU, frame time, memory",
		usage: "dev health",
		run: ae
	},
	{
		name: "mark",
		summary: "start counting health and log from now",
		usage: "dev mark",
		run: oe
	},
	{
		name: "log",
		summary: "what the app logged",
		usage: "dev log [--since-mark] [--level error|warn|all] [--grep text] [--limit n]",
		run: ce
	},
	{
		name: "ext",
		summary: "extensions: list, state, enable, disable, reload, cycle",
		usage: "dev ext list [--problems] | state <id> | enable <id> | disable <id> | reload <id> | cycle <id> [--times n]",
		run: le
	},
	{
		name: "photos",
		summary: "the project's photos, numbered",
		usage: "dev photos [--grep text] [--limit n]",
		run: fe
	},
	{
		name: "open",
		summary: "open a photo in Develop and wait for its first frame",
		usage: "dev open <number|name> [--timeout ms]",
		run: me
	},
	{
		name: "module",
		summary: "the module shown, or go to one",
		usage: "dev module [library|develop|<id>]",
		run: he
	},
	{
		name: "panel",
		summary: "whether a panel is open, or show or hide it",
		usage: "dev panel <id> [show|hide]",
		run: ge
	},
	{
		name: "wait",
		summary: "wait for a frame of the last edit, or until nothing happens",
		usage: "dev wait render|idle [--timeout ms] [--quiet ms]",
		run: _e
	},
	{
		name: "stats",
		summary: "the Develop view as numbers: luma mean, spread and a 16×16 grid",
		usage: "dev stats [--point output|pre-output|scene] [--edge n]",
		run: ve
	},
	{
		name: "rect",
		summary: "a region's box in CSS pixels, for a clipped screenshot",
		usage: `dev rect <${r}>`,
		run: ye
	},
	{
		name: "stages",
		summary: "the live program's stages, dormant, overflowed and failed",
		usage: "dev stages",
		run: async (e) => {
			let t = e.live.get(), n = e.stageFailures(), r = [];
			t ? (r.push(`${h(t.programStages.length, "stage")}: ${t.programStages.join(", ")}`), t.dormant.length && r.push(`dormant: ${t.dormant.join(", ")}`), t.overflowed.length && r.push(`overflowed: ${t.overflowed.join(", ")}`)) : r.push("No live view yet.");
			let i = Object.entries(n).map(([e, t]) => `${e}${t.crashed ? " (crashed)" : ""}`);
			return i.length && r.push(`failed: ${i.join(", ")}`), {
				text: r.join("\n"),
				result: {
					program: t?.programStages ?? [],
					dormant: t?.dormant ?? [],
					overflowed: t?.overflowed ?? [],
					failed: Object.keys(n)
				}
			};
		}
	},
	{
		name: "keys",
		summary: "shortcuts that share keys, or one extension's",
		usage: "dev keys [clashes|<extension id>]",
		run: async (e, t) => {
			let n = t.words[0] ?? "clashes", r = e.shortcuts();
			if (n === "clashes") {
				let e = /* @__PURE__ */ new Map();
				for (let t of r) {
					if (!t.combo) continue;
					let n = `${t.combo}|${t.kind}`;
					e.set(n, [...e.get(n) ?? [], t]);
				}
				let t = [...e.values()].filter((e) => e.length > 1 && e.some((e) => e.extensionId)), n = (e) => `${e.id} (${e.extensionId ?? "core"})`, i = t.map((e) => `${e[0].combo}: ${e.map(n).join(", ")}`);
				return {
					text: i.length ? i.join("\n") : "No two actions share keys.",
					result: t.map((e) => ({
						combo: e[0].combo,
						actions: e.map((e) => ({
							id: e.id,
							extensionId: e.extensionId ?? null
						}))
					}))
				};
			}
			let i = r.filter((e) => e.extensionId === n);
			return {
				text: i.length ? i.map((e) => `${e.id} (${e.combo || "unbound"}) ${e.label}`).join("\n") : `${n} has no shortcuts.`,
				result: i
			};
		}
	},
	{
		name: "storage",
		summary: "localStorage keys: list, get, set, remove",
		usage: "dev storage list [prefix] | get <key> [--full] | set <key> <value> | remove <key>",
		run: async (e, t, n) => {
			let [r, i, ...a] = t.words, o = e.storage;
			switch (r) {
				case "list":
				case void 0: {
					let e = [];
					for (let t = 0; t < o.length; t++) {
						let n = o.key(t);
						n !== null && (!i || n.startsWith(i)) && e.push(n);
					}
					e.sort(), e.length === 0 && n.info("No keys.");
					let t = e.map((e) => ({
						key: e,
						length: o.getItem(e)?.length ?? 0
					}));
					return {
						text: t.length ? t.map((e) => `${e.key} (${e.length})`).join("\n") : null,
						result: t
					};
				}
				case "get": {
					if (!i) throw Error("dev storage get <key>");
					let e = o.getItem(i);
					if (e === null) throw Error(`No key "${i}".`);
					let r = t.flags.has("full") || e.length <= be;
					return r || n.info(`Showing ${be} of ${e.length} characters; add --full for all.`), {
						text: r ? e : e.slice(0, be),
						result: {
							key: i,
							value: e
						}
					};
				}
				case "set":
					if (!i || a.length === 0) throw Error("dev storage set <key> <value>");
					return o.setItem(i, a.join(" ")), {
						text: `${i} set (${a.join(" ").length})`,
						result: { key: i }
					};
				case "remove":
					if (!i) throw Error("dev storage remove <key>");
					return o.removeItem(i), {
						text: `${i} removed`,
						result: { key: i }
					};
				default: throw Error("dev storage list [prefix] | get <key> [--full] | set <key> <value> | remove <key>");
			}
		}
	},
	{
		name: "folder",
		summary: "the dev folder, or set it",
		usage: "dev folder [<path>|off]",
		run: async (e, t) => {
			t.words.length > 0 && e.setDevFolder(t.words[0] === "off" ? null : t.words.join(" "));
			let n = e.devFolder();
			return {
				text: n ?? "No dev folder.",
				result: { folder: n }
			};
		}
	},
	{
		name: "page",
		summary: "stylesheets, elements and docked panels on the page",
		usage: "dev page",
		run: async (e) => {
			let t = e.page(), n = t.panels.length ? t.panels.join(", ") : "none";
			return {
				text: `${t.styles} stylesheets · ${t.nodes} elements · panels: ${n}`,
				result: t
			};
		}
	}
];
function Se(e) {
	let n = {
		mark: null,
		stats: null
	};
	return {
		name: "dev",
		summary: "developer checks: health, log, extensions, render numbers (add --json for JSON)",
		usage: xe.map((e) => e.usage),
		examples: [
			"dev health",
			"dev ext cycle tone-curve --times 3",
			"dev open 1",
			"dev stats",
			"dev log --level error --since-mark"
		],
		subcommands: xe.map(({ name: e, summary: t }) => ({
			name: e,
			summary: t
		})),
		async run(r) {
			let [i, ...a] = r.words, o = xe.find((e) => e.name === i);
			if (!o) {
				let e = i ? `Unknown subcommand "${i}". ` : "";
				throw Error(`${e}Try: ${xe.map((e) => `dev ${e.name}`).join(", ")}.`);
			}
			let s = t(a), c = await o.run(e, s, r, n);
			r.result(c.result), s.flags.has("json") ? r.print(JSON.stringify(c.result)) : c.text !== null && r.print(c.text);
		}
	};
}
//#endregion
//#region src/format-arg.ts
function Ce(e, t = 0) {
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
//#region src/rt.ts
var we = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t?.[n] === void 0 ? e : String(t[n])), D, O;
function Te(e) {
	O = e, D = e.react;
}
//#endregion
//#region src/log-capture.ts
var Ee = 2e3, De = null;
function k() {
	return De ??= O.stores.create()(() => ({ entries: [] })), De;
}
var Oe = "safelight-devtools-log", ke = Math.random().toString(36).slice(2, 8), Ae = 1, A = null;
function je(e) {
	let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
	t.length && k().setState((e) => {
		let n = new Set(e.entries.map((e) => e.id)), r = t.filter((e) => !n.has(e.id));
		if (!r.length) return e;
		let i = [...e.entries, ...r].sort((e, t) => e.time - t.time);
		return { entries: i.length > 2e3 ? i.slice(i.length - Ee) : i };
	});
}
function j(e, t, n) {
	let r = {
		id: `${ke}-${Ae++}`,
		level: e,
		parts: t,
		stack: n,
		time: Date.now()
	};
	je(r), A?.postMessage({
		kind: "entry",
		entry: r
	});
}
function Me() {
	k().setState({ entries: [] });
}
var Ne = (e) => e.map((e) => Ce(e)), Pe = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
], Fe = !1, Ie = /* @__PURE__ */ new Map(), Le = null, Re = null;
function ze() {
	if (!Fe) {
		Fe = !0;
		try {
			A = new BroadcastChannel(Oe), A.onmessage = (e) => {
				let t = e.data;
				if (t.kind === "entry") je(t.entry);
				else if (t.kind === "sync-response") je(t.entries);
				else if (t.kind === "sync-request") {
					let e = k().getState().entries;
					e.length && A?.postMessage({
						kind: "sync-response",
						entries: e.slice(-500)
					});
				}
			}, A.postMessage({ kind: "sync-request" });
		} catch {
			A = null;
		}
		for (let e of Pe) {
			let t = console[e];
			Ie.set(e, t), console[e] = (...n) => {
				try {
					j(e, Ne(n));
				} catch {}
				t.apply(console, n);
			};
		}
		Le = (e) => {
			let t = e.error instanceof Error ? e.error : null;
			j("exception", [t ? `${t.name}: ${t.message}` : e.message || "Uncaught error"], t?.stack ?? (e.filename ? `at ${e.filename}:${e.lineno}:${e.colno}` : void 0));
		}, Re = (e) => {
			let t = e.reason, n = t instanceof Error ? t : null;
			j("exception", [`Unhandled rejection: ${n ? `${n.name}: ${n.message}` : Ce(t)}`], n?.stack);
		}, window.addEventListener("error", Le), window.addEventListener("unhandledrejection", Re);
	}
}
function Be() {
	if (Fe) {
		Fe = !1;
		for (let e of Pe) {
			let t = Ie.get(e);
			t && (console[e] = t);
		}
		Ie.clear(), Le && window.removeEventListener("error", Le), Re && window.removeEventListener("unhandledrejection", Re), Le = null, Re = null, A?.close(), A = null;
	}
}
//#endregion
//#region src/commands/host.ts
var Ve = "devFolder", He = "sl_ext_disabled", Ue = {
	get: () => [],
	subscribe: () => () => void 0
}, We = {
	get: () => null,
	subscribe: () => () => void 0
};
function Ge() {
	try {
		let e = JSON.parse(localStorage.getItem(He) ?? "[]");
		return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
	} catch {
		return [];
	}
}
var Ke = (e) => e.top < 0 || e.left < 0 || e.bottom > window.innerHeight || e.right > window.innerWidth;
function qe(e, t, n, r = !1) {
	if (!e) throw Error(n);
	r && Ke(e.getBoundingClientRect()) && e.scrollIntoView({
		block: "nearest",
		inline: "nearest"
	});
	let i = e.getBoundingClientRect();
	if (i.width <= 0 || i.height <= 0) throw Error(`${t} has no size: it isn't showing.`);
	let a = Math.max(0, i.left), o = Math.max(0, i.top), s = Math.min(window.innerWidth, i.right) - a, c = Math.min(window.innerHeight, i.bottom) - o;
	if (s <= 0 || c <= 0) throw Error(`${t} is outside the window.`);
	return {
		x: a,
		y: o,
		width: s,
		height: c
	};
}
function Je(e, t) {
	let n = Math.max(e.x, t.x), r = Math.max(e.y, t.y), i = Math.min(e.x + e.width, t.x + t.width), a = Math.min(e.y + e.height, t.y + t.height);
	if (i <= n || a <= r) throw Error("The Develop canvas is outside its view.");
	return {
		x: n,
		y: r,
		width: i - n,
		height: a - r
	};
}
function Ye(e) {
	switch (e.kind) {
		case "canvas": {
			let e = document.querySelector("[data-canvas-area]");
			return Je(qe(e, "The Develop view", "No Develop view: open a photo in Develop first."), qe(e?.querySelector("canvas:not([aria-hidden])") ?? null, "The Develop canvas", "The Develop view has no canvas yet."));
		}
		case "panel": return qe([...document.querySelectorAll("[data-dock-panel]")].find((t) => t.getAttribute("data-dock-panel") === e.id) ?? null, e.id, `${e.id} isn't docked: open it, or name a floating panel with el:<selector>.`, !0);
		case "el": return qe(document.querySelector(e.selector), e.selector, `Nothing matches ${e.selector}.`, !0);
	}
}
function Xe(e) {
	let t = e.devtools, n = () => {
		let t = e.stores.useDevelopStore.getState();
		return {
			photoId: t.photoId,
			steps: t.history.length,
			position: t.historyIndex,
			bagKeys: Object.keys(t.paramBag).length,
			editError: t.editError
		};
	}, r = 0;
	return {
		stop: e.stores.useDevelopStore.subscribe((e, t) => {
			(e.params !== t.params || e.paramBag !== t.paramBag || e.photoId !== t.photoId) && (r = Date.now());
		}),
		now: () => Date.now(),
		editedAt: () => r,
		sleep: (e) => new Promise((t) => setTimeout(t, e)),
		log: () => k().getState().entries,
		appVersion: () => t?.appVersion() ?? Promise.resolve("unknown"),
		webgl: () => t?.webglInfo() ?? null,
		heap: () => {
			let e = performance.memory;
			return e ? {
				used: e.usedJSHeapSize,
				limit: e.jsHeapSizeLimit
			} : null;
		},
		extensions: t?.extensions ?? Ue,
		live: t?.render?.live ?? We,
		develop: {
			get: n,
			subscribe: (t) => e.stores.useDevelopStore.subscribe(t)
		},
		stageFailures: () => t?.render?.stageFailures.get() ?? {},
		setEnabled: async (e, t) => {
			let n = localStorage.getItem(He), r = Ge().filter((t) => t !== e);
			t || r.push(e);
			let i = JSON.stringify(r);
			localStorage.setItem(He, i), window.dispatchEvent(new StorageEvent("storage", {
				key: He,
				oldValue: n,
				newValue: i,
				storageArea: localStorage
			}));
		},
		reloadDev: async (e) => {
			if (!t?.extensions) throw Error("This Safelight can't reload dev-folder extensions.");
			await t.extensions.reloadDev(e);
		},
		devFolder: () => e.settings.get(Ve, null),
		setDevFolder: (t) => e.settings.set(Ve, t),
		owned: (t) => {
			let n = e.params.list().filter((e) => e.extensionId === t);
			return {
				commands: e.commands.list().filter((e) => e.extensionId === t).map((e) => e.name),
				shortcuts: e.keybindings.list().filter((e) => e.extensionId === t).map((e) => e.id),
				params: n.map((e) => e.qualifiedKey),
				stages: [...new Set(n.map((e) => e.stageId))]
			};
		},
		shortcuts: () => e.keybindings.list(),
		page: () => ({
			styles: document.querySelectorAll("style, link[rel=\"stylesheet\"]").length,
			nodes: document.getElementsByTagName("*").length,
			panels: [...document.querySelectorAll("[data-dock-panel]")].map((e) => e.getAttribute("data-dock-panel") ?? "")
		}),
		photos: () => e.stores.useCatalogStore.getState().photos.map((t) => ({
			id: t.id,
			name: e.catalog.photoDisplayName(t)
		})),
		open: (t) => e.stores.useCatalogStore.getState().setActivePhoto(t),
		module: () => e.navigation.current(),
		goTo: (t) => e.navigation.goTo(t),
		panelOpen: (t) => e.dock.isPanelOpen(t),
		togglePanel: (t) => e.dock.togglePanel(t),
		captureFloat: async (t, n) => {
			let r = e.stores.useDevelopStore.getState();
			return !r.photoId || e.navigation.current() !== "develop" ? null : e.develop.captureFloatFrame(r.params, {
				point: t,
				maxEdge: n
			});
		},
		rect: Ye,
		devicePixelRatio: () => window.devicePixelRatio,
		storage: localStorage
	};
}
//#endregion
//#region src/styles.ts
var Ze = "sldt-", M = (e) => `${e * .25}rem`, Qe = (e, t) => `color-mix(in oklab, ${e} ${t}%, transparent)`;
function $e(e) {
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
		"basis-40": `flex-basis: ${M(40)}`,
		"flex-col": "flex-direction: column",
		"flex-wrap": "flex-wrap: wrap",
		"shrink-0": "flex-shrink: 0",
		"items-baseline": "align-items: baseline",
		"items-center": "align-items: center",
		"justify-between": "justify-content: space-between",
		"justify-center": "justify-content: center",
		"justify-end": "justify-content: flex-end",
		"gap-1": `gap: ${M(1)}`,
		"gap-1.5": `gap: ${M(1.5)}`,
		"gap-2": `gap: ${M(2)}`,
		"gap-4": `gap: ${M(4)}`,
		"gap-x-2": `column-gap: ${M(2)}`,
		"gap-x-2.5": `column-gap: ${M(2.5)}`,
		"gap-x-3": `column-gap: ${M(3)}`,
		"gap-y-0.5": `row-gap: ${M(.5)}`,
		"w-3": `width: ${M(3)}`,
		"w-36": `width: ${M(36)}`,
		"w-56": `width: ${M(56)}`,
		"w-1/2": "width: 50%",
		"w-full": "width: 100%",
		"min-w-0": "min-width: 0",
		"h-40": `height: ${M(40)}`,
		"h-[38px]": "height: 38px",
		"h-[420px]": "height: 420px",
		"h-full": "height: 100%",
		"h-screen": "height: 100vh",
		"min-h-0": "min-height: 0",
		"max-h-32": `max-height: ${M(32)}`,
		"max-h-64": `max-height: ${M(64)}`,
		"m-auto": "margin: auto",
		"my-1": `margin-block: ${M(1)}`,
		"mb-1": `margin-bottom: ${M(1)}`,
		"ml-1": `margin-left: ${M(1)}`,
		"ml-1.5": `margin-left: ${M(1.5)}`,
		"ml-2": `margin-left: ${M(2)}`,
		"ml-auto": "margin-left: auto",
		"mr-auto": "margin-right: auto",
		"mt-0.5": `margin-top: ${M(.5)}`,
		"mt-1": `margin-top: ${M(1)}`,
		"mt-1.5": `margin-top: ${M(1.5)}`,
		"p-1.5": `padding: ${M(1.5)}`,
		"p-2": `padding: ${M(2)}`,
		"p-3": `padding: ${M(3)}`,
		"px-1": `padding-inline: ${M(1)}`,
		"px-1.5": `padding-inline: ${M(1.5)}`,
		"px-2": `padding-inline: ${M(2)}`,
		"px-3": `padding-inline: ${M(3)}`,
		"px-6": `padding-inline: ${M(6)}`,
		"py-1": `padding-block: ${M(1)}`,
		"py-1.5": `padding-block: ${M(1.5)}`,
		"py-2": `padding-block: ${M(2)}`,
		"py-4": `padding-block: ${M(4)}`,
		"pl-3": `padding-left: ${M(3)}`,
		"pr-2": `padding-right: ${M(2)}`,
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
		"border-border-subtle/50": `border-color: ${Qe(e.borderSubtle, 50)}`,
		"bg-surface-1": `background-color: ${e.surface1}`,
		"bg-surface-2": `background-color: ${e.surface2}`,
		"bg-surface-3": `background-color: ${e.surface3}`,
		"bg-label-red/5": `background-color: ${Qe(e.labelRed, 5)}`,
		"bg-label-yellow/5": `background-color: ${Qe(e.labelYellow, 5)}`,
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
var et = [
	"group-hover:opacity-100",
	"hover:bg-surface-2",
	"focus:bg-surface-3",
	"@max-lg:flex-col",
	"@max-lg:w-full",
	"@max-lg:max-h-32",
	"@max-lg:border-r-0",
	"@max-lg:border-b"
], tt = (e) => Ze + e.replace(/[^a-zA-Z0-9-]/g, "_");
function N(e) {
	return e.split(" ").map((e) => tt(e)).join(" ");
}
function P(...e) {
	return e.filter(Boolean).join(" ");
}
function nt(e, t) {
	let n = `.${tt(e)}`;
	return e.startsWith("group-hover:") ? `@media (hover: hover) { :where(.${tt("group")}:hover ${n}) { ${t}; } }` : e.startsWith("focus:") ? `:where(${n}:focus) { ${t}; }` : e.startsWith("@max-lg:") ? `@container (width < 32rem) { :where(${n}) { ${t}; } }` : `@media (hover: hover) { :where(${n}:hover) { ${t}; } }`;
}
function rt(e) {
	let t = $e(e), n = Object.entries(t).filter(([, e]) => e !== "").map(([e, t]) => `:where(.${tt(e)}) { ${t}; }`), r = et.map((e) => nt(e, t[e.slice(e.indexOf(":") + 1)])), i = (e) => `.${tt(e)}`;
	return [
		...n,
		`:where(${i("space-y-px")} > :not(:last-child)) { margin-block-end: 1px; }`,
		...r,
		""
	].join("\n");
}
//#endregion
//#region src/dev/phases.ts
var it = [
	"geometry",
	"decode",
	"noise-reduction",
	"scene-linear",
	"tone-map",
	"display-adjust",
	"effects",
	"output-encode"
], at = [...it, "other"], ot = {
	geometry: "Geometry",
	decode: "Decode",
	"noise-reduction": "Noise reduction",
	"scene-linear": "Scene-linear",
	"tone-map": "Tone map",
	"display-adjust": "Display adjust",
	effects: "Effects",
	"output-encode": "Output encode",
	other: "Other"
}, st = new Set(it);
function ct(e) {
	return st.has(e);
}
function lt(e) {
	return ct(e) ? e : "other";
}
function ut(e) {
	return at.indexOf(e);
}
//#endregion
//#region src/dev/status.ts
var dt = {
	crashed: "Crashed",
	quarantined: "Quarantined",
	"left-out": "Left out",
	overflowed: "Overflowed",
	"not-built": "Not built",
	running: "Running",
	registered: "Registered"
}, ft = {
	crashed: "failure",
	quarantined: "failure",
	"left-out": "problem",
	overflowed: "problem",
	"not-built": "dim",
	running: "running",
	registered: "neutral"
}, pt = /@\d+$/;
function mt(e) {
	return e.replace(pt, "");
}
function ht(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	e?.programStages.forEach((e, t) => {
		let n = mt(e);
		r.has(n) || r.set(n, t), n !== e && i.set(n, (i.get(n) ?? 0) + 1);
	});
	let a = /* @__PURE__ */ new Map();
	for (let [e, n] of Object.entries(t)) {
		let t = mt(e);
		a.get(t)?.crashed || a.set(t, n);
	}
	let o = /* @__PURE__ */ new Set();
	for (let e of n) if (!a.has(e.id)) for (let t of e.produces ?? []) o.add(t.name);
	let s = /* @__PURE__ */ new Map();
	for (let t of e?.dormant ?? []) {
		let e = mt(t);
		e !== t && s.set(e, (s.get(e) ?? 0) + 1);
	}
	return {
		live: e,
		program: r,
		copies: i,
		dormant: new Set(e?.dormant),
		dormantCopies: s,
		overflowed: new Set(e?.overflowed.map(mt)),
		failures: a,
		produced: o
	};
}
function gt(e) {
	return e.split("\n").find((e) => e.trim() !== "") ?? e;
}
function F(e, t, n = 0, r = 0, i = null) {
	return {
		status: e,
		tone: ft[e],
		label: dt[e],
		reason: t,
		copies: n,
		dormantCopies: r,
		failure: i
	};
}
var _t = (e) => e === 0 ? "none" : e === 1 ? "one" : "many", I = {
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
function vt(e, t, n = we) {
	let r = t.failures.get(e.id);
	if (r?.crashed) return F("crashed", n(I.crashed, { log: gt(r.log) }), 0, 0, r);
	if (r) return F("quarantined", n(I.quarantined, { log: gt(r.log) }), 0, 0, r);
	if (!t.live) return F("registered", n(I.noLiveView));
	let i = t.program.has(e.id), a = (e.consumes ?? []).filter((e) => !t.produced.has(e));
	if (!i && a.length > 0) return F("left-out", n(I.leftOut, { values: a.map((e) => `isv_${e}`).join(", ") }));
	if (t.overflowed.has(e.id)) return F("overflowed", n(I.overflowed));
	if (t.dormant.has(e.id)) return F("not-built", n(I.notBuilt));
	if (i) {
		let r = t.copies.get(e.id) ?? 0, i = t.dormantCopies.get(e.id) ?? 0;
		return F("running", n(I.running[_t(r)][_t(i)], {
			copies: r,
			idle: i
		}), r, i);
	}
	return F("registered", n(I.notInProgram));
}
function yt(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView) && !(e instanceof BigInt64Array) && !(e instanceof BigUint64Array);
}
function bt(e) {
	return Array.isArray(e) ? e : yt(e) ? Array.from(e) : null;
}
function xt(e, t) {
	if (!Array.isArray(e)) return e === t;
	let n = bt(t);
	return n !== null && e.length === n.length && e.every((e, t) => e === n[t]);
}
function St(e, t) {
	let n = e.dormantWhen;
	if (!n || !t) return !1;
	let r = Object.keys(n);
	return r.length !== 0 && r.every((r) => {
		let i = r in t ? t[r] : t[`${e.id}.${r}`];
		return i !== void 0 && xt(n[r], i);
	});
}
function Ct(e) {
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
var L = "core", wt = "core", Tt = "header", Et = (e) => `band:${e}`, Dt = (e) => `stage:${e}`, Ot = {
	"to-extensions": "to extensions",
	"from-extensions": "from extensions",
	"to-stages": "to stages",
	"from-stages": "from stages"
}, kt = [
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
], At = /* @__PURE__ */ new Set([
	"uniforms",
	"derived",
	"prepass",
	"textures",
	"brush",
	"mask"
]), jt = {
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
}, Mt = {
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
}, Nt = [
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
], Pt = /* @__PURE__ */ new Set([
	"coverage",
	"atlas",
	"paint"
]);
function Ft(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
function It(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		return t || (t = {
			stages: [],
			contributions: /* @__PURE__ */ new Map()
		}, n.set(e, t)), t;
	};
	for (let e of t ?? []) r(e.id);
	for (let { kind: t } of Nt) for (let [n, i] of Object.entries(e[t])) Ft(r(i.extensionId).contributions, t, n);
	for (let t of Object.values(e.processingStages)) {
		let e = r(t.extensionId);
		e.stages.push(t), Ft(e.contributions, "processingStages", t.id);
	}
	return n;
}
function Lt(e, t) {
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
	let o = e.textures ?? [], s = o.filter((e) => Pt.has(e.kind)).length;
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
function Rt(e) {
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
var zt = (e, t) => [...e.contributions.keys()].some((e) => t.has(e)), Bt = (e) => new Set(Nt.filter((t) => t.port === e).map((e) => e.kind)), Vt = Bt("ui"), Ht = Bt("catalogue"), Ut = Bt("settings"), Wt = {
	running: 0,
	neutral: 1,
	dim: 2,
	problem: 3,
	failure: 4
}, Gt = (e, t) => Wt[e] >= Wt[t] ? e : t, Kt = (e) => e === "problem" || e === "failure";
function qt(e, t = we) {
	let { registry: n, extensions: r } = e, i = new Map((r ?? []).map((e) => [e.id, e])), a = It(n, r), o = Object.values(n.processingStages), s = ht(e.live, e.failures, o), c = /* @__PURE__ */ new Map();
	e.rows.forEach((e, t) => {
		e.kind === "stage" && !c.has(e.id) && c.set(e.id, t);
	});
	let l = new Map(o.map((e) => [e.id, [
		ut(lt(e.phase)),
		s.program.get(e.id) ?? Infinity,
		c.get(e.id) ?? Infinity,
		e.priority ?? 100
	]])), u = [...o].sort((e, t) => {
		let n = l.get(e.id) ?? [], r = l.get(t.id) ?? [];
		for (let e = 0; e < n.length; e++) if (n[e] !== r[e]) return n[e] - r[e];
		return e.id < t.id ? -1 : +(e.id > t.id);
	}).map((e, n) => {
		let r = e.phase === "geometry";
		return {
			id: Dt(e.id),
			stageId: e.id,
			name: e.name,
			extensionId: e.extensionId,
			bandId: Et(e.extensionId),
			lane: lt(e.phase),
			anchor: e.anchor ?? null,
			geometry: r,
			stage: e,
			...Lt(e, r),
			state: vt(e, s, t),
			rank: n
		};
	}), d = /* @__PURE__ */ new Map();
	for (let e of u) Ft(d, e.extensionId, e);
	let f = /* @__PURE__ */ new Map();
	for (let e of u) for (let t of e.stage.produces ?? []) f.has(t.name) || f.set(t.name, e);
	let p = Rt(e.variables), m = [...a.entries()].map(([t, n]) => {
		let r = i.get(t) ?? null, a = t === wt, o = d.get(t) ?? [], s = p.subscribed.get(t) ?? [], c = p.written.get(t) ?? [], l = [], u = [], f = (e) => l.push({
			id: e,
			label: jt[e].label
		}), m = (e) => u.push({
			id: e,
			label: Mt[e].label
		});
		o.some((e) => e.inPorts.some((e) => e.id === "uniforms")) && f("params"), zt(n, Ht) && f("catalogue"), zt(n, Ut) && f("settings"), s.length > 0 && f("variables"), zt(n, Vt) && m("ui"), c.length > 0 && m("settings-variables"), o.some((e) => (e.stage.textures?.length ?? 0) > 0) && m("stage-texture"), o.length > 0 && m("stage-declaration");
		let h = Ct(r), g = new Map(Nt.map((e) => [e.kind, e.label]));
		return g.set("processingStages", "Processing stages"), {
			id: Et(t),
			extensionId: t,
			name: r?.name ?? (a ? "Safelight" : t),
			version: r?.version ?? (a ? e.appVersion : null),
			source: r?.source ?? (a ? "builtin" : null),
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
			problem: Kt(h.tone) || o.some((e) => Kt(e.state.tone))
		};
	});
	m.sort((e, t) => e.extensionId === "core" || t.extensionId === "core" ? e.extensionId === "core" ? -1 : 1 : e.name.localeCompare(t.name, void 0, { sensitivity: "base" }) || (e.extensionId < t.extensionId ? -1 : 1));
	let h = {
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
	for (let e of m) e.status.kind === "running" || e.status.kind === "callback-failures" ? h.extensions.running++ : e.status.kind === "failed" || e.status.kind === "dev-error" ? h.extensions.failed++ : e.status.kind === "off" && h.extensions.off++;
	for (let e of u) e.state.status === "running" ? h.stages.running++ : e.state.status === "not-built" ? h.stages.notBuilt++ : Kt(e.state.tone) && h.stages.problems++;
	return {
		bands: m,
		stages: u,
		producers: f,
		stats: h
	};
}
function Jt(e, t) {
	return t[e.id] ?? e.stages.length === 0;
}
function Yt(e, t) {
	let n = (e) => e.toLowerCase().includes(t);
	return n(e.name) || n(e.extensionId) || e.stages.some((e) => n(e.name) || n(e.stageId));
}
function Xt(e, t) {
	if (!e || e.kind === "edge") return null;
	let n = e.kind === "node" ? e.id : e.node;
	return n.startsWith("band:") ? n : t.stages.find((e) => e.id === n)?.bandId ?? null;
}
var Zt = (e) => `${e.node}.${e.port}`;
function Qt(e, t) {
	let n = t.search.trim().toLowerCase(), r = e.bands.filter((e) => n ? Yt(e, n) : t.showAll || e.stages.length > 0 || e.problem).map((e) => ({
		...e,
		collapsed: Jt(e, t.collapsed)
	})), i = new Map(r.map((e) => [e.id, e])), a = e.stages.filter((e) => i.has(e.bandId)), o = (e, t) => i.get(e.bandId)?.collapsed ? {
		node: e.bandId,
		port: Tt
	} : {
		node: e.id,
		port: t
	}, s = [], c = /* @__PURE__ */ new Set(), l = (e, t, n, r, i, a) => {
		if (t.node === n.node && t.port === n.port) return;
		let o = `${e}:${Zt(t)}>${Zt(n)}`;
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
		node: L,
		port: e
	}), d = null;
	for (let e of a) {
		if (e.geometry) continue;
		let t = d ? Gt(d.state.tone, e.state.tone) : e.state.tone;
		l("colour", d ? o(d, "colour") : u("image"), o(e, "colour"), e.extensionId, t, "colour"), d = e;
	}
	d && l("colour", o(d, "colour"), u("display-export"), d.extensionId, d.state.tone, "colour");
	for (let t of a) for (let n of t.stage.consumes ?? []) {
		let r = e.producers.get(n);
		if (!r || !i.has(r.bandId)) continue;
		let a = Gt(r.state.tone, t.state.tone);
		l("isv", o(r, `produces:${n}`), o(t, `consumes:${n}`), t.extensionId, a, `isv_${n}`);
	}
	for (let e of a) for (let t of e.inPorts) At.has(t.id) && l("resource", u(t.id), o(e, t.id), e.extensionId, e.state.tone, t.id);
	for (let e of a) e.geometry && l("geometry", o(e, "geometry"), u("geometry"), e.extensionId, e.state.tone, "geometry");
	let f = i.get(Xt(t.selection, e) ?? "");
	if (f) {
		let e = (e) => f.collapsed ? {
			node: f.id,
			port: Tt
		} : {
			node: f.id,
			port: e
		}, t = f.status.tone;
		for (let n of f.inPorts) l("registration", u(jt[n.id].core), e(n.id), f.extensionId, t, n.label);
		for (let n of f.outPorts) l("registration", e(n.id), u(Mt[n.id].core), f.extensionId, t, n.label);
	}
	let p = /* @__PURE__ */ new Map(), m = !1;
	for (let e of a) e.lane === "other" && (m = !0), i.get(e.bandId)?.collapsed || p.set(e.lane, (p.get(e.lane) ?? 0) + 1);
	let h = (m ? at : it).map((e) => ({
		id: e,
		label: ot[e],
		stages: p.get(e) ?? 0
	})), g = /* @__PURE__ */ new Set();
	for (let e of s) e.from.node === "core" && g.add(e.from.port), e.to.node === "core" && g.add(e.to.port);
	return {
		lanes: h,
		core: kt.map((e) => ({
			...e,
			used: g.has(e.id)
		})),
		bands: r,
		edges: s
	};
}
function $t(e, t) {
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
var en = 420, tn = 18, nn = 16, rn = 10, an = 6, on = 14, sn = 10, cn = 18, ln = 14, un = 8, dn = 34, fn = 20, pn = 8, mn = 24, R = (e, t) => `${e}|${t}`, z = (e) => String(Math.round(e * 10) / 10);
function B(e, ...t) {
	return t.reduce((e, t, n) => `${e} ${n % 2 == 0 ? "H" : "V"} ${z(t)}`, `M ${z(e.x)} ${z(e.y)}`);
}
function hn(e) {
	let t = e.x + e.facing * 6;
	return `M ${z(e.x)} ${z(e.y)} L ${z(t)} ${z(e.y - 3)} L ${z(t)} ${z(e.y + 3)} Z`;
}
var gn = (e) => 24 + Math.max(e.inPorts.length, e.outPorts.length, 1) * 16 + an, _n = (e) => 180 + e * 5;
function vn(e, t) {
	let n = /* @__PURE__ */ new Map(), r = en, i = e.lanes.map((e) => {
		let n = e.stages === 0, i = n && !t.showEmptyPhases ? 26 : 220, a = {
			id: e.id,
			label: e.label,
			x: r,
			w: i,
			empty: n
		};
		return r += i, a;
	}), a = r + mn, o = Math.max(0, ...i.filter((e) => e.w < 184).map((e) => e.label.length)), s = Math.max(30, o * 9 + nn), c = s + rn, l = new Map(i.map((e) => [e.id, e])), u = c, d = [], f = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map();
	for (let t of e.bands) {
		p.set(t.id, u);
		let e = {
			x: 288,
			y: u,
			w: a - mn - 288,
			h: 28
		};
		if (n.set(R(t.id, Tt), {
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
		let r = u + 28 + sn, i = [...t.inPorts.map((e) => ({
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
		for (let e of i) n.set(R(t.id, e.id), {
			x: e.x,
			y: e.y,
			facing: -1
		});
		let o = /* @__PURE__ */ new Map(), s = 0;
		for (let e of t.stages) {
			let i = l.get(e.lane);
			if (!i) continue;
			let a = o.get(e.lane) ?? r, c = gn(e), u = {
				x: i.x + tn,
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
			}), e.inPorts.forEach((t, r) => n.set(R(e.id, t.id), {
				x: u.x,
				y: u.y + 24 + r * 16 + 8,
				facing: -1
			})), e.outPorts.forEach((t, r) => n.set(R(e.id, t.id), {
				x: u.x + 184,
				y: u.y + 24 + r * 16 + 8,
				facing: 1
			})), o.set(e.lane, a + c + on), s = Math.max(s, a + c - r);
		}
		let c = 38 + Math.max(i.length * 16, s) + cn;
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
		}), m.set(t.id, u + c), u += c + ln;
	}
	let h = [], g = [], _ = c + dn, v = null;
	for (let t of e.core) {
		t.group !== v && (v !== null && (_ += pn), v = t.group, h.push({
			label: Ot[t.group],
			y: _
		}), _ += fn);
		let e = _ + 8;
		g.push({
			...t,
			y: e
		}), n.set(R(L, t.id), {
			x: 168,
			y: e,
			facing: 1
		}), _ += 16;
	}
	let y = d.length > 0 ? u - ln : c, b = {
		x: 0,
		y: c,
		w: 168,
		h: Math.max(_ + 10, y) - c
	}, x = Math.max(b.y + b.h, y) + mn, S = new Map(e.core.map((e, t) => [e.id, t])), C = new Map(f.map((e) => [e.id, e])), ee = /* @__PURE__ */ new Map();
	for (let e of f) {
		let t = ee.get(e.band);
		t ? t.push(e) : ee.set(e.band, [e]);
	}
	let w = (e) => (m.get(e) ?? 0) + ln / 2, te = (e) => (p.get(e) ?? c) - ln / 2, ne = (e) => (l.get(e.lane)?.x ?? e.rect.x - tn) + 6, re = (e, t, n, r, i) => !(ee.get(r) ?? []).some((r) => r.id !== i && r.rect.y < e && e < r.rect.y + r.rect.h && r.rect.x < Math.max(t, n) && r.rect.x + r.rect.w > Math.min(t, n)), T = [];
	for (let t of e.edges) {
		let e = n.get(R(t.from.node, t.from.port)), r = n.get(R(t.to.node, t.to.port));
		if (!e || !r) continue;
		let i = t.from.node === L, a = t.to.node === L, o = _n(S.get(i ? t.from.port : t.to.port) ?? 0), s = C.get(t.from.node), c = C.get(t.to.node), l;
		if (s && a) l = B(e, e.x + un, w(s.band), o, r.y, r.x);
		else if (s && c) {
			let t = ne(c);
			l = t >= e.x + un && re(e.y, e.x, t, s.band, s.id) ? B(e, t, r.y, r.x) : B(e, e.x + un, w(s.band), t, r.y, r.x);
		} else if (s) l = B(e, e.x + un, w(s.band), 280, r.y, r.x);
		else if (c) {
			let t = i ? o : 280;
			l = re(r.y, t, r.x, c.band, c.id) ? B(e, t, r.y, r.x) : B(e, t, te(c.band), ne(c), r.y, r.x);
		} else l = B(e, i || a ? o : 280, r.y, r.x);
		T.push({
			id: t.id,
			edge: t,
			d: l,
			arrow: hn(r)
		});
	}
	return {
		width: a,
		height: x,
		laneHeadH: s,
		lanes: i,
		core: b,
		corePorts: g,
		coreGroups: h,
		bands: d,
		nodes: f,
		ports: n,
		edges: T
	};
}
//#endregion
//#region src/dev/palette.ts
var yn = 110, bn = 240;
function xn(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return yn + (t >>> 0) % bn;
}
function Sn(e, t) {
	return e === "core" ? t.accent : `oklch(64% 0.13 ${xn(e)})`;
}
function Cn(e, t, n) {
	return e === "failure" ? n.labelRed : e === "problem" ? n.labelYellow : t;
}
function wn(e, t, n) {
	return `color-mix(in oklab, ${e} ${n}%, ${t})`;
}
//#endregion
//#region src/dev/store.ts
var Tn = () => ({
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
}), En = null;
function V() {
	return En ??= O.stores.create()((e) => ({
		...Tn(),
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
	})), En;
}
//#endregion
//#region src/dev/hold-text-selection.ts
function Dn(e = document) {
	let t = (e) => e.preventDefault();
	e.addEventListener("selectstart", t, !0);
	let n = !0;
	return () => {
		n && (n = !1, e.removeEventListener("selectstart", t, !0));
	};
}
//#endregion
//#region src/dev/view-math.ts
var On = .1, kn = (e) => Math.min(3, Math.max(On, e));
function An(e, t, n) {
	let r = kn(e.k * n), i = r / e.k;
	return {
		x: t.x - (t.x - e.x) * i,
		y: t.y - (t.y - e.y) * i,
		k: r
	};
}
function jn(e, t) {
	let n = t === 1 ? e * 16 : t === 2 ? e * 400 : e;
	return Math.exp(-n * .002);
}
function Mn(e, t) {
	let n = kn(Math.min(1, Math.min(t.width / e.width, t.height / e.height) * .95));
	return {
		x: (t.width - e.width * n) / 2,
		y: (t.height - e.height * n) / 2,
		k: n
	};
}
var Nn = 16;
function Pn(e, t) {
	let n = Mn(e, t);
	return n.k >= 1 ? n : {
		x: Nn,
		y: Nn,
		k: 1
	};
}
function Fn(e, t, n) {
	return {
		x: t.width / 2 - e.x * n,
		y: t.height / 2 - e.y * n,
		k: n
	};
}
//#endregion
//#region src/dev/GraphView.tsx
var In = "[data-hit], button, input", Ln = (e) => e instanceof Element && e.closest(In) !== null;
function Rn({ layout: e, linked: t, selection: n }) {
	let r = D.useRef(null), i = O.i18n.useT(), a = V(), o = a((e) => e.view), s = a((e) => e.fitRequest), c = a((e) => e.focus), [l, u] = D.useState(!1), d = D.useRef(null), f = D.useRef(e);
	f.current = e;
	let p = Kn(), m = D.useCallback((e = !1) => {
		let t = r.current;
		if (!t || t.offsetWidth === 0 || t.offsetHeight === 0) return;
		let { width: n, height: i } = f.current, a = e ? Pn : Mn;
		V().getState().setView(a({
			width: n,
			height: i
		}, {
			width: t.offsetWidth,
			height: t.offsetHeight
		}));
	}, []);
	D.useEffect(() => m(s === 0), [m, s]), D.useEffect(() => {
		let e = r.current;
		if (!c || !e || e.offsetWidth === 0) return;
		let t = f.current, n = t.nodes.find((e) => e.id === c.id)?.rect ?? t.bands.find((e) => e.id === c.id)?.header;
		if (!n) return;
		let i = V().getState(), a = {
			x: n.x + n.w / 2,
			y: n.y + n.h / 2
		};
		i.setView(Fn(a, {
			width: e.offsetWidth,
			height: e.offsetHeight
		}, i.view.k));
	}, [c]), D.useEffect(() => {
		let e = r.current;
		if (!e) return;
		let t = (t) => {
			t.preventDefault();
			let n = V().getState();
			n.setView(An(n.view, O.develop.framePoint(e, t.clientX, t.clientY), jn(t.deltaY, t.deltaMode)));
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, []);
	let h = D.useRef(null), g = () => {
		h.current?.(), h.current = null;
	};
	D.useEffect(() => g, []);
	let _ = (e) => {
		if (e.button !== 0 || Ln(e.target)) return;
		g(), h.current = Dn();
		let t = e.currentTarget;
		d.current = {
			pointer: e.pointerId,
			start: O.develop.framePoint(t, e.clientX, e.clientY),
			view: V().getState().view,
			moved: !1
		}, t.setPointerCapture?.(e.pointerId), u(!0);
	}, v = (e) => {
		let t = d.current;
		if (!t || e.pointerId !== t.pointer) return;
		let n = O.develop.framePoint(e.currentTarget, e.clientX, e.clientY), r = n.x - t.start.x, i = n.y - t.start.y;
		Math.abs(r) + Math.abs(i) > 2 && (t.moved = !0), V().getState().setView({
			x: t.view.x + r,
			y: t.view.y + i,
			k: t.view.k
		});
	}, y = (e) => {
		let t = d.current;
		if (!t || e.pointerId !== t.pointer) return;
		d.current = null, g();
		let n = e.currentTarget;
		n.hasPointerCapture?.(e.pointerId) && n.releasePointerCapture(e.pointerId), u(!1), !t.moved && e.type === "pointerup" && V().getState().select(null);
	};
	return /* @__PURE__ */ D.createElement("div", {
		ref: r,
		"data-testid": "dev-viewport",
		tabIndex: 0,
		"aria-label": i("Extension graph"),
		className: N("relative h-full w-full overflow-hidden outline-none"),
		style: {
			cursor: l ? O.cursors.resolve("panning") : void 0,
			touchAction: "none"
		},
		onPointerDown: _,
		onPointerMove: v,
		onPointerUp: y,
		onPointerCancel: y,
		onDoubleClick: (e) => {
			Ln(e.target) || m();
		},
		onKeyDown: (e) => {
			e.key === "Escape" && V().getState().select(null);
		}
	}, /* @__PURE__ */ D.createElement("div", {
		"data-testid": "dev-world",
		style: {
			position: "absolute",
			left: 0,
			top: 0,
			transformOrigin: "0 0",
			transform: `translate(${o.x}px, ${o.y}px) scale(${o.k})`
		}
	}, /* @__PURE__ */ D.createElement(p, {
		layout: e,
		linked: t,
		selection: n
	})));
}
var zn = {
	builtin: "built-in",
	installed: "installed",
	dev: "dev folder"
}, Bn = .5, Vn = (e) => ({
	left: e.x,
	top: e.y,
	width: e.w,
	height: e.h
});
function Hn(e, t) {
	let n = O.ui.tokens;
	return e === "running" ? t : e === "dim" ? n.textMuted : e === "neutral" ? n.border : Cn(e, t, n);
}
function Un({ state: e }) {
	let t = O.ui.tokens, n = O.i18n.useT(), r = Hn(e.tone, t.accent);
	return /* @__PURE__ */ D.createElement("span", {
		className: N("shrink-0 rounded-full px-1.5 text-[11px] text-text-primary"),
		style: { background: wn(r, "transparent", 28) },
		title: e.message ?? void 0
	}, n(e.label));
}
function Wn({ side: e, colour: t }) {
	return /* @__PURE__ */ D.createElement("span", {
		"data-dot": "",
		className: N("absolute rounded-full"),
		style: {
			[e]: -3,
			top: 5,
			width: 6,
			height: 6,
			background: t
		}
	});
}
var Gn = null;
function Kn() {
	return Gn ??= D.memo(qn), Gn;
}
function qn({ layout: e, linked: t, selection: n }) {
	let r = O.ui.tokens, i = O.i18n.useT(), a = V().getState().select, o = (e) => t ? !t.nodes.has(e) : !1, s = (e, t) => n?.kind === "port" && n.node === e && n.port === t, c = (e) => n?.kind === "node" && n.id === e, l = e.lanes[e.lanes.length - 1];
	return /* @__PURE__ */ D.createElement("div", {
		className: N("relative text-[11px]"),
		style: {
			width: e.width,
			height: e.height
		}
	}, e.lanes.map((t) => /* @__PURE__ */ D.createElement("div", {
		key: t.id,
		className: N("absolute"),
		style: {
			left: t.x,
			top: 0,
			width: t.w,
			height: e.height,
			borderLeft: `1px dashed ${r.borderSubtle}`,
			borderRight: t === l ? `1px dashed ${r.borderSubtle}` : void 0
		}
	}, /* @__PURE__ */ D.createElement("div", {
		title: i(t.label),
		className: N("truncate px-2 py-2 text-[11px] uppercase tracking-widest text-text-secondary"),
		style: t.empty && t.w < 184 ? {
			writingMode: "vertical-rl",
			padding: "8px 4px",
			maxHeight: e.laneHeadH
		} : void 0
	}, i(t.label)))), e.bands.map((e) => /* @__PURE__ */ D.createElement("div", {
		key: e.id,
		className: N("absolute rounded border border-border-subtle"),
		style: {
			...Vn(e.rect),
			background: wn(Sn(e.band.extensionId, r), "transparent", 5),
			opacity: o(e.id) ? Bn : 1
		}
	})), /* @__PURE__ */ D.createElement("svg", {
		width: e.width,
		height: e.height,
		className: N("absolute"),
		style: {
			left: 0,
			top: 0,
			overflow: "visible",
			pointerEvents: "none"
		}
	}, e.edges.map((e) => /* @__PURE__ */ D.createElement(Jn, {
		key: e.id,
		laid: e,
		dimmed: t ? !t.edges.has(e.id) : !1,
		emphasised: t?.edges.has(e.id) ?? !1,
		selected: n?.kind === "edge" && n.id === e.id
	}))), /* @__PURE__ */ D.createElement(Xn, {
		layout: e,
		dimmed: o(L),
		selected: c(L),
		portSelected: (e) => s(L, e)
	}), e.bands.map((e) => /* @__PURE__ */ D.createElement(Qn, {
		key: e.id,
		laid: e,
		dimmed: o(e.id),
		selected: c(e.id),
		portSelected: (t) => s(e.id, t)
	})), e.nodes.map((e) => /* @__PURE__ */ D.createElement(er, {
		key: e.id,
		laid: e,
		dimmed: o(e.id),
		selected: c(e.id),
		portSelected: (t) => s(e.id, t),
		onSelect: a
	})));
}
function Jn({ laid: e, dimmed: t, emphasised: n, selected: r }) {
	let i = O.ui.tokens, a = e.edge, o = r ? i.accent : Cn(a.tone, Sn(a.owner, i), i), s = a.tone === "dim" || a.tone === "neutral", c = a.kind === "resource", l = t ? Bn : n ? 1 : s ? .75 : c ? .7 : 1, u = r ? 2.5 : c && !n ? 1 : 1.5;
	return /* @__PURE__ */ D.createElement("g", {
		"data-edge": a.id,
		"data-dimmed": String(t),
		style: { opacity: l }
	}, /* @__PURE__ */ D.createElement("path", {
		"data-hit": "",
		d: e.d,
		fill: "none",
		stroke: "transparent",
		strokeWidth: 9,
		style: {
			pointerEvents: "stroke",
			cursor: "pointer"
		},
		onClick: () => V().getState().select({
			kind: "edge",
			id: a.id
		})
	}, /* @__PURE__ */ D.createElement("title", null, a.label)), /* @__PURE__ */ D.createElement("path", {
		d: e.d,
		fill: "none",
		stroke: o,
		strokeWidth: u,
		strokeDasharray: s ? "4 3" : void 0,
		strokeLinejoin: "round"
	}), /* @__PURE__ */ D.createElement("path", {
		d: e.arrow,
		fill: o
	}));
}
function Yn(e, t, n) {
	e.stopPropagation(), V().getState().select({
		kind: "port",
		node: t,
		port: n
	});
}
function Xn({ layout: e, dimmed: t, selected: n, portSelected: r }) {
	let i = O.ui.tokens, a = O.i18n.useT(), { core: o } = e;
	return /* @__PURE__ */ D.createElement("div", {
		"data-node": L,
		"data-hit": "",
		"data-dimmed": String(t),
		className: N("absolute rounded border bg-surface-2"),
		style: {
			...Vn(o),
			borderColor: n ? i.accent : i.border,
			opacity: t ? Bn : 1
		},
		onClick: () => V().getState().select({
			kind: "node",
			id: L
		})
	}, /* @__PURE__ */ D.createElement("div", {
		className: N("border-b border-border-subtle px-2 py-1.5 text-[12px] font-medium text-text-primary"),
		style: { background: wn(i.accent, i.surface3, 22) }
	}, a("Safelight core")), e.coreGroups.map((e) => /* @__PURE__ */ D.createElement("div", {
		key: e.label,
		className: N("absolute text-right text-[11px] uppercase tracking-widest text-text-secondary"),
		style: {
			top: e.y - o.y + 6,
			right: 10
		}
	}, a(e.label))), e.corePorts.map((e) => /* @__PURE__ */ D.createElement(Zn, {
		key: e.id,
		port: e,
		top: e.y - o.y - 8,
		selected: r(e.id)
	})));
}
function Zn({ port: e, top: t, selected: n }) {
	let r = O.ui.tokens;
	return /* @__PURE__ */ D.createElement("div", {
		"data-hit": "",
		"data-port": e.id,
		"data-used": String(e.used),
		className: N("absolute flex items-center justify-end pr-2 text-[11px]"),
		style: {
			top: t,
			left: 8,
			right: 0,
			height: 16
		},
		onClick: (t) => Yn(t, L, e.id)
	}, /* @__PURE__ */ D.createElement("span", {
		className: P(N("truncate"), e.used ? N("text-text-primary") : N("text-text-muted")),
		style: n ? { color: r.accent } : void 0
	}, e.label), /* @__PURE__ */ D.createElement(Wn, {
		side: "right",
		colour: e.used ? r.textSecondary : r.border
	}));
}
function Qn({ laid: e, dimmed: t, selected: n, portSelected: r }) {
	let i = O.ui.tokens, a = O.i18n.useT(), o = e.band, s = Sn(o.extensionId, i), c = t ? Bn : 1, l = (t) => {
		t.stopPropagation(), V().getState().setCollapsed([o.id], !e.collapsed);
	};
	return /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement("div", {
		"data-band": o.extensionId,
		"data-node": o.id,
		"data-hit": "",
		"data-dimmed": String(t),
		className: N("absolute flex items-center gap-1.5 rounded px-2"),
		style: {
			...Vn(e.header),
			background: wn(s, i.surface2, 26),
			borderLeft: `3px solid ${s}`,
			outline: n ? `1px solid ${i.accent}` : void 0,
			opacity: c
		},
		onClick: () => V().getState().select({
			kind: "node",
			id: o.id
		})
	}, /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		"aria-label": e.collapsed ? a("Expand {name}", { name: o.name }) : a("Collapse {name}", { name: o.name }),
		onClick: l,
		className: N("shrink-0 font-code")
	}, e.collapsed ? "[+]" : "[-]"), /* @__PURE__ */ D.createElement("span", { className: N("min-w-0 truncate text-[12px] font-medium text-text-primary") }, o.name), o.name !== o.extensionId && /* @__PURE__ */ D.createElement("span", { className: N("min-w-0 truncate font-code text-[11px] text-text-secondary") }, o.extensionId), o.version && /* @__PURE__ */ D.createElement("span", { className: N("shrink-0 text-[11px] text-text-secondary") }, "v", o.version), o.source && /* @__PURE__ */ D.createElement("span", { className: N("shrink-0 text-[11px] text-text-secondary") }, a(zn[o.source])), /* @__PURE__ */ D.createElement(Un, { state: o.status }), o.stages.length > 0 && /* @__PURE__ */ D.createElement("span", { className: N("ml-auto shrink-0 text-[11px] text-text-secondary") }, o.stages.length, " ", o.stages.length === 1 ? "stage" : "stages")), e.ports.map((e) => /* @__PURE__ */ D.createElement("div", {
		key: e.id,
		"data-hit": "",
		"data-port": e.id,
		"data-band-port": `${o.id}|${e.id}`,
		className: N("absolute flex items-center px-2 text-[11px]"),
		style: {
			left: e.x,
			top: e.y - 8,
			width: 124,
			height: 16,
			opacity: c
		},
		onClick: (t) => Yn(t, o.id, e.id)
	}, /* @__PURE__ */ D.createElement(Wn, {
		side: "left",
		colour: s
	}), /* @__PURE__ */ D.createElement("span", {
		className: N("truncate text-text-primary"),
		style: r(e.id) ? { color: i.accent } : void 0
	}, e.side === "in" ? "→ " : "← ", e.label))));
}
function $n({ ports: e, side: t, other: n, node: r, portSelected: i }) {
	let a = O.ui.tokens;
	return /* @__PURE__ */ D.createElement(D.Fragment, null, e.map((e, o) => {
		let s = o < n, c = {
			top: 24 + o * 16,
			height: 16,
			left: t === "in" ? 0 : s ? 92 : 8,
			right: t === "out" ? 0 : s ? 92 : 8
		};
		return /* @__PURE__ */ D.createElement("div", {
			key: e.id,
			"data-hit": "",
			"data-port": e.id,
			className: P(N("absolute flex items-center text-[11px]"), N(t === "out" ? "justify-end pr-2" : "px-2")),
			style: c,
			onClick: (t) => Yn(t, r, e.id)
		}, /* @__PURE__ */ D.createElement(Wn, {
			side: t === "in" ? "left" : "right",
			colour: a.textSecondary
		}), /* @__PURE__ */ D.createElement("span", {
			className: N("truncate text-text-primary"),
			title: e.label,
			style: i(e.id) ? { color: a.accent } : void 0
		}, e.label));
	}));
}
function er({ laid: e, dimmed: t, selected: n, portSelected: r, onSelect: i }) {
	let a = O.ui.tokens, o = O.i18n.useT(), s = e.stage, c = Sn(s.extensionId, a), l = Hn(s.state.tone, c), u = s.state.tone === "failure" || s.state.tone === "problem";
	return /* @__PURE__ */ D.createElement("div", {
		"data-node": s.id,
		"data-hit": "",
		"data-status": s.state.status,
		"data-dimmed": String(t),
		className: N("absolute rounded border bg-surface-2"),
		style: {
			...Vn(e.rect),
			borderColor: n ? a.accent : u ? l : a.border,
			borderStyle: s.state.tone === "dim" || s.state.tone === "neutral" ? "dashed" : "solid",
			opacity: t ? Bn : 1
		},
		onClick: () => i({
			kind: "node",
			id: s.id
		})
	}, /* @__PURE__ */ D.createElement("div", {
		className: N("flex items-center gap-1 rounded px-2"),
		style: {
			height: 24,
			background: wn(c, a.surface3, 22)
		},
		title: o("{stage}: {status}. {reason}", {
			stage: s.stageId,
			status: o(s.state.label),
			reason: s.state.reason
		})
	}, /* @__PURE__ */ D.createElement("span", {
		className: N("shrink-0 rounded-full"),
		style: {
			width: 7,
			height: 7,
			background: l
		}
	}), /* @__PURE__ */ D.createElement("span", { className: N("min-w-0 flex-1 truncate text-[12px] font-medium text-text-primary") }, s.name), s.anchor && /* @__PURE__ */ D.createElement("span", { className: N("shrink-0 rounded bg-surface-3 px-1 text-[11px] text-text-secondary") }, o("at {anchor}", { anchor: s.anchor })), s.state.copies > 0 && /* @__PURE__ */ D.createElement("span", { className: N("shrink-0 text-[11px] text-text-secondary") }, "×", s.state.copies)), /* @__PURE__ */ D.createElement($n, {
		ports: s.inPorts,
		side: "in",
		other: s.outPorts.length,
		node: s.id,
		portSelected: r
	}), /* @__PURE__ */ D.createElement($n, {
		ports: s.outPorts,
		side: "out",
		other: s.inPorts.length,
		node: s.id,
		portSelected: r
	}));
}
//#endregion
//#region src/dev/relay.ts
var tr = "safelight-devtools-live", nr = 2e3, rr = 5e3, ir = 2e3;
function ar(e = tr) {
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
var H = (e) => typeof e == "object" && !!e && !Array.isArray(e), U = (e) => typeof e == "string", or = (e) => typeof e == "number" && Number.isFinite(e), sr = (e) => Array.isArray(e) && e.every(U), cr = (e) => e === 1 || e === 2 || e === 3;
function lr(e) {
	if (!H(e)) return null;
	let { at: t, photoId: n, processVersion: r, programStages: i, dormant: a, overflowed: o, frameMs: s, lastError: c } = e;
	if (!or(t) || !(n === null || U(n)) || !cr(r) || !sr(i) || !sr(a) || !sr(o) || !(s === null || or(s))) return null;
	let l = null;
	if (c !== null) {
		if (!H(c) || !or(c.at) || !U(c.message)) return null;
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
function ur(e) {
	if (!H(e)) return null;
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		if (!H(r) || !U(r.log) || typeof r.crashed != "boolean") return null;
		t[n] = {
			log: r.log,
			crashed: r.crashed
		};
	}
	return t;
}
function dr(e) {
	if (!H(e) || !U(e.from)) return null;
	let t = e.from;
	switch (e.type) {
		case "hello": return {
			type: "hello",
			from: t
		};
		case "live": {
			let n = lr(e.live), r = ur(e.failures);
			return !U(e.window) || !n || !r ? null : {
				type: "live",
				from: t,
				window: e.window,
				live: n,
				failures: r
			};
		}
		case "values": return !U(e.to) || !or(e.id) || !U(e.stageId) ? null : {
			type: "values",
			from: t,
			to: e.to,
			id: e.id,
			stageId: e.stageId
		};
		case "values-answer": {
			let { to: n, id: r, stageId: i, values: a } = e;
			return !U(n) || !or(r) || !U(i) || a !== null && !H(a) ? null : {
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
function fr({ port: e, windowId: t, windowLabel: n, render: r }) {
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
	}, g = () => Date.now() - u <= rr, _ = () => {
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
		let n = dr(e);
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
			}, ir);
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
function pr(e, t) {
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
var mr = Math.random().toString(36).slice(2, 10);
function hr() {
	let e = O.navigation.ownModule();
	return e ? `the ${e.charAt(0).toUpperCase()}${e.slice(1)} window` : new URLSearchParams(window.location.search).get("devtools") === "1" ? "the Developer Tools window" : "the main window";
}
var gr = {
	post: () => void 0,
	listen: () => void 0,
	close: () => void 0
}, _r = null, vr = null, yr = !1;
function br() {
	return yr ? (vr ??= fr({
		port: gr,
		windowId: mr,
		windowLabel: "",
		render: void 0
	}), vr) : (_r ??= fr({
		port: ar() ?? gr,
		windowId: mr,
		windowLabel: hr(),
		render: O.devtools?.render
	}), _r);
}
function xr() {
	yr = !1, br();
}
function Sr() {
	_r?.close(), _r = null, yr = !0, Vr = null, Ur = null, jr = null, Mr = !1;
}
function Cr() {
	D.useEffect(() => {
		let e = () => br().hello();
		e();
		let t = setInterval(e, nr);
		return () => clearInterval(t);
	}, []);
}
var wr = {}, Tr = [], Er = [], Dr = () => () => void 0, Or = () => 0;
function kr(e, t) {
	let n = D.useCallback((t) => e ? e.subscribe(t) : () => void 0, [e]), r = D.useCallback(() => e ? e.get() : t, [e, t]);
	return D.useSyncExternalStore(n, r);
}
function Ar() {
	let e = O.devtools?.pipeline;
	return e ? e.useRows(e.useOpenVersion().version) : Tr;
}
var jr = null, Mr = !1, Nr = /* @__PURE__ */ new Set();
function Pr(e) {
	return Nr.add(e), Mr || (Mr = !0, O.devtools?.appVersion().then((e) => {
		jr = e;
		for (let e of [...Nr]) e();
	})), () => void Nr.delete(e);
}
var Fr = () => jr, Ir = (e) => e;
function Lr() {
	let e = O.devtools?.render, t = kr(e?.live, null), n = kr(e?.stageFailures, wr), r = br(), i = D.useSyncExternalStore(r.subscribe, r.remotes);
	return D.useMemo(() => pr({
		live: t,
		failures: n
	}, i), [
		t,
		n,
		i
	]);
}
var Rr = (e, t) => e.registry === t.registry && e.extensions === t.extensions && e.rows === t.rows && e.live === t.live && e.failures === t.failures && e.variables === t.variables && e.appVersion === t.appVersion && e.language === t.language, zr = (e) => e ? [
	e.programStages,
	e.dormant,
	e.overflowed
].map((e) => e.join(",")).join("|") : "", Br = (e) => e.map((e) => e.kind === "stage" ? e.id : "").join(","), Vr = null;
function Hr() {
	let e = O.registry.use(Ir), t = kr(O.devtools?.extensions, null), n = Ar(), r = O.devtools?.variables, i = D.useSyncExternalStore(r?.subscribeChanges ?? Dr, r?.changeCount ?? Or), a = D.useSyncExternalStore(Pr, Fr), o = Lr(), s = o?.live ?? null, c = o?.failures ?? wr, l = O.i18n.useT(), u = O.i18n.useLanguage(), d = {
		registry: e,
		extensions: t,
		rows: Br(n),
		live: zr(s),
		failures: JSON.stringify(c),
		variables: i,
		appVersion: a,
		language: u
	};
	return (!Vr || !Rr(Vr.key, d)) && (Vr = {
		key: d,
		model: qt({
			registry: e,
			extensions: t,
			rows: n,
			live: s,
			failures: c,
			variables: r?.inspect() ?? Er,
			appVersion: a
		}, l)
	}), Vr.model;
}
var Ur = null;
function Wr(e) {
	let t = V(), n = t((e) => e.showAll), r = t((e) => e.search), i = t((e) => e.collapsed), a = t((e) => e.selection), o = t((e) => e.registrationBand), s = Xt(a, e), c = a === null ? null : s ?? o;
	D.useEffect(() => {
		let e = V().getState();
		s && s !== e.registrationBand && e.setRegistrationBand(s);
	}, [s]);
	let l = Ur;
	if (l && l.model === e && l.band === c && l.options.showAll === n && l.options.search === r && l.options.collapsed === i) return l.graph;
	let u = {
		showAll: n,
		search: r,
		collapsed: i,
		selection: c ? {
			kind: "node",
			id: c
		} : null
	};
	return Ur = {
		model: e,
		options: u,
		band: c,
		graph: Qt(e, u)
	}, Ur.graph;
}
function Gr(e, t) {
	return e.windowId === null ? Promise.resolve(O.devtools?.render?.liveValues(t) ?? null) : br().requestValues(e.windowId, t);
}
function Kr(e, t) {
	let [n, r] = D.useState(null), i = t?.live.at, a = D.useRef(t);
	return a.current = t, D.useEffect(() => {
		let t = a.current;
		if (!e || !t) return;
		let n = !0;
		return Gr(t, e).then((t) => n && r({
			stageId: e,
			values: t
		})), () => {
			n = !1;
		};
	}, [
		e,
		t?.windowId,
		i
	]), n?.stageId === e ? n.values : null;
}
//#endregion
//#region src/dev/DevModule.tsx
function qr({ bandIds: e }) {
	let t = V(), n = t((e) => e.search), r = t((e) => e.showAll), i = t((e) => e.showEmpty), a = t.getState(), o = O.i18n.useT();
	return /* @__PURE__ */ D.createElement("div", { className: N("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle bg-surface-2 px-2 py-1.5") }, /* @__PURE__ */ D.createElement("span", { className: N("w-56 min-w-0") }, /* @__PURE__ */ D.createElement(O.ui.TextInput, {
		value: n,
		onChange: a.setSearch,
		placeholder: o("Search extensions and stages…"),
		className: N("bg-surface-1 focus:bg-surface-3")
	})), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: r,
		"aria-pressed": r,
		onClick: a.toggleShowAll
	}, o("All extensions")), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: i,
		"aria-pressed": i,
		onClick: a.toggleShowEmpty
	}, o("Empty phases")), /* @__PURE__ */ D.createElement("span", { className: N("flex-1") }), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: a.requestFit
	}, o("Fit")), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => a.setCollapsed(e, !0)
	}, o("Collapse all")), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => a.setCollapsed(e, !1)
	}, o("Expand all")));
}
function Jr() {
	Cr();
	let e = Hr(), t = Wr(e), n = V(), r = n((e) => e.showEmpty), i = n((e) => e.selection), a = D.useMemo(() => vn(t, { showEmptyPhases: r }), [t, r]), o = D.useMemo(() => $t(t, i), [t, i]), s = D.useMemo(() => e.bands.map((e) => e.id), [e]);
	return /* @__PURE__ */ D.createElement("div", { className: N("flex h-full w-full flex-col bg-surface-1 text-[11px] text-text-primary") }, /* @__PURE__ */ D.createElement(qr, { bandIds: s }), /* @__PURE__ */ D.createElement("div", { className: N("relative min-h-0 flex-1") }, /* @__PURE__ */ D.createElement(Rn, {
		layout: a,
		linked: o,
		selection: i
	})));
}
//#endregion
//#region src/detach.ts
var Yr = "core.devtools", Xr = "devtools", Zr = "safelight-devtools", Qr = "safelight-devtools-ctl";
function $r() {
	return new URLSearchParams(window.location.search).get(Xr) === "1";
}
var ei = null, W = null, ti = "right";
function ni(e) {
	ti = e;
}
function ri() {
	if (O.dock.isPanelOpen("core.devtools")) return;
	let e = ti === "float" ? void 0 : { direction: ti };
	O.dock.togglePanel(Yr, e);
}
function ii() {
	O.dock.isPanelOpen("core.devtools") && O.dock.togglePanel(Yr);
}
function ai() {
	if (ei && !ei.closed) {
		ei.focus();
		return;
	}
	let e = `${window.location.origin}${window.location.pathname}?${Xr}=1`, t = window.open(e, Zr, "width=760,height=600");
	t && (ei = t, ii(), t.focus());
}
function oi() {
	(W ?? new BroadcastChannel("safelight-devtools-ctl")).postMessage({ type: "reattach" }), window.close();
}
function si() {
	W || (W = new BroadcastChannel(Qr), W.onmessage = (e) => {
		e.data?.type === "reattach" && !$r() && (ei = null, ri());
	});
}
function ci() {
	W?.close(), W = null, ti = "right";
}
//#endregion
//#region src/Unavailable.tsx
var li = "Not available in this version of Safelight.";
function ui() {
	let e = O.i18n.useT();
	return /* @__PURE__ */ D.createElement("div", { className: N("p-3 text-text-muted") }, e(li));
}
//#endregion
//#region src/PipelineTab.tsx
var di = [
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
function fi(e, t) {
	return `${e?.encoding ?? (t === "scene" ? "linear" : "perceptual")}/${e?.primaries === "rec2020" ? "rec2020" : "rec709"}`;
}
var pi = {
	input: "input",
	result: "result",
	"pass-input": "what its passes read, not the frame"
}, mi = {
	always: "always",
	"while-active": "while in use",
	"per-mask": "inside each mask that uses it, blended by coverage",
	"fallback-preview": "fallback preview only",
	"non-srgb-output": "only when the output isn't sRGB",
	"no-float-targets": "only without float render targets or mipmaps"
};
function hi(e) {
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
var gi = N("rounded bg-surface-3 px-1 text-text-secondary");
function _i({ row: e }) {
	let { domain: t } = e, n = O.i18n.useT(), r = [
		e.owner ?? "Safelight",
		n("{phase}, priority {priority}", {
			phase: e.phase,
			priority: e.priority
		}),
		...t ? [e.space ? fi(e.space, t) : n("{domain} values", { domain: t })] : [],
		...e.reads === "current" ? [n("reads the current image")] : [],
		...e.maskable && e.copies ? [e.copies === 1 ? n("per mask, 1 copy") : n("per mask, {count} copies", { count: e.copies })] : [],
		...e.maskable && !e.copies ? [n("maskable")] : []
	];
	return /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement("div", { className: N("flex flex-wrap items-baseline gap-x-2") }, /* @__PURE__ */ D.createElement("span", { className: N("text-text-primary") }, e.name), /* @__PURE__ */ D.createElement("span", { className: N("font-code text-[11px] text-text-secondary") }, e.id)), /* @__PURE__ */ D.createElement("div", { className: N("flex flex-wrap gap-x-2.5 text-[11px] text-text-secondary") }, r.map((e) => /* @__PURE__ */ D.createElement("span", { key: e }, e))), e.note && /* @__PURE__ */ D.createElement("div", { className: N("text-[11px] text-text-secondary") }, e.note), e.floors.map((e, t) => /* @__PURE__ */ D.createElement("div", {
		key: t,
		className: N("font-code text-[11px] text-label-yellow")
	}, n("found in GLSL: {floor}", { floor: e }))));
}
function vi({ row: e, screen: t }) {
	let n = O.i18n.useT();
	return /* @__PURE__ */ D.createElement("div", null, /* @__PURE__ */ D.createElement("span", { className: gi }, `${n(pi[e.where])} · ${n(mi[e.when])}`), e.when === "non-srgb-output" && /* @__PURE__ */ D.createElement("span", { className: P(N("ml-1.5"), t.profile ? N("text-label-yellow") : N("text-text-muted")) }, t.profile ? n("Runs for this screen's monitor profile.") : n("Doesn't run for this screen.")), /* @__PURE__ */ D.createElement("span", { className: N("ml-1.5 text-text-muted") }, e.detail));
}
function yi({ row: e, screen: t }) {
	let n = O.i18n.useT(), r = t.profile ? n("{profile} (monitor profile)", { profile: t.profile }) : di.find((e) => e.value === t.space)?.label ?? t.space;
	return /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement("div", { className: N("flex items-baseline gap-2") }, /* @__PURE__ */ D.createElement("span", { className: N("text-text-muted") }, n("Output")), /* @__PURE__ */ D.createElement("span", { className: P(gi, N("text-[11px]")) }, e.mapped ? n("mapped") : n("clipped"))), /* @__PURE__ */ D.createElement("div", { className: N("text-[11px] text-text-secondary") }, e.detail), e.mapped && /* @__PURE__ */ D.createElement("div", { className: N("text-[11px] text-text-secondary") }, n("On this screen: {target}", { target: r })));
}
function bi({ row: e, screen: t }) {
	let n = O.i18n.useT();
	switch (e.kind) {
		case "core": return /* @__PURE__ */ D.createElement("div", { className: N("text-text-secondary") }, /* @__PURE__ */ D.createElement("span", null, e.label), e.note && /* @__PURE__ */ D.createElement("span", { className: N("ml-2 text-[11px]") }, e.note));
		case "stage": return /* @__PURE__ */ D.createElement(_i, { row: e });
		case "convert": return /* @__PURE__ */ D.createElement("div", { className: N("pl-3 font-code text-[11px] text-text-secondary") }, e.elided ? n("stays in {space}", { space: e.to }) : `${e.from} → ${e.to}`);
		case "clamp": return /* @__PURE__ */ D.createElement(vi, {
			row: e,
			screen: t
		});
		case "transform": return /* @__PURE__ */ D.createElement("div", { className: N("flex flex-wrap gap-x-2.5 text-text-secondary") }, /* @__PURE__ */ D.createElement("span", null, e.id === null ? n("Transform: Built-in") : n("Transform: {id}", { id: e.id })), e.flags.map((e) => /* @__PURE__ */ D.createElement("span", {
			key: e.flag,
			className: e.honoured ? void 0 : N("text-label-yellow")
		}, e.honoured ? n("{flag}: honoured", { flag: e.flag }) : n("{flag}: ignored on this version", { flag: e.flag }))));
		case "output": return /* @__PURE__ */ D.createElement(yi, {
			row: e,
			screen: t
		});
	}
}
function xi({ rows: e, versions: t, version: n, onVersion: r, photoVersion: i = null, screen: a = {
	space: "srgb",
	profile: null
}, popped: o = !1 }) {
	let s = D.useMemo(() => hi(e), [e]), c = O.i18n.useT(), l = i ? c("Open photo: v{version}", { version: i }) : c(o ? "Dock Developer Tools to see the open photo." : "No photo open");
	return /* @__PURE__ */ D.createElement("div", { className: N("flex h-full flex-col") }, /* @__PURE__ */ D.createElement("div", { className: N("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5") }, /* @__PURE__ */ D.createElement("span", { className: N("text-text-muted") }, c("Process version")), /* @__PURE__ */ D.createElement("div", { className: N("shrink-0") }, /* @__PURE__ */ D.createElement(O.ui.SegmentedControl, {
		size: "sm",
		value: String(n),
		onChange: (e) => {
			let n = t.find((t) => String(t) === e);
			n !== void 0 && r(n);
		},
		options: t.map((e) => ({
			value: String(e),
			label: `v${e}`
		}))
	})), /* @__PURE__ */ D.createElement("span", { className: N("ml-auto text-text-muted") }, l)), /* @__PURE__ */ D.createElement("ol", {
		"aria-label": c("Pipeline"),
		className: N("wrap-anywhere min-h-0 flex-1 overflow-y-auto")
	}, s.map(({ head: e, under: t }, n) => /* @__PURE__ */ D.createElement("li", {
		key: n,
		className: N("border-b border-border-subtle/50 px-2 py-1")
	}, /* @__PURE__ */ D.createElement(bi, {
		row: e,
		screen: a
	}), t.length > 0 && /* @__PURE__ */ D.createElement("ul", { className: N("mt-0.5 space-y-px pl-3 text-[11px]") }, t.map((e, t) => /* @__PURE__ */ D.createElement("li", { key: t }, /* @__PURE__ */ D.createElement(bi, {
		row: e,
		screen: a
	}))))))));
}
function Si() {
	let e = O.devtools?.pipeline;
	return e ? /* @__PURE__ */ D.createElement(Ci, { pipeline: e }) : /* @__PURE__ */ D.createElement(ui, null);
}
function Ci({ pipeline: e }) {
	let { photoId: t, version: n } = e.useOpenVersion(), [r, i] = D.useState(null), a = `${t}:${n}`;
	r && r.on !== a && i(null);
	let o = r?.on === a ? r.version : n, s = e.useRows(o), c = e.useScreen();
	return /* @__PURE__ */ D.createElement(xi, {
		rows: s,
		versions: e.versions,
		version: o,
		onVersion: (e) => i({
			version: e,
			on: a
		}),
		photoVersion: t ? n : null,
		screen: c,
		popped: $r()
	});
}
//#endregion
//#region src/VariablesTab.tsx
var wi = 2e5;
function Ti(e) {
	return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`;
}
var Ei = "this window";
function G(e, t, n) {
	let r = e.windowName(t.window);
	return r === Ei ? n("{extension} (this window)", { extension: t.extension }) : `${t.extension} (${r})`;
}
function Di(e, t) {
	return new Date(e).toLocaleTimeString(t);
}
function Oi() {
	let e = O.devtools?.variables;
	return e ? /* @__PURE__ */ D.createElement(ki, {
		inspector: e,
		variables: O.variables
	}) : /* @__PURE__ */ D.createElement(ui, null);
}
function ki({ inspector: e, variables: t }) {
	let n = D.useSyncExternalStore(e.subscribeChanges, e.changeCount), r = D.useMemo(() => e.inspect(), [e, n]), [i, a] = D.useState(null), o = r.find((e) => e.snapshot.name === i) ?? r[0] ?? null, s = O.i18n.useT();
	return o ? /* @__PURE__ */ D.createElement("div", { className: N("@container h-full min-h-0") }, /* @__PURE__ */ D.createElement("div", { className: N("flex h-full min-h-0 @max-lg:flex-col") }, /* @__PURE__ */ D.createElement("div", { className: N("w-56 shrink-0 overflow-y-auto border-r border-border-subtle @max-lg:w-full @max-lg:max-h-32 @max-lg:border-r-0 @max-lg:border-b") }, /* @__PURE__ */ D.createElement(O.ui.List, { ariaLabel: s("Variables") }, r.map((t) => {
		let n = t.snapshot.name, r = t.history.filter((e) => e.outcome !== "accepted").length;
		return /* @__PURE__ */ D.createElement(O.ui.ListRow, {
			key: n,
			label: /* @__PURE__ */ D.createElement("span", { className: N("font-code") }, n),
			detail: /* @__PURE__ */ D.createElement(D.Fragment, null, s("rev {revision} · {size}", {
				revision: t.snapshot.revision.n,
				size: Ti(t.size)
			}), r > 0 && /* @__PURE__ */ D.createElement("span", {
				className: N("ml-1"),
				"aria-label": s("{count} refused or lost", { count: r })
			}, /* @__PURE__ */ D.createElement(O.ui.Badge, { color: O.ui.tokens.labelYellow }, r))),
			subtitle: G(e, t.snapshot.writer, s),
			selected: o.snapshot.name === n,
			onClick: () => a(n)
		});
	}))), /* @__PURE__ */ D.createElement(ji, {
		key: o.snapshot.name,
		v: o,
		inspector: e,
		variables: t
	}))) : /* @__PURE__ */ D.createElement("div", { className: N("p-3 text-text-muted") }, s("No shared variables yet. Extensions create them with api.variables.register()."));
}
var Ai = N("text-text-muted");
function ji({ v: e, inspector: t, variables: n }) {
	let [r, i] = D.useState(null), [a, o] = D.useState(null), s = O.i18n.useT(), c = O.i18n.useLanguage(), l = e.snapshot, u = D.useMemo(() => JSON.stringify(l.value, null, 2), [l.value]), d = u.length > wi ? `${u.slice(0, wi)}\n${s("… cut off: {size} of JSON", { size: Ti(u.length) })}` : u, f = [...e.history].reverse().find((e) => e.outcome === "accepted"), p = () => {
		let e = n.get(l.name);
		i(JSON.stringify(e?.value ?? null, null, 2)), o(null);
	}, m = () => {
		let e;
		try {
			e = JSON.parse(r ?? "");
		} catch (e) {
			o(s("Not valid JSON: {message}", { message: e instanceof Error ? e.message : String(e) }));
			return;
		}
		let a = n.set(l.name, e);
		a.ok ? (i(null), o(s("Saved as revision {revision}.", { revision: a.revision.n }))) : a.reason === "stale" ? o(s("{writer} changed it since you opened the editor. Cancel and edit again to start from the new value.", { writer: G(t, a.current.writer, s) })) : a.reason === "invalid" ? o(s("Refused: {message}.", { message: a.message })) : o(s("Refused: nobody has registered this variable."));
	}, h = (e) => {
		switch (e.outcome) {
			case "accepted": return s("accepted");
			case "stale": return e.other ? s("refused: hadn't seen rev {revision} by {writer}", {
				revision: e.revision.n,
				writer: G(t, e.other, s)
			}) : s("refused: hadn't seen rev {revision}", { revision: e.revision.n });
			case "invalid": return e.message === void 0 ? s("refused: not JSON data") : s("refused: {message}", { message: e.message });
			case "lost": return e.other ? s("lost to {writer}", { writer: G(t, e.other, s) }) : s("lost to another window");
		}
	};
	return /* @__PURE__ */ D.createElement("div", { className: N("flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-y-auto p-2 wrap-anywhere") }, /* @__PURE__ */ D.createElement("dl", { className: N("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5") }, /* @__PURE__ */ D.createElement("dt", { className: Ai }, s("Name")), /* @__PURE__ */ D.createElement("dd", { className: N("font-code") }, l.name), l.description && /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement("dt", { className: Ai }, s("Description")), /* @__PURE__ */ D.createElement("dd", null, l.description)), /* @__PURE__ */ D.createElement("dt", { className: Ai }, s("Registered by")), /* @__PURE__ */ D.createElement("dd", null, G(t, l.registeredBy, s)), /* @__PURE__ */ D.createElement("dt", { className: Ai }, s("Last write")), /* @__PURE__ */ D.createElement("dd", null, f ? s("{writer}, revision {revision}, {time}", {
		writer: G(t, l.writer, s),
		revision: l.revision.n,
		time: Di(f.time, c)
	}) : s("{writer}, revision {revision}", {
		writer: G(t, l.writer, s),
		revision: l.revision.n
	})), /* @__PURE__ */ D.createElement("dt", { className: Ai }, s("Subscribers here")), /* @__PURE__ */ D.createElement("dd", null, e.subscribers.length > 0 ? e.subscribers.join(", ") : s("none"))), /* @__PURE__ */ D.createElement("details", { open: !0 }, /* @__PURE__ */ D.createElement("summary", { className: N("cursor-pointer text-text-muted") }, s("Value")), /* @__PURE__ */ D.createElement("div", { className: N("my-1 flex items-center gap-2") }, r === null ? /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: p
	}, s("Edit value")) : /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "primary",
		onClick: m
	}, s("Save")), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		onClick: () => {
			i(null), o(null);
		}
	}, s("Cancel")))), r === null ? /* @__PURE__ */ D.createElement("pre", { className: N("max-h-64 overflow-auto rounded bg-surface-2 p-1.5 font-code text-[11px]") }, d) : /* @__PURE__ */ D.createElement(O.ui.TextArea, {
		mono: !0,
		"aria-label": s("New value (JSON)"),
		value: r,
		onChange: i,
		className: N("h-40")
	}), a && /* @__PURE__ */ D.createElement("p", { className: N("mt-1 text-text-secondary") }, a)), /* @__PURE__ */ D.createElement("section", null, /* @__PURE__ */ D.createElement("div", { className: N("mb-1 text-text-muted") }, s("History (newest first)")), /* @__PURE__ */ D.createElement("table", { className: N("w-full") }, /* @__PURE__ */ D.createElement("tbody", null, [...e.history].reverse().map((e, n) => /* @__PURE__ */ D.createElement("tr", {
		key: `${e.time}-${n}`,
		className: e.outcome === "accepted" ? void 0 : N("text-label-yellow")
	}, /* @__PURE__ */ D.createElement("td", { className: N("pr-2 align-top text-text-muted") }, Di(e.time, c)), /* @__PURE__ */ D.createElement("td", { className: N("pr-2 align-top") }, G(t, e.writer, s)), /* @__PURE__ */ D.createElement("td", { className: N("pr-2 align-top") }, s("rev {revision}", { revision: e.revision.n })), /* @__PURE__ */ D.createElement("td", { className: N("align-top") }, h(e))))))));
}
//#endregion
//#region src/DevToolsPanel.tsx
var Mi = [
	"Console",
	"Issues",
	"System",
	"Storage",
	"Variables",
	"Pipeline",
	"Native"
], Ni = (e) => Mi.find((t) => t === e) ?? "Console", Pi = {
	log: N("text-text-primary"),
	info: N("text-label-blue"),
	debug: N("text-text-muted"),
	warn: N("text-label-yellow"),
	error: N("text-label-red"),
	exception: N("text-label-red"),
	input: N("text-accent"),
	result: N("text-label-green")
}, Fi = {
	log: "",
	info: "ⓘ",
	debug: "",
	warn: "▲",
	error: "✕",
	exception: "✕",
	input: "›",
	result: "‹"
}, Ii = (e) => e.level === "warn" || e.level === "error" || e.level === "exception";
function Li() {
	return $r() ? /* @__PURE__ */ D.createElement(Hi, null) : /* @__PURE__ */ D.createElement(Ri, null);
}
function Ri() {
	let { side: e } = O.dock.usePanelPlacement();
	return D.useEffect(() => ni(e), [e]), /* @__PURE__ */ D.createElement(zi, null);
}
function zi({ fill: e = !1 } = {}) {
	let [t, n] = D.useState("Console"), r = k()((e) => e.entries), i = D.useMemo(() => r.filter(Ii).length, [r]), a = !$r() && !O.devtools?.native && !O.devtools?.electron, o = O.i18n.useT();
	return /* @__PURE__ */ D.createElement("div", { className: P(N("flex flex-col text-[11px]"), N(e ? "h-full" : "h-[420px]")) }, /* @__PURE__ */ D.createElement("div", { className: N("shrink-0 bg-surface-2") }, /* @__PURE__ */ D.createElement(O.ui.Tabs, {
		ariaLabel: o("Developer Tools"),
		value: t,
		onChange: (e) => n(Ni(e)),
		tabs: Mi.map((e) => ({
			value: e,
			label: e === "Issues" && i > 0 ? /* @__PURE__ */ D.createElement(D.Fragment, null, o(e), /* @__PURE__ */ D.createElement("span", { className: N("ml-1") }, /* @__PURE__ */ D.createElement(O.ui.Badge, { color: O.ui.tokens.labelRed }, i > 999 ? "999+" : i))) : o(e)
		})),
		right: a ? /* @__PURE__ */ D.createElement(O.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: o("Open in a separate window"),
			onClick: ai
		}, "⧉") : void 0
	})), /* @__PURE__ */ D.createElement("div", { className: N("min-h-0 flex-1") }, t === "Console" && /* @__PURE__ */ D.createElement(Wi, { entries: r }), t === "Issues" && /* @__PURE__ */ D.createElement(Wi, {
		entries: r,
		issuesOnly: !0
	}), t === "System" && /* @__PURE__ */ D.createElement(Ki, null), t === "Storage" && /* @__PURE__ */ D.createElement(qi, null), t === "Variables" && /* @__PURE__ */ D.createElement(Oi, null), t === "Pipeline" && /* @__PURE__ */ D.createElement(Si, null), t === "Native" && /* @__PURE__ */ D.createElement(Xi, null)));
}
function Bi(e) {
	return {
		WebkitAppRegion: "drag",
		...e === "darwin" ? { paddingLeft: 78 } : { paddingRight: 138 }
	};
}
var Vi = { WebkitAppRegion: "no-drag" };
function Hi() {
	O.titleBar.useOverlay("--color-surface-2");
	let e = O.i18n.useT();
	return D.useEffect(() => {
		document.title = e("Safelight — Developer Tools");
	}, [e]), /* @__PURE__ */ D.createElement("div", { className: N("flex h-screen flex-col bg-surface-1 text-text-primary") }, /* @__PURE__ */ D.createElement("div", {
		className: N("flex h-[38px] shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3"),
		style: Bi(O.devtools?.native?.platform)
	}, /* @__PURE__ */ D.createElement("span", { className: N("text-[11px] uppercase tracking-widest text-text-secondary") }, e("Developer Tools")), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		style: Vi,
		title: e("Close and re-dock in the main window"),
		onClick: oi
	}, "⧉ ", e("Re-dock"))), /* @__PURE__ */ D.createElement("div", { className: N("min-h-0 flex-1") }, /* @__PURE__ */ D.createElement(zi, { fill: !0 })));
}
var Ui = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
];
function Wi({ entries: e, issuesOnly: t = !1 }) {
	let [n, r] = D.useState(""), [i, a] = D.useState(new Set(Ui)), [o, s] = D.useState(!0), [c, l] = D.useState(null), u = D.useRef(null), d = O.i18n.useT(), f = D.useMemo(() => {
		let r = n.trim().toLowerCase();
		return e.filter((e) => {
			if (t) {
				if (!Ii(e)) return !1;
			} else if (!i.has(e.level) && e.level !== "exception" && e.level !== "input" && e.level !== "result") return !1;
			return !(r && !e.parts.join(" ").toLowerCase().includes(r));
		});
	}, [
		e,
		n,
		i,
		t
	]), p = f[f.length - 1]?.id;
	D.useEffect(() => {
		o && u.current && (u.current.scrollTop = u.current.scrollHeight);
	}, [
		f.length,
		p,
		o
	]);
	let m = (e) => a((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	return /* @__PURE__ */ D.createElement("div", { className: N("flex h-full flex-col") }, /* @__PURE__ */ D.createElement("div", { className: N("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5") }, /* @__PURE__ */ D.createElement(O.ui.TextInput, {
		value: n,
		onChange: r,
		placeholder: d("Filter…"),
		className: N("min-w-0 grow basis-40")
	}), !t && Ui.map((e) => /* @__PURE__ */ D.createElement(O.ui.Button, {
		key: e,
		size: "sm",
		variant: "ghost",
		active: i.has(e),
		"aria-pressed": i.has(e),
		title: d("Toggle {level}", { level: e }),
		onClick: () => m(e)
	}, e)), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		active: o,
		"aria-pressed": o,
		title: d("Autoscroll to newest"),
		onClick: () => s((e) => !e)
	}, "↓"), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "ghost",
		title: d("Clear log"),
		onClick: Me
	}, d("Clear"))), /* @__PURE__ */ D.createElement("div", {
		ref: u,
		className: N("min-h-0 flex-1 overflow-y-auto font-code")
	}, f.length === 0 ? /* @__PURE__ */ D.createElement("div", { className: N("px-3 py-4 text-center text-text-muted") }, d(t ? "No warnings or errors." : "No console output yet.")) : f.map((e) => {
		let t = !!e.stack, n = c === e.id;
		return /* @__PURE__ */ D.createElement("div", {
			key: e.id,
			onClick: () => t && l(n ? null : e.id),
			className: P(N("flex gap-1.5 border-b border-border-subtle/50 px-2 py-1"), e.level === "error" || e.level === "exception" ? N("bg-label-red/5") : e.level === "warn" ? N("bg-label-yellow/5") : null, t && N("cursor-pointer"))
		}, /* @__PURE__ */ D.createElement("span", { className: P(N("w-3 shrink-0 text-center"), Pi[e.level]) }, Fi[e.level]), /* @__PURE__ */ D.createElement("span", { className: N("shrink-0 text-text-muted") }, Zi(e.time)), /* @__PURE__ */ D.createElement("div", { className: N("min-w-0 flex-1") }, /* @__PURE__ */ D.createElement("span", { className: P(N("whitespace-pre-wrap break-words"), Pi[e.level]) }, e.parts.join(" ")), t && n && /* @__PURE__ */ D.createElement("pre", { className: N("mt-1 whitespace-pre-wrap break-words text-[11px] text-text-muted") }, e.stack)));
	})), !t && /* @__PURE__ */ D.createElement(Gi, null));
}
function Gi() {
	let [e, t] = D.useState(""), [n, r] = D.useState([]), [i, a] = D.useState(-1), o = O.i18n.useT(), s = () => {
		let n = e.trim();
		if (n) {
			j("input", [n]), r((e) => [...e, n]), a(-1), t("");
			try {
				j("result", [Ce((0, eval)(n))]);
			} catch (e) {
				j("exception", [e instanceof Error ? `${e.name}: ${e.message}` : Ce(e)], e instanceof Error ? e.stack : void 0);
			}
		}
	};
	return /* @__PURE__ */ D.createElement("div", { className: N("flex shrink-0 items-center gap-1.5 border-t border-border-subtle bg-surface-2 px-2 py-1") }, /* @__PURE__ */ D.createElement("span", { className: N("text-accent") }, "›"), /* @__PURE__ */ D.createElement(O.ui.TextInput, {
		value: e,
		onChange: t,
		onKeyDown: (e) => {
			if (e.key === "Enter") e.preventDefault(), s();
			else if (e.key === "ArrowUp" && n.length) {
				e.preventDefault();
				let r = i < 0 ? n.length - 1 : Math.max(0, i - 1);
				a(r), t(n[r]);
			} else if (e.key === "ArrowDown" && i >= 0) {
				e.preventDefault();
				let r = i + 1;
				r >= n.length ? (a(-1), t("")) : (a(r), t(n[r]));
			}
		},
		placeholder: o("Evaluate JavaScript…"),
		"aria-label": o("Evaluate JavaScript"),
		spellCheck: !1,
		autoComplete: "off",
		className: N("min-w-0 flex-1 font-code")
	}));
}
var K = N("border-b border-border-subtle px-2 py-1.5");
function Ki() {
	let [e, t] = D.useState([]), [n, r] = D.useState(null), i = O.i18n.useT(), a = D.useCallback(async () => {
		let e = O.devtools, n = e?.native, a = [], o = e ? await e.appVersion() : "";
		a.push({
			label: i("App version"),
			value: o || i("unknown")
		}), a.push({
			label: i("Runtime"),
			value: n ? `Electron ${n.versions.electron} · Chromium ${n.versions.chrome}` : i("Browser (no Electron bridge)")
		}), a.push({
			label: i("Platform"),
			value: n?.platform ?? navigator.platform
		}), a.push({
			label: i("User agent"),
			value: navigator.userAgent
		}), a.push({
			label: i("Language"),
			value: navigator.language
		});
		let s = window.crossOriginIsolated === !0;
		a.push({
			label: i("Cross-origin isolated"),
			value: i(s ? "true (SharedArrayBuffer OK)" : "false — RAW decode degraded")
		}), a.push({
			label: i("Hardware threads"),
			value: String(navigator.hardwareConcurrency ?? "?")
		}), a.push({
			label: i("Screen"),
			value: i("{width}×{height} · DPR {dpr} · {innerWidth}×{innerHeight} viewport", {
				width: screen.width,
				height: screen.height,
				dpr: window.devicePixelRatio,
				innerWidth: window.innerWidth,
				innerHeight: window.innerHeight
			})
		});
		let c = e?.webglInfo() ?? null;
		c ? (a.push({
			label: i("WebGL vendor"),
			value: c.vendor
		}), a.push({
			label: i("WebGL renderer"),
			value: c.renderer
		}), a.push({
			label: i("GLSL version"),
			value: c.glsl
		}), a.push({
			label: i("Max texture size"),
			value: String(c.maxTexture)
		})) : a.push({
			label: "WebGL",
			value: i("unavailable")
		});
		let l = performance.memory;
		if (l && a.push({
			label: i("JS heap"),
			value: i("{used} / {limit} limit", {
				used: Qi(l.usedJSHeapSize),
				limit: Qi(l.jsHeapSizeLimit)
			})
		}), a.push({
			label: i("localStorage keys"),
			value: String(localStorage.length)
		}), t(a), n?.gpuInfo) try {
			r(await n.gpuInfo());
		} catch {
			r(null);
		}
	}, [i]);
	return D.useEffect(() => {
		a();
	}, [a]), /* @__PURE__ */ D.createElement("div", { className: N("h-full overflow-y-auto") }, /* @__PURE__ */ D.createElement("div", { className: K }, /* @__PURE__ */ D.createElement(O.ui.Section, {
		title: i("Environment"),
		right: /* @__PURE__ */ D.createElement(O.ui.Button, {
			size: "sm",
			variant: "ghost",
			onClick: () => void a()
		}, "↻ ", i("Refresh"))
	}, /* @__PURE__ */ D.createElement("table", { className: N("w-full") }, /* @__PURE__ */ D.createElement("tbody", null, e.map((e) => /* @__PURE__ */ D.createElement("tr", {
		key: e.label,
		className: N("border-b border-border-subtle/50 align-top")
	}, /* @__PURE__ */ D.createElement("td", { className: N("w-36 shrink-0 px-2 py-1 text-text-secondary") }, e.label), /* @__PURE__ */ D.createElement("td", { className: N("px-2 py-1 font-code text-text-primary") }, /* @__PURE__ */ D.createElement("span", { className: N("break-all") }, e.value)))))))), n && /* @__PURE__ */ D.createElement("div", { className: K }, /* @__PURE__ */ D.createElement(O.ui.Section, { title: i("GPU feature status") }, /* @__PURE__ */ D.createElement("table", { className: N("w-full") }, /* @__PURE__ */ D.createElement("tbody", null, Object.entries(n).map(([e, t]) => /* @__PURE__ */ D.createElement("tr", {
		key: e,
		className: N("border-b border-border-subtle/50")
	}, /* @__PURE__ */ D.createElement("td", { className: N("wrap-anywhere px-2 py-1 text-text-secondary") }, e), /* @__PURE__ */ D.createElement("td", { className: P(N("whitespace-nowrap px-2 py-1 font-code"), /software|disabled|unavailable/i.test(t) ? N("text-label-yellow") : N("text-label-green")) }, t))))))));
}
function qi() {
	let [e, t] = D.useState([]), [n, r] = D.useState(null), [i, a] = D.useState(""), [o, s] = D.useState(null), c = O.i18n.useT(), l = D.useCallback(() => {
		let e = [];
		for (let t = 0; t < localStorage.length; t++) {
			let n = localStorage.key(t);
			n && e.push(n);
		}
		e.sort(), t(e);
	}, []);
	D.useEffect(l, [l]);
	let u = (e) => {
		r(e), a(localStorage.getItem(e) ?? ""), s(null);
	}, d = () => {
		if (n != null) try {
			localStorage.setItem(n, i), s(null), l();
		} catch (e) {
			s(c("Save failed: {message}", { message: e instanceof Error ? e.message : String(e) }));
		}
	}, f = (e) => {
		localStorage.removeItem(e), n === e && r(null), l();
	};
	return /* @__PURE__ */ D.createElement("div", { className: N("flex h-full flex-col") }, /* @__PURE__ */ D.createElement("div", { className: P(N("shrink-0"), K) }, /* @__PURE__ */ D.createElement(O.ui.Section, {
		title: c("localStorage · {count} keys", { count: e.length }),
		right: /* @__PURE__ */ D.createElement(O.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: c("Refresh keys"),
			onClick: l
		}, "↻")
	}, null)), /* @__PURE__ */ D.createElement("div", { className: N("flex min-h-0 flex-1") }, /* @__PURE__ */ D.createElement("div", { className: N("w-1/2 shrink-0 overflow-y-auto border-r border-border-subtle") }, e.map((e) => /* @__PURE__ */ D.createElement("div", {
		key: e,
		onClick: () => u(e),
		className: P(N("group flex items-center justify-between gap-1 px-2 py-1"), N(n === e ? "bg-surface-3" : "hover:bg-surface-2"))
	}, /* @__PURE__ */ D.createElement("span", {
		className: P(N("min-w-0 flex-1 cursor-pointer truncate font-code"), e.startsWith("sl_") ? N("text-text-primary") : N("text-text-muted")),
		title: e
	}, e), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "danger",
		title: c("Delete key"),
		"aria-label": c("Delete {key}", { key: e }),
		className: N("shrink-0 opacity-0 group-hover:opacity-100"),
		onClick: (t) => {
			t.stopPropagation(), f(e);
		}
	}, "×")))), /* @__PURE__ */ D.createElement("div", { className: N("flex min-w-0 flex-1 flex-col p-2") }, n == null ? /* @__PURE__ */ D.createElement("div", { className: N("m-auto text-text-muted") }, c("Select a key to inspect.")) : /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement("div", {
		className: N("mb-1 truncate font-code text-text-secondary"),
		title: n
	}, n), /* @__PURE__ */ D.createElement(O.ui.TextArea, {
		mono: !0,
		value: i,
		onChange: a,
		className: N("min-h-0 flex-1")
	}), /* @__PURE__ */ D.createElement("div", { className: N("mt-1.5 flex items-center justify-end gap-1.5") }, o && /* @__PURE__ */ D.createElement("span", { className: N("mr-auto text-label-red") }, o), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "secondary",
		onClick: () => void navigator.clipboard?.writeText(i)
	}, c("Copy")), /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "primary",
		onClick: d
	}, c("Save")))))));
}
function q({ onClick: e, title: t, children: n }) {
	return /* @__PURE__ */ D.createElement(O.ui.Button, {
		size: "sm",
		variant: "secondary",
		title: t,
		onClick: e
	}, n);
}
var Ji = N("px-2 py-1 text-right font-normal"), Yi = N("px-2 py-1 text-right text-text-secondary");
function Xi() {
	let e = O.devtools?.electron, t = O.devtools?.native, [n, r] = D.useState(null), [i, a] = D.useState(null), o = O.i18n.useT(), s = D.useCallback(async () => {
		if (t?.metrics) try {
			r(await t.metrics());
		} catch {
			r(null);
		}
	}, [t]);
	if (D.useEffect(() => {
		s();
	}, [s]), !e && !t) return /* @__PURE__ */ D.createElement("div", { className: N("flex h-full items-center justify-center px-6 text-center text-text-muted") }, o("Native tools require the Safelight desktop app. In a browser, use your browser's own DevTools (F12)."));
	let c = async (e, t) => {
		try {
			await e(), a(null);
		} catch (e) {
			a(o("{action} failed: {message}", {
				action: t,
				message: e instanceof Error ? e.message : String(e)
			}));
		}
	};
	return /* @__PURE__ */ D.createElement("div", { className: N("flex h-full flex-col overflow-y-auto") }, /* @__PURE__ */ D.createElement("div", { className: K }, /* @__PURE__ */ D.createElement(O.ui.Section, { title: "DevTools" }, /* @__PURE__ */ D.createElement("div", { className: N("flex flex-wrap gap-1.5") }, e ? /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement(q, {
		title: o("Open DevTools in its own window"),
		onClick: () => void c(() => e.open("detach"), o("Open DevTools"))
	}, o("Open"), " ⧉"), /* @__PURE__ */ D.createElement(q, {
		title: o("Open DevTools docked along the bottom of this window"),
		onClick: () => void c(() => e.open("bottom"), o("Dock bottom"))
	}, o("Dock bottom")), /* @__PURE__ */ D.createElement(q, {
		title: o("Show or hide DevTools"),
		onClick: () => void c(() => e.toggle(), o("Toggle"))
	}, o("Toggle")), /* @__PURE__ */ D.createElement(q, {
		title: o("Close DevTools"),
		onClick: () => void c(() => e.close(), o("Close"))
	}, o("Close"))) : /* @__PURE__ */ D.createElement("span", { className: N("text-text-muted") }, o("DevTools control unavailable (older desktop build)."))))), /* @__PURE__ */ D.createElement("div", { className: K }, /* @__PURE__ */ D.createElement(O.ui.Section, { title: o("Renderer") }, /* @__PURE__ */ D.createElement("div", { className: N("flex flex-wrap gap-1.5") }, /* @__PURE__ */ D.createElement(q, { onClick: () => e ? void c(() => e.reload(!1), o("Reload")) : location.reload() }, o("Reload")), e && /* @__PURE__ */ D.createElement(q, { onClick: () => void c(() => e.reload(!0), o("Hard reload")) }, o("Hard reload"))))), /* @__PURE__ */ D.createElement("div", { className: K }, /* @__PURE__ */ D.createElement(O.ui.Section, {
		title: o("Process metrics"),
		right: /* @__PURE__ */ D.createElement(O.ui.Button, {
			size: "sm",
			variant: "ghost",
			title: o("Refresh metrics"),
			onClick: () => void s()
		}, "↻")
	}, n ? /* @__PURE__ */ D.createElement("table", { className: N("w-full font-code") }, /* @__PURE__ */ D.createElement("thead", null, /* @__PURE__ */ D.createElement("tr", { className: N("text-text-muted") }, /* @__PURE__ */ D.createElement("th", { className: N("px-2 py-1 text-left font-normal") }, o("Process")), /* @__PURE__ */ D.createElement("th", { className: Ji }, "PID"), /* @__PURE__ */ D.createElement("th", { className: Ji }, o("CPU %")), /* @__PURE__ */ D.createElement("th", { className: Ji }, o("Memory")))), /* @__PURE__ */ D.createElement("tbody", null, n.map((e) => /* @__PURE__ */ D.createElement("tr", {
		key: e.pid,
		className: N("border-t border-border-subtle/50")
	}, /* @__PURE__ */ D.createElement("td", { className: N("px-2 py-1 text-text-primary") }, e.type), /* @__PURE__ */ D.createElement("td", { className: Yi }, e.pid), /* @__PURE__ */ D.createElement("td", { className: Yi }, e.cpuPercent.toFixed(1)), /* @__PURE__ */ D.createElement("td", { className: Yi }, e.memoryMB.toFixed(0), " MB"))))) : /* @__PURE__ */ D.createElement("div", { className: N("text-text-muted") }, o("Metrics unavailable (older desktop build).")))), i && /* @__PURE__ */ D.createElement("div", { className: N("px-2 py-2 text-label-yellow") }, i));
}
function Zi(e) {
	let t = new Date(e), n = (e, t = 2) => String(e).padStart(t, "0");
	return `${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}.${n(t.getMilliseconds(), 3)}`;
}
var Qi = (e) => `${(e / 1048576).toFixed(1)} MB`;
//#endregion
//#region src/dev/panels/TabPanels.tsx
function $i({ children: e }) {
	return /* @__PURE__ */ D.createElement("div", { className: N("h-full text-[11px] text-text-primary") }, e);
}
function ea() {
	return /* @__PURE__ */ D.createElement($i, null, /* @__PURE__ */ D.createElement(Oi, null));
}
function ta() {
	return /* @__PURE__ */ D.createElement($i, null, /* @__PURE__ */ D.createElement(Si, null));
}
function na() {
	let e = k()((e) => e.entries);
	return /* @__PURE__ */ D.createElement($i, null, /* @__PURE__ */ D.createElement(Wi, { entries: e }));
}
//#endregion
//#region src/dev/panels/ExtensionsPanel.tsx
var ra = {
	running: N("text-accent"),
	neutral: N("text-text-secondary"),
	dim: N("text-text-secondary"),
	problem: N("text-label-yellow"),
	failure: N("text-label-red")
};
function ia() {
	let e = Hr(), t = Wr(e), n = V()((e) => e.selection), r = n?.kind === "node" ? n.id : null, i = D.useMemo(() => new Map(t.bands.map((e) => [e.id, e])), [t]), a = O.devtools?.extensions?.reloadDev, o = O.i18n.useT(), s = (e, t) => {
		let n = V().getState(), r = i.get(e.id);
		r || (n.setSearch(""), n.setShowAll(!0)), t !== e.id && (r?.collapsed ?? Jt(e, n.collapsed)) && n.setCollapsed([e.id], !1), n.select({
			kind: "node",
			id: t
		}), n.focusOn(t);
	};
	return /* @__PURE__ */ D.createElement("div", { className: N("h-full overflow-y-auto py-1 text-[11px]") }, /* @__PURE__ */ D.createElement(O.ui.List, { ariaLabel: o("Extensions") }, e.bands.flatMap((e) => [/* @__PURE__ */ D.createElement(O.ui.ListRow, {
		key: e.id,
		leading: /* @__PURE__ */ D.createElement("span", {
			className: N("shrink-0 rounded-full"),
			style: {
				width: 8,
				height: 8,
				background: Sn(e.extensionId, O.ui.tokens)
			}
		}),
		label: /* @__PURE__ */ D.createElement("span", { className: N("text-text-primary") }, e.name),
		detail: /* @__PURE__ */ D.createElement("span", { className: ra[e.status.tone] }, o(e.status.label)),
		subtitle: e.status.message ? /* @__PURE__ */ D.createElement("span", { className: N("text-label-red") }, e.status.message) : void 0,
		selected: r === e.id,
		onClick: () => s(e, e.id),
		actions: e.source === "dev" && a ? [{
			label: o("Reload {name}", { name: e.name }),
			icon: "↻",
			title: o("Reload from the dev folder"),
			onClick: () => void a(e.extensionId)
		}] : void 0
	}), ...e.stages.map((t) => /* @__PURE__ */ D.createElement(aa, {
		key: t.id,
		stage: t,
		selected: r === t.id,
		onClick: () => s(e, t.id)
	}))])));
}
function aa({ stage: e, selected: t, onClick: n }) {
	let { tone: r, label: i, reason: a } = e.state, o = r === "failure" || r === "problem", s = O.i18n.useT();
	return /* @__PURE__ */ D.createElement(O.ui.ListRow, {
		indent: 1,
		title: `${e.stageId}: ${a}`,
		label: e.name,
		detail: /* @__PURE__ */ D.createElement("span", { className: ra[r] }, s(i)),
		subtitle: o ? /* @__PURE__ */ D.createElement("span", { className: ra[r] }, a) : void 0,
		selected: t,
		onClick: n
	});
}
//#endregion
//#region src/dev/panels/InspectorPanel.tsx
var J = N("text-text-secondary"), oa = N("font-code text-[11px]");
function Y({ title: e, children: t }) {
	return /* @__PURE__ */ D.createElement("section", { className: N("border-b border-border-subtle/50 px-2 py-1.5") }, /* @__PURE__ */ D.createElement(O.ui.Section, { title: e }, t));
}
function X({ rows: e }) {
	return /* @__PURE__ */ D.createElement("dl", { className: N("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5") }, e.map(([e, t, n]) => /* @__PURE__ */ D.createElement(D.Fragment, { key: e }, /* @__PURE__ */ D.createElement("dt", {
		className: J,
		title: n
	}, e), /* @__PURE__ */ D.createElement("dd", { className: N("min-w-0 break-words") }, t))));
}
var Z = "—";
function sa(e) {
	return String(Number.isInteger(e) ? e : Number(e.toPrecision(4)));
}
function ca(e, t = we) {
	if (e == null) return Z;
	if (typeof e == "number") return sa(e);
	if (typeof e == "boolean") return String(e);
	let n = bt(e);
	if (n) {
		let e = n.slice(0, 8).map((e) => typeof e == "number" ? sa(e) : String(e)).join(", ");
		return n.length > 8 ? t("[{values}, … {count} in all]", {
			values: e,
			count: n.length
		}) : `[${e}]`;
	}
	let r = JSON.stringify(e) ?? String(e);
	return r.length > 120 ? `${r.slice(0, 120)}…` : r;
}
var la = (e, t, n) => e ? n in e ? e[n] : e[`${t}.${n}`] : void 0;
function ua() {
	let e = Hr(), t = Wr(e), n = V()((e) => e.selection), r = Lr(), i = O.i18n.useT(), a;
	if (!n) a = /* @__PURE__ */ D.createElement("div", { className: N("p-3 text-text-muted") }, i("Select a node, port or edge in the graph."));
	else if (n.kind === "edge") {
		let r = t.edges.find((e) => e.id === n.id);
		a = r ? /* @__PURE__ */ D.createElement(ba, {
			edge: r,
			model: e
		}) : /* @__PURE__ */ D.createElement(da, null);
	} else {
		let i = n.kind === "node" ? n.id : n.node, o = /* @__PURE__ */ D.createElement(fa, {
			id: i,
			model: e,
			graph: t,
			source: r
		});
		a = n.kind === "port" ? /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement(xa, {
			node: i,
			port: n.port,
			graph: t,
			model: e
		}), o) : o;
	}
	return /* @__PURE__ */ D.createElement("div", { className: N("h-full overflow-y-auto text-[11px]") }, a);
}
function da() {
	let e = O.i18n.useT();
	return /* @__PURE__ */ D.createElement("div", { className: N("p-3 text-text-muted") }, e("The selection is no longer in the graph."));
}
function fa({ id: e, model: t, graph: n, source: r }) {
	if (e === "core") return /* @__PURE__ */ D.createElement(pa, { graph: n });
	let i = t.bands.find((t) => t.id === e);
	if (i) return /* @__PURE__ */ D.createElement(ha, { band: i });
	let a = t.stages.find((t) => t.id === e);
	return a ? /* @__PURE__ */ D.createElement(_a, {
		node: a,
		source: r
	}) : /* @__PURE__ */ D.createElement(da, null);
}
function Q(e, t, n) {
	if (e === "core") return n("Safelight core");
	let r = t.bands.find((t) => t.id === e);
	return r ? r.name : t.stages.find((t) => t.id === e)?.name ?? e;
}
function pa({ graph: e }) {
	let t = Object.entries(Ot), n = O.i18n.useT();
	return /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement(Y, { title: n("Node") }, /* @__PURE__ */ D.createElement("div", {
		className: N("font-medium text-text-primary"),
		title: n("What core hands extensions and stages, and what it takes back from them.")
	}, n("Safelight core"))), t.map(([t, r]) => /* @__PURE__ */ D.createElement(Y, {
		key: t,
		title: n(r)
	}, /* @__PURE__ */ D.createElement("ul", null, e.core.filter((e) => e.group === t).map((e) => /* @__PURE__ */ D.createElement("li", {
		key: e.id,
		className: e.used ? void 0 : J
	}, e.label, !e.used && ` ${n("(nothing in the graph uses it)")}`))))));
}
var ma = {
	builtin: "built-in",
	installed: "installed",
	dev: "dev folder"
};
function ha({ band: e }) {
	let t = e.info, n = O.i18n.useT(), r = n("none");
	return /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement(Y, { title: n("Extension") }, /* @__PURE__ */ D.createElement("div", { className: N("font-medium text-text-primary") }, e.name), /* @__PURE__ */ D.createElement("div", { className: oa }, e.extensionId), /* @__PURE__ */ D.createElement("div", { className: N("mt-1 flex flex-wrap items-center gap-1.5") }, /* @__PURE__ */ D.createElement(Un, { state: e.status }), e.version && /* @__PURE__ */ D.createElement("span", { className: J }, "v", e.version), e.source && /* @__PURE__ */ D.createElement("span", { className: J }, n(ma[e.source]))), e.status.message && /* @__PURE__ */ D.createElement("p", { className: N("mt-1 break-words text-label-red") }, e.status.message)), /* @__PURE__ */ D.createElement(Y, { title: n("Contributions") }, e.contributions.length === 0 ? /* @__PURE__ */ D.createElement("div", { className: J }, n("Nothing registered in this window.")) : /* @__PURE__ */ D.createElement(X, { rows: e.contributions.map((e) => [n(e.label), /* @__PURE__ */ D.createElement("span", {
		key: e.kind,
		className: oa
	}, e.ids.join(", "))]) })), /* @__PURE__ */ D.createElement(Y, { title: n("Variables") }, /* @__PURE__ */ D.createElement(X, { rows: [[n("Subscribed"), e.subscribed.length > 0 ? e.subscribed.join(", ") : r], [
		n("Written"),
		e.written.length > 0 ? e.written.join(", ") : r,
		n("Writers come from each variable's recent history, so an older write may not show.")
	]] })), t && /* @__PURE__ */ D.createElement(Y, { title: n("Failures") }, /* @__PURE__ */ D.createElement(X, { rows: [
		[n("Start"), t.failure ? `${t.failure.reason}: ${t.failure.message}` : r],
		[n("Callbacks"), t.callbackFailures > 0 ? n("one has failed") : n("none failed")],
		[n("Dev folder"), t.devError ?? r]
	] })));
}
function ga(e, t) {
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
function _a({ node: e, source: t }) {
	let n = e.stage, r = Kr(e.stageId, t), i = e.state.status === "running" && n.dormantWhen ? r ? St(n, r) : null : void 0, a = O.i18n.useT(), o = (e) => a(e ? "yes" : "no"), s = (n.passes ?? []).map((e) => e.iterations === void 0 ? "1" : typeof e.iterations == "number" ? String(e.iterations) : a("{key} (up to {max})", {
		key: e.iterations.key,
		max: e.iterations.max
	})), c = n.passes?.length ?? 0;
	return /* @__PURE__ */ D.createElement(D.Fragment, null, /* @__PURE__ */ D.createElement(Y, { title: a("Stage") }, /* @__PURE__ */ D.createElement("div", { className: N("font-medium text-text-primary") }, e.name), /* @__PURE__ */ D.createElement("div", { className: oa }, e.stageId), /* @__PURE__ */ D.createElement("div", { className: N("mt-1") }, /* @__PURE__ */ D.createElement("span", { className: ra[e.state.tone] }, a(e.state.label)), /* @__PURE__ */ D.createElement("span", { className: N("ml-1.5 text-text-secondary") }, e.state.reason)), e.state.failure && /* @__PURE__ */ D.createElement("pre", { className: N("mt-1 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded bg-surface-2 p-1.5 font-code text-[11px] text-label-red") }, e.state.failure.log)), /* @__PURE__ */ D.createElement(Y, { title: a("Declaration") }, /* @__PURE__ */ D.createElement(X, { rows: [
		[a("Extension"), e.extensionId],
		[a("Phase"), n.phase],
		[a("Priority"), String(n.priority ?? 100)],
		[a("Anchor"), n.anchor ?? Z],
		[a("After"), n.after?.length ? n.after.join(", ") : Z],
		[a("Reads"), n.reads ?? "source"],
		[a("Space"), n.space ? `${n.space.encoding}/${n.space.primaries ?? "rec709"}` : Z],
		[a("Mask"), n.mask?.maskable ? a("maskable") : a("no")],
		[a("Geometry"), n.geometry ? a("region {region}, inverse {inverse}", {
			region: n.geometry.region,
			inverse: n.geometry.inverse
		}) : a("no")],
		[a("View only"), o(n.viewOnly)],
		[a("Keeps detail"), o(n.keepsDetail)],
		[a("Dormant when"), n.dormantWhen ? ca(n.dormantWhen, a) : Z],
		[a("At rest"), i === void 0 ? Z : a(i === null ? "waiting for the drawn values" : i ? "yes: idle, every listed uniform at its rest value" : "no")]
	] })), /* @__PURE__ */ D.createElement(Y, { title: a("Uniforms") }, /* @__PURE__ */ D.createElement(va, {
		node: e,
		values: r,
		source: t
	})), c > 0 && /* @__PURE__ */ D.createElement(Y, { title: a("Passes") }, /* @__PURE__ */ D.createElement("div", null, c === 1 ? a("1 pass, draws: {draws}", { draws: s.join(", ") }) : a("{count} passes, draws: {draws}", {
		count: c,
		draws: s.join(", ")
	}))), (n.textures?.length ?? 0) > 0 && /* @__PURE__ */ D.createElement(Y, { title: a("Textures") }, /* @__PURE__ */ D.createElement(X, { rows: (n.textures ?? []).map((e) => [e.key, e.kind]) })), ((n.produces?.length ?? 0) > 0 || (n.consumes?.length ?? 0) > 0) && /* @__PURE__ */ D.createElement(Y, { title: a("Inter-stage values") }, /* @__PURE__ */ D.createElement(X, { rows: [[a("Produces"), n.produces?.map((e) => `isv_${e.name} (${e.glslType})`).join(", ") || Z], [a("Consumes"), n.consumes?.map((e) => `isv_${e}`).join(", ") || Z]] })));
}
function va({ node: e, values: t, source: n }) {
	let r = ga(e, t), i = O.i18n.useT();
	if (r.length === 0) return /* @__PURE__ */ D.createElement("div", { className: J }, i("None."));
	let a = e.stage.derive !== void 0, o = (e) => e.where === null ? null : e.where === "derived" ? i("derived") : i("pass {number}", { number: e.where });
	return /* @__PURE__ */ D.createElement("table", { className: N("w-full") }, /* @__PURE__ */ D.createElement("thead", null, /* @__PURE__ */ D.createElement("tr", { className: J }, /* @__PURE__ */ D.createElement("th", { className: N("pr-2 text-left font-normal") }, i("Key")), /* @__PURE__ */ D.createElement("th", { className: N("pr-2 text-left font-normal") }, i("Type")), /* @__PURE__ */ D.createElement("th", { className: N("pr-2 text-left font-normal") }, i("Default")), /* @__PURE__ */ D.createElement("th", {
		className: N("text-left font-normal"),
		title: n ? i("Live values from {window}", { window: n.window }) : i("Live values show while a window has a live develop view")
	}, i(a ? "Live (derived)" : "Live")))), /* @__PURE__ */ D.createElement("tbody", { className: oa }, r.map((n) => /* @__PURE__ */ D.createElement("tr", {
		key: `${n.where}:${n.key}`,
		className: N("align-top")
	}, /* @__PURE__ */ D.createElement("td", { className: N("pr-2 break-all") }, n.key, n.where !== null && /* @__PURE__ */ D.createElement("span", { className: N("ml-1 text-text-secondary") }, o(n))), /* @__PURE__ */ D.createElement("td", { className: N("pr-2 text-text-secondary") }, n.decl ? n.decl.glslType : Z), /* @__PURE__ */ D.createElement("td", { className: N("pr-2 text-text-secondary") }, n.decl ? ca(n.decl.default, i) : Z), /* @__PURE__ */ D.createElement("td", { className: P(N("break-all"), N(t ? "text-text-primary" : "text-text-secondary")) }, ca(la(t, e.stageId, n.key), i))))));
}
var ya = {
	colour: "Colour, from one stage to the next",
	isv: "An inter-stage value",
	resource: "A resource core hands the stage",
	geometry: "The stage's coordinate mapping, back to core",
	registration: "A registration between the extension and core"
};
function ba({ edge: e, model: t }) {
	let n = O.i18n.useT();
	return /* @__PURE__ */ D.createElement(Y, { title: n("Edge") }, /* @__PURE__ */ D.createElement(X, { rows: [
		[n("From"), `${Q(e.from.node, t, n)} · ${e.from.port}`],
		[n("To"), `${Q(e.to.node, t, n)} · ${e.to.port}`],
		[n("Kind"), n(ya[e.kind])],
		[n("Carries"), e.label],
		[n("Owner"), Q(`band:${e.owner}`, t, n)]
	] }));
}
function xa({ node: e, port: t, graph: n, model: r }) {
	let i = n.edges.filter((n) => n.from.node === e && n.from.port === t || n.to.node === e && n.to.port === t), a = O.i18n.useT();
	return /* @__PURE__ */ D.createElement(Y, { title: a("Port") }, /* @__PURE__ */ D.createElement("div", { className: N("text-text-primary") }, Q(e, r, a), " · ", /* @__PURE__ */ D.createElement("span", { className: oa }, t)), i.length === 0 ? /* @__PURE__ */ D.createElement("div", { className: J }, a("No edges in the graph end here.")) : /* @__PURE__ */ D.createElement("ul", { className: N("mt-1") }, i.map((n) => {
		let i = n.from.node === e && n.from.port === t ? n.to : n.from;
		return /* @__PURE__ */ D.createElement("li", {
			key: n.id,
			className: N("text-text-secondary")
		}, n.from.node === e ? a("{carries} to {node}", {
			carries: n.label,
			node: Q(i.node, r, a)
		}) : a("{carries} from {node}", {
			carries: n.label,
			node: Q(i.node, r, a)
		}));
	})));
}
//#endregion
//#region src/dev/StatusBar.tsx
var Sa = 3e3;
function Ca(e, t, n = we) {
	if (!e) return n("Open Develop, or pop out Dev, to see what runs");
	let r = t - e.live.at;
	if (r < Sa) return n("live from {window}", { window: e.window });
	let i = Math.round(r / 1e3);
	return i < 120 ? n("{seconds} s ago", { seconds: i }) : n("{minutes} min ago", { minutes: Math.round(i / 60) });
}
function wa(e) {
	let [t, n] = D.useState(() => Date.now());
	return D.useEffect(() => {
		let t = setInterval(() => n(Date.now()), e);
		return () => clearInterval(t);
	}, [e]), t;
}
function Ta() {
	let { stats: e } = Hr(), t = Lr(), n = Math.max(wa(1e3), t?.live.at ?? 0), r = t?.live.frameMs ?? null, { extensions: i, stages: a } = e, o = O.i18n.useT(), s = {
		running: a.running,
		notBuilt: a.notBuilt,
		problems: a.problems
	};
	return /* @__PURE__ */ D.createElement("div", { className: N("flex min-w-0 items-center gap-4 text-[11px] text-text-secondary") }, /* @__PURE__ */ D.createElement("span", null, o("Extensions: {running} running · {failed} failed · {off} off", {
		running: i.running,
		failed: i.failed,
		off: i.off
	})), /* @__PURE__ */ D.createElement("span", null, a.problems === 1 ? o("Stages: {running} running · {notBuilt} not built · 1 problem", s) : o("Stages: {running} running · {notBuilt} not built · {problems} problems", s)), r !== null && /* @__PURE__ */ D.createElement("span", null, o("Frame {ms} ms", { ms: Math.round(r) })), /* @__PURE__ */ D.createElement("span", { className: N("truncate") }, Ca(t, n, o)));
}
//#endregion
//#region src/DevSettings.tsx
var Ea = N("text-[11px] text-text-muted"), Da = "Point Safelight at a local folder of built extensions to load them live, without installing through GitHub. Point at a single extension's folder — a {manifest} manifest plus its built bundle, the same layout an installed extension uses — or at a parent folder whose immediate subfolders are each one. Loaded extensions appear under Extensions ▸ Dev.";
function Oa() {
	let e = O.devtools, t = O.i18n.useT(), [n, r] = t(Da).split("{manifest}");
	return /* @__PURE__ */ D.createElement(O.ui.Field, {
		label: t("Development extensions folder"),
		hint: /* @__PURE__ */ D.createElement(D.Fragment, null, n, /* @__PURE__ */ D.createElement("code", null, "safelight.json"), r)
	}, e ? e.electron ? /* @__PURE__ */ D.createElement(e.devFolder.Controls, { variant: "settings" }) : /* @__PURE__ */ D.createElement("p", { className: Ea }, t("Loading extensions from a folder requires the desktop app.")) : /* @__PURE__ */ D.createElement("p", { className: Ea }, t(li)));
}
//#endregion
//#region src/index.tsx
var ka = "core.devtools.toggle", Aa = "safelight.devtools.styles", ja = "dev", Ma = "safelight.devtools.go", $ = {
	extensions: "safelight.devtools.extensions",
	inspector: "safelight.devtools.inspector",
	variables: "safelight.devtools.variables",
	pipeline: "safelight.devtools.pipeline",
	console: "safelight.devtools.console"
}, Na = { rails: [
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
function Pa(e) {
	e.registerModule({
		id: "dev",
		label: "Dev",
		order: 900,
		component: Jr,
		statusBar: Ta,
		defaultLayout: Na
	}), e.registerPanel({
		id: $.extensions,
		title: "Extensions",
		component: ia,
		fill: !0
	}), e.registerPanel({
		id: $.inspector,
		title: "Inspector",
		component: ua,
		fill: !0
	}), e.registerPanel({
		id: $.variables,
		title: "Variables",
		component: ea,
		fill: !0
	}), e.registerPanel({
		id: $.pipeline,
		title: "Pipeline",
		component: ta,
		fill: !0
	}), e.registerPanel({
		id: $.console,
		title: "Console",
		component: na,
		allowBottomDock: !0
	}), e.registerKeybinding({
		id: Ma,
		label: "Go to Dev",
		category: "General",
		defaultCombo: "",
		handler: () => e.navigation.goTo("dev")
	});
}
var Fa = null;
function Ia(e) {
	Te(e), e.registerStylesheet({
		id: Aa,
		css: rt(e.ui.tokens)
	}), ze(), si(), e.devtools?.devFolder.init(), e.registerPanel({
		id: Yr,
		title: "Developer Tools",
		component: Li
	}), e.registerSettings({
		title: "Developer Tools",
		fields: [],
		component: Oa
	}), e.registerKeybinding({
		id: ka,
		label: "Toggle Developer Tools Panel",
		category: "General",
		defaultCombo: "Ctrl+Alt+I",
		handler: () => e.dock.togglePanel(Yr)
	}), Pa(e), Fa?.stop(), Fa = Xe(e), e.commands.register(Se(Fa)), xr();
}
function La() {
	Be(), ci(), Sr(), Fa?.stop(), Fa = null, O.devtools?.devFolder.teardown();
}
//#endregion
export { Ma as DEV_KEYBINDING_ID, ja as DEV_MODULE_ID, $ as DEV_PANELS, ka as KEYBINDING_ID, Yr as PANEL_ID, Aa as STYLESHEET_ID, Ia as activate, La as deactivate };

//# sourceMappingURL=index.js.map