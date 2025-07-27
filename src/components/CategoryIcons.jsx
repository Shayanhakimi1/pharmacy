import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import {
  FaPills,
  FaDumbbell,
  FaShieldAlt,
  FaHeart,
  FaVenus,
  FaMars,
  FaLeaf,
  FaTint,
  FaSpa,
  FaCut,
} from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/autoplay";
import "./CategoryIcons.css";

const CategoryIcons = () => {
  const categories = [
    {
      id: 1,
      icon: FaTint,
      title: "مکمل آهن",
      bgColor: "bg-red-100",
      iconColor: "text-red-600",
      hoverBg: "hover:bg-red-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 2,
      icon: FaMars,
      title: "مکمل آقایان",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      hoverBg: "hover:bg-blue-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 3,
      icon: FaVenus,
      title: "مکمل بانوان",
      bgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      hoverBg: "hover:bg-pink-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 4,
      icon: FaShieldAlt,
      title: "محصولات ضد تعریق",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      hoverBg: "hover:bg-green-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 5,
      icon: FaHeart,
      title: "محصولات جنسی",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      hoverBg: "hover:bg-purple-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 6,
      icon: FaPills,
      title: "مولتی ویتامین و مینرال",
      bgColor: "bg-yellow-100",
      iconColor: "text-yellow-600",
      hoverBg: "hover:bg-yellow-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 7,
      icon: FaDumbbell,
      title: "مکمل بدنسازی",
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      hoverBg: "hover:bg-orange-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 8,
      icon: FaCut,
      title: "شامپو ضد ریزش",
      bgColor: "bg-indigo-100",
      iconColor: "text-indigo-600",
      hoverBg: "hover:bg-indigo-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 9,
      icon: FaSpa,
      title: "مراقبت از پوست",
      bgColor: "bg-teal-100",
      iconColor: "text-teal-600",
      hoverBg: "hover:bg-teal-200",
      image: null, // Placeholder for custom image
    },
    {
      id: 10,
      icon: FaLeaf,
      title: "مراقبت از مو",
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
      hoverBg: "hover:bg-emerald-200",
      image: null, // Placeholder for custom image
    },
  ];

  // Create extended categories for true infinite loop
  // We need enough slides to ensure smooth infinite scrolling
  const extendedCategories = [
    ...categories,
    ...categories,
    ...categories,
    ...categories, // Quadruple for better infinite effect
  ];

  // Enhanced Swiper configuration for true infinite loop
  const swiperConfig = {
    modules: [Autoplay],
    spaceBetween: 20,
    loop: true,
    loopAdditionalSlides: 15, // Increased for better infinite effect
    loopFillGroupWithBlank: false,
    loopPreventsSliding: false,
    loopedSlides: 10, // Number of slides to loop
    watchOverflow: false, // Disable overflow watching for infinite loop
    autoplay: {
      delay: 2500, // Slightly faster for better flow
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
      waitForTransition: false,
      reverseDirection: false,
      stopOnLastSlide: false, // Never stop
    },
    navigation: false,
    pagination: false,
    allowTouchMove: true,
    grabCursor: true,
    speed: 1000, // Smooth transition speed
    effect: "slide",
    watchSlidesProgress: true,
    watchSlidesVisibility: true,
    centeredSlides: false,
    centerInsufficientSlides: false,
    slidesPerGroup: 1, // Move one slide at a time for smoother effect
    slidesPerGroupSkip: 0,
    roundLengths: true,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: true,
    shortSwipes: true,
    longSwipes: true,
    followFinger: true,
    threshold: 10,
    touchMoveStopPropagation: false,
    touchStartPreventDefault: false,
    touchStartForcePreventDefault: false,
    touchReleaseOnEdges: false,
    resistance: true,
    resistanceRatio: 0.85,
    preventInteractionOnTransition: false,
    breakpoints: {
      320: {
        slidesPerView: 2.5,
        spaceBetween: 12,
        loopAdditionalSlides: 8,
      },
      480: {
        slidesPerView: 3.5,
        spaceBetween: 16,
        loopAdditionalSlides: 8,
      },
      640: {
        slidesPerView: 4.5,
        spaceBetween: 16,
        loopAdditionalSlides: 6,
      },
      768: {
        slidesPerView: 5,
        spaceBetween: 20,
        loopAdditionalSlides: 6,
      },
      1024: {
        slidesPerView: 6,
        spaceBetween: 20,
        loopAdditionalSlides: 5,
      },
      1280: {
        slidesPerView: 7,
        spaceBetween: 24,
        loopAdditionalSlides: 4,
      },
      1536: {
        slidesPerView: 8,
        spaceBetween: 24,
        loopAdditionalSlides: 4,
      },
    },
  };

  return (
    <div className="py-8 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 relative flex justify-center">
        {/* Swiper Slider */}
        <div className="category-swiper-container w-full flex justify-center">
          <Swiper {...swiperConfig} className="category-swiper mx-auto">
            {extendedCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <SwiperSlide
                  key={`category-${category.id}-${index}`}
                  className="!w-auto"
                >
                  <div className="flex justify-center w-full h-full">
                    <button
                      className={`flex flex-col items-center p-3 md:p-4 rounded-lg transition-all duration-300 group ${category.hoverBg} hover:shadow-md hover:scale-105 min-w-0 max-w-full h-full`}
                    >
                      <div
                        className={`w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 ${category.bgColor} rounded-full flex items-center justify-center mb-2 md:mb-3 transition-colors duration-300 ${category.hoverBg} flex-shrink-0`}
                      >
                        {category.image ? (
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-7 h-7 md:w-8 md:h-8 lg:w-12 lg:h-12 object-contain"
                          />
                        ) : (
                          <IconComponent
                            className={`text-xl md:text-2xl lg:text-3xl ${category.iconColor}`}
                          />
                        )}
                      </div>
                      <span className="text-xs md:text-sm font-medium text-gray-700 text-center leading-tight break-words max-w-full">
                        {category.title}
                      </span>
                    </button>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default CategoryIcons;
