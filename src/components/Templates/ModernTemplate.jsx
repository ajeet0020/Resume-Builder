import React from "react";
import { Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap, FolderGit2 } from "lucide-react";

export default function ModernTemplate({ data, accentColor }) {
  const colors = {
    indigo: { text: "res-text-indigo", border: "res-border-indigo", bg: "res-bg-indigo", bgLight: "res-bg-indigo-light", pill: "res-bg-indigo-light res-text-indigo-dark res-border-indigo" },
    blue: { text: "res-text-blue", border: "res-border-blue", bg: "res-bg-blue", bgLight: "res-bg-blue-light", pill: "res-bg-blue-light res-text-blue-dark res-border-blue" },
    violet: { text: "res-text-violet", border: "res-border-violet", bg: "res-bg-violet", bgLight: "res-bg-violet-light", pill: "res-bg-violet-light res-text-violet-dark res-border-violet" },
    emerald: { text: "res-text-emerald", border: "res-border-emerald", bg: "res-bg-emerald", bgLight: "res-bg-emerald-light", pill: "res-bg-emerald-light res-text-emerald-dark res-border-emerald" },
    rose: { text: "res-text-rose", border: "res-border-rose", bg: "res-bg-rose", bgLight: "res-bg-rose-light", pill: "res-bg-rose-light res-text-rose-dark res-border-rose" },
    amber: { text: "res-text-amber", border: "res-border-amber", bg: "res-bg-amber", bgLight: "res-bg-amber-light", pill: "res-bg-amber-light res-text-amber-dark res-border-amber" },
    charcoal: { text: "res-text-charcoal", border: "res-border-charcoal", bg: "res-bg-charcoal", bgLight: "res-bg-charcoal-light", pill: "res-bg-charcoal-light res-text-charcoal-dark res-border-charcoal" }
  };

  const activeColor = colors[accentColor] || colors.indigo;
  const { personal = {}, work = [], education = [], skills = [], projects = [], certifications = [] } = data;

  return (
    <div className="flex h-full w-full res-bg-white res-text-main font-sans text-[11px] leading-normal min-h-[1123px]">
      {/* Sidebar (Left Column) */}
      <div className="w-[32%] res-bg-sidebar p-6 flex flex-col gap-6 border-r res-border-light">
        {/* Profile Card */}
        <div className="space-y-2">
          {personal.name && (
            <h1 className="text-xl font-bold tracking-tight res-text-dark leading-none">
              {personal.name}
            </h1>
          )}
          {personal.title && (
            <p className={`text-xs font-semibold uppercase tracking-wider ${activeColor.text}`}>
              {personal.title}
            </p>
          )}
        </div>

        {/* Contact Information */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold res-text-dark uppercase tracking-wider border-b res-border-medium pb-1">
            Contact
          </h2>
          <div className="space-y-2 res-text-main break-all">
            {personal.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0 res-text-light" />
                <span>{personal.email}</span>
              </div>
            )}
            {personal.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0 res-text-light" />
                <span>{personal.phone}</span>
              </div>
            )}
            {personal.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 res-text-light" />
                <span>{personal.location}</span>
              </div>
            )}
            {personal.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 shrink-0 res-text-light" />
                <span>{personal.website.replace(/^https?:\/\//, "")}</span>
              </div>
            )}
            {personal.github && (
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 shrink-0 res-text-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>{personal.github.replace(/^https?:\/\/(www\.)?github\.com\//, "")}</span>
              </div>
            )}
            {personal.linkedin && (
              <div className="flex items-center gap-2">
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

        {/* Skills Tag System */}
        {skills.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-bold res-text-dark uppercase tracking-wider border-b res-border-medium pb-1">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className={`px-2 py-0.5 rounded text-[9.5px] font-semibold border ${activeColor.pill}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Panel (Right Column) */}
      <div className="flex-1 p-6 space-y-6">
        {/* Professional Summary */}
        {personal.summary && (
          <div className="space-y-2">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b res-border-medium pb-1 flex items-center gap-1.5 ${activeColor.text}`}>
              About Me
            </h2>
            <p className="res-text-main text-justify leading-relaxed whitespace-pre-line">
              {personal.summary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {work.length > 0 && (
          <div className="space-y-3">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b res-border-medium pb-1 flex items-center gap-1.5 ${activeColor.text}`}>
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Experience</span>
            </h2>
            <div className="space-y-4">
              {work.map((item, index) => (
                <div key={index} className="space-y-1.5 page-break-avoid">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold res-text-dark text-[11.5px]">{item.position}</h3>
                      <p className="res-text-main font-medium">{item.company}</p>
                    </div>
                    <div className="text-right res-text-muted font-semibold text-[10px]">
                      <p>{item.startDate} - {item.current ? "Present" : item.endDate}</p>
                      <p className="font-normal res-text-light">{item.location}</p>
                    </div>
                  </div>
                  {item.description && (
                    <p className="res-text-main leading-relaxed whitespace-pre-line">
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
          <div className="space-y-3">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b res-border-medium pb-1 flex items-center gap-1.5 ${activeColor.text}`}>
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Projects</span>
            </h2>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={index} className="space-y-1 page-break-avoid">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold res-text-dark text-[11.5px]">
                        {project.title}
                        {project.technologies && (
                          <span className="font-normal res-text-muted text-[10px] ml-2">
                            ({project.technologies})
                          </span>
                        )}
                      </h3>
                    </div>
                    {project.link && (
                      <span className="text-[10px] text-indigo-500 font-medium truncate max-w-[200px]">
                        {project.link.replace(/^https?:\/\/(www\.)?/, "")}
                      </span>
                    )}
                  </div>
                  {project.description && (
                    <p className="res-text-main leading-relaxed whitespace-pre-line">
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
          <div className="space-y-3">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b res-border-medium pb-1 flex items-center gap-1.5 ${activeColor.text}`}>
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </h2>
            <div className="space-y-3">
              {education.map((item, index) => (
                <div key={index} className="flex justify-between items-start page-break-avoid">
                  <div>
                    <h3 className="font-bold res-text-dark text-[11.5px]">
                      {item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ""}
                    </h3>
                    <p className="res-text-main font-medium">{item.institution}</p>
                    {item.description && (
                      <p className="res-text-muted mt-1 whitespace-pre-line leading-relaxed">{item.description}</p>
                    )}
                  </div>
                  <div className="text-right res-text-muted font-semibold text-[10px]">
                    <p>{item.startDate} - {item.endDate}</p>
                    <p className="font-normal res-text-light">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="space-y-3">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b res-border-medium pb-1 flex items-center gap-1.5 ${activeColor.text}`}>
              <Award className="w-3.5 h-3.5" />
              <span>Certifications</span>
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {certifications.map((cert, index) => (
                <div key={index} className="page-break-avoid space-y-0.5">
                  <h3 className="font-bold res-text-dark text-[11px] leading-tight">{cert.name}</h3>
                  <p className="res-text-muted text-[10px]">{cert.issuer} • {cert.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
