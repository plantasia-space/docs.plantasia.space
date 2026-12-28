// The Orbiter, as the design library draws it (src/anatomy/orbiter.ts): a thick round base with three
// rails, a see-through bubble with the Explorer inside, and its modules round the front, each with the icon
// of its kind.
// The three rails are the axes, X outermost. A light rides each: an axis is a rotation from -180° to 180°
// that rests at 0° (orbiters/src/ui/react/regions/XYZControls.tsx), so a full turn of the axis is one lap,
// and 0° is the point nearest the reader. As on the app's knob, the rail is lit from the far point, -180°,
// round to the light.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { k, G, ORBITER_RAILS, orbiterSvg } from "plantasia.space-design/anatomy/build";
import { KNOB_SOURCE } from "../shared/knob.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
// Writes one ES module, <slot>/static/figures/orbiters/saucer.js, which the docs' <IsoFigure> loads:
// it exports the drawing (`svg`) and `mount(root, say)`. No card, no text, no background: the page explains.
const OUT = process.argv.find((a) => a.startsWith("--out="))?.slice(6) ?? HERE;
const PREVIEW = process.argv.includes("--preview");

const WIDTH = 640, HEIGHT = 400, R = 16;
// one module of each kind, in the order the sound goes through them, and a free place at the end
const MODULES = [{ kind: "notes" }, { kind: "noteEffect" }, { kind: "audio" }, { kind: "effect" }, null];

const rim = Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return [R * Math.cos(a), R * Math.sin(a), 0]; });
const P = k.fitProjection([...rim, [0, 0, 19], [0, 0, -6]], WIDTH, HEIGHT, { pad: 24, azimuth: 45 });

// where a rail is on the page: its middle, and one radius toward the reader and to the reader's right
const [fx, fy] = k.towardViewer(P), at = (p) => k.iso(p, P);
const railOf = ({ r, z }) => {
  const c = at([0, 0, z]), toward = at([fx * r, fy * r, z]), right = at([fy * r, -fx * r, z]);
  return { c, a: [toward[0] - c[0], toward[1] - c[1]], b: [right[0] - c[0], right[1] - c[1]] };
};
const consts = `const RAILS = ${JSON.stringify(ORBITER_RAILS.map(railOf), (_, v) => (typeof v === "number" ? Number(v.toFixed(2)) : v))};`;

const svg = k.figureSvg({
  width: WIDTH, height: HEIGHT,
  label: "An Orbiter: a thick round base with an Explorer inside a see-through bubble on it. Three rails run round the base, for the axes X, Y and Z from the outside in, and a light rides each. Round the front of the base stand its modules, each with the icon of its kind: notes, a note effect, an audio and a sound effect, and a free place with a plus.",
  body: [orbiterSvg([0, 0, 0], P, { modules: MODULES, turn: -20, axes: [0, 0, 0] })],
});

