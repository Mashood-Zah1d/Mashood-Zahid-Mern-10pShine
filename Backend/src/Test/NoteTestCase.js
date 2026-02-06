import { expect } from 'chai';
import sinon from 'sinon';
import {
  CreateNote,
  getEditNoteInfo,
  getNoteById,
  editNoteInfo,
  isArchived,
  isPinned,
  isPublic,
  showArchived,
  showPublicNote,
  showPrivateNote,
  getAllNote,
  deleteNote
} from '../Controller/Note.Controller.js';
import ApiResponse from '../Utils/ApiResponse.js';

describe('Note Controller Tests', function () {
  let req, res, mockNoteModel, mockNote;

  beforeEach(() => {
    res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub()
    };

    mockNote = {
      _id: 'note123',
      userId: 'user123',
      title: 'Test Note',
      content: 'Content',
      tags: ['test'],
      isArchived: false,
      isPinned: false,
      isPublic: false,
      save: sinon.stub().resolves()
    };

    mockNoteModel = {
      create: sinon.stub(),
      findById: sinon.stub(),
      find: sinon.stub(),
      findOneAndDelete: sinon.stub(),
      findByIdAndUpdate: sinon.stub()
    };
  });

  // ===== CreateNote =====
  describe('CreateNote', () => {
    it('should create a note successfully', async () => {
      req = {
        body: { title: 'Test Note', content: 'Content', tags: ['test'], isPublic: true },
        user: { _id: '123' }
      };
      const mockResult = { _id: 'note123', ...req.body, userId: '123' };
      mockNoteModel.create.resolves(mockResult);

      await CreateNote(mockNoteModel)(req, res);

      expect(mockNoteModel.create.calledOnceWith({
        title: 'Test Note',
        content: 'Content',
        tags: ['test'],
        userId: '123',
        isPublic: true
      })).to.be.true;

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 201,
        success: true,
        data: mockResult,
        message: "Note Created Successfully"
      });
    });

    it('should throw error if title or content is missing', async () => {
      req = { body: { title: '', content: '' }, user: { _id: '123' } };
      try {
        await CreateNote(mockNoteModel)(req, res);
        throw new Error('Test failed');
      } catch (err) {
        expect(err).to.have.property('statusCode', 400);
        expect(err).to.have.property('message', 'Please Provide Complete Details');
      }
    });
  });

  // ===== getEditNoteInfo =====
  describe('getEditNoteInfo', () => {
    it('should return note info successfully', async () => {
      req = { query: { id: 'note123' } };
      mockNoteModel.findById.resolves(mockNote);

      await getEditNoteInfo(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: mockNote,
        message: "Note Found Successfully"
      });
    });

    it('should throw error if ID is missing', async () => {
      req = { query: {} };
      try {
        await getEditNoteInfo(mockNoteModel)(req, res);
        throw new Error('Test failed');
      } catch (err) {
        expect(err.statusCode).to.equal(400);
        expect(err.message).to.equal('Invalid Information Passed');
      }
    });

    it('should throw error if note not found', async () => {
      req = { query: { id: 'note123' } };
      mockNoteModel.findById.resolves(null);
      try {
        await getEditNoteInfo(mockNoteModel)(req, res);
        throw new Error('Test failed');
      } catch (err) {
        expect(err.statusCode).to.equal(404);
        expect(err.message).to.equal('Unable To Find User Note');
      }
    });
  });

  // ===== getNoteById =====
  describe('getNoteById', () => {
    it('should return note successfully', async () => {
      req = { query: { id: 'note123' } };
      mockNoteModel.findById.resolves(mockNote);

      await getNoteById(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: mockNote,
        message: "Note Found Successfully"
      });
    });
  });

  // ===== isArchived =====
  describe('isArchived', () => {
    it('should toggle note archived status successfully', async () => {
      req = { query: { id: 'note123' } };
      mockNoteModel.findById.resolves(mockNote);

      await isArchived(mockNoteModel)(req, res);

      expect(mockNote.isArchived).to.be.true;
      expect(mockNote.save.calledOnceWith({ validateBeforeSave: false })).to.be.true;

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: mockNote,
        message: "Note Archived/Unarchived Successfully"
      });
    });
  });

  // ===== isPinned =====
  describe('isPinned', () => {
    it('should toggle note pinned status successfully', async () => {
      req = { query: { id: 'note123' } };
      mockNoteModel.findById.resolves(mockNote);

      await isPinned(mockNoteModel)(req, res);

      expect(mockNote.isPinned).to.be.true;
      expect(mockNote.save.calledOnceWith({ validateBeforeSave: false })).to.be.true;

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: mockNote,
        message: "Note Pinned/Unpinned Successfully"
      });
    });
  });

  // ===== isPublic =====
  describe('isPublic', () => {
    it('should toggle note public/private status successfully', async () => {
      req = { query: { id: 'note123' } };
      mockNoteModel.findById.resolves(mockNote);

      await isPublic(mockNoteModel)(req, res);

      expect(mockNote.isPublic).to.be.true;
      expect(mockNote.save.calledOnceWith({ validateBeforeSave: false })).to.be.true;

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: mockNote,
        message: "Note Public/Private Toggled Successfully"
      });
    });
  });

  // ===== showPublicNote =====
  describe('showPublicNote', () => {
    it('should return public notes successfully', async () => {
      req = { user: { _id: 'user123' } };
      const notes = [{ _id: 'note1', isPublic: true }];
      mockNoteModel.find.resolves(notes);

      await showPublicNote(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: notes,
        message: "Public Notes"
      });
    });
  });

  // ===== showPrivateNote =====
  describe('showPrivateNote', () => {
    it('should return private notes successfully', async () => {
      req = { user: { _id: 'user123' } };
      const notes = [{ _id: 'note1', isPublic: false }];
      mockNoteModel.find.resolves(notes);

      await showPrivateNote(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: notes,
        message: "Private Notes"
      });
    });
  });

  // ===== showArchived =====
  describe('showArchived', () => {
    it('should return archived notes successfully', async () => {
      req = { user: { _id: 'user123' } };
      const notes = [{ _id: 'note1', isArchived: true }];
      mockNoteModel.find.resolves(notes);

      await showArchived(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: notes,
        message: "Archived Notes"
      });
    });
  });

  // ===== getAllNote =====
  describe('getAllNote', () => {
    it('should return all notes successfully', async () => {
      req = {};
      const notes = [{ _id: 'note1' }, { _id: 'note2' }];
      mockNoteModel.find.resolves(notes);

      await getAllNote(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: notes,
        message: "All Notes"
      });
    });
  });

  // ===== deleteNote =====
  describe('deleteNote', () => {
    it('should delete note successfully', async () => {
      req = { user: { _id: 'user123' }, query: { id: 'note123' } };
      mockNoteModel.findOneAndDelete.resolves(mockNote);

      await deleteNote(mockNoteModel)(req, res);

      const responseArg = res.json.firstCall.args[0];
      expect(responseArg).to.deep.equal({
        statusCode: 200,
        success: true,
        data: {},
        message: "Note Deleted Successfully"
      });
    });
  });
});
