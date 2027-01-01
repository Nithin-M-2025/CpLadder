import { useEffect, useState } from "react";
export const STAGES = [["Newbie",1199],["Pupil",1399],["Specialist",1599],["Expert",1899],["Candidate Master",2099],["Master",2299],["International Master",2399],["Grandmaster",9999]];
export const rankOf = (p) => STAGES.findIndex((s) => p[4] <= s[1]);
export const pid = (p) => p[2] + p[3];
export const day = (d = new Date()) => d.toLocaleDateString("en-CA");
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

export default function useProgress() {
  // solved: { id: date }. Marks from your old version are carried over without a date.
  const [data, setData] = useState(() => read("cf-progress") || {
    solved: Object.fromEntries((read("cf-ladder-solved") || []).map((id) => [id, ""])), notes: {},
  });
  useEffect(() => { try { localStorage.setItem("cf-progress", JSON.stringify(data)); } catch {} }, [data]);
  const toggle = (id) => setData((d) => {
    const solved = { ...d.solved };
    id in solved ? delete solved[id] : (solved[id] = day());
    return { ...d, solved };
  });
  const note = (id, text) => setData((d) => ({ ...d, notes: { ...d.notes, [id]: text } }));
  return { ...data, toggle, note };
}