import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase.init";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const Register = () => {
  const googleProvider = new GoogleAuthProvider();
  const { createUser, setUser, updateUser } = useContext(AuthContext);
  const [validPass, setValidPass] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Kids Toy Store | Register";
  }, []);

  const handleGoogleAcc = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      Swal.fire({ title: "Registration Successfully!", icon: "success" });
      navigate("/");
    } catch {
      Swal.fire({ title: "Google sign-in failed!", icon: "error" });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const photo = e.target.photo.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (password.length < 6)
      return setError("Password must be at least 6 characters!");
    if (!/[A-Z]/.test(password))
      return setError("Password must contain at least one uppercase letter!");
    if (!/[a-z]/.test(password))
      return setError("Password must contain at least one lowercase letter!");
    setError("");
    setValidPass("Password is valid, Registration Successfully!");

    try {
      const res = await createUser(email, password);
      await updateUser({ displayName: name, photoURL: photo });
      Swal.fire({ title: "Registration Successfully!", icon: "success" });
      navigate("/");
    } catch (e) {
      Swal.fire({
        title: "Registration failed!",
        text: e.message,
        icon: "error",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md p-6 sm:p-8 bg-white rounded-3xl shadow-2xl border border-gray-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-indigo-700 mb-6">
          Register Now!
        </h1>
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Photo URL</label>
            <input
              type="text"
              name="photo"
              placeholder="Photo URL"
              required
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>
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
          {error && <p className="text-red-500 font-medium">{error}</p>}
          {validPass && (
            <p className="text-green-500 font-medium">{validPass}</p>
          )}
          <button
            type="submit"
            className="btn w-full rounded-2xl hover:bg-amber-600 hover:text-white flex items-center justify-center gap-2 transition-all duration-200"
          >
            Register
          </button>
          <button
            type="button"
            onClick={handleGoogleAcc}
            className="btn w-full rounded-2xl hover:bg-amber-600 hover:text-white flex items-center justify-center gap-2 transition-all duration-200"
          >
            <FcGoogle /> Login with Google
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-indigo-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
