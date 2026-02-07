import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

// ✅ Import images from project
import hero1 from "../assets/koolvybe-001.jpg";
import hero2 from "../assets/koolvybe-002.jpg";
import hero3 from "../assets/koolvybe-003.jpg";
import hero4 from "../assets/hero-01.jpg";

const HeroSlider = () => {
  return (
    <section className="w-full h-[85vh]">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="w-full h-full"
      >
        {/* Slide 4 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: `url(${hero4})` }}
          >
               <div className="absolute inset-0 bg-black/50"></div>
            <h1 className=" relative z-10 text-white text-4xl md:text-6xl font-bold">
              Premium Collection
            </h1>
            {/* <h1 className="relative z-10 text-white text-4xl md:text-6xl font-bold">
              Premium Collection
            </h1> */}
          </div>
        </SwiperSlide>
        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: `url(${hero1})` }}
          >
             <div className="absolute inset-0 bg-black/50"></div>
            <h1 className="relative z-10 text-white text-4xl md:text-6xl font-bold">
              Premium Collection
            </h1>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: `url(${hero2})` }}
          >
               <div className="absolute inset-0 bg-black/50"></div>
            <h1 className="relative z-10 text-white text-4xl md:text-6xl font-bold">
              New Arrivals
            </h1>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="w-full h-full bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: `url(${hero3})` }}
          >
         <div className="absolute inset-0 bg-black/50"></div>
            <h1 className="relative z-10 text-white text-4xl md:text-6xl font-bold">
              Trendy Styles
            </h1>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default HeroSlider;
