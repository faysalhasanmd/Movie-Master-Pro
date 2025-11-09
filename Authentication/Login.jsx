import React, { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import Swal from "sweetalert2";
import { auth } from "../firebase.init";
import { MdEmail } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const { loggedIn, setUser } = useContext(AuthContext);
  const googleProvider = new GoogleAuthProvider();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Movie Master Pro | LogIn";
  }, []);

  const loginHandler = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    try {
      const res = await loggedIn(email, password);
      setUser(res.user);
      Swal.fire({ title: "LogIn Successfully!", icon: "success" });
      navigate("/");
    } catch (e) {
      Swal.fire({ title: "Login failed!", text: e.message, icon: "error" });
    }
  };

  const handleGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      Swal.fire({ title: "LogIn Successfully!", icon: "success" });
      navigate("/");
    } catch (e) {
      Swal.fire({
        title: "Google login failed!",
        text: e.message,
        icon: "error",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-blue-700 mb-6">
          Login now!
        </h1>
        <form onSubmit={loginHandler} className="space-y-4">
          <div>
            <label className="label text-sm font-semibold text-gray-600">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full rounded-xl"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="label text-sm font-semibold text-gray-600">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input input-bordered w-full pr-10 rounded-xl"
                placeholder="Enter your password"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-600 cursor-pointer"
              >
                {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
              </span>
            </div>
          </div>
          <div>
            <button
              type="button"
              className="text-sm font-medium hover:underline text-red-400"
            >
              Forgot password?
            </button>
          </div>
          <div className="text-center text-sm sm:text-base">
            <p className="font-semibold">
              New User?{" "}
              <Link
                to="/auth/register"
                className="text-red-500 hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
          <button className="btn w-full bg-blue-400 text-black rounded-2xl hover:bg-amber-600 hover:text-white flex items-center justify-center gap-2 transition-all duration-200">
            <MdEmail size={20} /> Login with Email
          </button>
          <button
            type="button"
            onClick={handleGoogle}
            className="btn w-full bg-blue-400 text-black rounded-2xl hover:bg-amber-600 hover:text-white flex items-center justify-center gap-2 transition-all duration-200"
          >
            Login with Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
