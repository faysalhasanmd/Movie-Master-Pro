import React from "react";
import SwpSlider from "./SwpSlider";
import { useLoaderData } from "react-router";
import Marquee from "react-fast-marquee";
import CardSection from "./CardSection";

const Home = () => {
  const data = useLoaderData();
  return (
    <div>
      <SwpSlider />
      <Marquee>
        <div className="flex gap-5 text-[24px] font-bold text-indigo-500 my-4">
          {data.map((toy, index) => (
            <p key={index}>{toy.toyName}</p>
          ))}
        </div>
      </Marquee>
      <div className="flex items-center gap-4 my-10">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-3xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Our <span className="text-teal-400">Popular</span> Brands
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <div className="flex gap-3 w-6xl mx-auto bg-[#f5f5f5] rounded-2xl p-8">
        {data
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
      <div className="flex items-center gap-4 my-10">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-3xl font-extrabold text-center text-teal-400 whitespace-nowrap">
          Our <span className="text-pink-400">All</span> Brands
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <CardSection></CardSection>
    </div>
  );
};

export default Home;
