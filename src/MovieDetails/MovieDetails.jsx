import React from "react";
import { motion } from "framer-motion";
import { Link, useLoaderData } from "react-router";

const MovieDetails = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <section className="min-h-screen bg-base-300 text-white flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-16">
      <motion.div
        className="w-full md:w-1/3 flex justify-center"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src={data.posterUrl}
          alt="Movie Poster"
          className="rounded-2xl text-black shadow-lg w-72 h-[380px] md:w-96 object-cover border border-gray-700"
        />
      </motion.div>

      <motion.div
        className="w-full md:w-1/2"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-red-500">
          {data.title}
        </h1>

        <p className="text-black text-lg mb-6 leading-relaxed">
          {data.plotSummary}
        </p>

        <ul className="text-gray-400 mb-6 space-y-2">
          <li>
            <span className="text-black font-semibold">Genre : </span>
            {data.genre}
          </li>
          <li>
            <span className="text-black font-semibold">Duration : </span>{" "}
            {data.duration}
          </li>
          <li>
            <span className="text-black font-semibold">Release : </span>{" "}
            {data.releaseYear}
          </li>
          <li>
            <span className="text-black font-semibold">Rating : </span> ⭐{" "}
            {data.rating}
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <Link
            to={`/update-movie/${data._id}`}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold shadow-md transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Update
          </Link>

          <motion.button
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold shadow-md transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download
          </motion.button>

          <motion.button
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold shadow-md transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Delete
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default MovieDetails;
