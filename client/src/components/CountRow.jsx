// Ek project ki ek line: - [number] +
export default function CountRow({ project, value, onChange }) {
  const set = (v) => onChange(Math.max(0, Number(v) || 0));

  return (
    <div className="flex items-center justify-between border-b p-3 last:border-0">
      <span className="font-semibold">{project}</span>
      <div className="flex items-center gap-2">
        <button onClick={() => set(value - 1)} className="h-10 w-10 rounded-md bg-slate-200 text-xl" aria-label="kam karo">−</button>
        <input
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(e) => set(e.target.value)}
          className="h-10 w-20 rounded-md border border-slate-300 text-center text-lg"
        />
        <button onClick={() => set(value + 1)} className="h-10 w-10 rounded-md bg-slate-200 text-xl" aria-label="badhao">+</button>
      </div>
    </div>
  );
}
