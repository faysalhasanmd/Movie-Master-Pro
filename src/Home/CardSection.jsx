import Aos from "aos";
import React, { useEffect } from "react";
import { IoIosStarHalf } from "react-icons/io";
import { useLoaderData, useNavigate } from "react-router";

const CardSection = () => {
  const resData = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    Aos.init({ duration: 2000, once: true });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
      {resData.map((singleCard) => (
        <div
          data-aos="fade-up"
          key={singleCard.toyId}
          className="shadow-lg rounded-2xl transform transition duration-500 hover:scale-105 bg-white"
        >
          <img
            className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 mx-auto mt-4 rounded-xl object-cover"
            src={singleCard.pictureURL}
            alt={singleCard.toyName}
          />
          <div className="p-5 sm:p-6 space-y-2 bg-gray-50 rounded-b-2xl">
            <h1 className="text-[18px] sm:text-[20px] font-bold text-gray-800">
              {singleCard.toyName}
            </h1>

            <div className="flex items-center gap-1">
              <span className="text-gray-700">Rating: {singleCard.rating}</span>
              <IoIosStarHalf className="text-yellow-500" />
            </div>

            <p className="text-gray-700">
              Available: {singleCard.availableQuantity}
            </p>

            <p className="text-gray-700">
              Price:{" "}
              <span className="text-orange-600 font-bold">
                {singleCard.price}৳
              </span>
            </p>

            <button
              onClick={() =>
                navigate(`/view-details/${singleCard.toyId}`, {
                  state: { toy: singleCard },
                })
              }
              className="btn w-full bg-amber-600 text-white rounded-2xl hover:bg-blue-300 hover:text-black transition"
            >
              View More...
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardSection;
