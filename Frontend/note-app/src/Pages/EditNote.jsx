import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEditNoteInfo } from "../Service/Note.Service";
import { NoteForm } from "../Components/index";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const data = await getEditNoteInfo(id);
        if (data) setNote(data);
      } catch (error) {
        console.error("Failed to fetch note:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e1f] via-[#0f172a] to-[#111827] flex items-center justify-center text-gray-400">
        Loading note...
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e1f] via-[#0f172a] to-[#111827] flex items-center justify-center text-red-400">
        Note not found.
      </div>
    );
  }

  return (
        <NoteForm note={note} />

  );
}

export default EditNote;
