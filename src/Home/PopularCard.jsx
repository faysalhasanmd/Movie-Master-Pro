import React from "react";
import { useLoaderData } from "react-router";

const PopularCard = () => {
  const popular = useLoaderData();
  return (
    <div className="flex gap-3 w-6xl mx-auto bg-[#fdf7f2] rounded-2xl p-8">
      {popular
        .filter((result) => result.rating > 4.6)
        .map((card) => (
          <div key={card.toyId} className="rounded-xl p-4 mt-5">
            <img
              src={card.pictureURL}
              alt={card.toyName}
              className="w-40 h-40 object-cover mx-auto rounded-full"
            />
            <h3 className="text-center text-lg font-bold mt-3 text-gray-600">
              {card.toyName}
            </h3>
          </div>
        ))}
    </div>
  );
};

export default PopularCard;
