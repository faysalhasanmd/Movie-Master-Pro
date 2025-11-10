import React, { useEffect } from "react";
import AllMovie from "../AllMovie/AllMovie";
import { useLoaderData } from "react-router";
import MovieCard from "../AllMovie/MovieCard";

const Home = () => {
  const resData = useLoaderData();
  useEffect(() => {
    document.title = "Movie Master Pro | Home";
  }, []);

  return (
    <div className="grid grid-cols-4 gap-3">
      {resData.map((movie) => (
        <MovieCard key={movie._id} movie={movie}></MovieCard>
      ))}
    </div>
  );
};

export default Home;
