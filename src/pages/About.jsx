import React from "react";
import { motion } from "framer-motion";
import LargestContentfulPaint from "../components/ALegacyOfExcellence"
import OurMilestones from "../components/OurMilestones";

const images = [
    "/whatwedo/card-2.jpg",
  "/whatwedo/card-1.jpg",
  "/whatwedo/card-3.jpg",
  "/whatwedo/card-4.jpg",
];

// Parent animation – staggers children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

// Each card enters from the left
const cardVariants = {
  hidden: { opacity: 0, x: -120, scale: 0.6 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
    },
  },
};

export default function About() {
  return (
    <>
    <section className="w-full py-20 bg-white overflow-hidden mt-[80px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT TEXT */}
      <div className="z-10 relative">
  <h1 className="text-5xl font-semibold text-gray-900 leading-tight">
    Creating sustainable <br /> urban environments
  </h1>

  <p className="text-gray-600 mt-8 text-lg leading-relaxed">
    Urban Space specialises in designing and delivering people-centric,
    future-ready environments that enhance the quality of urban living.
    Our expertise spans master planning, public realm development,
    landscape architecture, and urban mobility solutions. We focus on
    sustainable materials, green infrastructure, and smart technologies
    that support healthier.
  </p>
</div>


        {/* RIGHT DIAMOND IMAGES WITH LEFT SLIDE-IN ANIMATION */}
        <div className="relative flex justify-center items-center py-10 lg:py-0">
          <motion.div
            className="grid grid-cols-2 gap-2 rotate-45 p-2 bg-white shadow-2xl rounded-xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {images.map((src, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-45 md:h-45 bg-gray-100 overflow-hidden"
                whileHover={{ scale: 0.95 }}
              >
                <img
                  src={src}
                  className="w-full h-full object-cover -rotate-45 scale-150 transition-transform duration-500 hover:scale-[1.6]"
                  alt={`about-img-${i}`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
          </section>

<LargestContentfulPaint/>
<OurMilestones />
</>
  );
}
