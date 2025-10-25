import React, { useEffect } from "react";
import errorImg from "../assets/error.jpg";

const Error = () => {
  useEffect(() => {
    document.title = "Kids Toy Store | Error";
  }, []);
  return (
    <div className="min-h-screen flex justify-center items-center">
      <img className="w-[500px] h-[400px]" src={errorImg} alt="" />
    </div>
  );
};

export default Error;
