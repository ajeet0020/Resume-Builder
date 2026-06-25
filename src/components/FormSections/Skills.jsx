import React, { useState } from "react";
import { Plus, X, Award } from "lucide-react";

export default function Skills({ data = [], onChange }) {
  const [inputValue, setInputValue] = useState("");

  const popularSkills = [
    "JavaScript", "React", "TypeScript", "Node.js", "Python", 
    "Git", "Docker", "SQL", "Tailwind CSS", "HTML5 & CSS3", 
    "REST APIs", "AWS"
  ];

  function handleAddSkill(skill) {
    const trimmed = skill.trim();
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed]);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddSkill(inputValue);
      setInputValue("");
    }
  }

  function handleRemoveSkill(index) {
    const list = [...data];
    list.splice(index, 1);
    onChange(list);
  }

  return (
    <div className="space-y-4">
      <div className="border-b border-slate-800 pb-2">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" />
          <span>Skills & Core Competencies</span>
        </h3>
      </div>

      <div className="space-y-4">
        {/* Input area */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a skill (e.g. React) and press Enter or comma"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
          <button
            type="button"
            onClick={() => {
              handleAddSkill(inputValue);
              setInputValue("");
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition-all"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Selected skills tags */}
        <div className="flex flex-wrap gap-2 min-h-[40px] p-3 bg-slate-900/20 border border-slate-900 rounded-xl">
          {data.length === 0 ? (
            <span className="text-slate-600 text-sm italic select-none self-center">
              No skills added yet. Use the input or click suggestions below.
            </span>
          ) : (
            data.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold transition-all group"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(index)}
                  className="text-indigo-400 hover:text-rose-400 rounded-full focus:outline-none transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>

        {/* Suggestions */}
        <div>
          <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Suggested Skills
          </span>
          <div className="flex flex-wrap gap-2">
            {popularSkills.map((skill) => {
              const exists = data.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  disabled={exists}
                  onClick={() => handleAddSkill(skill)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                    exists
                      ? "bg-slate-900/30 text-slate-600 border-slate-900/50 cursor-not-allowed"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
