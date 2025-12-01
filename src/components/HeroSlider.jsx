import React, { useEffect, useState, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
const slides = [
  {
    id: 1,
    tag: "Urban Engineering",
    title:
      "Delivered world-class convention and public event spaces across 3 nations",
    subtitle:
      "International Cultural Convention Center, New Delhi, India",
    type: "image",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=870&auto=format&fit=crop",
  },
  {
    id: 2,
    tag: "Infrastructure",
    title: "Built 150+ bridges, flyovers and high-speed mobility corridors",
    subtitle: "Skyline Transit Bridge, Jammu & Kashmir, India",
    type: "image",
    src: "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?w=600&auto=format&fit=crop&q=60",
  },
//   {
//     id: 3,
//     tag: "Real Estate",
//     title:
//       "Developed over 19 million sq. ft. of residential and commercial landscapes",
//     subtitle: "Infinity Towers, Mumbai, India",
//     type: "image",
//     src: "https://images.unsplash.com/photo-1561046033-dc342655a52c?q=80&w=387&auto=format&fit=crop",
//   },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  const resetTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => clearTimeout(timeoutRef.current);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
    resetTimer();
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    resetTimer();
  };

  return (
    <div className="relative w-full h-[80vh] md:h-[100vh] sm:h-[70vh] xs:h-[65vh] overflow-hidden">

      {/* SLIDES */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-[900ms] ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* IMAGE / VIDEO */}
          {slide.type === "image" ? (
            <img src={slide.src} className="w-full h-full object-cover" />
          ) : (
            <video
              src={slide.src}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
            />
          )}

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/50" />

          {/* TEXT CONTENT */}
          <div
            className="
              absolute inset-0 flex flex-col justify-center
              px-5 sm:px-10 md:px-16 lg:px-24 xl:px-32
              max-w-3xl text-white
            "
          >
            <p className="text-xs sm:text-sm md:text-lg mb-2 sm:mb-3 opacity-90">
              {slide.tag}
            </p>

            <h1
              className="
                text-xl sm:text-3xl md:text-4xl lg:text-5xl 
                font-bold leading-snug sm:leading-tight 
                mb-3 sm:mb-4 drop-shadow-xl
              "
            >
              {slide.title}
            </h1>

            <p className="text-xs sm:text-sm md:text-lg mb-6 sm:mb-8 opacity-90">
              {slide.subtitle}
            </p>

          
      <button
              onClick={() => setOpenModal(true)}
              className="px-3 py-2 shadow-md rounded-lg bg-gradient-to-r 
                         from-sky-600 to-teal-500 text-white 
                         font-semibold hover:scale-[1.02] transition flex items-center gap-2 w-fit"
            >
              EXPLORE OUR WORK
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
      ))}

      {/* DOT INDICATORS */}
      <div className="
        absolute bottom-6 sm:bottom-8 md:bottom-10 
        left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3
      ">
        {slides.map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`
              cursor-pointer rounded-full transition
              ${idx === current ? "bg-white" : "bg-white/40"}
              h-2 w-2 sm:h-3 sm:w-3
            `}
          />
        ))}
      </div>

      {/* ARROWS */}
      <div className="
        absolute bottom-6 sm:bottom-8 md:bottom-10 
        right-6 sm:right-10 flex items-center gap-2 sm:gap-3
      ">
        
        <button
          onClick={prevSlide}
          className="p-1 sm:p-2 border border-white/60 rounded-full text-white hover:bg-white/20 transition"
        >
          <FiChevronLeft size={18} className="sm:w-5 sm:h-5" />
        </button>
         <button
          onClick={nextSlide}
          className="p-1 sm:p-2 border border-white/60 rounded-full text-white hover:bg-white/20 transition"
        >
          <FiChevronRight size={18} className="sm:w-5 sm:h-5" />
        </button>

      </div>
    </div>
  );
};

export default HeroSlider;
