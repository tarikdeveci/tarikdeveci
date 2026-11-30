// Draws the last year of GitHub contributions as an animated skyline (assets/skyline.svg).
// No dependencies. Usage: GITHUB_TOKEN=... GITHUB_LOGIN=... node scripts/skyline.mjs
import { writeFile } from "node:fs/promises";

const { GITHUB_TOKEN: token, GITHUB_LOGIN: login } = process.env;
if (!token || !login) throw new Error("GITHUB_TOKEN and GITHUB_LOGIN are required");

const query = `query($login: String!) { user(login: $login) { contributionsCollection {
  contributionCalendar { totalContributions weeks { contributionDays { contributionCount weekday } } } } } }`;
const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { authorization: `bearer ${token}`, "content-type": "application/json", "user-agent": "profile-skyline" },
  body: JSON.stringify({ query, variables: { login } }),
});
if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
const calendar = (await res.json()).data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar?.weeks?.length) throw new Error("No contribution data returned");

const { totalContributions: total, weeks } = calendar;
const max = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));

// Weeks run up and to the right, days run toward the viewer.
const W = 1200, H = 408, X0 = 48, Y0 = 342, TALLEST = 130;
const week = [19.4, -3.4], day = [10, 6], GAP = 0.84;
const RAMP = [
  ["#454d73", "#333a5a", "#282e49"],
  ["#7a82a6", "#5d6485", "#4a506c"],
  ["#cdd2e4", "#9ca2ba", "#7e849c"],
  ["#dfff4f", "#b3d02f", "#8ea81f"],
];
const n = (v) => +v.toFixed(1);
const poly = (points, fill) => `<path fill="${fill}" d="M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}z"/>`;

function tower(w, d, count) {
  const scale = Math.sqrt(count / max);
  const h = count ? 5 + scale * (TALLEST - 5) : 0;
  const x = X0 + w * week[0] + d * day[0];
  const y = Y0 + w * week[1] + d * day[1];
  const a = [x, y], b = [x + week[0] * GAP, y + week[1] * GAP];
  const c = [b[0] + day[0] * GAP, b[1] + day[1] * GAP], e = [x + day[0] * GAP, y + day[1] * GAP];
  const up = ([px, py]) => [px, py - h];
  if (!count) return poly([a, b, c, e], "#151a33");
  const [top, right, left] = RAMP[Math.min(3, Math.floor(scale * 4))];
  return poly([a, e, up(e), up(a)], left) + poly([e, c, up(c), up(e)], right) + poly([a, b, c, e].map(up), top);
}

// Furthest week first, so nearer towers overlap the ones behind them.
const groups = weeks
  .map(({ contributionDays }, w) => {
    const towers = contributionDays.map((d) => tower(w, d.weekday, d.contributionCount)).join("");
    return `<g class="rise" style="animation-delay:${n(w * 0.03)}s"><g class="wave" style="animation-delay:${n(2.5 + w * 0.05)}s">${towers}</g></g>`;
  })
  .reverse()
  .join("\n");

const label = `${total.toLocaleString("en-US")} contributions`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t"><title id="t">${label} on GitHub in the last year</title>
<style>text{font-family:system-ui,-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}
.rise{animation:rise .9s cubic-bezier(.16,1,.3,1) both}.wave{animation:wave 7s ease-in-out infinite}
@keyframes rise{from{opacity:0;transform:translateY(40px)}}
@keyframes wave{0%,14%,100%{transform:none}7%{transform:translateY(-12px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<rect width="${W}" height="${H}" rx="24" fill="#090d23"/>
<text x="64" y="92" font-size="42" font-weight="800" fill="#fff">${label}</text>
<text x="64" y="128" font-size="24" font-weight="600" fill="#dfff4f">in the last year</text>
${groups}
</svg>
`;
await writeFile(new URL("../assets/skyline.svg", import.meta.url), svg);
console.log(`Wrote assets/skyline.svg: ${label}, ${weeks.length} weeks, ${Math.round(svg.length / 1024)} KB`);
