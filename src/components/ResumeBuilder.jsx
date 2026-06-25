import React, { useEffect, useState, useRef } from "react";
import { db } from "../firebase/config";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { 
  ArrowLeft, Save, Download, Loader2, Sparkles, 
  User, Briefcase, GraduationCap, Award, FolderGit2, CheckSquare, ChevronRight 
} from "lucide-react";

// Form Sections
import PersonalDetails from "./FormSections/PersonalDetails";
import WorkExperience from "./FormSections/WorkExperience";
import Education from "./FormSections/Education";
import Skills from "./FormSections/Skills";
import Projects from "./FormSections/Projects";
import Certifications from "./FormSections/Certifications";

// Templates
import ModernTemplate from "./Templates/ModernTemplate";
import ClassicTemplate from "./Templates/ClassicTemplate";
import MinimalTemplate from "./Templates/MinimalTemplate";

// PDF export
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

export default function ResumeBuilder({ resumeId, onBack }) {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Saved"); // "Saved", "Saving...", "Unsaved changes"
  const [activeTab, setActiveTab] = useState("personal");
  const [activeView, setActiveView] = useState("edit"); // "edit" or "preview" (for mobile)
  
  // Local states for fields to allow smooth typing before db sync
  const [resumeData, setResumeData] = useState(null);
  const [resumeTitle, setResumeTitle] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const previewRef = useRef(null);
  const timerRef = useRef(null);

  // Colors available for templates
  const accentColors = [
    { id: "indigo", name: "Indigo", class: "bg-indigo-600 hover:ring-indigo-600/30" },
    { id: "blue", name: "Blue", class: "bg-blue-600 hover:ring-blue-600/30" },
    { id: "violet", name: "Violet", class: "bg-violet-600 hover:ring-violet-600/30" },
    { id: "emerald", name: "Emerald", class: "bg-emerald-600 hover:ring-emerald-600/30" },
    { id: "rose", name: "Rose", class: "bg-rose-600 hover:ring-rose-600/30" },
    { id: "amber", name: "Amber", class: "bg-amber-600 hover:ring-amber-600/30" },
    { id: "charcoal", name: "Charcoal", class: "bg-slate-800 hover:ring-slate-800/30" }
  ];

  // Fetch Resume Data on load
  useEffect(() => {
    async function loadResume() {
      try {
        setLoading(true);
        const docRef = doc(db, "resumes", resumeId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setResume(data);
          setResumeTitle(data.title || "Untitled Resume");
          setResumeData(data.data || {});
        } else {
          alert("Resume not found.");
          onBack();
        }
      } catch (err) {
        console.error("Error loading resume: ", err);
        alert("Failed to load resume: " + err.message);
      } finally {
        setLoading(false);
      }
    }
    loadResume();
  }, [resumeId]);

  // Debounced Auto-Save
  useEffect(() => {
    if (!resumeData || loading) return;

    setSaveStatus("Unsaved changes");

    // Clear previous timer
    if (timerRef.current) clearTimeout(timerRef.current);

    // Set new timer
    timerRef.current = setTimeout(() => {
      saveResume(resumeData, resumeTitle);
    }, 1500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [resumeData, resumeTitle]);

  async function saveResume(dataToSave, titleToSave) {
    if (!resumeId) return;
    try {
      setSaving(true);
      setSaveStatus("Saving...");
      const docRef = doc(db, "resumes", resumeId);
      await updateDoc(docRef, {
        title: titleToSave,
        data: dataToSave,
        updatedAt: serverTimestamp()
      });
      setSaveStatus("Saved");
    } catch (err) {
      console.error("Error saving resume: ", err);
      setSaveStatus("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  // Force Save Immediately
  function handleManualSave() {
    if (timerRef.current) clearTimeout(timerRef.current);
    saveResume(resumeData, resumeTitle);
  }

  // PDF Download Action
  async function handleDownloadPDF() {
    const element = previewRef.current;
    if (!element) return;

    let parent = null;
    let grandparent = null;
    let originalParentStyle = "";
    let originalGrandparentStyle = "";
    let originalGrandparentClass = "";

    try {
      setSaving(true);
      setSaveStatus("Generating PDF...");

      parent = element.parentElement; // scaled wrapper
      grandparent = parent ? parent.parentElement : null; // scroll pane container

      if (grandparent && parent) {
        originalParentStyle = parent.getAttribute("style") || "";
        originalGrandparentStyle = grandparent.getAttribute("style") || "";
        originalGrandparentClass = grandparent.className;

        // Force rendering in layout tree, but shift off-screen so user doesn't see visual glitching
        grandparent.style.display = "flex";
        grandparent.style.position = "fixed";
        grandparent.style.left = "-9999px";
        grandparent.style.top = "0";
        grandparent.style.width = "794px";
        grandparent.style.height = "auto";
        grandparent.style.zIndex = "-1000";

        // Remove any transforms during capture to prevent distorted rendering coordinates
        parent.style.transform = "none";
        parent.style.scale = "none";
      }

      // Measure true layout height now that it's visible in the layout tree
      const scrollHeight = element.scrollHeight || 1123;

      // Set options for html2canvas
      const options = {
        scale: 2, // High definition
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        width: 794,
        height: scrollHeight,
        windowWidth: 794,
        windowHeight: scrollHeight
      };

      const canvas = await html2canvas(element, options);
      console.log("PDF debug - canvas size:", canvas.width, "x", canvas.height);
      const imgData = canvas.toDataURL("image/jpeg", 0.98);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const imgWidth = 210; // A4 dimensions
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      console.log("PDF debug - image dimensions:", imgWidth, "x", imgHeight, "position:", position, "heightLeft:", heightLeft);
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, "", "FAST");
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, "", "FAST");
        heightLeft -= pageHeight;
      }

      pdf.save(`${resumeTitle.trim().replace(/\s+/g, "_") || "resume"}.pdf`);
      setSaveStatus("Saved");
    } catch (err) {
      console.error("Error creating PDF: ", err);
      alert("Failed to export PDF: " + err.message);
      setSaveStatus("Failed PDF export");
    } finally {
      // Restore original styles in all cases
      if (grandparent && parent) {
        if (originalParentStyle) {
          parent.setAttribute("style", originalParentStyle);
        } else {
          parent.removeAttribute("style");
        }

        if (originalGrandparentStyle) {
          grandparent.setAttribute("style", originalGrandparentStyle);
        } else {
          grandparent.removeAttribute("style");
        }
        grandparent.className = originalGrandparentClass;
      }
      setSaving(false);
    }
  }

  // Update nested fields
  function updatePersonal(newPersonal) {
    setResumeData(prev => ({
      ...prev,
      personal: newPersonal
    }));
  }

  function updateField(field, newData) {
    setResumeData(prev => ({
      ...prev,
      [field]: newData
    }));
  }

  function handleTemplateChange(templateId) {
    setResumeData(prev => ({
      ...prev,
      template: templateId
    }));
  }

  function handleColorChange(colorId) {
    setResumeData(prev => ({
      ...prev,
      accentColor: colorId
    }));
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 text-slate-100">
        <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
        <p className="text-slate-400 text-sm font-semibold">Loading editor and document data...</p>
      </div>
    );
  }

  const sections = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "work", label: "Work Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Award },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "certifications", label: "Certifications", icon: CheckSquare }
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col text-slate-100 font-sans">
      {/* Editor Header Bar */}
      <header className="sticky top-0 z-50 glass border-b border-slate-900 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => {
              if (timerRef.current) clearTimeout(timerRef.current);
              saveResume(resumeData, resumeTitle).then(() => onBack());
            }}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-350 hover:text-white transition-all shrink-0"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          
          <div className="flex-1 min-w-0">
            {isEditingTitle ? (
              <input
                type="text"
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => e.key === "Enter" && setIsEditingTitle(false)}
                className="bg-slate-900 border border-indigo-500 rounded-lg px-2 py-1 text-lg font-bold text-white outline-none w-full max-w-xs focus:ring-1 focus:ring-indigo-500"
                autoFocus
              />
            ) : (
              <h1 
                onClick={() => setIsEditingTitle(true)}
                className="text-lg font-bold text-white tracking-tight cursor-pointer hover:bg-slate-900/50 rounded px-2 py-1 -ml-2 select-none truncate max-w-xs flex items-center gap-1.5"
              >
                <span>{resumeTitle}</span>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded uppercase font-medium tracking-wide">Edit</span>
              </h1>
            )}
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`w-2 h-2 rounded-full ${
                saveStatus === "Saved" ? "bg-emerald-500" :
                saveStatus === "Saving..." ? "bg-amber-500 animate-pulse" :
                saveStatus === "Unsaved changes" ? "bg-indigo-400" : "bg-rose-500"
              }`}></span>
              <span className="text-xs text-slate-400 font-semibold">{saveStatus}</span>
            </div>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center flex-wrap gap-4 w-full sm:w-auto justify-end">
          {/* Template Selection */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
            <span className="text-xs font-semibold text-slate-500">Template:</span>
            <select
              value={resumeData.template || "modern"}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="bg-transparent text-sm font-bold text-slate-200 outline-none border-none cursor-pointer pr-1"
            >
              <option value="modern" className="bg-slate-950">Modern</option>
              <option value="classic" className="bg-slate-950">Classic (Serif)</option>
              <option value="minimal" className="bg-slate-950">Minimalist</option>
            </select>
          </div>

          {/* Accent Color Selection */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
            <span className="text-xs font-semibold text-slate-500">Accent:</span>
            <div className="flex items-center gap-1.5">
              {accentColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => handleColorChange(color.id)}
                  className={`w-4 h-4 rounded-full transition-all focus:outline-none ring-offset-slate-900 ${color.class} ${
                    resumeData.accentColor === color.id
                      ? "ring-2 ring-white scale-110"
                      : "opacity-60 hover:opacity-100"
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Manual Save & PDF Downloads */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleManualSave}
              disabled={saving}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline">Save</span>
            </button>
            <button
              onClick={handleDownloadPDF}
              disabled={saving}
              className="bg-gradient-to-r from-indigo-600 to-pink-600 hover:opacity-90 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/10 transition-all flex items-center gap-2"
            >
              {saving && saveStatus.includes("PDF") ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Tab Swapper */}
      <div className="sm:hidden flex border-b border-slate-900 bg-slate-950">
        <button
          onClick={() => setActiveView("edit")}
          className={`flex-1 py-3 text-center text-sm font-semibold border-b-2 ${
            activeView === "edit" ? "border-indigo-500 text-white" : "border-transparent text-slate-400"
          }`}
        >
          Edit Form
        </button>
        <button
          onClick={() => setActiveView("preview")}
          className={`flex-1 py-3 text-center text-sm font-semibold border-b-2 ${
            activeView === "preview" ? "border-indigo-500 text-white" : "border-transparent text-slate-400"
          }`}
        >
          Preview Pane
        </button>
      </div>

      {/* Main Workspace split */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT COLUMN: EDITOR FORM */}
        <div className={`w-full lg:w-[45%] flex border-r border-slate-900/40 bg-slate-950 overflow-hidden ${
          activeView === "edit" ? "flex" : "hidden sm:flex"
        }`}>
          {/* Sub Navigation Sidebar */}
          <div className="w-[80px] sm:w-[100px] border-r border-slate-900 flex flex-col items-center py-6 gap-6 bg-slate-950 shrink-0">
            {sections.map((sec) => {
              const Icon = sec.icon;
              const isActive = activeTab === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveTab(sec.id)}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl transition-all gap-1.5 focus:outline-none w-[60px] sm:w-[75px] ${
                    isActive
                      ? "bg-indigo-600/10 border border-indigo-500/30 text-indigo-400"
                      : "text-slate-500 hover:text-slate-350 hover:bg-slate-900/40 border border-transparent"
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  <span className="text-[9px] sm:text-[10px] font-bold text-center leading-tight truncate w-full">
                    {sec.label.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Form Content container */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {activeTab === "personal" && (
              <PersonalDetails
                data={resumeData.personal || {}}
                onChange={updatePersonal}
              />
            )}
            {activeTab === "work" && (
              <WorkExperience
                data={resumeData.work || []}
                onChange={(newData) => updateField("work", newData)}
              />
            )}
            {activeTab === "education" && (
              <Education
                data={resumeData.education || []}
                onChange={(newData) => updateField("education", newData)}
              />
            )}
            {activeTab === "skills" && (
              <Skills
                data={resumeData.skills || []}
                onChange={(newData) => updateField("skills", newData)}
              />
            )}
            {activeTab === "projects" && (
              <Projects
                data={resumeData.projects || []}
                onChange={(newData) => updateField("projects", newData)}
              />
            )}
            {activeTab === "certifications" && (
              <Certifications
                data={resumeData.certifications || []}
                onChange={(newData) => updateField("certifications", newData)}
              />
            )}

            {/* Bottom Navigator */}
            <div className="flex justify-between items-center border-t border-slate-900 pt-6 mt-8">
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                Editing Section <ChevronRight className="w-3 h-3 text-slate-700" /> {activeTab}
              </span>
              <button
                onClick={() => {
                  const idx = sections.findIndex(s => s.id === activeTab);
                  const nextIdx = (idx + 1) % sections.length;
                  setActiveTab(sections[nextIdx].id);
                }}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
              >
                <span>Next Section</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE PREVIEW PANE */}
        <div className={`flex-1 bg-slate-900/60 overflow-y-auto p-6 md:p-8 flex justify-center items-start ${
          activeView === "preview" ? "flex" : "hidden sm:flex"
        }`}>
          {/* Scroll wrapper for the paper */}
          <div className="shadow-2xl overflow-hidden rounded-xl border border-slate-800 scale-[0.98] origin-top transition-transform duration-300">
            {/* Paper container */}
            <div 
              ref={previewRef}
              id="resume-preview-root"
              className="resume-paper"
            >
              {resumeData.template === "modern" && (
                <ModernTemplate
                  data={resumeData}
                  accentColor={resumeData.accentColor}
                />
              )}
              {resumeData.template === "classic" && (
                <ClassicTemplate
                  data={resumeData}
                  accentColor={resumeData.accentColor}
                />
              )}
              {resumeData.template === "minimal" && (
                <MinimalTemplate
                  data={resumeData}
                  accentColor={resumeData.accentColor}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
