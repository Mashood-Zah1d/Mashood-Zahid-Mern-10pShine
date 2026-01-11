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

    isArchived: {
        type:Boolean
    },

    isPinned: {
        type:Boolean
    },

    tags: {
        type:String
    }
},{timestamps:true})