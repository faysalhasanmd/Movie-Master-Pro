import React, { useEffect } from "react";
import SwpSlider from "./SwpSlider";
import { useLoaderData } from "react-router";
import Marquee from "react-fast-marquee";
import CardSection from "./CardSection";
import PopularCard from "./PopularCard";
import ExtraSection from "../ExtraSection/ExtraSection";
import SubscribeSection from "../SubscribeSection/SubscribeSection";

const Home = () => {
  const data = useLoaderData();

  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div>
      <SwpSlider />
      <div className="mx-auto flex gap-2 w-full items-center bg-teal-50 p-3 rounded-[7px] my-4">
        <p className="bg-secondary text-white p-4 rounded-l-2xl">Latest</p>
        <Marquee pauseOnHover>
          <div className="flex flex-wrap gap-3 sm:gap-5 text-[20px] sm:text-[24px] font-bold text-indigo-500 my-4 justify-center">
            {data.map((toy, index) => (
              <p className="text-4xl text-blue-400" key={index}>
                {toy.toyName}
              </p>
            ))}
          </div>
        </Marquee>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 my-16 px-4 sm:px-6 md:px-8">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Our <span className="text-teal-400">Popular</span> Brands
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <PopularCard />

      <div className="flex flex-col sm:flex-row items-center gap-4 my-16 px-4 sm:px-6 md:px-8">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-teal-400 whitespace-nowrap">
          Our <span className="text-pink-400">All</span> Brands
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <CardSection />

      <div className="flex flex-col sm:flex-row items-center gap-4 my-16 px-4 sm:px-6 md:px-8">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="font-grand text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-pink-400 whitespace-nowrap">
          Our <span className="text-teal-400">Extra</span> Section
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>
      <ExtraSection />
      <SubscribeSection></SubscribeSection>
    </div>
  );
};

export default Home;
