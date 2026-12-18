import { AREAS, TRUCK_LIMIT } from "../config";
import { deleteProject } from "../api";
import AddProject from "./AddProject.jsx";

// entries ko project-wise group karke total nikalta hai
function groupByProject(entries) {
  const map = {};
  for (const e of entries) {
    map[e.project] ??= { project: e.project, areas: {}, total: 0 };
    map[e.project].areas[e.area] = e.boxes;
    map[e.project].total += e.boxes;
  }
  return Object.values(map).sort((a, b) => b.total - a.total); // zyada box upar
}

export default function Summary({ entries, onChange }) {
  const projects = groupByProject(entries);
  const grandTotal = projects.reduce((s, p) => s + p.total, 0);
  const areaTotal = (area) => entries.filter((e) => e.area === area).reduce((s, e) => s + e.boxes, 0);

  const remove = async (name) => {
    if (!confirm(`${name} hata dein? Iske saare counts delete ho jayenge.`)) return;
    await deleteProject(name);
    onChange();
  };

  return (
    <div className="space-y-4">
      {/* Area wise total */}
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="rounded-md bg-slate-800 p-2 text-white">
          <div className="text-2xl font-bold">{grandTotal}</div>
          <div className="text-xs">Kul box</div>
        </div>
        {AREAS.map((a) => (
          <div key={a} className="rounded-md bg-white p-2">
            <div className="text-2xl font-bold">{areaTotal(a)}</div>
            <div className="text-xs text-slate-600">{a}</div>
          </div>
        ))}
      </div>

      {/* Project wise table */}
      <div className="overflow-x-auto rounded-md bg-white">
        <table className="w-full text-left">
          <thead className="border-b text-sm text-slate-600">
            <tr>
              <th className="p-2">Project</th>
              {AREAS.map((a) => <th key={a} className="p-2 text-right">{a}</th>)}
              <th className="p-2 text-right">Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 && (
              <tr><td colSpan={AREAS.length + 3} className="p-4 text-slate-500">
                Abhi koi project nahi hai. Neeche se add karo.
              </td></tr>
            )}
            {projects.map((p) => {
              const ready = p.total >= TRUCK_LIMIT;
              return (
                <tr key={p.project} className={`border-b last:border-0 ${ready ? "bg-green-50" : ""}`}>
                  <td className="p-2 font-semibold">
                    {p.project}
                    {ready && <span className="ml-2 rounded bg-green-600 px-1.5 py-0.5 text-xs text-white">Gadi ready</span>}
                  </td>
                  {AREAS.map((a) => <td key={a} className="p-2 text-right">{p.areas[a] ?? 0}</td>)}
                  <td className="p-2 text-right text-lg font-bold">{p.total}</td>
                  <td className="p-2 text-right">
                    <button onClick={() => remove(p.project)} className="text-sm text-red-600" aria-label={`${p.project} hatao`}>Hatao</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-slate-600">{TRUCK_LIMIT} ya zyada box hone par project "Gadi ready" dikhta hai.</p>
      <AddProject onAdded={onChange} />
    </div>
  );
}
