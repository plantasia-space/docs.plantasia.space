// The Plantasia Space machine, for the docs home page (ORB-633): every entity as a working part of one contraption.
// An Audio (a ball) leaves the Collection (a cabinet), plays an instrument (the bars) under the xPlorer's
// console, while the Orbiter (the craft) circles the Entangled World (the planet), and a Release (the sprout)
// grows where the Audio lands. The orchid is Plantasia Space.
// Two arrangements of the same parts: the orrery (wide screens) and the tower (a narrow column).
// It runs by itself and carries no words. Nothing here is a number from the app: it is a picture of the whole.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { k, G, stage, beamSvg, explorerSvg, polar, trackAt, UP, TAU, CSS as STAGE_CSS } from "plantasia.space-design/anatomy/build";

const HERE = dirname(fileURLToPath(import.meta.url));
// Writes into static/figures/home, per arrangement: a picture for each theme (<name>-dark.svg, <name>-light.svg),
// which the page shows as it is and then puts on its stage, and <name>.json, its data: the design
// library's shared runtime moves it, and the page has its sound (src/components/HomeFigure/sound.js).
const OUT = process.argv.find((a) => a.startsWith("--out="))?.slice(6) ?? join(HERE, "../../../static/figures/home");
const PREVIEW = process.argv.includes("--preview");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7);

// The colours are the platform's, as on root's home page: the design library's stage colours each
// part as its entity (Orbiter, Audio, Entangled World, Release) from the page's `--ps-entity-*` tokens.
// The Collection's cabinet takes `--ps-entity-collection` the same way. A picture shown alone has no
// page tokens: it falls back to the library's own value, read from its tokens.css here.
const TOKENS = readFileSync(createRequire(import.meta.url).resolve("plantasia.space-design/tokens.css"), "utf8");
const COLLECTION = TOKENS.match(/--ps-entity-collection:\s*([^;]+);/)?.[1].trim();
if (!COLLECTION) throw new Error("--ps-entity-collection is missing from the design library's tokens.css");
const CSS = `${STAGE_CSS}.lf-col{--lf:var(--ps-entity-collection,${COLLECTION})}`;
// the Collection's cabinet: its lines in the Collection's colour
const asCollection = (T, make) => { const from = T.items.length, made = make(); for (let i = from; i < T.items.length; i++) T.items[i].svg = `<g class="lf-ink lf-col">${T.items[i].svg}</g>`; return made; };

// The page describes the drawing in its own language (src/components/HomeFigure) and sets that on it.
const LABEL = "The Plantasia Space machine";

// a ball paints over the rails it rides (drawn 6 back) and under whatever stands in front of it
const BALL_BIAS = 6;
const flat = (points) => points.flatMap((p) => p.map((n) => Number(n.toFixed(1))));

// a ball's trigger over the track: a post, an arm, and a flag the ball flicks; a wire runs from its foot to what it sets off
function trigger(T, deg, r, z, name, to) {
  const [px, py] = polar(r + 9, deg), [hx, hy] = polar(r, deg);
  T.put([px, py, 0], T.S(k.cylinder(px, py, 2.2, 0, 1.2, T.P, 14), { tone: "lo" }) + T.S(k.cylinder(px, py, 0.8, 1.2, z + 12, T.P, 8), { tone: "mid", crease: "none" }), 0.1);
  T.put([hx, hy, z + 13], T.tubeStr([[px, py, z + 13], [hx, hy, z + 13]], 0.6, { tone: "mid" }), 7);
  T.put([hx, hy, z + 13], T.S(k.cylinder(hx, hy, 0.5, z + 7.4, 5.6, T.P, 6), { tone: "hi", crease: "none" }) + T.S(G.sphereOf([hx, hy, z + 6.6], 1.5, T.P, { steps: 20 }), { tone: "hi" }), 7.2, { part: name });
  T.part(name, "nod", { pivot: T.at([hx, hy, z + 13]).map((n) => Number(n.toFixed(1))), amp: 38 });
  if (to) T.put([px, py, 0], k.wireSvg(T.at([px, py, 0]), T.at([to[0], to[1], 0]), { tone: "lo", size: 1 }), -900);
}

