import { useState } from "react";
import Dashboard from "./components/Dashboard";
import Problems from "./components/Problems";
import useProgress from "./useProgress";
import "./App.css";

export default function App() {
  const progress = useProgress();
  const [tab, setTab] = useState("Dashboard"), [topic, setTopic] = useState("");
  return (
    <div className="app">
      <header>
        <h1>Climb to Candidate Master</h1>
        <nav>{["Dashboard", "Problems"].map((t) => <button key={t} aria-current={tab === t ? "page" : undefined} onClick={() => setTab(t)}>{t}</button>)}</nav>
      </header>
      <main>
        {tab === "Dashboard"
          ? <Dashboard solved={progress.solved} openTopic={(t) => { setTopic(t); setTab("Problems"); }} />
          : <Problems progress={progress} topic={topic} setTopic={setTopic} />}
      </main>
    </div>
  );
}