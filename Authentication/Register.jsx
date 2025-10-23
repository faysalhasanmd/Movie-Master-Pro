import React, { use, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase.init";
import Swal from "sweetalert2";

const Register = () => {
  const googleProvider = new GoogleAuthProvider();
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [validPass, setValidPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Register";
  }, []);

  const handleGoogleAcc = () => {
    signInWithPopup(auth, googleProvider)
      .then(() => {
        Swal.fire({
          title: "Registration Successfully!",
          icon: "success",
        });
        navigate("/");
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    } else if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter");
      return;
    } else {
      setValidPass("Password is valid");
      setError("");
    }

    createUser(email, password)
      .then((res) => {
        const user = res.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser(user);
            Swal.fire({
              title: "Registration Successfully!",
              icon: "success",
            });
            navigate("/");
          })
          .catch((e) => {
            console.log(e);
          });
        // console.log(res.user);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-2xl border border-gray-200">
        <h1 className="text-3xl font-extrabold text-center text-indigo-700 mb-6">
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
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
          </div>
          {error && <p className="text-red-500 font-medium">{error}</p>}
          {validPass && (
            <p className="text-green-500 font-medium">{validPass}</p>
          )}
          <button
            type="submit"
            className="btn w-full bg-blue-300 text-black rounded-2xl hover:bg-amber-600 hover:text-white"
          >
            Register
          </button>
          <button
            onClick={handleGoogleAcc}
            className="btn w-full bg-blue-300 text-black rounded-2xl hover:bg-amber-600 hover:text-white"
          >
            google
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
