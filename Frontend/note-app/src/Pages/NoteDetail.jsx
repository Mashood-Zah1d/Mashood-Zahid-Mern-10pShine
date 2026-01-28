import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getNoteById } from "../Service/Note.Service.js";
import { FaEdit, FaShareAlt } from "react-icons/fa";

function NoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const data = await getNoteById(id);
        setNote(data?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0e1f] flex items-center justify-center text-gray-400">
        Loading note...
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-[#0a0e1f] flex items-center justify-center text-red-400">
        Note not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1f] via-[#0f172a] to-[#111827] px-4 py-12 text-gray-200">
      <div className="max-w-4xl mx-auto">

        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-gray-400 hover:text-indigo-400 transition"
          >
            ← Back
          </button>

          <div className="flex items-center gap-2">
            {note.isPublic && (
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full backdrop-blur-md border border-emerald-400/30">
                🌍 Public
              </span>
            )}
            <button
              onClick={() => navigate(`/edit-note/${note._id}`)}
              className="p-2 rounded-full bg-indigo-600/20 hover:bg-indigo-500/40 transition text-white shadow-md"
              title="Edit Note"
            >
              <FaEdit />
            </button>
            <button
              className="p-2 rounded-full bg-indigo-600/20 hover:bg-indigo-500/40 transition text-white shadow-md"
              title="Share Note"
              onClick={() => navigator.clipboard.writeText(window.location.href)}
            >
              <FaShareAlt />
            </button>
          </div>
        </div>

        {/* Note Card */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl p-8 space-y-6 transition-all hover:shadow-3xl hover:scale-[1.01] duration-300">

          {/* Title */}
          <h1 className="text-5xl font-extrabold text-white mb-4 leading-tight drop-shadow-md">
            {note.title}
          </h1>

          {/* Tags - left aligned */}
          {note.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {note.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-sm font-medium
                    bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-600/30 cursor-pointer transition"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="space-y-6 text-gray-200">

            <div
              className="prose prose-invert prose-indigo max-w-none break-words leading-relaxed"
              dangerouslySetInnerHTML={{ __html: note.content }}
            />

          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteDetail;
