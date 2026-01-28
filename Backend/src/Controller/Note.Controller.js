import mongoose from "mongoose";
import ApiError from "../Utils/ApiError.js";
import { asyncFunction } from "../Utils/AsyncFunction.js";
import Note from "../Model/Note.Model.js";
import ApiResponse from "../Utils/ApiResponse.js";

export const CreateNote = asyncFunction(async (req,res)=>{
    // get note details from body
    // check if detail is complete 
    // make database entry 
    // if any error return the error 
    // else return successful result 
    const {title,content,tags,isPublic} = req.body;

    if(!(title&&content)){
        throw new ApiError(400,"Please Provide Complete Details");
    }
    const user = req.user;

   const result=await Note.create({title,content,tags,userId:user._id,isPublic});

   console.log(result);
   

   return res.status(200).json(new ApiResponse(201,result,"Note Created SucessFully"));
});

export const  getEditNoteInfo = asyncFunction(async (req,res)=>{
   //Get Note Id From Frontend As Url Parameter
   // Check If We recived The Id
   //If Id Found Search For The Note
   //If No Note Found That Id Throw Error
   //If Note Found Return Data
   
   const id = req.query.id;
   
   if(!id)
    {
        throw new ApiError(400,"Invalid Information Passed");
    }

   const note = await Note.findById(id);
   
   if(!note){
    throw new ApiError(404,"Unable To Find User Node");
   }
    console.log(note);
    
   return res.status(200).json(new ApiResponse(200,note,"Note Found SuccessFully"));
});

export const  getNoteById = asyncFunction(async (req,res)=>{
   //Get Note Id From Frontend As Url Parameter
   // Check If We recived The Id
   //If Id Found Search For The Note
   //If No Note Found That Id Throw Error
   //If Note Found Return Data
    const id = req.query.id;
   console.log(id);
   
   if(!id)
    {
        throw new ApiError(400,"Invalid Information Passed");
    }

   const note = await Note.findById(id);
   
   
   if(!note){
    throw new ApiError(404,"Unable To Find User Node");
   }
    
   return res.status(200).json(new ApiResponse(200,note,"Note Found SuccessFully"));
});

export const editNoteInfo = asyncFunction(async(req,res)=>{
    const {id,title,content,tags,isPublic} = req.body;
     console.log(isPublic);
     
    if(!(id||title||content||tags||isPublic)){
        throw new ApiError(400,"Atleast One Change Required To Edit!");
    }
    
    const note = await Note.findById(id);

    if(!note){
        throw new ApiError(400,"Unable To Find Note!");
    }
    

    const result = await Note.findByIdAndUpdate(id,{title,content,tags,isPublic});
    
    return res.status(200).json(new ApiResponse(200,result,"Note Edited SucessFully"));
})

export const isArchived = asyncFunction(async (req,res)=>{
   const id = req.query.id;
   
   if(!id){
    throw new ApiError(400,"Incomplete Info Passed!");
   }

   const note = await Note.findById(id);

   if(!note){
    throw new ApiError(404,"Note Not Found!");
   }

    note.isArchived = !note.isArchived;
    await note.save({validateBeforeSave:false});
    
    
    return res.status(200).json(new ApiResponse(200,note,"note is Archived/unArchived Successfully"))
    
})

export const isPinned = asyncFunction(async (req,res)=>{
   const id = req.query.id;
   
   if(!id){
    throw new ApiError(400,"Incomplete Info Passed!");
   }

   const note = await Note.findById(id);

   if(!note){
    throw new ApiError(404,"Note Not Found!");
   }

    note.isPinned = !note.isPinned;
    await note.save({validateBeforeSave:false});
    
    return res.status(200).json(new ApiResponse(200,note,"note is Pin/unPin Successfully"));
})

export const isPublic = asyncFunction(async (req,res)=>{
   const id = req.query.id;
   
   if(!id){
    throw new ApiError(400,"Incomplete Info Passed!");
   }

   const note = await Note.findById(id);

   if(!note){
    throw new ApiError(404,"Note Not Found!");
   }

    note.isPublic = !note.isPublic;
    await note.save({validateBeforeSave:false});
    
    return res.status(200).json(new ApiResponse(200,note,"note is Private/Public Successfully"));
})

export const showPublicNote = asyncFunction(async (req,res)=>{
    const publicNotes = await Note.find(
        {
            userId : req.user._id,
            isPublic:true
        }
    )
    
    if(!publicNotes){
        throw new ApiError(404,"No Archived Notes Found");
    }
    return res.status(200).json(new ApiResponse(200,publicNotes,"Public Notes"));
})

export const showPrivateNote = asyncFunction(async (req,res)=>{
    const privateNotes = await Note.find(
        {
            userId : req.user._id,
            isPublic:false
        }
    )
    
    if(!privateNotes){
        throw new ApiError(404,"No Archived Notes Found");
    }
    return res.status(200).json(new ApiResponse(200,privateNotes,"Private Notes"));
})

export const showArchived = asyncFunction(async (req,res)=>{
    const archivedNotes = await Note.find(
        {
            userId : req.user._id,
            isArchived:true
        }
    )
    
    if(!archivedNotes){
        throw new ApiError(404,"No Archived Notes Found");
    }
    return res.status(200).json(new ApiResponse(200,archivedNotes,"Archived Notes"));
})

export const getAllNote = asyncFunction(async(req,res)=>{
    const AllPost = await Note.find();

    if(!AllPost){
    throw new ApiError(404,"No Note Found !!");
    }

    return res.status(200).json(new ApiResponse(200,AllPost,"All Note By The User"));
});

export const deleteNote = asyncFunction(async(req,res)=>{
    const noteId = req.query.id;

    if(!noteId){
        throw new ApiError(400,"Need Id To Delete Post");
    }

    const result = await Note.findOneAndDelete(
        {
            userId:req.user._id,
            _id:noteId
        }
    );

    if(!result){
        throw new ApiError(500,"SomeThing Went Wrong Deleting Post");
    }

    return res.status(200).json(new ApiError(200,"Note Deleted Successfuly"));
})
