import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SwpSlider = () => {
  return (
    <div className="w-full mx-auto mb-5">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={false}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        speed={1500}
        effect="fade"
      >
        <SwiperSlide>
          <img
            src="https://images.pexels.com/photos/12211/pexels-photo-12211.jpeg?cs=srgb&dl=pexels-kovyrina-12211.jpg&fm=jpg"
            alt="Toy 1"
            className="w-full object-cover h-[430px] rounded-2xl"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://img.freepik.com/premium-photo/toys-collection-isolated-background_488220-1075.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Toy 2"
            className="w-full object-cover h-[430px] rounded-2xl"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://t4.ftcdn.net/jpg/03/24/42/21/360_F_324422176_Lgn7NTeFyNaUKIDu0Ppls1u8zb8wsKS4.jpg"
            alt="Toy 3"
            className="w-full h-[430px] object-cover rounded-2xl"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default SwpSlider;
