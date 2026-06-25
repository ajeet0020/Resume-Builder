import React from "react";
import { Plus, Trash2, GraduationCap } from "lucide-react";

export default function Education({ data = [], onChange }) {
  function handleAdd() {
    const newEntry = {
      institution: "",
      degree: "",
      fieldOfStudy: "",
      location: "",
      startDate: "",
      endDate: "",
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
          <GraduationCap className="w-5 h-5 text-indigo-400" />
          <span>Education</span>
        </h3>
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 hover:border-indigo-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Education</span>
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-6 bg-slate-900/20 border border-slate-900 border-dashed rounded-xl">
          <p className="text-slate-500 text-sm">No education entries added yet.</p>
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
                  Education #{index + 1}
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
                    Institution / University
                  </label>
                  <input
                    type="text"
                    placeholder="University of California, Berkeley"
                    value={item.institution || ""}
                    onChange={(e) => handleChange(index, "institution", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Degree / Qualification
                  </label>
                  <input
                    type="text"
                    placeholder="Bachelor of Science (B.S.)"
                    value={item.degree || ""}
                    onChange={(e) => handleChange(index, "degree", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Field of Study
                  </label>
                  <input
                    type="text"
                    placeholder="Computer Science"
                    value={item.fieldOfStudy || ""}
                    onChange={(e) => handleChange(index, "fieldOfStudy", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="Berkeley, CA"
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
                      End / Graduation Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YYYY or Year"
                      value={item.endDate || ""}
                      onChange={(e) => handleChange(index, "endDate", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2 px-3 outline-none transition-all placeholder:text-slate-700 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Description / GPA */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  GPA, Honors, or Core Courses
                </label>
                <textarea
                  rows="2"
                  placeholder="• GPA: 3.82/4.0. Graduated with Honors.&#10;• Core coursework: Data Structures, Database Systems, Software Engineering."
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
