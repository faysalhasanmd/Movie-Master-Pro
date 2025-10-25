import Aos from "aos";
import { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import Swal from "sweetalert2";

const ExtraSection = () => {
  const toy = {
    toyId: 2,
    toyName: "Hot Wheels Super Track Set",
    sellerName: "Speedy Toys",
    sellerEmail: "info@speedytoys.com",
    price: 59.99,
    rating: 4.7,
    availableQuantity: 40,
    description:
      "A high-speed racing track with multiple loops and boosters that bring action and thrill to every race.",
    pictureURL:
      "https://img.freepik.com/free-psd/christmas-children-s-toy_23-2150892933.jpg?semt=ais_hybrid&w=740&q=80",
    subCategory: "Die-Cast Vehicles",
  };

  const btnHandle = () => {
    Swal.fire({
      title: "Added To Your Cart..",
      icon: "success",
      draggable: true,
    });
  };

  useEffect(() => {
    Aos.init({ duration: 2000, once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      className="min-h-screen bg-[#fdf7f2] flex flex-col md:flex-row p-6 md:p-12"
    >
      <div className="flex flex-col md:w-1/2 items-center">
        <img
          src={toy.pictureURL}
          alt={toy.toyName}
          className="rounded-2xl shadow-lg w-full max-w-md"
        />
      </div>
      <div className="md:w-1/2 flex flex-col justify-center">
        <p className="text-green-600 font-semibold text-sm mb-2">In Stock</p>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          {toy.toyName}
        </h1>

        <p className="text-lg mb-2">
          <span className="font-semibold text-gray-700">Product Type: </span>
          {toy.subCategory}
        </p>

        <p className="text-gray-700 mb-6 leading-relaxed">{toy.description}</p>

        <div className="text-2xl font-bold text-gray-900 mb-4">
          Rs. <span className="text-orange-600">{toy.price.toFixed(2)}</span>
          <span className="text-[18px] text-orange-600">৳</span>
        </div>

        <p className="text-sm text-gray-600 mb-1">
          Seller: <span className="font-medium">{toy.sellerName}</span>
        </p>
        <p className="text-sm text-gray-600 mb-4">{toy.sellerEmail}</p>

        <p className="text-gray-600 font-semibold mb-4">
          <FaStar /> {toy.rating} / 5
        </p>

        <button
          onClick={btnHandle}
          className="btn w-full bg-amber-600 p-6 text-white rounded-2xl hover:bg-blue-300 hover:text-black transition-all"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ExtraSection;
