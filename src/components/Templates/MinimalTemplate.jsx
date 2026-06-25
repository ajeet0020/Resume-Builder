import React from "react";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export default function MinimalTemplate({ data, accentColor }) {
  const colors = {
    indigo: { text: "res-text-indigo", dot: "res-bg-indigo" },
    blue: { text: "res-text-blue", dot: "res-bg-blue" },
    violet: { text: "res-text-violet", dot: "res-bg-violet" },
    emerald: { text: "res-text-emerald", dot: "res-bg-emerald" },
    rose: { text: "res-text-rose", dot: "res-bg-rose" },
    amber: { text: "res-text-amber", dot: "res-bg-amber" },
    charcoal: { text: "res-text-charcoal", dot: "res-bg-charcoal" }
  };

  const activeColor = colors[accentColor] || colors.indigo;
  const { personal = {}, work = [], education = [], skills = [], projects = [], certifications = [] } = data;

  return (
    <div className="w-full h-full res-bg-white res-text-main font-sans text-[11px] leading-relaxed p-10 min-h-[1123px]">
      {/* Header */}
      <div className="border-b res-border-light pb-5 mb-5 flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          {personal.name && (
            <h1 className="text-2xl font-bold tracking-tight res-text-dark leading-tight">
              {personal.name}
            </h1>
          )}
          {personal.title && (
            <p className={`text-xs font-semibold tracking-wider uppercase mt-0.5 ${activeColor.text}`}>
              {personal.title}
            </p>
          )}
        </div>

        {/* Contact list side-by-side or stacked grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 res-text-muted text-[10px] font-medium">
          {personal.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="w-3 h-3 res-text-light shrink-0" />
              <span>{personal.email}</span>
            </div>
          )}
          {personal.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 res-text-light shrink-0" />
              <span>{personal.phone}</span>
            </div>
          )}
          {personal.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 res-text-light shrink-0" />
              <span>{personal.location}</span>
            </div>
          )}
          {personal.website && (
            <div className="flex items-center gap-1.5">
              <Globe className="w-3 h-3 res-text-light shrink-0" />
              <span>{personal.website.replace(/^https?:\/\/(www\.)?/, "")}</span>
            </div>
          )}
          {personal.github && (
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 shrink-0 res-text-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>{personal.github.replace(/^https?:\/\/(www\.)?github\.com\//, "")}</span>
            </div>
          )}
          {personal.linkedin && (
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 shrink-0 res-text-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>{personal.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "")}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main content layout */}
      <div className="space-y-5">
        {/* Professional Summary */}
        {personal.summary && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
            <h2 className="text-[10px] font-bold res-text-dark uppercase tracking-widest md:col-span-1 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${activeColor.dot}`}></span>
              Summary
            </h2>
            <div className="md:col-span-3 res-text-main leading-relaxed text-justify whitespace-pre-line">
              {personal.summary}
            </div>
          </div>
        )}

        {/* Work Experience */}
        {work.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 border-t res-border-light pt-5">
            <h2 className="text-[10px] font-bold res-text-dark uppercase tracking-widest md:col-span-1 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${activeColor.dot}`}></span>
              Experience
            </h2>
            <div className="md:col-span-3 space-y-4">
              {work.map((item, index) => (
                <div key={index} className="space-y-1 page-break-avoid">
                  <div className="flex justify-between items-baseline">
                    <div>
                      <span className="font-bold res-text-dark text-[11.5px]">{item.position}</span>
                      <span className="res-text-light mx-1.5">•</span>
                      <span className="font-medium res-text-muted">{item.company}</span>
                    </div>
                    <span className="text-[10px] res-text-light font-medium shrink-0">
                      {item.startDate} - {item.current ? "Present" : item.endDate}
                    </span>
                  </div>
                  {item.description && (
                    <p className="res-text-main leading-relaxed whitespace-pre-line text-justify pl-2 border-l res-border-light">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 border-t res-border-light pt-5">
            <h2 className="text-[10px] font-bold res-text-dark uppercase tracking-widest md:col-span-1 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${activeColor.dot}`}></span>
              Projects
            </h2>
            <div className="md:col-span-3 space-y-4">
              {projects.map((project, index) => (
                <div key={index} className="space-y-1 page-break-avoid">
                  <div className="flex justify-between items-baseline">
                    <div>
                      <span className="font-bold res-text-dark text-[11.5px]">{project.title}</span>
                      {project.technologies && (
                        <>
                          <span className="res-text-light mx-1.5">•</span>
                          <span className="res-text-muted font-medium text-[10px]">{project.technologies}</span>
                        </>
                      )}
                    </div>
                    {project.link && (
                      <span className="text-[9.5px] text-indigo-500 font-medium shrink-0 truncate max-w-[150px]">
                        {project.link.replace(/^https?:\/\/(www\.)?/, "")}
                      </span>
                    )}
                  </div>
                  {project.description && (
                    <p className="res-text-main leading-relaxed whitespace-pre-line text-justify pl-2 border-l res-border-light">
                      {project.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 border-t res-border-light pt-5">
            <h2 className="text-[10px] font-bold res-text-dark uppercase tracking-widest md:col-span-1 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${activeColor.dot}`}></span>
              Education
            </h2>
            <div className="md:col-span-3 space-y-3">
              {education.map((item, index) => (
                <div key={index} className="flex justify-between items-baseline page-break-avoid">
                  <div>
                    <span className="font-bold res-text-dark text-[11.5px]">{item.degree}</span>
                    <span className="res-text-light mx-1.5">•</span>
                    <span className="font-medium res-text-muted">{item.institution}</span>
                    {item.description && (
                      <p className="res-text-light mt-1 whitespace-pre-line pl-2 border-l res-border-light">{item.description}</p>
                    )}
                  </div>
                  <span className="text-[10px] res-text-light font-medium shrink-0">
                    {item.startDate} - {item.endDate}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 border-t res-border-light pt-5">
            <h2 className="text-[10px] font-bold res-text-dark uppercase tracking-widest md:col-span-1 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${activeColor.dot}`}></span>
              Skills
            </h2>
            <div className="md:col-span-3 flex flex-wrap gap-x-4 gap-y-1">
              {skills.map((skill, index) => (
                <span key={index} className="res-text-main font-semibold flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full res-bg-light"></span>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 border-t res-border-light pt-5">
            <h2 className="text-[10px] font-bold res-text-dark uppercase tracking-widest md:col-span-1 flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${activeColor.dot}`}></span>
              Certifications
            </h2>
            <div className="md:col-span-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {certifications.map((cert, index) => (
                <div key={index} className="page-break-avoid">
                  <span className="font-bold res-text-dark">{cert.name}</span>
                  <span className="res-text-light font-semibold ml-1 text-[10px]">({cert.issuer}, {cert.date})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
