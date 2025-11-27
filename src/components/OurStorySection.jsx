import React from "react";
import { motion } from "framer-motion";

export default function OurStorySection() {
  return (
    <section className="w-full bg-[#F1F2F4] flex flex-col md:flex-row items-center justify-between overflow-hidden">
      {/* Left Image */}
      <div className="w-full md:w-1/2 h-[280px] md:h-[550px] overflow-hidden">
        <img
          src="/your-image.jpg" /* Replace with your actual image path */
          alt="Our Story Visual"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text */}
      <div className="w-full md:w-1/2 px-6 md:px-16 py-12 md:py-0">
        <p className="text-gray-500 text-sm mb-3">Our story</p>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#1F232E] leading-snug mb-6">
          Crafting legacy with a <br className="hidden md:block" /> sustainable vision
        </h2>

        <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
          A global powerhouse with 15 companies, delivering innovative solutions in
          engineering, infrastructure, real estate, and more.
        </p>
      </div>
    </section>
  );
}
