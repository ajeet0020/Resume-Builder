import React from "react";
import { Plus, Trash2, FolderGit2 } from "lucide-react";

export default function Projects({ data = [], onChange }) {
  function handleAdd() {
    const newEntry = {
      title: "",
      technologies: "",
      link: "",
      description: ""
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
          <FolderGit2 className="w-5 h-5 text-indigo-400" />
          <span>Projects</span>
        </h3>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 hover:border-indigo-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-6 bg-slate-900/20 border border-slate-900 border-dashed rounded-xl">
          <p className="text-slate-500 text-sm">No projects added yet.</p>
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
                  Project #{index + 1}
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
                    Project Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. E-Commerce Platform"
                    value={item.title || ""}
                    onChange={(e) => handleChange(index, "title", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Technologies Used
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. React, Node.js, MongoDB, Tailwind"
                    value={item.technologies || ""}
                    onChange={(e) => handleChange(index, "technologies", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Project Link / GitHub Repo
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/username/project"
                    value={item.link || ""}
                    onChange={(e) => handleChange(index, "link", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Description / Contributions
                </label>
                <textarea
                  rows="3"
                  placeholder="• Built a full-stack platform supporting 10,000+ monthly active users.&#10;• Integrated Stripe payment gateway with webhook handling.&#10;• Designed database schemas reducing query latency by 15%."
                  value={item.description || ""}
                  onChange={(e) => handleChange(index, "description", e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm resize-y"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
