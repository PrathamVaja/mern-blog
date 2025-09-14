import React from "react";
import { Button } from "./ui/button";
import { FiLogIn } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import SearchBox from "./SearchBox";
import { RouteIndex, RouteSignIn } from "@/helpers/RouteName";
import { useDispatch, useSelector } from "react-redux";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MdOutlineAccountCircle } from "react-icons/md";
import { FiUser } from "react-icons/fi";
import { CiCirclePlus } from "react-icons/ci";
import { IoIosLogOut } from "react-icons/io";
import { showTost } from "@/helpers/TostShow";
import { removeUser } from "@/features/user/user.slice";
import axios from "axios";

const Header = () => {
  const user = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND}/auth/logout`
      );

      if (response.status === 200) {
        showTost("success", response.data.message);
        dispatch(removeUser(response.data.user));

        navigate(RouteIndex);
      } else if (response.status !== 200) {
        return showTost("error", response.data.message);
      }
    } catch (error) {
      showTost("error", error.response?.data?.message || error.message);
    }
  };

  return (
    <>
      <div className=" flex justify-between items-center w-full h-16 fixed z-20 bg-white px-5 border-b shadow-lg ">
        <div className=" logo text-3xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600  bg-clip-text text-transparent ">
          <Link to="/">BlogerBhai</Link>
        </div>

        <div className=" w-[500px] ">
          <SearchBox />
        </div>

        <div>
          {!user.isLoggedIn ? (
            <Button
              className=" rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 "
              asChild
            >
              <Link to={RouteSignIn}>
                <FiLogIn />
                Sign In
              </Link>
            </Button>
          ) : (
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Avatar>
                    {user?.user?.avatar ? (
                      <AvatarImage src={user?.user?.avatar} alt="User avatar" />
                    ) : (
                      <MdOutlineAccountCircle className="w-full h-full text-gray-400" />
                    )}
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>
                    {user?.user?.name} <br />
                    {user?.user?.email}
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem>
                    <FiUser />
                    <Link to="/profile">Profile</Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem>
                    <CiCirclePlus />
                    <Link to="">Create Blog</Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem onClick={handleLogout}>
                    <IoIosLogOut color="red" />
                    <Link to="">Logout</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
