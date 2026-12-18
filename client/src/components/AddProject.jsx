import { useState } from "react";
import { addProject } from "../api";
import { AREAS } from "../config";

export default function AddProject({ onAdded }) {
  const [name, setName] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await addProject(name, AREAS);
    setName("");
    onAdded();
  };

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Naya project, jaise PROJ0743"
        className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white p-2"
      />
      <button className="rounded-md bg-slate-800 px-4 text-white">Project add karo</button>
    </form>
  );
}
