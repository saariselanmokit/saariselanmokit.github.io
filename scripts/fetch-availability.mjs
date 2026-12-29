// Hakee Nettimökin iCal-kalenterit ja kirjoittaa availability.json.
// Linkit tulevat GitHubin salaisuuksista (ei koodiin). Ei riippuvuuksia.
import fs from "node:fs";

const CABINS = {
  usva: process.env.ICAL_USVA,
  pyry: process.env.ICAL_PYRY,
  halla: process.env.ICAL_HALLA,
  taiga: process.env.ICAL_TAIGA,
};
const OUT = "availability.json";

let old = { cabins: {} };
try { old = JSON.parse(fs.readFileSync(OUT, "utf8")); } catch {}

const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
function parseDate(v) {
  const m = /(\d{4})(\d{2})(\d{2})/.exec(v || "");
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
}
// Palauttaa varatut jaksot [alku, loppu) ISO-päivinä, yhdistettynä.
export function parseIcs(text) {
  if (!/BEGIN:VCALENDAR/.test(text)) throw new Error("ei ole iCal-tiedosto");
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  const ranges = [];
  for (const block of unfolded.split("BEGIN:VEVENT").slice(1)) {
    const body = block.split("END:VEVENT")[0];
    if (/^STATUS:CANCELLED/m.test(body)) continue;
    const s = /^DTSTART[^:\n]*:(.+)$/m.exec(body);
    const e = /^DTEND[^:\n]*:(.+)$/m.exec(body);
    const a = parseDate(s && s[1]);
    if (!a) continue;
    let b = parseDate(e && e[1]);
    if (!b || b <= a) b = new Date(a.getTime() + 864e5);
    ranges.push([a, b]);
  }
  ranges.sort((x, y) => x[0] - y[0]);
  const merged = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) { if (r[1] > last[1]) last[1] = r[1]; }
    else merged.push([r[0], r[1]]);
  }
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  return merged.filter((r) => r[1] > today).map((r) => [iso(r[0]), iso(r[1])]);
}

async function load(src) {
  if (/^https?:/.test(src)) {
    const res = await fetch(src, { headers: { "User-Agent": "saariselanmokit-site" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.text();
  }
  return fs.readFileSync(src, "utf8"); // testaus: paikallinen tiedosto
}

if (process.argv[1] && process.argv[1].endsWith("fetch-availability.mjs")) {
  const out = { updated: new Date().toISOString(), cabins: {} };
  let ok = 0;
  for (const [id, src] of Object.entries(CABINS)) {
    try {
      if (!src) throw new Error("linkkiä ei asetettu");
      out.cabins[id] = parseIcs(await load(src));
      ok++;
      console.log(id, "OK", out.cabins[id].length, "jaksoa");
    } catch (err) {
      console.error(id, "VIRHE:", err.message, "– säilytetään vanha tieto");
      if (old.cabins && old.cabins[id]) out.cabins[id] = old.cabins[id];
    }
  }
  if (!ok) { console.error("Yksikään kalenteri ei latautunut, ei kirjoiteta."); process.exit(1); }
  // Päivitysaika vain jos sisältö muuttui, ettei joka ajo tee turhaa commitia
  // Kirjoitetaan jos sisältö muuttui TAI vanha tiedosto on yli vuorokauden vanha
  // (päivittäinen commit pitää ajastuksen käynnissä ja "päivitetty"-päivän tuoreena).
  const same = JSON.stringify(old.cabins) === JSON.stringify(out.cabins);
  const fresh = old.updated && Date.now() - new Date(old.updated).getTime() < 20 * 36e5;
  if (same && fresh) { console.log("Ei muutoksia."); process.exit(0); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
  console.log("Kirjoitettu", OUT);
}
