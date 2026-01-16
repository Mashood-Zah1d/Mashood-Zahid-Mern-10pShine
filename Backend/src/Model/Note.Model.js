import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema({
   
    userId : {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    
    title: {
        type:String,
        required:true,
        trim:true,
    },

    content: {
        type:String,
        required:true
    },

    isPublic: {
        type:Boolean,
        default:false
    },
    
    isArchived: {
        type:Boolean,
        default:false
    },

    isPinned: {
        type:Boolean,
        default:false
    },

    tags: {
        type:[String],
        default:[]
    }
},{timestamps:true})

const Note = mongoose.model("Note",NoteSchema);

export default Note;