import React, { useEffect, useState } from "react";
import { Container, NoteCard } from "../Components";
import {
  getAllNotes,
  togglePinNote,
  toggleArchiveNote,
} from "../Service/Note.Service";
import { useSelector } from "react-redux";

function Home() {
  const [notes, setNotes] = useState([]);
  const [activePanel, setActivePanel] = useState("my"); // "my" or "others"
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("latest"); // latest or edited

  const userData = useSelector((state) => state.auth.userData);
  const userId = userData?._id;

  // Fetch notes from backend
  const fetchNotes = async () => {
    if (!userId) return;
    try {
      const res = await getAllNotes();
      if (res?.data) setNotes(res.data);
    } catch (error) {
      console.error("Failed to fetch notes:", error.message);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [userId]);

  // Pin/unpin handler
  const handlePin = async (id) => {
    try {
      const res = await togglePinNote(id);
      if (!res?.data) return;

      setNotes((prev) =>
        prev.map((note) =>
          note._id === id ? { ...note, ...res.data } : note
        )
      );
    } catch (error) {
      console.error("Failed to toggle pin:", error.message);
    }
  };

  // Archive/unarchive handler
  const handleArchive = async (id) => {
    try {
      const res = await toggleArchiveNote(id);
      if (!res?.data) return;

      setNotes((prev) =>
        prev.map((note) =>
          note._id === id ? { ...note, ...res.data } : note
        )
      );
    } catch (error) {
      console.error("Failed to toggle archive:", error.message);
    }
  };

  // Filter + search + sort
  const filteredNotes = notes
    .filter((note) => {
      if (!note.userId || !userId) return false;

      if (activePanel === "my") {
        return note.userId.toString() === userId.toString();
      }

      if (activePanel === "others") {
        return note.userId.toString() !== userId.toString() && note.isPublic === true;
      }

      return false;
    })
    .filter((note) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        note.title?.toLowerCase().includes(q) ||
        note.tags?.some((t) => t.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      // pinned first
      if (a.isPinned !== b.isPinned) {
        return b.isPinned - a.isPinned;
      }

      // then sort by selected filter
      if (filter === "latest") return new Date(b.createdAt) - new Date(a.createdAt);
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

  if (!userData) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Loading user...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white">
      {/* Header */}
      <header className="py-6 px-8 border-b border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold mb-4 md:mb-0">
          My Notes App 📝
        </h1>

        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search notes..."
            className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="latest">Latest Created</option>
            <option value="edited">Last Edited</option>
          </select>
        </div>
      </header>

      {/* Panels */}
      <div className="flex justify-center mt-6 gap-4">
        <button
          onClick={() => setActivePanel("my")}
          className={`px-6 py-2 rounded-xl font-semibold ${
            activePanel === "my"
              ? "bg-indigo-600"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >
          My Posts
        </button>

        <button
          onClick={() => setActivePanel("others")}
          className={`px-6 py-2 rounded-xl font-semibold ${
            activePanel === "others"
              ? "bg-indigo-600"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >
          Other Posts
        </button>
      </div>

      {/* Notes */}
      <Container className="mt-8">
        <div className="flex flex-wrap -m-2 py-8">
          {filteredNotes.length ? (
            filteredNotes.map((note) => (
              <div
                key={note._id}
                className="p-2 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4"
              >
                <NoteCard
                  {...note}
                  showPin={activePanel === "my"}
                  showArchive={activePanel === "my"}
                  onPin={() => handlePin(note._id)}
                  onArchive={() => handleArchive(note._id)}
                />
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center w-full mt-8">
              No notes found.
            </p>
          )}
        </div>
      </Container>
    </div>
  );  
}

export default Home;
