#!/usr/bin/env node
/*
 * Date: 28DEC2026
 * Author: Jung Minkyu
 * Purpose: SKALA 보관함 README에 쓰는 그림(잠자는 강아지 배너, 버튼, 따릉이 재배치 흐름, 교육 기간 활동 달력)을 그린다.
 */
// Draws every SVG under assets/. This page is an archive, so nothing runs on a schedule
// and no number is ever fetched again. To change something, edit the "content" block,
// run this once and commit the result:
//
//   node scripts/build-archive.mjs
//
// No dependencies. Everything it reads sits next to it:
//   lettering.json  outlines of Host Grotesk (SIL Open Font License 1.1), so large type
//                   looks the same on every machine
//   term.json       GitHub contributions per day during the program, private ones included
//   dog-sleep.png   the sleeping dog from PawMill
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSETS = join(HERE, "..", "assets");
const json = (name) => JSON.parse(readFileSync(join(HERE, name), "utf8"));
const FACES = json("lettering.json");
const TERM = json("term.json");
const DOG = `data:image/png;base64,${readFileSync(join(HERE, "dog-sleep.png")).toString("base64")}`;
const SYSTEM = `-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`;

// The page background shows through, so these match GitHub's own dark and light themes
// and the main account's profile.
const THEMES = {
  dark: {
    ink: "#E6EDF3", soft: "#9DA7B3", line: "#C9D1D9", tick: "#6E7681", accent: "#3FB9A8", page: "#0D1117",
    scale: ["#1C2128", "#12433E", "#1B6C64", "#2A9689", "#5CD3C3"],
    main: { fill: "#0F766E", line: "#0F766E", ink: "#FFFFFF" },
    demo: { fill: "#112625", line: "#2A6F67", ink: "#3FB9A8" },
    quiet: { fill: "#161B22", line: "#30363D", ink: "#C9D1D9" },
  },
  light: {
    ink: "#1F2328", soft: "#57606A", line: "#1F2328", tick: "#8C959F", accent: "#0F766E", page: "#FFFFFF",
    scale: ["#EAEEF2", "#B9DFDA", "#74BDB3", "#2F9287", "#0F5F58"],
    main: { fill: "#0F766E", line: "#0F766E", ink: "#FFFFFF" },
    demo: { fill: "#E6F5F3", line: "#7BC2B8", ink: "#0F766E" },
    quiet: { fill: "#F6F8FA", line: "#D0D7DE", ink: "#24292F" },
  },
};

// ---------------------------------------------------------------- content

const content = {
  header: {
    label: "SKALA Archive: a dog sleeps on a treadmill that has stopped",
    title: "SKALA Archive",
    account: "minkyu-k530",
    what: "SK AI Leader Academy, 4th cohort.",
    whatNarrow: ["SK AI Leader Academy,", "4th cohort."],
    motto: "Please let the dog sleep.",
    numbers: [
      { value: "862 hours", notes: ["Training over 107 days", "Jul 14 to Dec 18, 2026"] },
      { value: "3,717", notes: ["GitHub contributions", "Private repos included"] },
      { value: "Key Player", accent: true, notes: ["Peer-voted award", "Class 2, Dec 2026"] },
    ],
  },
  buttons: [
    { id: "main", look: "main", size: "main", text: "Main account →" },
    { id: "portfolio", look: "quiet", size: "main", text: "Portfolio →" },
    { id: "demo", look: "demo", size: "link", text: "Live demo", play: true },
    { id: "code", look: "quiet", size: "link", text: "Code →" },
    { id: "frontend", look: "quiet", size: "link", text: "Frontend repo →" },
  ],
  reroute: {
    label: "How a plan moves: the agent drafts truck routes, a manager approves, drivers report from the field, the agent replans what is left and sends big changes back for approval",
    stops: [
      { title: ["The agent drafts", "truck routes"], note: ["from live stock and", "a demand forecast"] },
      { title: ["A manager", "approves the plan"], note: ["or takes some stops", "out first"] },
      { title: ["Drivers report", "from the field"], note: ["blocked stop,", "roadwork,", "stock mismatch"] },
      { title: ["The agent replans", "what is left"], note: ["big changes go back", "for approval"] },
    ],
  },
  term: {
    label: "3,717 GitHub contributions from July 14 to December 18, 2026, one square per day. Course labs run from July to October, the AI capstone in October, the final project in November and December.",
    spans: [
      { name: "Course labs", from: "2026-07-14", to: "2026-10-27", lane: 0 },
      { name: "Final project", from: "2026-11-01", to: "2026-12-18", lane: 0 },
      { name: "AI capstone", from: "2026-10-01", to: "2026-10-31", lane: 1 },
    ],
  },
};

