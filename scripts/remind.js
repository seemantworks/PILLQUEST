// Runs every ~5 minutes on GitHub Actions. Sends an ntfy push for each overdue, un-ticked dose.
const C = require("../config.js");
function now() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: C.timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, mins: +p.hour * 60 + +p.minute };
}
const mm = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = t => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
// Is this medicine scheduled on this date? (daily / weekly / monthly / once)
function sched(m, date) {
  if (m.created && date < m.created) return false;
  const f = m.freq || "daily"; if (f === "daily") return true;
  const [y, mo, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (f === "weekly") return (m.days || []).includes(dt.getUTCDay());
  if (f === "monthly") return d === Math.min(m.dom || 1, new Date(Date.UTC(y, mo, 0)).getUTCDate());
  if (f === "once") return m.date === date;
  return true;
}
module.exports = { sched };
if (require.main === module) (async () => {
  if (!C.databaseURL || C.databaseURL.includes("YOUR-")) { console.log("config.js not set up yet"); return; }
  const r = await fetch(C.databaseURL.replace(/\/$/, "") + "/.json");
  if (!r.ok) throw new Error("Database read failed: " + r.status);
  const db = (await r.json()) || {};
  const { date, mins } = now();
  const members = db.members || {}, meds = db.meds || {}, log = db.log || {};
  const msgs = [];
  for (const [id, m] of Object.entries(meds)) {
    const who = members[m.memberId]; if (!who) continue;
    if (!sched(m, date)) continue;
    for (const t of m.times || []) {
      const late = mins - mm(t);
      if (late < 0 || late > (C.stopAfterMinutes || 240)) continue;
      if (log[`${date}_${id}_${t.replace(":", "")}`]) continue;
      msgs.push({ topic: C.ntfyTopic, title: `💊 ${who.name}: time for ${m.name}`,
        message: `${m.dose ? m.dose + " · " : ""}Due at ${fmt(t)}${late >= 30 ? " (late!)" : ""}. Open the tracker and tick it when done.`,
        priority: late >= 30 ? 5 : 4, tags: ["pill", late >= 30 ? "warning" : "alarm_clock"] });
    }
  }
  for (const m of msgs) {
    const res = await fetch("https://ntfy.sh", { method: "POST", body: JSON.stringify(m) });
    console.log(m.title, res.status);
  }
  console.log(`${msgs.length} reminder(s) sent`);
})().catch(e => { console.error(e); process.exit(1); });
