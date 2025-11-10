import React from "react";
import { useLoaderData } from "react-router";
import MovieCard from "./MovieCard";
// import HeroSection from "../HeroSection/HeroSection";

const AllMovie = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <div>
      <div className="mb-4">{/* <HeroSection></HeroSection> */}</div>
      <div className="grid grid-cols-4 gap-3">
        {data.map((movie) => (
          <MovieCard key={movie._id} movie={movie}></MovieCard>
        ))}
      </div>
    </div>
  );
};

export default AllMovie;
