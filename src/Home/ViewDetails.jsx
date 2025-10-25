import React, { useEffect, useState } from "react";
import { FaArrowLeft, FaStar } from "react-icons/fa";
import { useLocation, useParams, useNavigate } from "react-router";
import TryNow from "./TryNow";
import Loading from "../../Loading/Loading";
import Swal from "sweetalert2";

const ViewDetails = () => {
  const { toyId } = useParams();
  const [toy, setToy] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState(null);

  useEffect(() => {
    document.title = "Kids Toy Store | CardDetails";
    setLoading(true);
    if (location.state?.toy) {
      setToy(location.state.toy);
      setLoading(false);
    } else {
      fetch("/data.json")
        .then((res) => res.json())
        .then((data) => {
          const foundCard = data.find(
            (card) => card.toyId.toString() === toyId
          );
          if (foundCard) setToy(foundCard);
          else setError("Toy not found!");
        })
        .catch(() => setError("Failed to load toy data"))
        .finally(() => setLoading(false));
    }
  }, [toyId, location.state]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500 text-xl">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-red-500 px-4">
        <p className="text-xl mb-4">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  const addToCart = () => {
    Swal.fire({
      title: "Added to Cart Successfully!",
      icon: "success",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 md:px-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2  bg-amber-500 text-white hover:bg-blue-300 px-4 py-2 rounded-full shadow-sm transition"
      >
        <FaArrowLeft /> Back
      </button>

      <div className="max-w-5xl mx-auto bg-white rounded-3xl  overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative group overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
          <img
            src={toy.pictureURL}
            alt={toy.toyName}
            className="w-full h-64 sm:h-80 md:h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {toy.subCategory}
          </span>
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
              {toy.toyName}
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Sold by: <span className="font-semibold">{toy.sellerName}</span> (
              {toy.sellerEmail})
            </p>
            <p className="text-gray-700 mb-4 sm:mb-6">{toy.description}</p>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="text-yellow-500 text-lg font-semibold">
                <FaStar /> {toy.rating}
              </span>
              <span className="text-gray-600 text-sm">
                {toy.availableQuantity} in stock
              </span>
            </div>
            <p className="text-3xl sm:text-4xl font-bold text-blue-600 mb-4 sm:mb-6">
              ${toy.price}
            </p>
          </div>

          <button
            onClick={addToCart}
            className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow"
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="mt-7">
        <TryNow />
      </div>
    </div>
  );
};

export default ViewDetails;
