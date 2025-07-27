import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

// Import images from assets folder
import slide1 from "../assets/p1.jpg";
import slide2 from "../assets/p2.jpg";
import slide3 from "../assets/p3.jpg";
import slide4 from "../assets/p4.jpg";
import slide5 from "../assets/p5.jpg";

const MainSlider = () => {
  // اسلایدها با عکس‌های واقعی
  const slides = [
    {
      id: 1,
      title: "محصولات آرایشی و بهداشتی",
      subtitle: "با بهترین کیفیت و قیمت مناسب",
      image: slide1,
    },
    {
      id: 2,
      title: "مکمل‌های غذایی و درمانی",
      subtitle: "برای سلامتی و تناسب اندام",
      image: slide2,
    },
    {
      id: 3,
      title: "مکمل‌های ورزشی",
      subtitle: "برای عملکرد بهتر و بدنسازی",
      image: slide3,
    },
    {
      id: 4,
      title: "محصولات مادر و کودک",
      subtitle: "مراقبت ویژه برای عزیزان شما",
      image: slide4,
    },
    {
      id: 5,
      title: "تجهیزات پزشکی",
      subtitle: "با کیفیت بالا و قیمت مناسب",
      image: slide5,
    },
  ];

  return (
    <div className="relative mt-4 mb-8">
      <div className="container mx-auto px-4">
        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet",
            bulletActiveClass: "swiper-pagination-bullet-active",
          }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          loop={true}
          className="rounded-lg shadow-lg h-96"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-96">
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error(`خطا در بارگذاری عکس: ${slide.image}`);
                    e.target.src =
                      "https://via.placeholder.com/1200x400/e5e7eb/6b7280?text=عکس+یافت+نشد";
                  }}
                />
              </div>
            </SwiperSlide>
          ))}

          {/* Custom Navigation Buttons */}
          <div className="swiper-button-next !text-white !text-2xl"></div>
          <div className="swiper-button-prev !text-white !text-2xl"></div>
        </Swiper>
      </div>
    </div>
  );
};

export default MainSlider;