// ---------- the orrery: everything turns round the World ----------
function orrery() {
  const R = 132, WIDTH = 680, HEIGHT = 500;
  const edge = Array.from({ length: 24 }, (_, i) => polar(R, i * 15, -10));
  const T = stage(WIDTH, HEIGHT, [...edge, [0, 0, 104], polar(110, -14, 66), polar(52, 225, 92)]);
  T.round(R);
  const REST = 7.6; // the moment the still picture shows, in seconds

  // the centre: two gears, and the World floating over them
  T.gear(0, 0, 0, 26, 14, "gearA");
  T.gear(...polar(38.6, 118), 0, 15, 8, "gearB", { turn: -1 });
  const W = [0, 0, 70], WR = 22;
  T.world(W, WR);

  // the Orbiter, flying round the World
  const ORBIT = { r: 52, z: 80, period: 11 };
  const orbitPts = T.orbit(W, ORBIT.r, ORBIT.z).slice(0, -1);
  const tracks = { orbit: { pts: flat(orbitPts), period: ORBIT.period, closed: true } };
  const links = [{ part: "beam", mover: "saucer", off: [0, 0, -1], ball: W, r: WR }];
  const saucerRest = trackAt(tracks.orbit, REST);
  T.saucer(saucerRest, "saucer", beamSvg(T, links[0], saucerRest), { toward: W });

  // the ring track the Audios run on
  const TR = 76, TZ = 14, LAP = 16, BALLS = 4;
  const ring = G.arcPoints(UP([0, 0, TZ]), 0, TR, 0, TAU, 96).slice(0, -1);
  for (const f of [0.959, 1.041]) T.wire(ring.map(([x, y, z]) => [x * f, y * f, z]), { closed: true, max: 16, bias: -6 });
  ring.forEach((p, i) => { if (i % 3 === 0) T.put(p, `<path class="iso-line" data-tone="mid" d="${T.path3([[p[0] * 0.959, p[1] * 0.959, p[2]], [p[0] * 1.041, p[1] * 1.041, p[2]]])}"/>`, -6.5); });
  for (let i = 0; i < 10; i++) T.post(...polar(TR, i * 36 + 2), 0, TZ - 0.6, 0.9, "lo");
  // a lap starts at 180° and runs with the angle falling: past the Collection, the xPlorer, the bars, the sprout, the orchid
  const lap = Array.from({ length: 120 }, (_, i) => polar(TR, 180 - i * 3, TZ + 3.9));
  tracks.ring = { pts: flat(lap), period: LAP, closed: true };
  const movers = [{ name: "saucer", track: "orbit", offset: 0, rest: saucerRest, bias: 6 }];
  for (let i = 0; i < BALLS; i++) {
    const offset = (i * LAP) / BALLS, rest = trackAt(tracks.ring, REST + offset);
    T.ball(rest, "ball" + i, BALL_BIAS);
    movers.push({ name: "ball" + i, track: "ring", offset, rest, bias: BALL_BIAS });
  }

  // round the edge, in the order a ball meets them
  const AT = { cabinet: 186, console: 124, bars: 90, sprout: 40, orchid: -14 };
  const cab = polar(100, AT.cabinet);
  asCollection(T, () => T.cabinet(cab[0], cab[1]));
  const con = polar(108, AT.console);
  T.console(con[0], con[1]);
  // the Explorer stands beside it, looking in
  const who = polar(116, AT.console + 27);
  T.put([who[0], who[1], 0], explorerSvg([who[0], who[1], 0], T.P, { size: 0.8, turn: T.turnTo(who, [0, 0]) }));
  const barAt = polar(106, AT.bars);
  const tops = T.bars(barAt[0] - 16.5, barAt[1], 9, 4, { step: 11 });
  const sp = polar(108, AT.sprout);
  T.sprout(sp[0], sp[1]);
  const or = polar(110, AT.orchid);
  T.orchid(or[0], or[1], 0, { size: 1.05 });

  // what each passing ball sets off
  const when = (deg) => ((((180 - deg) % 360) + 360) % 360) / 360 * LAP;
  trigger(T, AT.console, TR, TZ, "flagA", [con[0] + 4, con[1] - 14]);
  trigger(T, AT.bars, TR, TZ, "flagB", [barAt[0], barAt[1] - 13]);
  trigger(T, AT.sprout, TR, TZ, "flagC", [sp[0] - 5, sp[1] - 5]);
  trigger(T, AT.orchid, TR, TZ, "flagD", [or[0] - 6, or[1] - 3]);
  T.part("beam", "glow", { base: 0.45 });
  const events = [
    { at: when(AT.cabinet), part: "drawer", dur: 1.4, voice: "knock" },
    { at: when(AT.console), part: "flagA", dur: 0.9, voice: "tick" }, { at: when(AT.console) + 0.12, part: "lever", dur: 1, voice: "lever" },
    { at: when(AT.bars), part: "flagB", dur: 0.9, voice: "tick" }, ...tops.map((_, i) => ({ at: when(AT.bars) + 0.12 + i * 0.16, part: "bar" + i, dur: 0.6, voice: "bar", step: i })), { at: when(AT.bars) + 0.2, part: "beam", dur: 1.6 },
    { at: when(AT.sprout), part: "flagC", dur: 0.9, voice: "tick" }, { at: when(AT.sprout) + 0.12, part: "sprout", dur: 1.3, voice: "grow" },
    { at: when(AT.orchid), part: "flagD", dur: 0.9, voice: "tick" }, { at: when(AT.orchid) + 0.12, part: "bloom", dur: 1.3, voice: "bloom" },
  ].map((e) => ({ track: "ring", ...e }));
  const spin = [{ part: "gearA", period: ORBIT.period / 14 }, { part: "gearB", period: ORBIT.period / 14 }];

  const label = LABEL;
  return { name: "orrery", width: WIDTH, height: HEIGHT, T, label, data: { camera: T.camera(), rest: REST, tracks, movers, links, events, spin, turns: T.turns, parts: T.parts } };
}

