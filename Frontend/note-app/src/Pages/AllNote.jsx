import React, { useEffect, useState } from "react";
import { getAllNotes } from "../Service/Note.Service";
import { Container, NoteCard as NoteCardComponent } from "../Components";

function AllNote() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await getAllNotes();
      if (res?.data) setNotes(res.data);
    } catch (error) {
      console.error("Failed to fetch notes:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const sortedNotes = [...notes].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 bg-gray-900">
        Loading notes...
      </div>
    );
  }

  if (!notes.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 bg-gray-900">
        No notes found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <Container>
        <h1 className="text-3xl font-bold text-white mb-6">
          All Notes
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedNotes.map((note) => (
            <NoteCardComponent
              key={note._id}
              {...note}
              showPin={false}
              showArchive={false}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllNote;
