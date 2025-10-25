import React, { useEffect } from "react";
import { useLoaderData } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const PopularCard = () => {
  const popular = useLoaderData();

  useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-[#fdf7f2] rounded-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {popular
          .filter((result) => result.rating > 4.5)
          .map((card) => (
            <div
              data-aos="fade-up"
              key={card.toyId}
              className="bg-white rounded-xl p-4 flex flex-col items-center shadow-md hover:shadow-lg transition"
            >
              <img
                src={card.pictureURL}
                alt={card.toyName}
                className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 object-cover rounded-full"
              />
              <h3 className="text-center text-lg sm:text-xl font-bold mt-3 text-gray-600">
                {card.toyName}
              </h3>
            </div>
          ))}
      </div>
    </div>
  );
};

export default PopularCard;
