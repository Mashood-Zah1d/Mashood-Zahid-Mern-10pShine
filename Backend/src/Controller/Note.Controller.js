import Note from "../Model/Note.Model.js";
import ApiError from "../Utils/ApiError.js";
import ApiResponse from "../Utils/ApiResponse.js";

// Create Note
export const CreateNote = (NoteModel = Note) => async (req, res) => {
  const { title, content, tags, isPublic } = req.body;

  if (!title || !content) {
    throw new ApiError(400, "Please Provide Complete Details");
  }

  const user = req.user;

  const note = await NoteModel.create({
    title,
    content,
    tags,
    userId: user._id,
    isPublic,
  });

  return res.status(201).json(new ApiResponse(201, note, "Note Created Successfully"));
};

// Get Note by ID for Edit
export const getEditNoteInfo = (NoteModel = Note) => async (req, res) => {
  const id = req.query.id;
  if (!id) throw new ApiError(400, "Invalid Information Passed");

  const note = await NoteModel.findById(id);
  if (!note) throw new ApiError(404, "Unable To Find User Note");

  return res.status(200).json(new ApiResponse(200, note, "Note Found Successfully"));
};

// Get Note by ID
export const getNoteById = (NoteModel = Note) => async (req, res) => {
  const id = req.query.id;
  if (!id) throw new ApiError(400, "Invalid Information Passed");

  const note = await NoteModel.findById(id);
  if (!note) throw new ApiError(404, "Unable To Find User Note");

  return res.status(200).json(new ApiResponse(200, note, "Note Found Successfully"));
};

// Edit Note
export const editNoteInfo = (NoteModel = Note) => async (req, res) => {
  const { id, title, content, tags, isPublic } = req.body;
  if (!id) throw new ApiError(400, "Note ID is required");

  const note = await NoteModel.findById(id);
  if (!note) throw new ApiError(404, "Unable To Find Note!");

  const updatedData = { title, content, tags, isPublic };
  const updatedNote = await NoteModel.findByIdAndUpdate(id, updatedData, { new: true });

  return res.status(200).json(new ApiResponse(200, updatedNote, "Note Edited Successfully"));
};

// Toggle Archived
export const isArchived = (NoteModel = Note) => async (req, res) => {
  const id = req.query.id;
  if (!id) throw new ApiError(400, "Incomplete Info Passed!");

  const note = await NoteModel.findById(id);
  if (!note) throw new ApiError(404, "Note Not Found!");

  note.isArchived = !note.isArchived;
  await note.save({ validateBeforeSave: false });

  return res.status(200).json(new ApiResponse(200, note, "Note Archived/Unarchived Successfully"));
};

// Toggle Pinned
export const isPinned = (NoteModel = Note) => async (req, res) => {
  const id = req.query.id;
  if (!id) throw new ApiError(400, "Incomplete Info Passed!");

  const note = await NoteModel.findById(id);
  if (!note) throw new ApiError(404, "Note Not Found!");

  note.isPinned = !note.isPinned;
  await note.save({ validateBeforeSave: false });

  return res.status(200).json(new ApiResponse(200, note, "Note Pinned/Unpinned Successfully"));
};

// Toggle Public
export const isPublic = (NoteModel = Note) => async (req, res) => {
  const id = req.query.id;
  if (!id) throw new ApiError(400, "Incomplete Info Passed!");

  const note = await NoteModel.findById(id);
  if (!note) throw new ApiError(404, "Note Not Found!");

  note.isPublic = !note.isPublic;
  await note.save({ validateBeforeSave: false });

  return res.status(200).json(new ApiResponse(200, note, "Note Public/Private Toggled Successfully"));
};

// Show Public Notes
export const showPublicNote = (NoteModel = Note) => async (req, res) => {
  const notes = await NoteModel.find({ userId: req.user._id, isPublic: true });
  if (!notes || notes.length === 0) throw new ApiError(404, "No Public Notes Found");

  return res.status(200).json(new ApiResponse(200, notes, "Public Notes"));
};

// Show Private Notes
export const showPrivateNote = (NoteModel = Note) => async (req, res) => {
  const notes = await NoteModel.find({ userId: req.user._id, isPublic: false });
  if (!notes || notes.length === 0) throw new ApiError(404, "No Private Notes Found");

  return res.status(200).json(new ApiResponse(200, notes, "Private Notes"));
};

// Show Archived Notes
export const showArchived = (NoteModel = Note) => async (req, res) => {
  const notes = await NoteModel.find({ userId: req.user._id, isArchived: true });
  if (!notes || notes.length === 0) throw new ApiError(404, "No Archived Notes Found");

  return res.status(200).json(new ApiResponse(200, notes, "Archived Notes"));
};

// Get All Notes
export const getAllNote = (NoteModel = Note) => async (req, res) => {
  const notes = await NoteModel.find();
  if (!notes || notes.length === 0) throw new ApiError(404, "No Notes Found");

  return res.status(200).json(new ApiResponse(200, notes, "All Notes"));
};

// Delete Note
export const deleteNote = (NoteModel = Note) => async (req, res) => {
  const id = req.query.id;
  if (!id) throw new ApiError(400, "Note ID is required");

  const deletedNote = await NoteModel.findOneAndDelete({ userId: req.user._id, _id: id });
  if (!deletedNote) throw new ApiError(500, "Failed to Delete Note");

  return res.status(200).json(new ApiResponse(200, {}, "Note Deleted Successfully"));
};
