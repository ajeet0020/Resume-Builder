import React from "react";
import { Plus, Trash2, Calendar, Briefcase, ChevronDown, ChevronUp } from "lucide-react";

export default function WorkExperience({ data = [], onChange }) {
  function handleAdd() {
    const newEntry = {
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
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
          <Briefcase className="w-5 h-5 text-indigo-400" />
          <span>Work Experience</span>
        </h3>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 hover:border-indigo-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Experience</span>
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-6 bg-slate-900/20 border border-slate-900 border-dashed rounded-xl">
          <p className="text-slate-500 text-sm">No work experience added yet.</p>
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
                  Job #{index + 1}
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
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={item.company || ""}
                    onChange={(e) => handleChange(index, "company", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Job Title / Position
                  </label>
                  <input
                    type="text"
                    placeholder="Full Stack Engineer"
                    value={item.position || ""}
                    onChange={(e) => handleChange(index, "position", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="New York, NY (Remote)"
                    value={item.location || ""}
                    onChange={(e) => handleChange(index, "location", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Start Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YYYY or Year"
                      value={item.startDate || ""}
                      onChange={(e) => handleChange(index, "startDate", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      End Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YYYY or Present"
                      disabled={item.current}
                      value={item.current ? "Present" : item.endDate || ""}
                      onChange={(e) => handleChange(index, "endDate", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              {/* Current Job Checkbox */}
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="checkbox"
                  id={`current-job-${index}`}
                  checked={item.current || false}
                  onChange={(e) => {
                    const isChecked = e.target.checked;
                    const list = [...data];
                    list[index] = {
                      ...list[index],
                      current: isChecked,
                      endDate: isChecked ? "Present" : ""
                    };
                    onChange(list);
                  }}
                  className="rounded border-slate-800 text-indigo-600 bg-slate-950 focus:ring-indigo-500 focus:ring-offset-slate-900 focus:ring-2 w-4 h-4 cursor-pointer"
                />
                <label
                  htmlFor={`current-job-${index}`}
                  className="text-xs font-semibold text-slate-400 cursor-pointer select-none"
                >
                  I currently work here
                </label>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Description / Key Achievements
                </label>
                <textarea
                  rows="3"
                  placeholder="• Developed and maintained 5 full-stack React application features.&#10;• Collaborated with design team to improve user flow by 25%.&#10;• Implemented automated CI/CD pipeline reducing release times."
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