// ---------- the tower: the same chain, top to bottom, for a narrow column ----------
function tower() {
  const DECK = { x: -80, y: -80, w: 160, d: 160, r: 12 }, WIDTH = 420, HEIGHT = 690;
  const T = stage(WIDTH, HEIGHT, [...k.boxCorners(DECK, -12, 0), [0, -14, 268], [-80, 0, 262]], { pad: 16 });
  T.deck(DECK);
  const LANE = 4, MAST = [0, -14];
  T.put([MAST[0], MAST[1], 262], T.S(G.sphereOf([MAST[0], MAST[1], 263], 3.4, T.P, { steps: 28 }), { tone: "hi" }), 0.2);
  T.put([MAST[0], MAST[1], 0], T.S(k.cylinder(MAST[0], MAST[1], 8, 0, 2, T.P, 24, 0.4), { tone: "mid" }), -0.2);

  // top shelf: the Collection
  const Z1 = 214, Z2 = 154, Z3 = 96;
  // the mast, in lengths between the shelves so each paints over the shelf below it
  [[0, Z3 - 3], [Z3, Z2 - 3], [Z2, Z1 - 3], [Z1, 262]].forEach(([z0, z1]) => T.post(MAST[0], MAST[1], z0, z1, 2.6));
  T.shelf({ x: -80, y: -24, w: 86, d: 46, r: 4 }, Z1);
  const cab = asCollection(T, () => T.cabinet(-50, LANE, Z1));
  const start = [cab.mouth[0] - 9, LANE, cab.mouth[2] + 3.6];
  const c1 = G.fillet([[cab.mouth[0] - 2, LANE, cab.mouth[2] - 4], [cab.mouth[0] + 14, LANE, cab.mouth[2] - 7], [20, LANE, Z2 + 27], [27, LANE, Z2 + 23]], 9);
  T.rails(c1);

  // second shelf: the bars, stepping down
  T.shelf({ x: -6, y: -24, w: 86, d: 46, r: 4 }, Z2);
  const tops = T.bars(32, LANE, Z2 + 18, 4, { step: 11, drop: 4, floor: Z2 });

  // off the bars, round and down to the third shelf: the xPlorer
  const LANE3 = 60;
  const c2 = G.fillet([[74, LANE, Z2 + 2], [88, LANE, Z2 - 2], [88, 34, Z2 - 18], [56, LANE3, Z3 + 22], [26, LANE3, Z3 + 7], [20, LANE3, Z3 + 5]], 10);
  T.rails(c2);
  T.shelf({ x: -22, y: -24, w: 44, d: 100, r: 4 }, Z3);
  T.console(0, 24, Z3);

  // off the shelf's end and down to the sprout
  const pot = [-56, 50];
  const c3 = G.fillet([[-24, LANE3, Z3 - 2], [-38, LANE3 + 4, Z3 - 20], [-50, LANE3, 46], [pot[0], pot[1] + 3, 34]], 9);
  T.rails(c3);
  const soil = T.sprout(pot[0], pot[1]);

  // the ground: the World and its Orbiter, a pair of gears, the orchid
  const W = [40, 40, 48], WR = 18;
  T.gear(W[0], W[1], 0, 15, 9, "gearA");
  T.gear(W[0] - 22.4, W[1], 0, 10, 6, "gearB", { turn: -1 });
  T.world(W, WR);
  const ORBIT = { r: 34, z: 56, period: 9 };
  const orbitPts = T.orbit(W, ORBIT.r, ORBIT.z).slice(0, -1);
  const tracks = { orbit: { pts: flat(orbitPts), period: ORBIT.period, closed: true } };
  const links = [{ part: "beam", mover: "saucer", off: [0, 0, -1], ball: W, r: WR }];
  const REST = 2.9;
  const saucerRest = trackAt(tracks.orbit, REST);
  T.saucer(saucerRest, "saucer", beamSvg(T, links[0], saucerRest), { toward: W });
  T.orchid(58, -56, 0, { size: 1 });

  // ---- the ball's way down, as [seconds, point] steps; sampled 30 times a second
  const lift = (points, dz = 3.5) => points.map(([x, y, z]) => [x, y, z + dz]);
  const along = (points, t0, t1, ease = 1) => ({ t0, t1, at: (u) => G.pointAlong(points, G.pathLength(points) * u ** ease) });
  const hop = (a, b, t0, t1, rise = 7) => ({ t0, t1, at: (u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u + rise * 4 * u * (1 - u)] });
  const HOP = 0.4, LAP = 9.6, BALLS = 3;
  const landed = tops.map(([x, y, z]) => [x, y, z + 3.6]);
  const r1 = lift(c1), r2 = lift(c2), r3 = lift(c3), lane = [[18, LANE3, Z3 + 3.6], [-22, LANE3, Z3 + 3.6]];
  const legs = [];
  let t = 0.5;
  legs.push({ t0: 0, t1: t, at: () => start });
  legs.push(hop(start, r1[0], t, (t += 0.5), 1));
  legs.push(along(r1, t, (t += 1.3), 1.7));
  legs.push(hop(r1[r1.length - 1], landed[0], t, (t += 0.25), 1.5));
  const hits = [t];
  for (let i = 1; i < landed.length; i++) { legs.push(hop(landed[i - 1], landed[i], t, (t += HOP))); hits.push(t); }
  legs.push(hop(landed[landed.length - 1], r2[0], t, (t += HOP), 5));
  legs.push(along(r2, t, (t += 2), 1.25));
  const onLane = t;
  legs.push(hop(r2[r2.length - 1], lane[0], t, (t += 0.15), 0.6));
  legs.push(along(lane, t, (t += 1.1)));
  legs.push(hop(lane[1], r3[0], t, (t += 0.2), 0.8));
  legs.push(along(r3, t, (t += 1.3), 1.5));
  const planted = t + 0.35;
  legs.push(hop(r3[r3.length - 1], [soil[0], soil[1], soil[2] + 1], t, (t += 0.35), 1));
  legs.push({ t0: t, t1: LAP, at: () => [soil[0], soil[1], soil[2] + 1] });
  const where = (s) => { const leg = legs.find((l) => s < l.t1) ?? legs[legs.length - 1]; return leg.at(Math.min(1, Math.max(0, (s - leg.t0) / (leg.t1 - leg.t0 || 1)))); };
  const N = Math.round(LAP * 30);
  tracks.run = { pts: flat(Array.from({ length: N + 1 }, (_, i) => where((i / N) * LAP))), period: LAP, closed: false, fade: [0.45, planted, planted + 0.25] };
  const movers = [{ name: "saucer", track: "orbit", offset: 0, rest: saucerRest, bias: 6 }];
  for (let i = 0; i < BALLS; i++) {
    const offset = (i * LAP) / BALLS, rest = trackAt(tracks.run, REST + offset);
    T.ball(rest, "ball" + i, BALL_BIAS);
    movers.push({ name: "ball" + i, track: "run", offset, rest, bias: BALL_BIAS });
  }
  T.part("beam", "glow", { base: 0.45 });
  const events = [
    { at: 0.3, part: "drawer", dur: 1.3, voice: "knock" },
    ...hits.map((at, i) => ({ at, part: "bar" + i, dur: 0.6, voice: "bar", step: i })), { at: hits[0], part: "beam", dur: 2 },
    { at: onLane + 0.25, part: "lever", dur: 1, voice: "lever" },
    { at: planted, part: "sprout", dur: 1.4, voice: "grow" }, { at: planted + 0.5, part: "bloom", dur: 1.4, voice: "bloom" },
  ].map((e) => ({ track: "run", ...e }));
  const spin = [{ part: "gearA", period: ORBIT.period / 9 }, { part: "gearB", period: ORBIT.period / 9 }];

  const label = LABEL;
  return { name: "tower", width: WIDTH, height: HEIGHT, T, label, data: { camera: T.camera(), rest: REST, tracks, movers, links, events, spin, turns: T.turns, parts: T.parts } };
}

