import React, { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";

const Login = () => {
  const { loggedIn } = use(AuthContext);
  const loginHandler = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    loggedIn(email, password)
      .then((res) => {
        const user = res.user;
        console.log(user);
      })
      .then((e) => {
        console.log(e);
      });
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body bg-blue-50">
            <h1 className="text-4xl font-bold text-center">Login now!</h1>
            <form onSubmit={loginHandler} className="">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
              />
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="Password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <p className="font-semibold text-center">
                Already have an account?{" "}
                <Link
                  to="/auth/register"
                  className="text-red-500 hover:underline"
                >
                  register
                </Link>
              </p>
              <button className="btn btn-neutral mt-4 w-full">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
