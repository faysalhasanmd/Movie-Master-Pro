import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import userImg from "../assets/user.png";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const userLogOut = () => {
    logOut().then(() => {
      Swal.fire({
        title: "LogOut Successfully!",
        icon: "success",
        draggable: true,
      });
    });
  };
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/my-profile">My Profile</Link>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl font-bold">
          Kids <span className="text-orange-500">Toy</span> Store
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold text-gray-600">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/my-profile">My Profile</Link>
          </li>
        </ul>
      </div>
      <div className="navbar-end flex items-center gap-2">
        {user ? (
          <img
            className="w-[45px] h-[45px] rounded-full"
            src={user.photoURL}
            alt=""
          />
        ) : (
          <img src={userImg} alt="" />
        )}
        <Link to="/auth/login">
          {user ? (
            <button
              onClick={userLogOut}
              className="btn btn-outline hover:bg-blue-500 hover:text-white"
            >
              LogOut
            </button>
          ) : (
            <button className="btn btn-outline hover:bg-blue-500 hover:text-white">
              LogIn
            </button>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
