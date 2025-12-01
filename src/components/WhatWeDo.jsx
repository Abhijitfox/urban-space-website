import React, { useState, useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const data = [
  {
    title: "Infrastructure & Mobility",
    subtitle: "Building the future of transport",
    img: "/whatwedo/card-1.jpg",
  },
  {
    title: "Education & Learning Spaces",
    subtitle: "Modern schools and institutions for learning",
    img: "/whatwedo/card-2.jpg",
  },
  {
    title: "Smart Financial Hubs",
    subtitle: "Modern commercial spaces for global business",
    img: "/whatwedo/card-3.jpg",
  },
  {
    title: "Sustainable Housing",
    subtitle: "Eco-friendly residential communities",
    img: "/whatwedo/card-4.jpg",
  },
  {
    title: "Urban Water Systems",
    subtitle: "Reliable water solutions for growing cities",
    img: "/whatwedo/card-5.jpg",
  },
];

const WhatWeDo = () => {
  const [start, setStart] = useState(0);
  const intervalRef = useRef(null);

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      next();
    }, 3000);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(intervalRef.current);
  }, []);

  const next = () => setStart((prev) => (prev + 1) % data.length);
  const prev = () => setStart((prev) => (prev - 1 + data.length) % data.length);

  const handleNext = () => {
    next();
    resetTimer();
  };

  const handlePrev = () => {
    prev();
    resetTimer();
  };

  const visibleCards = [
    data[start],
    data[(start + 1) % data.length],
    data[(start + 2) % data.length],
  ];

  return (
    <div className="w-full py-16 md:py-20 bg-white">
      <div className="max-w-[1350px] mx-auto px-4 sm:px-6">

        {/* Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-10 gap-4">
          <h2 className="text-2xl sm:text-3xl font-sm text-gray-800">What we do</h2>

          {/* Arrows */}
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
            >
              <FiChevronLeft size={20} />
            </button>

            <button
              onClick={handleNext}
              className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={start}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="
                grid 
                grid-cols-1 
                sm:grid-cols-2 
                lg:grid-cols-3 
                gap-6 sm:gap-8
              "
            >
              {visibleCards.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition"
                >
                  {/* Image */}
                  <div className="h-[220px] sm:h-[240px] md:h-[260px] overflow-hidden w-full">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-700"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-5 text-sm sm:text-base">
                      {item.subtitle}
                    </p>

                    <button
                      className="px-2.5 py-1 shadow-md rounded-lg bg-gradient-to-r 
                      from-sky-600 to-teal-500 text-white 
                      font-semibold hover:scale-[1.02] transition flex items-center gap-2 w-fit text-sm sm:text-base"
                    >
                      READ MORE <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
