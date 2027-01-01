import { useState } from "react";
import { PROBLEMS, TOPICS, PATTERNS } from "../../data";
import CONCEPTS from "../../concepts";
import ProblemRow from "../ProblemRow";
import { STAGES, rankOf, pid } from "../../useProgress";
import "./index.css";

export default function Problems({ progress, topic, setTopic }) {
  const [q, setQ] = useState(""), [stage, setStage] = useState(topic ? -1 : 0), [hide, setHide] = useState(false), [limit, setLimit] = useState(40);
  const reset = (set) => (v) => { set(v); setLimit(40); };
  const list = PROBLEMS.filter((p) =>
    (!topic || TOPICS[p[5]] === topic) &&
    (stage < 0 || rankOf(p) === stage) &&
    (!hide || !(pid(p) in progress.solved)) &&
    `${p[1]} ${pid(p)} ${p[4]}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => rankOf(a) - rankOf(b) || a[6] - b[6] || a[4] - b[4]);
  const groups = new Map();
  list.slice(0, limit).forEach((p) => { const k = `${rankOf(p)}-${p[6]}`; groups.set(k, [...(groups.get(k) || []), p]); });
  const next = list.find((p) => !(pid(p) in progress.solved));

  return (
    <div className="layout">
      <nav className="rail" aria-label="Ranks">
        {STAGES.map(([name, max], i) => {
          const all = PROBLEMS.filter((p) => rankOf(p) === i);
          const done = all.filter((p) => pid(p) in progress.solved).length;
          const min = i ? STAGES[i - 1][1] + 1 : 800;
          return (
            <button key={name} style={{ "--d": `${i * 70}ms` }} className={stage === i ? "rung on" : "rung"} aria-pressed={stage === i} onClick={() => reset(setStage)(i)}>
              <span className="fill" style={{ width: `${(done / all.length) * 100 || 0}%` }} />
              <b>{name}</b><small>{max > 3000 ? `${min}+` : `${min} to ${max}`}, {done}/{all.length}</small>
            </button>
          );
        })}
        <button className={stage < 0 ? "rung on" : "rung"} onClick={() => reset(setStage)(-1)}><b>All ranks</b></button>
      </nav>
      <section>
        <div className="filters">
          <input type="search" placeholder="Search name, ID or rating" aria-label="Search" value={q} onChange={(e) => reset(setQ)(e.target.value)} />
          <select aria-label="Topic" value={topic} onChange={(e) => reset(setTopic)(e.target.value)}>
            <option value="">All topics</option>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
          <label><input type="checkbox" checked={hide} onChange={(e) => reset(setHide)(e.target.checked)} /> Hide solved</label>
        </div>
        <div className="summary">
          <span>{list.length ? `${list.length} problems` : "No problems match. Clear a filter or pick another rank."}</span>
          {next && <a href={`https://codeforces.com/problemset/problem/${next[2]}/${next[3]}`} target="_blank" rel="noreferrer">Solve next: {next[1]}</a>}
        </div>
        <div key={`${stage}${topic}${hide}`}>
          {[...groups].map(([key, items], g, arr) => {
            const pat = items[0][6], rank = rankOf(items[0]);
            const all = list.filter((p) => p[6] === pat && rankOf(p) === rank);
            const done = all.filter((p) => pid(p) in progress.solved).length;
            return (
              <div key={key}>
              {(g === 0 || rankOf(arr[g - 1][1][0]) !== rank) && <h2 className="rank">{STAGES[rank][0]}</h2>}
              <article className="group">
                <header>
                  <h3>{PATTERNS[pat]}</h3>
                  <small>{TOPICS[items[0][5]]}, {done}/{all.length} solved</small>
                  <div className="track"><i style={{ width: `${(done / all.length) * 100}%` }} /></div>
                  <p><b>{CONCEPTS[pat][0]}:</b> {CONCEPTS[pat][1]}</p>
                </header>
                <ul>{items.map((p, i) => <ProblemRow key={pid(p)} p={p} delay={Math.min(i, 15) * 40} {...progress} />)}</ul>
              </article>
              </div>
            );
          })}
        </div>
        {limit < list.length && <button className="btn more" onClick={() => setLimit(limit + 40)}>Show more</button>}
      </section>
    </div>
  );
}