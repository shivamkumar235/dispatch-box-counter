const BASE = import.meta.env.VITE_API_URL || "";
// Server se baat karne wale saare functions yahan hain
const call = async (url, options) => {
  const res = await fetch(BASE + url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error("Server error");
  return res.json();
};

export const getEntries = () => call("/api/entries");
export const addProject = (name, areas) =>
  call("/api/projects", {
    method: "POST",
    body: JSON.stringify({ name, areas }),
  });
export const saveCounts = (rows) =>
  call("/api/entries/bulk", { method: "PUT", body: JSON.stringify(rows) });
export const deleteProject = (name) =>
  call(`/api/projects/${encodeURIComponent(name)}`, { method: "DELETE" });
