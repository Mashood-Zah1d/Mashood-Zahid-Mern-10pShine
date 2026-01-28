// src/Test/NoteTestCase.js
import chai from "chai";
import sinon from "sinon";

const { expect } = chai;

import Note from "../Model/Note.Model.js";
import {
  CreateNote,
  getEditNoteInfo,
  editNoteInfo,
  isArchived,
  isPinned,
  isPublic,
  showPublicNote,
  showPrivateNote,
  showArchived,
  getAllNote,
  deleteNote
} from "../Controller/Note.Controller.js";

describe("NOTE CONTROLLER UNIT TESTS", function () {
  this.timeout(10000);

  let req, res;

  beforeEach(() => {
    req = {
      body: {},
      query: {},
      user: { _id: "64b3f1a0f1d2c1a123456789" }
    };

    res = {
      statusCode: null,
      jsonData: null,
      status: function (code) { this.statusCode = code; return this; },
      json: function (data) { this.jsonData = data; return this; }
    };
  });

  afterEach(() => {
    sinon.restore();
  });

  // ================== CREATE NOTE ==================
  it("CreateNote → should create note successfully", async () => {
    req.body = { title: "Test Note", content: "Test Content", tags: ["tag1"], isPublic: true };

    sinon.stub(Note, "create").resolves({ _id: "1", ...req.body, userId: req.user._id });

    await CreateNote(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.title).to.equal("Test Note");
  });

  it("CreateNote → should throw error if details incomplete", async () => {
    req.body = { title: "", content: "" };

    try {
      await CreateNote(req, res);
    } catch (err) {
      expect(err.message).to.equal("Please Provide Complete Details");
    }
  });

  // ================== GET EDIT NOTE INFO ==================
  it("getEditNoteInfo → should return note info", async () => {
    req.query = { id: "note123" };
    sinon.stub(Note, "findById").resolves({ _id: "note123", title: "Test" });

    await getEditNoteInfo(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data._id).to.equal("note123");
  });

  it("getEditNoteInfo → should throw error if note not found", async () => {
    req.query = { id: "note123" };
    sinon.stub(Note, "findById").resolves(null);

    try {
      await getEditNoteInfo(req, res);
    } catch (err) {
      expect(err.message).to.equal("Unable To Find User Node");
    }
  });

  // ================== EDIT NOTE ==================
  it("editNoteInfo → should edit note successfully", async () => {
    req.body = { id: "note123", title: "New Title", content: "New Content", tags: ["tag2"], isPublic: true };

    sinon.stub(Note, "findById").resolves({ _id: "note123", title: "Old", content: "Old Content" });
    sinon.stub(Note, "findByIdAndUpdate").resolves({ _id: "note123", title: "New Title" });

    await editNoteInfo(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.title).to.equal("New Title");
  });

  // ================== TOGGLE ARCHIVED ==================
  it("isArchived → should toggle archived status", async () => {
    req.query = { id: "note123" };
    const fakeNote = { isArchived: false, save: async () => {} };
    sinon.stub(Note, "findById").resolves(fakeNote);

    await isArchived(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.isArchived).to.be.true;
  });

  // ================== TOGGLE PINNED ==================
  it("isPinned → should toggle pinned status", async () => {
    req.query = { id: "note123" };
    const fakeNote = { isPinned: false, save: async () => {} };
    sinon.stub(Note, "findById").resolves(fakeNote);

    await isPinned(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.isPinned).to.be.true;
  });

  // ================== TOGGLE PUBLIC ==================
  it("isPublic → should toggle public status", async () => {
    req.query = { id: "note123" };
    const fakeNote = { isPublic: false, save: async () => {} };
    sinon.stub(Note, "findById").resolves(fakeNote);

    await isPublic(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.isPublic).to.be.true;
  });

  // ================== SHOW PUBLIC NOTES ==================
  it("showPublicNote → should return public notes", async () => {
    sinon.stub(Note, "find").resolves([{ _id: "1", isPublic: true }]);

    await showPublicNote(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data[0].isPublic).to.be.true;
  });

  // ================== SHOW PRIVATE NOTES ==================
  it("showPrivateNote → should return private notes", async () => {
    sinon.stub(Note, "find").resolves([{ _id: "1", isPublic: false }]);

    await showPrivateNote(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data[0].isPublic).to.be.false;
  });

  // ================== SHOW ARCHIVED ==================
  it("showArchived → should return archived notes", async () => {
    sinon.stub(Note, "find").resolves([{ _id: "1", isArchived: true }]);

    await showArchived(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data[0].isArchived).to.be.true;
  });

  // ================== GET ALL NOTES ==================
  it("getAllNote → should return all notes", async () => {
    sinon.stub(Note, "find").resolves([{ _id: "1" }, { _id: "2" }]);

    await getAllNote(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.length).to.equal(2);
  });

  // ================== DELETE NOTE ==================
  it("deleteNote → should delete note successfully", async () => {
    req.query = { id: "note123" };
    sinon.stub(Note, "findOneAndDelete").resolves({ _id: "note123" });

    await deleteNote(req, res);

    expect(res.statusCode).to.equal(200);
  });
});
