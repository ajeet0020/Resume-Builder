import React from "react";
import { Plus, Trash2, Award } from "lucide-react";

export default function Certifications({ data = [], onChange }) {
  function handleAdd() {
    const newEntry = {
      name: "",
      issuer: "",
      date: "",
      link: ""
    };
    onChange([...data, newEntry]);
  }

  function handleRemove(index) {
    const list = [...data];
    list.splice(index, 1);
    onChange(list);
  }

  function handleChange(index, field, value) {
    const list = [...data];
    list[index] = {
      ...list[index],
      [field]: value
    };
    onChange(list);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" />
          <span>Certifications</span>
        </h3>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 hover:border-indigo-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Certification</span>
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-6 bg-slate-900/20 border border-slate-900 border-dashed rounded-xl">
          <p className="text-slate-500 text-sm">No certifications added yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900/40 border border-slate-900 rounded-xl p-4 space-y-4 relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md">
                  Certification #{index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                  title="Remove Entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Certification Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. AWS Certified Solutions Architect"
                    value={item.name || ""}
                    onChange={(e) => handleChange(index, "name", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Issuing Organization
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Amazon Web Services (AWS)"
                    value={item.issuer || ""}
                    onChange={(e) => handleChange(index, "issuer", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Date Earned
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YYYY or Year"
                    value={item.date || ""}
                    onChange={(e) => handleChange(index, "date", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Credential URL / Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://credly.com/..."
                    value={item.link || ""}
                    onChange={(e) => handleChange(index, "link", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
