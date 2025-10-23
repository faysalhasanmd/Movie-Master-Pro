import React, { useEffect } from "react";
import SwpSlider from "./SwpSlider";
import { useLoaderData } from "react-router";
import Marquee from "react-fast-marquee";
import CardSection from "./CardSection";
import PopularCard from "./PopularCard";
import ExtraSection from "../ExtraSection/ExtraSection";

const Home = () => {
  const data = useLoaderData();
  useEffect(() => {
    document.title = "Home";
  }, []);
  return (
    <div>
      <SwpSlider />
      <div className="bg-teal-50">
        <Marquee>
          <div className="flex gap-5 text-[24px] font-bold text-indigo-500 my-4">
            {data.map((toy, index) => (
              <p key={index}>{toy.toyName}</p>
            ))}
          </div>
        </Marquee>
      </div>
      <div className="flex items-center gap-4 my-[100px]">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-3xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Our <span className="text-teal-400">Popular</span> Brands
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <PopularCard></PopularCard>
      <div className="flex items-center gap-4 my-[100px]">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-3xl font-extrabold text-center text-teal-400 whitespace-nowrap">
          Our <span className="text-pink-400">All</span> Brands
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <CardSection></CardSection>
      <div className="flex items-center gap-4 my-[100px]">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-3xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Our <span className="text-teal-400">Extra</span> Section
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <ExtraSection></ExtraSection>
    </div>
  );
};

export default Home;
