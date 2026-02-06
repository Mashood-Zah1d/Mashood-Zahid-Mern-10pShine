import React from "react";
import { Link } from "react-router-dom";

function NoteCard({
  _id,
  title,
  content,
  tags,
  isPinned = false,
  isArchived = false,

  // action handlers
  onPin,
  onArchive,

  // control flags
  showPin = true,
  showArchive = true,
}) {
  return (
    <Link to={`/noteDetail/${_id}`} className="block h-full group">
      <div
        className={`
          relative h-full flex flex-col rounded-2xl p-5 cursor-pointer
          bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617]
          border border-white/10
          transition-all duration-300
          hover:-translate-y-1 hover:shadow-2xl
          ${isPinned ? "ring-1 ring-indigo-500/40 shadow-indigo-500/20" : ""}
          ${isArchived ? "opacity-50 grayscale" : ""}
        `}
      >
        {/* Soft glow overlay */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Top Right Actions */}
        {(showPin || showArchive) && (
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            {/* Pin */}
            {showPin && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onPin && onPin(_id);
                }}
                className={`p-2 rounded-full backdrop-blur-md transition-all
                  ${
                    isPinned
                      ? "bg-indigo-500/20 text-indigo-400"
                      : "bg-white/5 text-gray-400 hover:bg-indigo-500/20 hover:text-indigo-400"
                  }
                `}
                title={isPinned ? "Unpin" : "Pin"}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill={isPinned ? "currentColor" : "none"}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>
            )}

            {/* Archive */}
            {showArchive && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onArchive && onArchive(_id);
                }}
                className="p-2 rounded-full bg-white/5 text-gray-400 hover:bg-red-500/20 hover:text-red-400 transition-all"
                title="Archive"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                  />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Pinned Badge */}
        {isPinned && (
          <div className="absolute top-4 left-4 text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
            📌 PINNED
          </div>
        )}

        {/* Content */}
        <div className="flex-1 mt-6">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1 group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>

          {/* Tags */}
          {tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-full text-xs font-medium
                    bg-white/5 text-gray-300 border border-white/10"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Content Preview */}
          <p className="text-sm text-gray-400 line-clamp-4 leading-relaxed whitespace-pre-line">
            {content?.replace(/<[^>]*>?/gm, "")}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-xs text-gray-500">
          <span>Last edited • {new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
}

export default NoteCard;
