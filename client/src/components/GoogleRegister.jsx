import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "./ui/button";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "@/helpers/Firebase";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { showTost } from "@/helpers/TostShow";
import { RouteSignIn } from "@/helpers/RouteName";
import { useDispatch } from "react-redux";
import { setUser } from "@/features/user/user.slice";

const GoogleRegister = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async () => {
    try {
      const googleResponse = await signInWithPopup(auth, provider);

      const user = googleResponse.user;
      const userData = {
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
      };
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND}/auth/google-register`,

        userData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        showTost("success", response.data.message);
        dispatch(setUser(response.data.user));
        navigate(RouteSignIn);
      }
    } catch (error) {
      showTost("error", error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="w-full flex justify-center mt-5">
      <Button variant="outline" onClick={handleLogin}>
        <FcGoogle />
        Continue With Google
      </Button>
    </div>
  );
};

export default GoogleRegister;
