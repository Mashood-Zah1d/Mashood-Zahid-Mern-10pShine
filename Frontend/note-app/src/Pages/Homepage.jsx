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
  const [activePanel, setActivePanel] = useState("my"); 
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("latest"); 
  const userData = useSelector((state) => state.auth.userData);
  const userId = userData?._id;

  // Fetch notes only when userId is available
  const fetchNotes = async () => {
    if (!userId) return; // prevent fetching if user not loaded
    const res = await getAllNotes();
    if (res?.data) setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, [userId]);

  const handlePin = async (id) => {
    const res = await togglePinNote(id);
    if (!res?.data) return;
    const updatedFields = res.data;
    setNotes((prev) =>
      prev.map((note) => (note._id === id ? { ...note, ...updatedFields } : note))
    );
  };

  const handleArchive = async (id) => {
    const res = await toggleArchiveNote(id);
    if (!res?.data) return;
    const updatedFields = res.data;
    setNotes((prev) =>
      prev.map((note) => (note._id === id ? { ...note, ...updatedFields } : note))
    );
  };

  // Filter notes safely
  const filteredNotes = notes
    .filter((note) => {
      if (!note.userId || !userId) return false; // safety check
      if (activePanel === "my") return note.userId.toString() === userId.toString();
      else return note.userId.toString() !== userId.toString();
    })
    .filter((note) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        note.title?.toLowerCase().includes(q) ||
        (note.tags && note.tags.some((t) => t.toLowerCase().includes(q)))
      );
    })
    .sort((a, b) => {
      if (filter === "latest") return new Date(b.createdAt) - new Date(a.createdAt);
      else return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

  // Show loading until userData is ready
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
        <h1 className="text-3xl font-bold mb-4 md:mb-0">My Notes App 📝</h1>

        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <input
            type="text"
            placeholder="Search notes by title or keyword..."
            className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="latest">Latest Created</option>
            <option value="edited">Last Edited</option>
          </select>
        </div>
      </header>

      {/* Panel Buttons */}
      <div className="flex justify-center mt-6 gap-4">
        <button
          className={`px-6 py-2 rounded-xl font-semibold ${
            activePanel === "my"
              ? "bg-indigo-600 text-white"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
          onClick={() => setActivePanel("my")}
        >
          My Posts
        </button>
        <button
          className={`px-6 py-2 rounded-xl font-semibold ${
            activePanel === "others"
              ? "bg-indigo-600 text-white"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
          onClick={() => setActivePanel("others")}
        >
          Other Posts
        </button>
      </div>

      {/* Notes Display */}
      <Container className="mt-8">
        <div className="flex flex-wrap -m-2">
          {filteredNotes.length ? (
            filteredNotes.map((note) => (
              <div key={note._id} className="p-2 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4">
                <NoteCard
                  {...note}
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
