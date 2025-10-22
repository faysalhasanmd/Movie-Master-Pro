import React, { use } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Navigate } from "react-router";
import Loading from "../../Loading/Loading";

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
  if (loading) {
    <Loading></Loading>;
    return;
  }
  console.log(user);
  if (user && user?.email) {
    return children;
  }
  return <Navigate to="/auth/login"></Navigate>;
};

export default PrivateRoute;
