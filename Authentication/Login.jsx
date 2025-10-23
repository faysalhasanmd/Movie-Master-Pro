import React, { useRef, useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";
import {
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithPopup,
} from "firebase/auth";
import Swal from "sweetalert2";
import { auth } from "../firebase.init";
import { MdEmail } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const { loggedIn } = useContext(AuthContext);
  const emailRef = useRef();
  const googleProvider = new GoogleAuthProvider();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "LogIn";
  }, []);
  const loginHandler = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    loggedIn(email, password)
      .then((res) => {
        const user = res.user;
        console.log(user);
        Swal.fire({
          title: "LogIn Successfully!",
          icon: "success",
        });
        navigate("/");
      })
      .catch((e) => {
        console.log(e);
      });
  };
  const handleGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then(() => {
        Swal.fire({
          title: "LogIn Successfully!",
          icon: "success",
        });
        navigate("/");
      })
      .catch((e) => {
        console.log(e);
      });
  };
  const forgetPassword = () => {
    const email = emailRef.current.value;
    if (!email) {
      return Swal.fire({
        title: "Please enter your email first!",
        icon: "warning",
      });
    }
    sendPasswordResetEmail(auth, email)
      .then(() => {
        Swal.fire({
          title: "Please check your email!",
          icon: "info",
        });
      })
      .catch((e) => {
        console.log(e);
      });
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body bg-blue-50">
            <h1 className="text-4xl font-bold text-center">Login now!</h1>
            <form onSubmit={loginHandler} className="space-y-2">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                ref={emailRef}
                className="input input-bordered w-full"
                placeholder="Email"
                required
              />
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="input input-bordered w-full pr-10"
                  placeholder="Password"
                  required
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-600 cursor-pointer"
                >
                  {showPassword ? (
                    <FaEyeSlash size={20} />
                  ) : (
                    <FaEye size={20} />
                  )}
                </span>
              </div>

              <div onClick={forgetPassword} className="text-right">
                <a className="link link-hover text-blue-600">
                  Forgot password?
                </a>
              </div>

              <p className="font-semibold text-center">
                New User Please First ?{" "}
                <Link
                  to="/auth/register"
                  className="text-red-500 hover:underline"
                >
                  Register
                </Link>
              </p>
              <button className="btn w-full bg-blue-300 text-black rounded-2xl hover:bg-amber-600 hover:text-white">
                <MdEmail size={20} /> Login with Email
              </button>
              <button
                type="button"
                onClick={handleGoogle}
                className="btn w-full bg-blue-300 text-black rounded-2xl hover:bg-amber-600 hover:text-white"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <path fill="#fff" d="M0 0h512v512H0z" />
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  />
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  />
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  />
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  />
                </svg>
                Login with Google
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
