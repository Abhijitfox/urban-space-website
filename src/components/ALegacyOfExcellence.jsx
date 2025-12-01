import { motion, useAnimation, useMotionValue, useTransform, animate } from "framer-motion";
import React, { useEffect, useRef } from "react";

// Hook to detect when an element is in the viewport
function useInViewAnimation() {
  const ref = useRef(null);
  const controls = useAnimation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible");
          observer.unobserve(ref.current); // Only trigger once
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.disconnect();
    };
  }, [controls]);

  return [ref, controls];
}

// Variants for the fade-in-up animation
const itemVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

// Component to handle the number counting animation
const Counter = ({ from = 0, to, prefix = "", suffix = "", isInView }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration: 2.5, ease: "easeOut" });
      return controls.stop;
    }
  }, [count, to, isInView]);

  return (
    <span className="text-[#1753C6] text-5xl lg:text-[33px] font-bold leading-none">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

// Data for the metrics to make the JSX cleaner
const metricsData = [
  {
    id: 1,
    to: 4,
    description: "FPSOs globally (3 offshore India and 1 offshore Indonesia)",
  },
  {
    id: 2,
    to: 190,
    suffix: "+",
    description: "marine works delivered globally",
  },
  {
    id: 3,
    prefix: "~",
    to: 16,
    suffix: "M",
    description: "sq.ft. of residential and commercial real estate projects developed across India",
  },
  {
    id: 4,
    to: 1,
    suffix: "M+",
    description: "trees planted to nurture environment and enhance the livelihood of 1,500 farmers",
  },
  {
    id: 5,
    to: 600,
    suffix: "+",
    description: "HSE workforce deployed across the globe",
  },
  {
    id: 6,
    to: 23,
    suffix: "B",
    description: "litres of water harvested in arid regions of Rajasthan",
  },
];

export default function ALegacyOfExcellence() {
  const [ref, controls] = useInViewAnimation();
  // We need a state to track if the section is in view to start the counter
  const [isInView, setIsInView] = React.useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref]);


  return (
    <section ref={ref} className="bg-[#E8EAEF] py-24 px-6 lg:px-20 mt-[80px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0">

        {/* LEFT TITLE - Spans 3 columns on large screens */}
        <div className="lg:col-span-3">
          <motion.h2
            variants={itemVariant}
            initial="hidden"
            animate={controls}
            custom={0}
            className="text-4xl font-semibold text-gray-800 leading-tight"
          >
            A legacy of <br /> excellence
          </motion.h2>
        </div>

        {/* RIGHT METRICS GRID - Spans 9 columns, 3x2 grid internally */}
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 lg:pl-20">
          {metricsData.map((metric, index) => (
            <motion.div
              key={metric.id}
              custom={index + 1} // Stagger index
              variants={itemVariant}
              initial="hidden"
              animate={controls}
              className="flex flex-col space-y-3"
            >
              <Counter
                to={metric.to}
                prefix={metric.prefix}
                suffix={metric.suffix}
                isInView={isInView}
              />
              <p className="text-gray-800 text-sm lg:text-base leading-relaxed max-w-[280px]">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}