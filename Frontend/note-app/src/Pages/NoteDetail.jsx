import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getNoteById, deleteNote } from "../Service/Note.Service.js";
import { FaEdit, FaShareAlt, FaTrash } from "react-icons/fa";

function NoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);
  const currentUserId = userData?._id;

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getNoteById(id);
        if (!data?.data) {
          setError("Note not found");
        } else {
          setNote(data.data);
        }
      } catch (err) {
        setError(err.message || "Failed to fetch note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const isOwner =
    currentUserId &&
    note?.userId &&
    note.userId.toString() === currentUserId.toString();

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      setDeleting(true);
      await deleteNote(note._id);
      navigate(-1);
    } catch (err) {
      setError(err.message || "Failed to delete note");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0e1f] via-[#0f172a] to-[#111827] text-gray-400 font-medium text-lg">
        Loading note...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0e1f] via-[#0f172a] to-[#111827] text-red-400 font-semibold text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1f] via-[#0f172a] to-[#111827] px-4 py-12">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-gray-400 hover:text-indigo-400 transition-all duration-300 font-medium"
          >
            ← Back
          </button>

          <div className="flex items-center gap-3">
            {note.isPublic && (
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full backdrop-blur-md border border-emerald-400/30 shadow-md">
                🌍 Public
              </span>
            )}

            {isOwner && (
              <button
                onClick={() => navigate(`/edit-note/${note._id}`)}
                className="p-2 rounded-full bg-indigo-600/20 hover:bg-indigo-500/40 shadow-md transition-all duration-300 hover:scale-110 text-white"
                title="Edit Note"
              >
                <FaEdit />
              </button>
            )}

            {isOwner && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="p-2 rounded-full bg-red-600/20 hover:bg-red-500/40 shadow-md transition-all duration-300 hover:scale-110 text-white"
                title="Delete Note"
              >
                {deleting ? "Deleting..." : <FaTrash />}
              </button>
            )}

            <button
              className="p-2 rounded-full bg-indigo-600/20 hover:bg-indigo-500/40 shadow-md transition-all duration-300 hover:scale-110 text-white"
              title="Share Note"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
              }}
            >
              <FaShareAlt />
            </button>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl p-8 space-y-6 transition-all duration-300 hover:shadow-3xl hover:scale-[1.01]">

          <h1 className="text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
            {note.title}
          </h1>

          {note.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {note.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-sm font-medium
                    bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 shadow-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div
            className="prose prose-invert prose-indigo max-w-none break-words leading-relaxed text-gray-200"
            dangerouslySetInnerHTML={{ __html: note.content }}
          />
        </div>
      </div>
    </div>
  );
}

export default NoteDetail;


