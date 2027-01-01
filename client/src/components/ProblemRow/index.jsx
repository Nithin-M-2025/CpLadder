import { useState } from "react";
import CONCEPTS from "../../concepts";
import { pid } from "../../useProgress";
import "./index.css";

const LEVELS = ["Introduction", "Application", "Advanced", "Contest"];

export default function ProblemRow({ p, delay, solved, notes, toggle, note }) {
  const [open, setOpen] = useState(false);
  const [, name, cid, idx, rating, , pat, lv] = p;
  const id = pid(p), [concept, how] = CONCEPTS[pat], done = id in solved;
  return (
    <li className={`row${done ? " done" : ""}${open ? " open" : ""}`} style={{ "--d": `${delay}ms` }}>
      <div className="line">
        <button className="check" onClick={() => toggle(id)} aria-pressed={done} aria-label={`Mark ${name} solved`}>✓</button>
        <span className="rating">{rating}</span>
        <span className="name"><b>{name}</b><small>{id}, {LEVELS[lv]}</small></span>
        <button className="chip" onClick={() => setOpen(!open)} aria-expanded={open}>{concept}</button>
        <a className="go" href={`https://codeforces.com/problemset/problem/${cid}/${idx}`} target="_blank" rel="noreferrer">Solve</a>
      </div>
      {open && (
        <div className="detail">
          <p><b>How to crack it:</b> {how}</p>
          <p><a href={`https://codeforces.com/contest/${cid}`} target="_blank" rel="noreferrer">Find the editorial on the contest page</a></p>
          <label>My key insight
            <textarea value={notes[id] || ""} onChange={(e) => note(id, e.target.value)} />
          </label>
        </div>
      )}
    </li>
  );
}