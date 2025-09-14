import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import cors from "cors";
import mongo_connection from "./db/mongodb.js";
import AuthRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
;


const port = process.env.port;
mongo_connection();

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials:true
}));

// Routes
app.use('/api/auth',AuthRoute)
app.use('/api/user',userRoute)

app.listen(port, () => {
  console.log(" Pratham ne server banaya on port ", port);
});


app.use((err,req, res, next) => {
  const statuscode = err.statuscode || 500
  const message = err.message || 'Internel server error'
  res.status(statuscode).json({
    success : false , message
  })
})