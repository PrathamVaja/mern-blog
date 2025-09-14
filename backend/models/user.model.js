import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    default: "user",
    trim: true,
    required: true,
    enum: ["user", "admin"],
  },
  name: {
    type: String,
    trim: true,
    required: true,
  },
  email: {
    type: String,
    trim: true,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    trim: true,
    required: true,
  },
  bio: {
    type: String,
    trim: true,
  },
  avatar: {
    type: String,
    trim: true,
  
   
  },
});


export const User = new mongoose.model('User', userSchema);