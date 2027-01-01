import { useEffect, useState } from "react";
import { PROBLEMS, TOPICS, PATTERNS } from "../../data";
import { STAGES, rankOf, pid, day } from "../../useProgress";
import "./index.css";

const level = (pct) => !pct ? "Not started" : pct >= 70 ? "Mastered" : pct >= 40 ? "Strong" : pct >= 15 ? "Practising" : "Learning";
const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return day(d); };

function Count({ to }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let frame, start;
    const tick = (t) => {
      start ??= t;
      const k = Math.min(1, (t - start) / 900);
      setV(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return v;
}

const Meter = ({ label, d, n, extra = "", i = 0 }) => (
  <div className="d-meter" style={{ "--i": i }}>
    <span>{label}</span><small>{d}/{n}{extra}</small>
    <div className="d-track"><i style={{ width: `${(d / n) * 100 || 0}%` }} /></div>
  </div>
);

export default function Dashboard({ solved, openTopic }) {
  const [sort, setSort] = useState("order");
  const isDone = (p) => pid(p) in solved;
  const done = PROBLEMS.filter(isDone);
  const count = (f) => [done.filter(f).length, PROBLEMS.filter(f).length];
  const perDay = {};
  Object.values(solved).forEach((d) => { if (d) perDay[d] = (perDay[d] || 0) + 1; });
  let streak = 0;
  // an unsolved today does not break the streak yet
  for (let i = perDay[ago(0)] ? 0 : 1; perDay[ago(i)]; i++) streak++;
  const week = [...Array(7)].reduce((a, _, i) => a + (perDay[ago(i)] || 0), 0);
  const pct = (done.length / PROBLEMS.length) * 100 || 0;
  const current = STAGES.findIndex((_, i) => { const [d, n] = count((p) => rankOf(p) === i); return d < n * 0.6; });
  const rank = current < 0 ? STAGES.length - 1 : current;

  const topics = TOPICS.map((t, i) => { const [d, n] = count((p) => p[5] === i); return { t, i, d, n, pct: (d / n) * 100 || 0 }; });
  const shown = [...topics].sort((a, b) => sort === "weak" ? a.pct - b.pct : sort === "strong" ? b.pct - a.pct : a.i - b.i);
  const top = done.map((p) => p[4]).sort((a, b) => b - a).slice(0, 5);
  const target = top.length ? Math.round(top.reduce((a, r) => a + r, 0) / top.length / 100) * 100 : 800;
  const picks = topics.filter((x) => x.n && x.i < 11).sort((a, b) => a.pct - b.pct)
    .map((x) => ({ ...x, p: PROBLEMS.filter((p) => p[5] === x.i && p[4] >= target && !isDone(p)).sort((a, b) => a[4] - b[4])[0] }))
    .filter((x) => x.p).slice(0, 3);
  const heat = [...Array(84)].map((_, i) => [ago(83 - i), perDay[ago(83 - i)] || 0]);

  return (
    <div className="dash">
      <section className="d-card d-hero">
        <svg className="d-ring" viewBox="0 0 120 120" role="img" aria-label={`${pct.toFixed(1)}% solved`}>
          <circle cx="60" cy="60" r="52" />
          <circle className="d-arc" cx="60" cy="60" r="52" pathLength="100" style={{ strokeDashoffset: 100 - pct }} />
          <text x="60" y="66">{pct.toFixed(1)}%</text>
        </svg>
        <div>
          <h2>Working on {STAGES[rank][0]}</h2>
          <p><Count to={done.length} /> of {PROBLEMS.length} problems solved. A rank is cleared at 60%.</p>
        </div>
      </section>

      <div className="d-stats">
        {[[streak, "day streak"], [week, "solved in 7 days"], [Object.keys(perDay).length, "active days"], [top[0] || 0, "hardest rating solved"]].map(([v, l], i) => (
          <p className="d-card" style={{ "--i": i }} key={l}><b><Count to={v} /></b>{l}</p>
        ))}
      </div>

      <section className="d-card">
        <h2>Last 12 weeks</h2>
        <div className="d-heat">{heat.map(([k, n], i) => <i key={k} title={`${k}: ${n} solved`} className={`h${Math.min(n, 4)}`} style={{ "--i": Math.floor(i / 7) }} />)}</div>
      </section>

      <section className="d-card">
        <h2>Solve these next</h2>
        <div className="d-picks">{picks.map(({ t, p }, i) => (
          <a key={t} style={{ "--i": i }} href={`https://codeforces.com/problemset/problem/${p[2]}/${p[3]}`} target="_blank" rel="noreferrer">
            <b>{p[1]}</b><small>{t}, rated {p[4]}</small>
          </a>
        ))}</div>
      </section>

      <section className="d-card">
        <h2>Ranks</h2>
        {STAGES.map(([name], i) => { const [d, n] = count((p) => rankOf(p) === i); return <Meter key={name} i={i} label={name} d={d} n={n} />; })}
      </section>

      <section className="d-card">
        <div className="d-head">
          <h2>Topic mastery</h2>
          <select aria-label="Sort topics" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="order">Default order</option><option value="weak">Weakest first</option><option value="strong">Strongest first</option>
          </select>
        </div>
        {shown.map(({ t, i, d, n, pct }, k) => (
          <details key={t}>
            <summary><Meter i={k} label={t} d={d} n={n} extra={`, ${level(pct)}`} /></summary>
            <div className="d-body">
              {PATTERNS.map((name, j) => {
                const [pd, pn] = count((p) => p[5] === i && p[6] === j);
                return pn ? <Meter key={name} label={name} d={pd} n={pn} /> : null;
              })}
              <button className="btn" onClick={() => openTopic(t)}>Practise {t}</button>
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}