mkdirSync(OUT, { recursive: true });
for (const make of [orrery, tower]) {
  if (ONLY && make.name !== ONLY) continue;
  const { name, T, label, data, width, height } = make();
  // The picture and its data are two files that must come from one build: both carry its id, and the runtime checks.
  const build = createHash("sha256").update(T.svg(label, { style: CSS }) + JSON.stringify(data)).digest("hex").slice(0, 10);
  const picture = (theme) => T.svg(label, { style: CSS, standalone: theme }).replace("<svg ", `<svg data-build="${build}" `);
  for (const theme of ["dark", "light"]) writeFileSync(join(OUT, `${name}-${theme}.svg`), picture(theme));
  writeFileSync(join(OUT, `${name}.json`), JSON.stringify({ build, width, height, ...data }));
  const stage = picture("dark");
  if (process.argv.includes("--sizes")) console.log([...T.items].sort((a, b) => b.svg.length - a.svg.length).slice(0, 10).map((i) => `${(i.svg.length / 1024).toFixed(1)}K ${i.part ?? i.mover ?? i.svg.slice(0, 40)}`).join("\n"), "\ntubes", (T.items.filter((i) => i.svg.includes('class="tb')).reduce((n, i) => n + i.svg.length, 0) / 1024).toFixed(0), "K");
  console.log("wrote", name, `${(stage.length / 1024).toFixed(0)} KB drawing, ${(JSON.stringify(data).length / 1024).toFixed(0)} KB data, ${T.items.length} items`);
  // a still page per theme, for the capture and line checks
  if (PREVIEW) for (const theme of ["dark", "light"]) writeFileSync(join(HERE, `preview-${name}-${theme}.html`), k.pageHtml({ title: label, theme, width, body: `<div id="fig" class="iso-stage">${picture(theme)}</div>` }));
}
