import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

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

    const next = () => {
        setStart((prev) => (prev + 1) % data.length);
    };

    const prev = () => {
        setStart((prev) => (prev - 1 + data.length) % data.length);
    };

    const visibleCards = [
        data[start],
        data[(start + 1) % data.length],
        data[(start + 2) % data.length],
    ];

    return (
        <div className="w-full py-20 bg-white">
            <div className="max-w-[1350px] mx-auto px-6">

                {/* Title */}
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-5xl font-sm text-gray-800">What we do</h2>

                    {/* Arrows */}
                    <div className="flex gap-3">
                        <button
                            onClick={prev}
                            className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
                        >
                            <FiChevronLeft size={20} />
                        </button>

                        <button
                            onClick={next}
                            className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
                        >
                            <FiChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {visibleCards.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition"
                        >
                            {/* Image */}
                            <div className="h-[260px] overflow-hidden">
                                <img
                                    src={item.img}
                                    alt=""
                                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 mb-5">{item.subtitle}</p>

                                <button className="px-6 py-2 border border-gray-500 text-gray-700 text-sm font-medium hover:bg-gray-800 hover:text-white transition">
                                    READ MORE
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default WhatWeDo;
