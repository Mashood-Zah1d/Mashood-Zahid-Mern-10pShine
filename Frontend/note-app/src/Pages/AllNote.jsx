import React, { useEffect, useState } from "react";
import { getAllNotes } from "../Service/Note.Service";
import { Container, NoteCard as NoteCardComponent } from "../Components/index";

function AllNote() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all notes on mount
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const data = await getAllNotes();
        if (data) {
          setNotes(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch notes:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading notes...
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No notes found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <Container>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">All Notes</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes?.map((note) => (
            <NoteCardComponent
              key={note._id}
              title={note.title}
              content={note.content}
              tags={note.tags}
              createdAt={note.createdAt}
              isPinned={note.isPinned}
              isArchived={note.isArchived}
              _id={note._id}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllNote;
