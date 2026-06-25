import React from "react";

export default function ClassicTemplate({ data, accentColor }) {
  const colors = {
    indigo: { text: "res-text-indigo", border: "res-border-indigo" },
    blue: { text: "res-text-blue", border: "res-border-blue" },
    violet: { text: "res-text-violet", border: "res-border-violet" },
    emerald: { text: "res-text-emerald", border: "res-border-emerald" },
    rose: { text: "res-text-rose", border: "res-border-rose" },
    amber: { text: "res-text-amber", border: "res-border-amber" },
    charcoal: { text: "res-text-charcoal", border: "res-border-charcoal" }
  };

  const activeColor = colors[accentColor] || colors.indigo;
  const { personal = {}, work = [], education = [], skills = [], projects = [], certifications = [] } = data;

  const contactItems = [];
  if (personal.email) contactItems.push(personal.email);
  if (personal.phone) contactItems.push(personal.phone);
  if (personal.location) contactItems.push(personal.location);
  if (personal.website) contactItems.push(personal.website.replace(/^https?:\/\/(www\.)?/, ""));
  if (personal.linkedin) contactItems.push(`linkedin.com/in/${personal.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "")}`);

  return (
    <div className="w-full h-full res-bg-white res-text-main font-serif text-[11px] leading-relaxed p-10 min-h-[1123px]">
      {/* Header Info */}
      <div className="text-center space-y-2 mb-6">
        {personal.name && (
          <h1 className="text-2xl font-bold tracking-wide res-text-dark font-serif">
            {personal.name.toUpperCase()}
          </h1>
        )}
        {personal.title && (
          <p className={`text-xs font-semibold tracking-widest uppercase ${activeColor.text}`}>
            {personal.title}
          </p>
        )}
        {contactItems.length > 0 && (
          <div className="text-[10px] res-text-muted font-semibold flex flex-wrap justify-center gap-x-2 gap-y-1">
            {contactItems.map((item, idx) => (
              <span key={idx} className="inline-flex items-center">
                {item}
                {idx < contactItems.length - 1 && <span className="mx-2 res-text-light select-none">|</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        {/* Professional Summary */}
        {personal.summary && (
          <div className="space-y-1.5">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b-2 ${activeColor.border} pb-0.5 res-text-dark`}>
              Professional Summary
            </h2>
            <p className="res-text-main text-justify leading-relaxed whitespace-pre-line font-serif">
              {personal.summary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {work.length > 0 && (
          <div className="space-y-3">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b-2 ${activeColor.border} pb-0.5 res-text-dark`}>
              Experience
            </h2>
            <div className="space-y-4">
              {work.map((item, index) => (
                <div key={index} className="space-y-1 page-break-avoid">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold res-text-dark text-[11.5px]">
                      {item.position} <span className="font-normal italic res-text-main">at {item.company}</span>
                    </h3>
                    <span className="text-[10px] res-text-muted font-bold">
                      {item.startDate} - {item.current ? "Present" : item.endDate} | {item.location}
                    </span>
                  </div>
                  {item.description && (
                    <p className="res-text-main leading-relaxed whitespace-pre-line text-justify pl-3 border-l res-border-light">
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
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b-2 ${activeColor.border} pb-0.5 res-text-dark`}>
              Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={index} className="space-y-1 page-break-avoid">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold res-text-dark text-[11.5px]">
                      {project.title}
                      {project.technologies && (
                        <span className="font-normal italic res-text-muted text-[10px] ml-2">
                          ({project.technologies})
                        </span>
                      )}
                    </h3>
                    {project.link && (
                      <span className="text-[10px] text-indigo-600 font-medium">
                        {project.link.replace(/^https?:\/\/(www\.)?/, "")}
                      </span>
                    )}
                  </div>
                  {project.description && (
                    <p className="res-text-main leading-relaxed whitespace-pre-line text-justify pl-3 border-l res-border-light">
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
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b-2 ${activeColor.border} pb-0.5 res-text-dark`}>
              Education
            </h2>
            <div className="space-y-3">
              {education.map((item, index) => (
                <div key={index} className="flex justify-between items-baseline page-break-avoid">
                  <div>
                    <h3 className="font-bold res-text-dark text-[11.5px]">
                      {item.institution}
                    </h3>
                    <p className="res-text-main font-medium italic text-[10.5px]">
                      {item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ""}
                    </p>
                    {item.description && (
                      <p className="res-text-muted mt-1 whitespace-pre-line pl-3 border-l res-border-light">{item.description}</p>
                    )}
                  </div>
                  <div className="text-right text-[10px] res-text-muted font-bold shrink-0">
                    <p>{item.startDate} - {item.endDate}</p>
                    <p className="font-normal res-text-light">{item.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="space-y-1.5">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b-2 ${activeColor.border} pb-0.5 res-text-dark`}>
              Skills
            </h2>
            <p className="res-text-main leading-relaxed font-serif">
              <span className="font-bold res-text-dark">Technical Expertise: </span>
              {skills.join(", ")}
            </p>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="space-y-3">
            <h2 className={`text-xs font-bold uppercase tracking-wider border-b-2 ${activeColor.border} pb-0.5 res-text-dark`}>
              Certifications
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {certifications.map((cert, index) => (
                <div key={index} className="page-break-avoid">
                  <span className="font-bold res-text-dark">{cert.name}</span>
                  <span className="res-text-muted text-[10px]"> — {cert.issuer} ({cert.date})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