// ---------------------------------------------------------------- layouts

// `w` is the width the README column really has, so sizes below are close to real pixels.
const HEADER = {
  "": {
    w: 846, h: 258, ground: 142, dog: 1, dogRight: 22, title: [53, 46], account: 17,
    line: { size: 20.5, y: [95] }, numbers: { size: 32, at: [[0, 190], [282, 190], [564, 190]], note: 15, below: 26, step: 21 },
  },
  "-tablet": {
    w: 600, h: 234, ground: 122, dog: 0.84, dogRight: 16, title: [46, 40], account: 15.5,
    line: { size: 17, y: [80] }, numbers: { size: 27, at: [[0, 165], [206, 165], [412, 165]], note: 14.5, below: 24, step: 20 },
  },
  "-mobile": {
    w: 330, h: 338, ground: 152, dog: 0.75, dogRight: 14, title: [38, 38], account: 0,
    line: { size: 17.5, y: [77, 101, 131], narrow: true }, numbers: { size: 25, at: [[0, 200], [0, 252], [0, 304]], note: 14, beside: 152, step: 19 },
  },
};
const TERMS = {
  "": { w: 846, tile: 14, gap: 4, text: 14.5, top: 24, lane: 40, keyRow: 1 },
  "-tablet": { w: 600, tile: 13, gap: 3.5, text: 14, top: 23, lane: 39, keyRow: 1 },
  "-mobile": { w: 330, tile: 11.5, gap: 2.8, text: 13.5, top: 22, lane: 38, keyRow: 2 },
};
// GitHub drops the width conditions for people who pin the dark theme, so on their
// phones the wide file shows up at a third of its size. Below 420 px it swaps itself
// for one of these: same canvas, larger type, fewer words.
const PINNED = {
  header: {
    w: 846, h: 258, ground: 248, dog: 1.1, dogRight: 24, title: [80, 92], account: 0,
    line: { size: 44, y: [142, 198], narrow: false, stack: true }, numbers: null,
  },
  term: { w: 846, tile: 18, gap: 4, text: 37, top: 46, lane: 0, keyRow: 0 },
};
const BUTTONS = {
  main: { h: 44, side: 18, text: 16, line: 2 },
  link: { h: 34, side: 14, text: 13.5, line: 1, icon: 12, gap: 7 },
};

// ---------------------------------------------------------------- helpers

const n = (v) => String(Number(v.toFixed(2)));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const note = (s, x, y, size, fill, extra = "") => `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}"${extra}>${esc(s)}</text>`;

// Moves an absolute path sideways. Font outlines only use M, L, H, V, Q, C and Z.
function shift(path, dx) {
  return path.replace(/([MLHVQCZ])([^MLHVQCZ]*)/g, (_, cmd, args) => {
    const nums = args.match(/-?[\d.]+/g) ?? [];
    return cmd + nums.map((v, i) => (cmd === "H" || (cmd !== "V" && i % 2 === 0) ? n(Number(v) + dx) : v)).join(" ");
  });
}

