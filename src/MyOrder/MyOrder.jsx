import React, { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Navigate } from "react-router";
import Navbar from "../Navbar/Navbar";

const MyOrders = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  useEffect(() => {
    document.title = "Kids Toy Store | My Orders";
  }, []);

  const orders = [
    {
      toyId: 1,
      toyName: "Lego Classic Bricks",
      sellerName: "Toys R Us Local",
      sellerEmail: "contact@toysruslocal.com",
      price: 49.99,
      rating: 4.7,
      availableQuantity: 75,
      description:
        "A timeless set of colorful Lego bricks that encourages creativity and problem-solving.",
      pictureURL:
        "https://target.scene7.com/is/image/Target/GUEST_711025e8-b70e-49a3-8b42-823310759859",
      subCategory: "Building Blocks",
    },
    {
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
    },
    {
      toyId: 3,
      toyName: "Barbie Dreamhouse",
      sellerName: "Pink World Toys",
      sellerEmail: "sales@pinkworldtoys.com",
      price: 89.99,
      rating: 4.8,
      availableQuantity: 20,
      description:
        "A luxurious three-story Barbie Dreamhouse featuring rooms, furniture, and accessories for imaginative play.",
      pictureURL:
        "https://img.freepik.com/premium-photo/close-up-multi-colored-toy-against-white-background_1048944-10312911.jpg?semt=ais_hybrid&w=740&q=80",
      subCategory: "Dolls & Accessories",
    },
    {
      toyId: 4,
      toyName: "RC Monster Truck",
      sellerName: "Power Wheels Co.",
      sellerEmail: "support@powerwheels.com",
      price: 69.99,
      rating: 4.6,
      availableQuantity: 50,
      description:
        "An off-road radio-controlled monster truck that can handle rough terrains and perform stunts effortlessly.",
      pictureURL:
        "https://static.vecteezy.com/system/resources/previews/016/059/319/non_2x/cute-boy-picking-up-his-toys-in-the-toy-box-vector.jpg",
      subCategory: "Remote Control",
    },
    {
      toyId: 5,
      toyName: "Teddy Bear Plush 24”",
      sellerName: "SoftHugs Toys",
      sellerEmail: "contact@softhugs.com",
      price: 29.99,
      rating: 4.6,
      availableQuantity: 100,
      description:
        "A soft and cuddly 24-inch teddy bear that makes the perfect bedtime companion for children of all ages.",
      pictureURL:
        "https://www.shutterstock.com/image-photo/multicolored-plastic-childrens-toy-mini-260nw-2458566999.jpg",
      subCategory: "Stuffed Animals",
    },
  ];

  return (
    <div>
      <Navbar></Navbar>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-8">
          My Orders
        </h1>
        <div className="overflow-x-auto bg-white shadow-lg rounded-2xl border border-gray-200">
          <table className="table w-full">
            <thead className="bg-indigo-100 text-gray-700 text-lg">
              <tr>
                <th>Image</th>
                <th>Toy Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Quantity</th>
                <th>Seller</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((toy) => (
                <tr key={toy.toyId} className="hover:bg-gray-100 transition">
                  <td>
                    <img
                      src={toy.pictureURL}
                      alt={toy.toyName}
                      className="w-16 h-16 rounded-lg object-cover border"
                    />
                  </td>
                  <td className="font-semibold text-gray-800">{toy.toyName}</td>
                  <td className="text-gray-600">{toy.subCategory}</td>
                  <td className="text-gray-700">${toy.price}</td>
                  <td className="text-yellow-600 font-medium">{toy.rating}★</td>
                  <td>{toy.availableQuantity}</td>
                  <td className="text-sm text-gray-600">{toy.sellerName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
