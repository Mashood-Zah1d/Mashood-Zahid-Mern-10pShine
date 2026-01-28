import api from "../Api/api.js";

/* ================= CREATE NOTE ================= */
export const createNote = async (title, content, tags, isPublic) => {
  try {
    const res = await api.post("notes/addNote", {
      title,
      content,
      tags
    });
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= GET ALL NOTES ================= */
export const getAllNotes = async () => {
  try {
    const res = await api.get("notes/getAllNote");
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= GET NOTE FOR EDIT ================= */
export const getEditNoteInfo = async (id) => {
  try {
    const res = await api.get(`notes/getEditNote?id=${id}`);
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

export const getNoteById = async (id) => {
  try {
    const res = await api.get(`notes/NoteDetail?id=${id}`);
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= EDIT NOTE ================= */
export const editNote = async (id, title, content, tags, isPublic) => {
  try {
    const res = await api.post("notes/editNote", {
      id,
      title,
      content,
      tags,
      isPublic
    });
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= ARCHIVE / UNARCHIVE ================= */
export const toggleArchiveNote = async (id) => {
  try {
    const res = await api.patch(`notes/archiveNote?id=${id}`);
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= PIN / UNPIN ================= */
export const togglePinNote = async (id) => {
  try {
    const res = await api.patch(`notes/pinNote?id=${id}`);
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= SHOW ARCHIVED NOTES ================= */
export const getArchivedNotes = async () => {
  try {
    const res = await api.get("notes/getArchiveNote");
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};

/* ================= DELETE NOTE ================= */
export const deleteNote = async (id) => {
  try {
    const res = await api.delete(`notes/deleteNote?id=${id}`);
    return res.data;
  } catch (error) {
    console.log(error.message);
  }
};
