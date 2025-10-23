import React from "react";
import { IoIosStarHalf } from "react-icons/io";
import { useLoaderData, useNavigate } from "react-router";

const CardSection = () => {
  const resData = useLoaderData();
  const navigate = useNavigate();

  return (
    <div className="w-6xl mx-auto  grid grid-cols-3 mt-[100px] gap-6">
      {resData.map((singleCard) => (
        <div
          key={singleCard.toyId}
          className="shadow rounded-2xl transform transition duration-500 hover:scale-102"
        >
          <img
            className="w-60 h-60 mx-auto"
            src={singleCard.pictureURL}
            alt={singleCard.toyName}
          />
          <div className="p-7 space-y-2 bg-base-200">
            <h1 className="text-[20px] font-bold">{singleCard.toyName}</h1>

            <div className="flex items-center gap-0.5">
              <span className="text-gray-700">Rating: {singleCard.rating}</span>
              <IoIosStarHalf className="text-yellow-500" />
            </div>

            <p className="text-gray-700">
              Available: {singleCard.availableQuantity}
            </p>

            <p className="font-semibold text-orange-600">
              Price: ${singleCard.price}
            </p>
            <button
              onClick={() =>
                navigate(`/view-details/${singleCard.toyId}`, {
                  state: { toy: singleCard },
                })
              }
              className="btn w-full bg-amber-600 text-white rounded-2xl hover:bg-blue-300 hover:text-black"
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
