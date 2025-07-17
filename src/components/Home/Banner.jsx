import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Banner = () => {
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    fetch("/bannerData.json")
      .then((res) => res.json())
      .then((data) => setSlides(data))
      .catch((err) => console.error("Failed to load banner data:", err));
  }, []);

  return (
    <div className="w-full bg-base-100">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={slides.length > 2}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="rounded-none"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="min-h-[320px] md:min-h-[450px] flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-12 gap-6"
              style={{ backgroundColor: "#8E9AAF" }}
            >
              <div className="md:w-1/2 text-center md:text-left space-y-4 text-white">
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
                  {slide.title}
                </h2>
                <p className="text-lg text-white/90 font-medium">
                  {slide.description}
                </p>
                <button className="mt-3 inline-block px-6 py-3 text-[#2E2E2E] font-semibold rounded-md bg-[#F4D58D] hover:bg-yellow-400 transition">
                  {slide.button || "Explore Now"}
                </button>
              </div>

              {slide.image && (
                <div className="md:w-1/2 text-center">
                  <img
                    src={slide.image}
                    alt="Banner"
                    className="w-full h-80 max-w-sm rounded-sm md:max-w-md mx-auto drop-shadow-lg"
                  />
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;