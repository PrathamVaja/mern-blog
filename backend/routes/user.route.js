import express from 'express'
import { getUser, upadateUser } from '../controllers/User.controller.js';
import upload from '../config/multer.js';

const userRoute = express.Router();


userRoute.get('/get-user/:userid',getUser)
userRoute.put("/update-user/:userid", upload.single("file"), upadateUser);


export default userRoute