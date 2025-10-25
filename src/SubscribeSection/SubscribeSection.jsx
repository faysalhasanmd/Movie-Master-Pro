import Aos from "aos";
import React, { useEffect } from "react";
import Swal from "sweetalert2";

const SubscribeSection = () => {
  const SubscribeUser = (e) => {
    e.preventDefault();
    const email = e.target.email.value;

    if (!email) {
      Swal.fire({
        title: "Please enter your email address!",
        icon: "warning",
        confirmButtonColor: "#f97316",
      });
      return;
    }

    Swal.fire({
      title: `Thanks for subscribing, ${email}!`,
      icon: "success",
      confirmButtonColor: "#f97316",
    });

    e.target.reset();
  };

  useEffect(() => {
    Aos.init({ duration: 2000, once: true });
  }, []);

  return (
    <div
      data-aos="fade-up"
      className="relative bg-cover bg-center bg-no-repeat min-h-[70vh] flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://www.toykingdom.com.ph/cdn/shop/articles/plush_toys_and_stuffed_toys.png?v=1711355340')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 backdrop-blur-sm"></div>
      <div className="relative text-center text-white px-4 md:px-8 max-w-3xl animate-fadeIn">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold mb-4 drop-shadow-md">
          Discover The Magic Of Toys
          <br className="hidden sm:block" />{" "}
          <span className="text-orange-400">Be Part Of Our Community</span>
        </h1>

        <p className="mb-8 text-sm sm:text-base md:text-lg text-gray-200 px-2">
          Get the newest toy updates and exclusive offers delivered right to
          your inbox!
        </p>

        <form
          onSubmit={SubscribeUser}
          className="flex flex-col sm:flex-row items-center justify-center max-w-md sm:max-w-xl mx-auto gap-2"
        >
          <input
            type="email"
            name="email"
            placeholder="@Your email address"
            className="flex-1 w-full px-5 py-3 sm:py-4 bg-white lg:rounded-l-full md:rounded-l-full rounded-full text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-orange-400 transition-all duration-300"
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-orange-500 hover:bg-blue-400 hover:text-black hover:shadow-lg hover:shadow-orange-400/30 transition-all duration-300 text-white px-8 py-3 sm:py-4 rounded-full md:rounded-r-full lg:rounded-r-full font-semibold mb-6 sm:mb-0"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubscribeSection;
