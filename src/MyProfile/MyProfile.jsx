import React, { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Navbar from "../Navbar/Navbar";

const defaultAvatar = "https://via.placeholder.com/300?text=Avatar";

const Profile = () => {
  const { user, loading } = useContext(AuthContext);

  useEffect(() => {
    document.title = "Movie Master Pro | MyProfile";
  }, []);

  if (loading)
    return (
      <div>
        <Navbar />
        <div className="text-center mt-10">Loading...</div>
      </div>
    );

  return (
    <div>
      <Navbar />
      {user && (
        <div className="max-w-6xl mx-auto mt-10 p-6">
          <div className="flex max-w-3xl mx-auto h-[400px] items-center justify-center p-6 bg-gradient-to-b from-indigo-100 via-purple-100 to-pink-100 shadow-lg rounded-2xl">
            <div className="flex flex-col items-center gap-4">
              <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-white shadow-md">
                <img
                  src={user?.photoURL || defaultAvatar}
                  alt={user?.displayName || "User"}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                {user?.displayName || "User"}
              </h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
