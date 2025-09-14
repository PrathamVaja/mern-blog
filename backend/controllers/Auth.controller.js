import { handleError } from "../helpers/handleError.js";
import { User } from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

export const Register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const checkUser = await User.findOne({ email });

    if (checkUser) {
      next(handleError(401, "User already registered"));
    }

    const hashedPassword = await bcryptjs.hashSync(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    res
      .status(200)
      .json({ success: true, message: "Registeration  successful." });
  } catch (error) {
    next(handleError(500, error.message));
  }
};
export const Login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return next(handleError(404, "Invalid Credentials"));
    }

    const checkPassword = await bcryptjs.compare(password, user.password);

    if (!checkPassword) {
      return next(handleError(404, "Invalid Credentials"));
    }

    const token = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
      },
      process.env.JWT_SECRET
    );

    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      path: "/",
    });

    const newUser = user.toObject({ getters: true });
    delete newUser.password;
    res.status(200).json({
      success: true,
      user: newUser,
      message: "Login successful.",
    });
  } catch (error) {
    next(handleError(500, error.message));
  }
};

export const GoogleLogin = async (req, res, next) => {
  try {
    const { name, email, avatar } = req.body;
    let user;
    user = await User.findOne({ email });

    if (!user) {

      // const password = Math.random().toString();
      // const hashedPassword = bcryptjs.hashSync(password, 10);

      // let user = await User.create({
      //   name,
      //   email,
      //   password: hashedPassword,
      //   avatar,
      // });

      next(handleError(401, "User not registerd"));
    }

    const token = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
      },
      process.env.JWT_SECRET
    );

    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      path: "/",
    });

    const newUser = user.toObject({ getters: true });
    delete newUser.password;
    res.status(200).json({
      success: true,
      user : newUser,
      message: "Login successful.",
    });
  } catch (error) {
    next(handleError(500, error.message));
  }
};



export const GoogleRegister = async (req, res, next) => {
  try {
    const { name, email, avatar } = req.body;

    const checkUser = await User.findOne({ email });

    if (checkUser) {
      next(handleError(401, "User already registered"));
    }

    const password = Math.random().toString();
    const hashedPassword = bcryptjs.hashSync(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      avatar
    });
    res
      .status(200)
      .json({ success: true, message: "Registeration  successful." });
  } catch (error) {
    next(handleError(500, error.message));
  }
};


export const Logout = async (req, res, next) => {
  try {
    

    res.clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      path: "/",
    });


  
    res.status(200).json({
      success: true,
      
      message: "Logout successful.",
    });
  } catch (error) {
    next(handleError(500, error.message));
  }
};