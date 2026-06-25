import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";
import { FileText, Plus, Trash2, Edit3, LogOut, Loader2, Calendar } from "lucide-react";

export default function Dashboard({ onSelectResume }) {
  const { user, logout } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (!user) return;

    // Set up real-time listener for user's resumes
    const q = query(
      collection(db, "resumes"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = [];
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() });
        });
        // Sort client-side by updatedAt descending to prevent index requirement
        list.sort((a, b) => {
          const valA = a.updatedAt?.seconds || (a.updatedAt?.toDate ? a.updatedAt.toDate().getTime() : 0);
          const valB = b.updatedAt?.seconds || (b.updatedAt?.toDate ? b.updatedAt.toDate().getTime() : 0);
          return valB - valA;
        });
        setResumes(list);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching resumes: ", error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user]);

  async function handleCreateResume(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      setCreating(true);
      const defaultData = {
        personal: {
          name: "",
          title: "",
          email: user.email || "",
          phone: "",
          location: "",
          website: "",
          github: "",
          linkedin: "",
          summary: ""
        },
        work: [],
        education: [],
        skills: [],
        projects: [],
        certifications: [],
        template: "modern",
        accentColor: "indigo"
      };

      const docRef = await addDoc(collection(db, "resumes"), {
        userId: user.uid,
        title: newTitle.trim(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        data: defaultData
      });

      setNewTitle("");
      setIsModalOpen(false);
      onSelectResume(docRef.id);
    } catch (err) {
      console.error("Error creating resume: ", err);
      alert("Failed to create resume: " + err.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleDeleteResume(id, title) {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      setDeletingId(id);
      await deleteDoc(doc(db, "resumes", id));
    } catch (err) {
      console.error("Error deleting resume: ", err);
      alert("Failed to delete resume: " + err.message);
    } finally {
      setDeletingId(null);
    }
  }

  function formatTime(timestamp) {
    if (!timestamp) return "Just now";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 glass border-b border-slate-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-xl">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-outfit">
              Resume<span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">Craft</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs text-slate-400">Logged in as</span>
              <span className="text-sm font-semibold text-slate-200">{user.email}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-slate-900 hover:bg-rose-500/10 hover:text-rose-400 border border-slate-800 hover:border-rose-500/20 text-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight font-outfit">
              Your Resumes
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Select an existing resume or create a new template to get started
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-505 hover:to-pink-505 hover:opacity-90 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-600/10 transition-all transform hover:scale-[1.01] text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Create New</span>
          </button>
        </div>

        {/* Dashboard Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            <p className="text-slate-500 text-sm">Loading your resumes...</p>
          </div>
        ) : resumes.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-2xl py-20 text-center px-4 bg-slate-900/20">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-full text-slate-500 mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-200">No resumes found</h3>
            <p className="text-slate-500 max-w-sm mt-1 text-sm">
              Create your very first resume to begin crafting a professional resume!
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-6 flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Resume</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                onClick={() => onSelectResume(resume.id)}
                className="group relative flex flex-col justify-between bg-slate-900 border border-slate-800/80 rounded-2xl p-6 hover:border-indigo-500/50 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-slate-950 border border-slate-800 group-hover:border-indigo-500/30 group-hover:bg-indigo-500/5 rounded-xl transition-colors">
                      <FileText className="w-6 h-6 text-indigo-400" />
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteResume(resume.id, resume.title);
                      }}
                      disabled={deletingId === resume.id}
                      className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors disabled:opacity-50"
                      title="Delete Resume"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors truncate">
                    {resume.title}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-500 text-xs mt-3">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Updated {formatTime(resume.updatedAt)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/60 pt-4 mt-6">
                  <span className="text-xs text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Edit Document <Edit3 className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs text-slate-500 uppercase tracking-wide font-medium bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                    {resume.data?.template || "modern"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Create New Resume Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass max-w-md w-full rounded-2xl border border-slate-800/80 p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-white mb-2 font-outfit">
              Create New Resume
            </h3>
            <p className="text-slate-400 text-xs mb-6">
              Enter a name for your resume. You can change this title later.
            </p>

            <form onSubmit={handleCreateResume} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Resume Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Software Engineer Resume"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white rounded-xl py-3 px-4 outline-none transition-all placeholder:text-slate-600 text-sm"
                  autoFocus
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setNewTitle("");
                  }}
                  className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating || !newTitle.trim()}
                  className="bg-gradient-to-r from-indigo-600 to-pink-600 hover:opacity-90 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {creating && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Create</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
