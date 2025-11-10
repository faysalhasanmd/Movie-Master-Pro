// import React, { useState, useEffect, useMemo } from "react";
// import Slider from "react-slick";
// import { motion } from "framer-motion";
// import { BiSearch } from "react-icons/bi";
// import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

// const ArrowBtn = ({ className = "", onClick, dir = "left" }) => (
//   <button
//     aria-label={dir === "left" ? "Previous" : "Next"}
//     onClick={onClick}
//     className={`absolute z-20 top-1/2 -translate-y-1/2 ${
//       dir === "left" ? "left-4" : "right-4"
//     }
//       h-11 w-11 grid place-items-center rounded-full bg-white/15 hover:bg-white/25
//       border border-white/20 backdrop-blur-md transition focus:outline-none ${className}`}
//   >
//     {dir === "left" ? (
//       <HiChevronLeft className="text-white text-2xl" />
//     ) : (
//       <HiChevronRight className="text-white text-2xl" />
//     )}
//   </button>
// );

// const HeroSection = () => {
//   const [movies, setMovies] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");

//   // 🔹 Demo data: চাইলে এখানে তোমার DB API থেকে ডেটা এনে setMovies করবে
//   useEffect(() => {
//     const data = [
//       {
//         id: 1,
//         title: "Interstellar",
//         tagline: "Mankind was born on Earth. It was never meant to die here.",
//         image:
//           "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
//       },
//       {
//         id: 2,
//         title: "Avengers: Endgame",
//         tagline: "Part of the journey is the end.",
//         image:
//           "https://image.tmdb.org/t/p/original/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
//       },
//       {
//         id: 3,
//         title: "The Dark Knight",
//         tagline: "Why so serious?",
//         image:
//           "https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
//       },

//       {
//         id: 4,
//         title: "Oppenheimer",
//         tagline: "The world forever changes.",
//         image:
//           "https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
//       },
//       {
//         id: 5,
//         title: "Joker",
//         tagline: "Put on a happy face.",
//         image:
//           "https://image.tmdb.org/t/p/original/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
//       },
//       {
//         id: 7,
//         title: "Spider-Man: Across the Spider-Verse",
//         tagline: "It's how you wear the mask.",
//         image:
//           "https://image.tmdb.org/t/p/original/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
//       },
//     ];
//     setMovies(data);
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     alert(`Searching for: ${searchTerm}`);
//   };

//   // থাম্বনেইলের জন্য ক্যাশড লিস্ট
//   const thumbs = useMemo(() => movies.map((m) => m.image), [movies]);

//   // react-slick settings
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 900,
//     fade: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     pauseOnHover: true,
//     lazyLoad: "ondemand",
//     arrows: true,
//     prevArrow: <ArrowBtn dir="left" />,
//     nextArrow: <ArrowBtn dir="right" />,
//     cssEase: "ease-in-out",
//     adaptiveHeight: false,
//     // থাম্বনেইল ডটস
//     customPaging: (i) => (
//       <button className="outline-none">
//         <img
//           src={thumbs[i]}
//           alt={`thumb-${i}`}
//           className="h-10 w-16 object-cover rounded-md border border-white/30 opacity-70 hover:opacity-100"
//           loading="lazy"
//         />
//       </button>
//     ),
//     appendDots: (dots) => (
//       <div className="absolute bottom-6 left-0 right-0">
//         <ul className="flex items-center justify-center gap-3">{dots}</ul>
//       </div>
//     ),
//   };

//   return (
//     <section className="relative h-[95vh] w-full text-white overflow-hidden">
//       <Slider {...settings} className="h-full">
//         {movies.map((movie) => (
//           <div key={movie.id} className="relative h-[95vh]">
//             {/* Background */}
//             <img
//               src={movie.image}
//               alt={movie.title}
//               className="absolute inset-0 w-full h-full object-cover"
//               loading="eager"
//             />
//             {/* Overlays */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
//             <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

//             {/* Content */}
//             <motion.div
//               className="relative z-10 h-full flex items-center"
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//             >
//               <div className="px-6 md:px-20 max-w-3xl">
//                 <div className="mb-4 inline-block px-3 py-1 rounded-full text-xs tracking-wider bg-white/15 border border-white/20 backdrop-blur">
//                   FEATURED
//                 </div>
//                 <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
//                   {movie.title}
//                 </h1>
//                 <p className="mt-3 text-base md:text-lg text-gray-200/90 max-w-2xl">
//                   {movie.tagline}
//                 </p>

//                 {/* Search Box */}
//                 <motion.form
//                   onSubmit={handleSearch}
//                   className="mt-6 flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full overflow-hidden w-full max-w-md"
//                   initial={{ opacity: 0, y: 15 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.25, duration: 0.6 }}
//                 >
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search movies..."
//                     className="flex-1 bg-transparent text-white placeholder-gray-300 px-4 py-3 focus:outline-none"
//                   />
//                   <button
//                     type="submit"
//                     className="bg-pink-600 hover:bg-pink-700 px-5 py-3 transition"
//                   >
//                     <BiSearch className="w-5 h-5" />
//                   </button>
//                 </motion.form>

//                 {/* CTA Buttons */}
//                 <div className="mt-6 flex items-center gap-3">
//                   <motion.button
//                     className="rounded-[12px] bg-pink-600 h-11 px-6 text-white text-sm font-semibold hover:bg-pink-700 transition"
//                     whileHover={{ scale: 1.04 }}
//                     whileTap={{ scale: 0.96 }}
//                   >
//                     Watch Now
//                   </motion.button>
//                   <motion.button
//                     className="rounded-[12px] bg-white/15 border border-white/25 h-11 px-6 text-white text-sm font-semibold hover:bg-white/25 backdrop-blur transition"
//                     whileHover={{ scale: 1.04 }}
//                     whileTap={{ scale: 0.96 }}
//                   >
//                     Details
//                   </motion.button>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// };

// export default HeroSection;
