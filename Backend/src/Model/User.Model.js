import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const UserSchema = new mongoose.Schema({
    username: {
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    email: {
        type:String,
        required:true,
        unique:true,
        trim:true,
        index:true
    },
    Fullname : {
        type:String,
        required:true,
        trim:true,
        index:true
    },
    password : {
        type:String,
        required: [true,"Password Is Required"]
    },
    avatar: {
       type:String
    },
    refreshToken: {
        type:String
    },
    resetCode: {
    type: Number,      
    default:null   
    },
    resetCodeExpires: {     
    type: Date,     
    default:null      
    }
},{timestamps:true});


UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});


 
UserSchema.methods.isPasswordCorrect = async function(password) {
   return await bcrypt.compare(password,this.password)
}

UserSchema.methods.GenerateRefreshToken = async function(){
    return jwt.sign({
        _id : this._id,
    },
    process.env.REFRESH_TOKEN_SECRET_KEY,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRE_IN
    }
)
}

UserSchema.methods.GenerateAccessToken = async function(){
   
    return jwt.sign (
    {
        _id: this._id,
        username: this.username,
        email:this.email
    },
    process.env.ACCESS_TOKEN_SECRET_KEY,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRE_IN
    }
)
}

const User = mongoose.model("User",UserSchema);

export default User;