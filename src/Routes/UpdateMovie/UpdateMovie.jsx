import { motion } from "framer-motion";
import { useLoaderData } from "react-router";

const UpdateMovie = () => {
  const data = useLoaderData();
  console.log(data);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      title: e.target.name.value,
      genre: e.target.category.value,
      plotSummary: e.target.description.value,
      posterUrl: e.target.thumbnail.value,
    };

    fetch(`http://localhost:3000/movies/${data._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Updated successfully:", data);
      })
      .catch((err) => {
        console.error("Error updating movie:", err);
      });
  };

  return (
    <section className="min-h-screen flex items-center justify-center  px-4 py-12">
      <motion.div
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-8 w-full max-w-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-red-500">
          Update Movie
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-black font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={data.title}
              placeholder="Enter movie name"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-500 focus:outline-none focus:border-red-500 text-black placeholder-gray-400"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-black font-medium mb-2">
              Category
            </label>
            <select
              name="category"
              defaultValue={data?.genre?.split(",")[0]?.trim() || ""} // "Action"
            >
              <option value="Action">Action</option>
              <option value="Drama">Drama</option>
              <option value="Comedy">Comedy</option>
              <option value="Sci-Fi">Sci-Fi</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-black font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              defaultValue={data.plotSummary}
              rows="4"
              placeholder="Enter movie description"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-500 focus:outline-none focus:border-red-500 text-black placeholder-gray-400"
              required
            />
          </div>

          {/* Thumbnail */}
          <div>
            <label className="block text-black font-medium mb-2">
              Thumbnail URL
            </label>
            <input
              type="url"
              name="thumbnail"
              defaultValue={data.posterUrl}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-gray-500 focus:outline-none focus:border-red-500 text-black placeholder-gray-400"
              required
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-pink-600 py-3 rounded-full font-semibold shadow-md transition"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Update Movie
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

export default UpdateMovie;
