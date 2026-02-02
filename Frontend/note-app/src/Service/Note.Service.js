import api from "../Api/api.js";

export const createNote = async (title, content, tags, isPublic) => {
  try {
    const res = await api.post("notes/addNote", { title, content, tags, isPublic });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to create note");
  }
};

export const getAllNotes = async () => {
  try {
    const res = await api.get("notes/getAllNote");
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to fetch notes");
  }
};

export const getEditNoteInfo = async (id) => {
  try {
    const res = await api.get(`notes/getEditNote?id=${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to fetch note for edit");
  }
};

export const getNoteById = async (id) => {
  try {
    const res = await api.get(`notes/NoteDetail?id=${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to fetch note details");
  }
};

export const editNote = async (id, title, content, tags, isPublic) => {
  try {
    const res = await api.post("notes/editNote", { id, title, content, tags, isPublic });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to edit note");
  }
};

export const toggleArchiveNote = async (id) => {
  try {
    const res = await api.patch(`notes/archiveNote?id=${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to toggle archive");
  }
};

export const togglePinNote = async (id) => {
  try {
    const res = await api.patch(`notes/pinNote?id=${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to toggle pin");
  }
};

export const getArchivedNotes = async () => {
  try {
    const res = await api.get("notes/getArchiveNote");
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to fetch archived notes");
  }
};

export const deleteNote = async (id) => {
  try {
    const res = await api.delete(`notes/deleteNote?id=${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Failed to delete note");
  }
};
