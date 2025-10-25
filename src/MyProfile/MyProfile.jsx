import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Navbar from "../Navbar/Navbar";
import Swal from "sweetalert2";

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [previewName, setPreviewName] = useState("");
  const [previewPhoto, setPreviewPhoto] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Kids Toy Store | MyProfile";
    if (user) {
      setName(user.displayName || "");
      setPhotoURL(user.photoURL || "");
      setPreviewName(user.displayName || "");
      setPreviewPhoto(user.photoURL || "");
    }
  }, [user]);

  //await pauses the function until the async task completes.
  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!user) return alert("User not logged in..!");
    setLoading(true);
    try {
      await updateUser({
        displayName: name,
        photoURL: photoURL,
      });
      setPreviewName(name);
      setPreviewPhoto(photoURL);

      Swal.fire({
        title: "Profile Update Successfully!",
        icon: "success",
      });
    } catch (err) {
      console.error(err);
      alert("Error updating profile!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar></Navbar>
      <div className="flex flex-col-reverse md:flex-row w-full max-w-6xl mx-auto mt-10 gap-6 p-6 bg-white shadow-lg rounded-xl">
        {/* Left Side: Edit Form */}
        <div className="flex-1 p-8 rounded-2xl shadow-lg max-w-md mx-auto bg-gradient-to-r from-[#fae7f5] to-[#e3e8ff]">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Edit Profile
          </h2>

          <form
            onSubmit={handleSaveChanges}
            className="flex flex-col gap-5 bg-white p-6 rounded-xl shadow-inner"
          >
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:border-transparent shadow-sm transition bg-gray-50 text-gray-800"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-2">
                Photo URL
              </label>
              <input
                type="text"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:border-transparent shadow-sm transition bg-gray-50 text-gray-800"
                placeholder="Enter photo URL"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="hover:bg-teal-50 hover:text-black btn btn-success bg-blue-400 text-white btn-outline transition-transform shadow-md"
            >
              Save Change
            </button>
          </form>
        </div>

        {/* Right Side: Display Info */}
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-6 rounded-2xl bg-gradient-to-b from-indigo-100 via-purple-100 to-pink-100 shadow-lg">
          <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-white shadow-md">
            <img
              src={previewPhoto || "https://via.placeholder.com/150"}
              alt={previewName || "Your Name"}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            {previewName || "Your Name"}
          </h2>
          <p className="text-gray-600 text-sm">{user?.email}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
