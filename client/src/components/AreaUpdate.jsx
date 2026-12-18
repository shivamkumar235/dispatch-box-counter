import { useEffect, useState } from "react";
import { AREAS } from "../config";
import { saveCounts } from "../api";
import CountRow from "./CountRow.jsx";

// Helper apna area chunta hai, har project ke box likhta hai, "Save" dabata hai
export default function AreaUpdate({ entries, onSaved }) {
  const [area, setArea] = useState(AREAS[0]);
  const [counts, setCounts] = useState({}); // { PROJ0743: 12 }
  const [msg, setMsg] = useState("");

  const projects = [...new Set(entries.map((e) => e.project))].sort();

  // area ya data badle to saved counts input me bhar do
  useEffect(() => {
    const c = {};
    entries.filter((e) => e.area === area).forEach((e) => (c[e.project] = e.boxes));
    setCounts(c);
  }, [entries, area]);

  const save = async () => {
    const rows = projects.map((project) => ({ project, area, boxes: counts[project] ?? 0 }));
    await saveCounts(rows);
    setMsg(`${area} ka count save ho gaya`);
    onSaved();
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {AREAS.map((a) => (
          <button
            key={a}
            onClick={() => { setArea(a); setMsg(""); }}
            className={`flex-1 rounded-md py-2 ${area === a ? "bg-slate-800 text-white" : "bg-white"}`}
          >
            {a}
          </button>
        ))}
      </div>

      <div className="rounded-md bg-white">
        {projects.length === 0 && <p className="p-4 text-slate-500">Pehle "Total dekho" me jaakar project add karo.</p>}
        {projects.map((p) => (
          <CountRow key={p} project={p} value={counts[p] ?? 0} onChange={(v) => setCounts({ ...counts, [p]: v })} />
        ))}
      </div>

      <button onClick={save} className="w-full rounded-md bg-green-700 py-3 text-lg font-semibold text-white">
        Save karo
      </button>
      {msg && <p className="text-center text-green-800">{msg}</p>}
    </div>
  );
}
