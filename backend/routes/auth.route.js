import express from "express";
import {
  GoogleLogin,
  GoogleRegister,
  Login,
  Logout,
  Register,
} from "../controllers/Auth.controller.js";

const AuthRoute = express.Router();

AuthRoute.post("/register", Register);
AuthRoute.post("/login", Login);
AuthRoute.post("/google-register", GoogleRegister);
AuthRoute.post("/google-login", GoogleLogin);
AuthRoute.get("/logout", Logout);

export default AuthRoute;
