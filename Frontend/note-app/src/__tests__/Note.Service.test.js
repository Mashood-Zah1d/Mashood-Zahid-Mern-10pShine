import { jest } from "@jest/globals";


const mockPost = jest.fn();
const mockGet = jest.fn();
const mockPatch = jest.fn();
const mockDelete = jest.fn();
jest.unstable_mockModule("axios", () => ({
  default: {
    create: jest.fn(() => ({
      post: mockPost,
      get:mockGet,
      patch:mockPatch,
      delete:mockDelete
    })),
  },
}));


const axios = (await import("axios")).default;
const {createNote,getAllNotes,getEditNoteInfo,getNoteById,editNote,toggleArchiveNote,togglePinNote,deleteNote,getArchivedNotes } = await import("../Service/Note.Service");

test("createNote returns data on success", async () => {
  const title = "Test Note";
  const content = "This is a test note.";
  const tags = ["test", "note"];
  const isPublic = true;

  mockPost.mockResolvedValue({
    data: { success: true, noteId: "12345" },
  });

  const result = await createNote(title, content, tags, isPublic);

  expect(mockPost).toHaveBeenCalledWith("notes/addNote", { title, content, tags, isPublic });
  expect(result).toEqual({ success: true, noteId: "12345" });
});

test("createNote throws error message on failure", async () => {
  const title = "Test Note";
  const content = "This is a test note.";
  const tags = ["test", "note"];
  const isPublic = true;

  mockPost.mockRejectedValue({
    response: { data: { message: "Title is required" } },
  });

  await expect(createNote(title, content, tags, isPublic)).rejects.toThrow("Title is required");
});

test("getAllNotes returns data on success", async () => {
  mockGet.mockResolvedValue({
    data: [
      { id: "1", title: "Note 1", content: "Content 1" },
      { id: "2", title: "Note 2", content: "Content 2" },
    ],
  });

  const result = await getAllNotes();

  expect(mockGet).toHaveBeenCalledWith("notes/getAllNote");
  expect(result).toEqual([
    { id: "1", title: "Note 1", content: "Content 1" },
    { id: "2", title: "Note 2", content: "Content 2" },
  ]);
});

test("getAllNotes throws error message on failure", async () => {
  mockGet.mockRejectedValue({
    response: { data: { message: "Unable to fetch notes" } },
  });

  await expect(getAllNotes()).rejects.toThrow("Unable to fetch notes");
});

test("getEditNoteInfo returns note data on success", async () => {
  const noteId = "123";

  mockGet.mockResolvedValue({
    data: { id: "123", title: "Note 123", content: "Content 123" },
  });

  const result = await getEditNoteInfo(noteId);

  expect(mockGet).toHaveBeenCalledWith(`notes/getEditNote?id=${noteId}`);
  expect(result).toEqual({ id: "123", title: "Note 123", content: "Content 123" });
});

test("getEditNoteInfo throws error message on failure", async () => {
  const noteId = "999";

  mockGet.mockRejectedValue({
    response: { data: { message: "Note not found" } },
  });

  await expect(getEditNoteInfo(noteId)).rejects.toThrow("Note not found");
});

test("getNoteById returns note data on success", async () => {
  const noteId = "123";

  mockGet.mockResolvedValue({
    data: { id: "123", title: "Note 123", content: "Content 123" },
  });

  const result = await getNoteById(noteId);

  expect(mockGet).toHaveBeenCalledWith(`notes/NoteDetail?id=${noteId}`);
  expect(result).toEqual({ id: "123", title: "Note 123", content: "Content 123" });
});

test("getNoteById throws error message on failure", async () => {
  const noteId = "999";

  mockGet.mockRejectedValue({
    response: { data: { message: "Note not found" } },
  });

  await expect(getNoteById(noteId)).rejects.toThrow("Note not found");
});

test("editNote returns data on success", async () => {
  const id = "123";
  const title = "Updated Title";
  const content = "Updated Content";
  const tags = ["update"];
  const isPublic = true;

  mockPost.mockResolvedValue({
    data: { success: true, message: "Note updated successfully" },
  });

  const result = await editNote(id, title, content, tags, isPublic);

  expect(mockPost).toHaveBeenCalledWith("notes/editNote", { id, title, content, tags, isPublic });
  expect(result).toEqual({ success: true, message: "Note updated successfully" });
});

test("editNote throws error message on failure", async () => {
  const id = "123";
  const title = "Updated Title";
  const content = "Updated Content";
  const tags = ["update"];
  const isPublic = true;

  mockPost.mockRejectedValue({
    response: { data: { message: "Failed to update note" } },
  });

  await expect(editNote(id, title, content, tags, isPublic)).rejects.toThrow("Failed to update note");
});

test("toggleArchiveNote returns data on success", async () => {
  const noteId = "123";

  mockPatch.mockResolvedValue({
    data: { success: true, message: "Note archived" },
  });

  const result = await toggleArchiveNote(noteId);

  expect(mockPatch).toHaveBeenCalledWith(`notes/archiveNote?id=${noteId}`);
  expect(result).toEqual({ success: true, message: "Note archived" });
});

test("toggleArchiveNote throws error message on failure", async () => {
  const noteId = "123";

  mockPatch.mockRejectedValue({
    response: { data: { message: "Failed to archive note" } },
  });

  await expect(toggleArchiveNote(noteId)).rejects.toThrow("Failed to archive note");
});

// togglePinNote
test("togglePinNote returns data on success", async () => {
  const noteId = "123";

  mockPatch.mockResolvedValue({
    data: { success: true, message: "Note pinned" },
  });

  const result = await togglePinNote(noteId);

  expect(mockPatch).toHaveBeenCalledWith(`notes/pinNote?id=${noteId}`);
  expect(result).toEqual({ success: true, message: "Note pinned" });
});

test("togglePinNote throws error message on failure", async () => {
  const noteId = "123";

  mockPatch.mockRejectedValue({
    response: { data: { message: "Failed to pin note" } },
  });

  await expect(togglePinNote(noteId)).rejects.toThrow("Failed to pin note");
});

// getArchivedNotes
test("getArchivedNotes returns data on success", async () => {
  mockGet.mockResolvedValue({
    data: [
      { id: "1", title: "Archived Note 1" },
      { id: "2", title: "Archived Note 2" },
    ],
  });

  const result = await getArchivedNotes();

  expect(mockGet).toHaveBeenCalledWith("notes/getArchiveNote");
  expect(result).toEqual([
    { id: "1", title: "Archived Note 1" },
    { id: "2", title: "Archived Note 2" },
  ]);
});

test("getArchivedNotes throws error message on failure", async () => {
  mockGet.mockRejectedValue({
    response: { data: { message: "Failed to fetch archived notes" } },
  });

  await expect(getArchivedNotes()).rejects.toThrow("Failed to fetch archived notes");
});

// deleteNote
test("deleteNote returns data on success", async () => {
  const noteId = "123";

  mockDelete.mockResolvedValue({
    data: { success: true, message: "Note deleted" },
  });

  const result = await deleteNote(noteId);

  expect(mockDelete).toHaveBeenCalledWith(`notes/deleteNote?id=${noteId}`);
  expect(result).toEqual({ success: true, message: "Note deleted" });
});

test("deleteNote throws error message on failure", async () => {
  const noteId = "123";

  mockDelete.mockRejectedValue({
    response: { data: { message: "Failed to delete note" } },
  });

  await expect(deleteNote(noteId)).rejects.toThrow("Failed to delete note");
});
