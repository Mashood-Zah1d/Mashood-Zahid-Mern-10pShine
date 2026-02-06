import { Router } from "express";
import { verifyJwt } from "../MiddleWare/Auth.MiddleWare.js";
import { CreateNote, deleteNote, editNoteInfo, getAllNote, getEditNoteInfo, getNoteById, isArchived, isPinned, isPublic, showArchived, showPrivateNote, showPublicNote } from "../Controller/Note.Controller.js";

const router = Router();

router.route("/addNote").post(verifyJwt,CreateNote());
router.route("/getEditNote").get(verifyJwt,getEditNoteInfo());
router.route("/NoteDetail").get(verifyJwt,getNoteById());
router.route("/editNote").post(verifyJwt,editNoteInfo());
router.route("/archiveNote").patch(verifyJwt,isArchived());
router.route("/pinNote").patch(verifyJwt,isPinned());
router.route("/publicNote").patch(verifyJwt,isPublic());
router.route("/getArchiveNote").get(verifyJwt,showArchived());
router.route("/getAllNote").get(verifyJwt,getAllNote());
router.route("/getPublicNotes").get(verifyJwt,showPublicNote());
router.route("/getPrivateNotes").get(verifyJwt,showPrivateNote());
router.route("/deleteNote").delete(verifyJwt,deleteNote());
export default router;