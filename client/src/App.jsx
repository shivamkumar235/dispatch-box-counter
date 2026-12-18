import { useEffect, useState, useCallback } from "react";
import { getEntries } from "./api";
import Header from "./components/Header.jsx";
import Summary from "./components/Summary.jsx";
import AreaUpdate from "./components/AreaUpdate.jsx";

export default function App() {
  const [entries, setEntries] = useState([]);
  const [tab, setTab] = useState("summary"); // summary | update
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setEntries(await getEntries());
      setError("");
    } catch {
      setError("Data load nahi hua. Server chalu hai?");
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="mx-auto max-w-3xl p-3 pb-10">
      <Header tab={tab} setTab={setTab} onRefresh={load} loading={loading} />
      {error && <p className="my-3 rounded bg-red-100 p-3 text-red-800">{error}</p>}
      {tab === "summary" ? (
        <Summary entries={entries} onChange={load} />
      ) : (
        <AreaUpdate entries={entries} onSaved={load} />
      )}
    </div>
  );
}
