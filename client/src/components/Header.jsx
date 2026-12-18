export default function Header({ tab, setTab, onRefresh, loading }) {
  const tabClass = (name) =>
    `flex-1 rounded-md py-2 font-medium ${
      tab === name ? "bg-slate-800 text-white" : "bg-white text-slate-700"
    }`;

  return (
    <header className="mb-4">
      <div className="mb-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">Dispatch Box Counter</h1>
        <button onClick={onRefresh} className="rounded-md bg-white px-3 py-1.5 text-sm shadow-sm">
          {loading ? "Load ho raha..." : "Refresh"}
        </button>
      </div>
      <div className="flex gap-2">
        <button className={tabClass("summary")} onClick={() => setTab("summary")}>Total dekho</button>
        <button className={tabClass("update")} onClick={() => setTab("update")}>Box update karo</button>
      </div>
    </header>
  );
}