// Sets one line of large type. Returns the markup and the width it takes up.
function type(face, s, x, y, size, fill, tracking = 0) {
  const { glyphs, kern } = FACES[face];
  let pen = 0, d = "", prev = "";
  for (const ch of s) {
    if (!glyphs[ch]) throw new Error(`no outline for "${ch}" in ${face}`);
    if (prev) pen += (kern[prev + ch] ?? 0) + tracking;
    d += shift(glyphs[ch][1], pen);
    pen += glyphs[ch][0];
    prev = ch;
  }
  const k = size / 1000;
  return { width: pen * k, svg: `<path transform="translate(${n(x)} ${n(y)}) scale(${Number(k.toFixed(4))})" fill="${fill}" d="${d}"/>` };
}

function svg(w, h, label, css, body, natural = w) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(natural)}" height="${n((h * natural) / w)}" role="img" aria-label="${esc(label)}">
<style>text { font-family: ${SYSTEM}; }${css}</style>
${body.join("\n")}
</svg>
`;
}

// The wide dark file also carries the version for pinned dark phones.
const SWAP = "\n.pinned { display: none; }\n@media (max-width: 420px) { .main { display: none; } .pinned { display: inline; } }\n";
const withPinned = (main, pinned) => ['<g class="main">', ...main, "</g>", '<g class="pinned">', ...pinned, "</g>"];

// ---------------------------------------------------------------- header

// The treadmill has stopped. Only the breath and the z's move, in steps so they cost little.
const ASLEEP = `
.breath { transform-box: fill-box; transform-origin: bottom; animation: breath 3.6s steps(3) infinite; }
.snore { animation: snore 3.6s steps(10) infinite; }
@keyframes breath { 50% { transform: scaleY(1.035); } }
@keyframes snore { 0% { transform: translate(-3px, 5px); opacity: 0; } 30% { opacity: .9; } 100% { transform: translate(5px, -9px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .breath, .snore { animation: none; } }
`;

function header(t, L) {
  const c = content.header;
  const out = [];
  const [ty, size] = L.title;
  const title = type("display", c.title, -size * 0.03, ty, size, t.ink, -20);
  out.push(title.svg);
  if (L.account) out.push(note(c.account, title.width + size * 0.26, ty, L.account, t.soft));

  const { size: s, y, narrow, stack } = L.line;
  if (narrow || stack) {
    const lines = [...(narrow ? c.whatNarrow : [c.what]).map((x) => [x, t.ink]), [c.motto, t.soft]];
    lines.forEach(([x, fill], i) => out.push(type("text", x, 0, y[i], s, fill, -6).svg));
  } else {
    const what = type("text", c.what, 0, y[0], s, t.ink, -6);
    out.push(what.svg, type("text", c.motto, what.width + s * 0.3, y[0], s, t.soft, -6).svg);
  }

  // The sprite is 128 px square. Its paws touch the ground at 120.
  const k = L.dog;
  const dx = L.w - L.dogRight - 116 * k;
  out.push(`<image class="breath" href="${DOG}" x="${n(dx)}" y="${n(L.ground - 120 * k)}" width="${n(128 * k)}" height="${n(128 * k)}" style="image-rendering: pixelated"/>`);
  [[105, 52, 11], [114, 40, 14], [124, 26, 17]].forEach(([x, z, zs], i) =>
    out.push(`<g class="snore" style="animation-delay:${n(i * 0.6)}s">${type("text", "z", dx + x * k, L.ground - (120 - z) * k, zs * Math.max(k, 0.8), t.soft).svg}</g>`));
  out.push(`<path d="M0 ${L.ground + 1}H${L.w}" stroke="${t.line}" stroke-width="2"/>`);
  out.push(`<path d="M0 ${L.ground + 6}H${L.w}" stroke="${t.tick}" stroke-width="4" stroke-dasharray="1 27"/>`);

  const N = L.numbers;
  if (N) c.numbers.forEach((item, i) => {
    const [nx, ny] = N.at[i];
    out.push(type("display", item.value, nx, ny, N.size, item.accent ? t.accent : t.ink, -10).svg);
    item.notes.forEach((x, j) => out.push(N.beside
      ? note(x, N.beside, ny - 13 + j * N.step, N.note, t.soft)
      : note(x, nx, ny + N.below + j * N.step, N.note, t.soft)));
  });
  return out;
}

// ---------------------------------------------------------------- buttons

function button(t, { text, look, size, play }) {
  const S = BUTTONS[size];
  const c = t[look];
  const mid = S.h / 2;
  let x = S.side;
  const out = [];
  if (play) {
    const y = mid - S.icon / 2;
    out.push(`<path d="M${n(x + S.icon * 0.2)} ${n(y + S.icon * 0.1)}v${n(S.icon * 0.8)}l${n(S.icon * 0.68)} ${n(-S.icon * 0.4)}Z" fill="${c.ink}" stroke="${c.ink}" stroke-width="1.5" stroke-linejoin="round"/>`);
    x += S.icon + S.gap;
  }
  const words = type("text", text, x, mid + S.text * 0.355, S.text, c.ink);
  const w = Math.ceil(x + words.width + S.side);
  const frame = `<rect x="${S.line / 2}" y="${S.line / 2}" width="${w - S.line}" height="${S.h - S.line}" rx="${(S.h - S.line) / 2}" fill="${c.fill}" stroke="${c.line}" stroke-width="${S.line}"/>`;
  return svg(w, S.h, text.replace(" →", ""), "", [frame, ...out, words.svg]);
}

// ---------------------------------------------------------------- how a plan moves

// Drawn like a truck route: four stops on one line, and a loop back to the approval.
const stop = (t, x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${t.page}" stroke="${t.accent}" stroke-width="4"/>`;
const arrow = (t, d, tip) => `<path d="${d}" fill="none" stroke="${t.soft}" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 6"/><path d="${tip}" fill="none" stroke="${t.soft}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

function routeDown(t) {
  const x = 38, top = 18, step = 62;
  const y = (i) => top + i * step;
  const out = [`<path d="M${x} ${y(0)}V${y(3)}" stroke="${t.accent}" stroke-width="4"/>`];
  out.push(arrow(t, `M${x - 13} ${y(3)}H20Q8 ${y(3)} 8 ${y(3) - 12}V${y(1) + 12}Q8 ${y(1)} 20 ${y(1)}H${x - 14}`, `M${x - 18} ${y(1) - 5}l5 5l-5 5`));
  content.reroute.stops.forEach((s, i) => {
    out.push(stop(t, x, y(i)), type("text", s.title.join(" "), 62, y(i) + 2, 16, t.ink, -4).svg, note(s.note.join(" "), 62, y(i) + 21, 13.5, t.soft));
  });
  return [360, y(3) + 42, out];
}

function routeAcross(t) {
  const y = 44, step = 152;
  const x = (i) => 9 + i * step;
  const out = [`<path d="M${x(0)} ${y}H${x(3)}" stroke="${t.accent}" stroke-width="4"/>`];
  out.push(arrow(t, `M${x(3)} ${y - 13}V22Q${x(3)} 10 ${x(3) - 12} 10H${x(1) + 12}Q${x(1)} 10 ${x(1)} 22V${y - 14}`, `M${x(1) - 5} ${y - 18}l5 5l5 -5`));
  content.reroute.stops.forEach((s, i) => {
    out.push(stop(t, x(i), y));
    s.title.forEach((line, j) => out.push(type("text", line, x(i) - 8, y + 32 + j * 19, 15, t.ink, -4).svg));
    s.note.forEach((line, j) => out.push(note(line, x(i) - 8, y + 75 + j * 18, 13.5, t.soft)));
  });
  return [600, y + 126, out];
}

// ---------------------------------------------------------------- the term, day by day

const DAY = 86400000;
const START = Date.parse(TERM.first);
const LEAD = new Date(START).getUTCDay();
const column = (date) => Math.floor((LEAD + (Date.parse(date) - START) / DAY) / 7);
const WEEKS = Math.floor((LEAD + TERM.counts.length - 1) / 7) + 1;
// Four levels of green split the active days into equal groups, like GitHub's own calendar.
const active = TERM.counts.filter(Boolean).sort((a, b) => a - b);
const CUTS = [0.25, 0.5, 0.75].map((q) => active[Math.floor(active.length * q)]);
const level = (v) => (v ? 1 + CUTS.filter((c) => v > c).length : 0);

function months() {
  const out = [["Jul", 0]];
  for (let m = 7; m < 12; m++) {
    const first = new Date(Date.UTC(2026, m, 1));
    // A month that starts on a Friday or Saturday is named from its first full week.
    out.push([first.toLocaleString("en-US", { month: "short", timeZone: "UTC" }), column(first.toISOString().slice(0, 10)) + (first.getUTCDay() > 4 ? 1 : 0)]);
  }
  return out;
}

function term(t, L) {
  const pitch = (L.w + L.gap) / WEEKS;
  const row = L.tile + L.gap;
  const out = months().map(([name, col]) => note(name, col * pitch, L.top - 10, L.text, t.soft));
  TERM.counts.forEach((v, i) => {
    const at = LEAD + i;
    out.push(`<rect x="${n(Math.floor(at / 7) * pitch)}" y="${n(L.top + (at % 7) * row)}" width="${n(pitch - L.gap)}" height="${L.tile}" rx="2.5" fill="${t.scale[level(v)]}"/>`);
  });
  let y = L.top + 7 * row - L.gap;
  if (!L.lane) return [L.w, y, out];
  content.term.spans.forEach((s) => {
    const x0 = column(s.from) * pitch, x1 = (column(s.to) + 1) * pitch - L.gap, sy = y + 14 + s.lane * L.lane;
    out.push(`<path d="M${n(x0 + 1)} ${n(sy - 5)}v5H${n(x1 - 1)}v-5" fill="none" stroke="${t.tick}" stroke-width="1.5"/>`);
    out.push(note(s.name, x0, sy + 18, L.text, t.soft));
  });
  y += 14 + 18 + L.keyRow * L.lane - (L.keyRow === 2 ? 12 : 0);
  const key = L.tile, kx = L.w - 38 - 5 * (key + 3);
  out.push(note("Less", kx - 7, y, L.text, t.soft, ' text-anchor="end"'), note("More", L.w, y, L.text, t.soft, ' text-anchor="end"'));
  t.scale.forEach((fill, i) => out.push(`<rect x="${n(kx + i * (key + 3))}" y="${n(y - key + 1)}" width="${key}" height="${key}" rx="2.5" fill="${fill}"/>`));
  return [L.w, y + 6, out];
}

// ---------------------------------------------------------------- write

const total = TERM.counts.reduce((a, b) => a + b, 0);
if (total !== 3717) throw new Error(`term.json adds up to ${total}, the text says 3,717`);

for (const [theme, t] of Object.entries(THEMES)) {
  const files = {};
  const pin = theme === "dark";
  for (const [size, L] of Object.entries(HEADER)) {
    const body = header(t, L);
    files[`header${size}`] = pin && !size
      ? svg(L.w, L.h, content.header.label, ASLEEP + SWAP, withPinned(body, header(t, PINNED.header)))
      : svg(L.w, L.h, content.header.label, ASLEEP, body);
  }
  for (const [size, L] of Object.entries(TERMS)) {
    const [w, h, body] = term(t, L);
    files[`term${size}`] = pin && !size
      ? svg(w, h, content.term.label, SWAP, withPinned(body, term(t, PINNED.term)[2]))
      : svg(w, h, content.term.label, "", body);
  }
  // On a desktop the route sits beside the text at 360 px. Elsewhere it fills the column.
  for (const [size, draw, natural] of [["", routeDown, 360], ["-tablet", routeAcross, 846], ["-mobile", routeDown, 846]]) {
    const [w, h, body] = draw(t);
    files[`reroute${size}`] = svg(w, h, content.reroute.label, "", body, natural);
  }
  for (const b of content.buttons) files[`button-${b.id}`] = button(t, b);
  for (const [name, body] of Object.entries(files)) writeFileSync(join(ASSETS, `${name}-${theme}.svg`), body);
  console.log(theme, Object.entries(files).map(([name, body]) => `${name} ${(body.length / 1024).toFixed(1)}`).join(", "), "KB");
}