const live = `
${consts}
${KNOB_SOURCE}
export function mount(root, say = () => {}) {
const stage = root.querySelector(".iso-stage");
const svg = stage.querySelector("svg");
const lit = svg.querySelector(".ob-run"), lights = svg.querySelectorAll(".ob-light");
// a point of a rail, \`t\` round from the reader's side to their right
const onRail = ({ c, a, b }, t) => [c[0] + a[0] * Math.cos(t) + b[0] * Math.sin(t), c[1] + a[1] * Math.cos(t) + b[1] * Math.sin(t)];
let said = "";
const still = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v) => Math.min(180, Math.max(-180, v));
// The tour turns one axis at a time.
const TOUR = [[0, 0, 0], [120, 0, 0], [-90, 0, 0], [-90, 100, 0], [-90, -60, 0], [-90, -60, 150], [-90, -60, -120], [0, 0, 0]];
const now = [0, 0, 0], goal = [0, 0, 0];
let frame = 0, last = 0, clock = 0, touring = !still.matches, visible = false, idle = 0;
function draw() {
  lit.setAttribute("d", RAILS.map((rail, index) => {
    const to = (now[index] * Math.PI) / 180, points = [];
    for (let t = -Math.PI; t < to; t += 0.06) points.push(onRail(rail, t));
    points.push(onRail(rail, to));
    const [x, y] = points[points.length - 1];
    lights[index].setAttribute("cx", x.toFixed(1));
    lights[index].setAttribute("cy", y.toFixed(1));
    return knobPath(points);
  }).join(""));
  const text = axesReadout(now);
  if (said !== text) { said = text; say(text); }
  if (!touring && stage.getAttribute("aria-valuetext") !== text) { stage.setAttribute("aria-valuenow", String(Math.round(now[0]))); stage.setAttribute("aria-valuetext", text); }
}
function tick(time) {
  const dt = last ? Math.min((time - last) / 1000, 1 / 30) : 1 / 60;
  last = time;
  if (touring) { clock += dt; const at = TOUR[Math.floor(clock / 2.6) % TOUR.length]; goal[0] = at[0]; goal[1] = at[1]; goal[2] = at[2]; }
  const ease = still.matches ? 1 : 1 - Math.exp(-dt / 0.4);
  let moving = false;
  for (let i = 0; i < 3; i++) { now[i] += (goal[i] - now[i]) * ease; if (Math.abs(goal[i] - now[i]) < 0.2) now[i] = goal[i]; else moving = true; }
  draw();
  frame = visible && (touring || moving) ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
// The reader's setting stays for as long as they are on the figure (pointer over it, or keyboard focus):
// the tour only comes back a while after they have left.
let over = false;
const rest = () => { clearTimeout(idle); if (over || document.activeElement === stage) return; idle = setTimeout(() => { touring = !still.matches; clock = 0; run(); }, 4200); };
const steer = (x, y, z) => { touring = false; goal[0] = clamp(x); goal[1] = clamp(y); goal[2] = clamp(z); rest(); run(); };
stage.addEventListener("pointerenter", () => { over = true; clearTimeout(idle); });
stage.addEventListener("pointerleave", () => { over = false; rest(); });
stage.addEventListener("pointercancel", () => { over = false; rest(); });
stage.addEventListener("blur", rest);
const seen = new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" });
seen.observe(stage);
// Across the figure turns X, up and down turns Y, and Z goes back to 0°: the keys turn it.
stage.addEventListener("pointermove", (event) => {
  const box = svg.getBoundingClientRect();
  if (!box.width || !box.height) return;
  steer(((event.clientX - box.left) / box.width - 0.5) * 400, ((event.clientY - box.top) / box.height - 0.5) * -400, 0);
});
stage.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "Home") { event.preventDefault(); steer(0, 0, 0); return; }
  const by = (event.shiftKey ? { ArrowRight: [0, 0, 15], ArrowLeft: [0, 0, -15] } : { ArrowRight: [15, 0, 0], ArrowLeft: [-15, 0, 0], ArrowUp: [0, 15, 0], ArrowDown: [0, -15, 0] })[event.key];
  if (!by) return;
  event.preventDefault();
  steer(Math.round(goal[0] + by[0]), Math.round(goal[1] + by[1]), Math.round(goal[2] + by[2]));
});
draw();
return () => { seen.disconnect(); cancelAnimationFrame(frame); clearTimeout(idle); visible = false; };
}
`;

const stageHtml = `<div class="iso-stage" tabindex="0" role="slider" aria-label="The Orbiter: left and right arrows turn X, up and down arrows turn Y, Shift with left and right turns Z, Home brings the three back to 0°" aria-valuemin="-180" aria-valuemax="180" aria-valuenow="0">${svg}</div>`;

writeFileSync(join(OUT, "saucer.js"), `// Built by figures/src/orbiter-saucer/build.mjs. Do not edit by hand.\nexport const svg = ${JSON.stringify(stageHtml)};\n${live}`);
console.log("wrote", join(OUT, "saucer.js"));

// --preview also writes a bare page per theme next to this script, for the capture and line checks.
if (PREVIEW) {
  for (const theme of ["dark", "light"]) {
    const page = k.pageHtml({ title: "The Orbiter", theme, body: `<div id="fig" style="max-width:640px;margin:40px auto">${stageHtml}</div>`, script: `${live.replace("export function mount", "function mount")}\nmount(document.getElementById("fig"));` });
    writeFileSync(join(HERE, `preview-${theme}.html`), page);
  }
  console.log("wrote previews");
}
