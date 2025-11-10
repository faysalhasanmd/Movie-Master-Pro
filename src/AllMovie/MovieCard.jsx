import React from "react";
import { BiStar } from "react-icons/bi";
import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  const {
    _id,
    title,
    posterUrl,
    genre,
    releaseYear,
    rating,
    duration,
    plotSummary,
  } = movie;

  return (
    <div className="group relative flex w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Poster */}
      <div className="relative h-[420px] w-full overflow-hidden">
        <img
          src={posterUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-pink-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
          {releaseYear || "2024"}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col p-5">
        <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
          {title}
        </h2>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <BiStar className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
          <span className="text-sm font-semibold text-gray-700">
            {rating ? rating.toFixed(1) : "N/A"}
          </span>
          <span className="mx-2 text-gray-400">•</span>
          <span className="text-sm text-gray-600">{duration} min</span>
        </div>

        {/* Genres */}
        <div className="mb-3 flex flex-wrap gap-2">
          {genre?.split(",").map((g) => (
            <span
              key={g}
              className="rounded-full bg-pink-100 text-pink-700 text-xs font-medium px-3 py-1"
            >
              {g.trim()}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-700 line-clamp-3 mb-4">
          {plotSummary ||
            "A gripping movie experience with an engaging storyline and powerful performances."}
        </p>

        {/* Actions */}
        <div className="flex justify-between items-center">
          <Link
            to={`/movies/${_id}`}
            className="rounded-full bg-pink-600 text-white text-sm font-semibold px-5 py-2 transition hover:bg-pink-700"
          >
            View Details
          </Link>
          <button className="text-sm text-gray-600 hover:text-pink-600 transition">
            + Add to Watchlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
