import React from "react";

export default function PersonalDetails({ data, onChange }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onChange({
      ...data,
      [name]: value
    });
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white border-b border-slate-800 pb-2">
        Personal Details
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="John Doe"
            value={data.name || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Professional Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="Senior Software Engineer"
            value={data.title || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="johndoe@example.com"
            value={data.email || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="+1 (555) 019-2834"
            value={data.phone || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Location
          </label>
          <input
            type="text"
            name="location"
            placeholder="San Francisco, CA"
            value={data.location || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Website
          </label>
          <input
            type="url"
            name="website"
            placeholder="https://johndoe.dev"
            value={data.website || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            GitHub URL
          </label>
          <input
            type="url"
            name="github"
            placeholder="https://github.com/johndoe"
            value={data.github || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            LinkedIn URL
          </label>
          <input
            type="url"
            name="linkedin"
            placeholder="https://linkedin.com/in/johndoe"
            value={data.linkedin || ""}
            onChange={handleChange}
            className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-2.5 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Professional Summary
        </label>
        <textarea
          name="summary"
          rows="4"
          placeholder="A results-driven Senior Software Engineer with 5+ years of experience designing, building, and deploying scalable web applications..."
          value={data.summary || ""}
          onChange={handleChange}
          className="w-full bg-slate-900/60 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-3 px-4 outline-none transition-all placeholder:text-slate-600 text-sm resize-y"
        />
      </div>
    </div>
  );
}
