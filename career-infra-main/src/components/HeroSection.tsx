import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-students.jpg";

// 🔢 Counter Component
const Counter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(parseFloat(start.toFixed(1)));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const HeroSection = () => {
  return (
    <section className="relative w-full h-[600px] md:h-[720px] overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImg}
        alt="students"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />

      {/* ✨ Curved Dotted Path */}
      <svg
        className="absolute top-16 left-20 w-[500px] opacity-40"
        viewBox="0 0 500 200"
      >
        <path
          // d="M10,180 Q250,-40 490,180"
          d="M70,90 Q200,-30 490,100"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 6"
          className="animate-dash"
        />
      </svg>

      {/* ✈️ Plane moving on path */}
      <motion.div
        className="absolute top-16 left-20 w-10 h-10"
        style={{
          offsetPath: "path('M70,90 Q200,-30 490,100')",
          offsetRotate: "auto",
        }}
        animate={{
          offsetDistance: ["0%", "100%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="white"
          className="w-full h-full drop-shadow-lg"
        >
          <path d="M2.5 19l19-7-19-7v5l13 2-13 2z" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">

        {/* Top Text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white/80 tracking-wide mb-3 text-lg"
        >
          Dream.Discover.Decide
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-2xl"
        >
          Top Study Abroad <br />
          Consultants Since 2014
        </motion.h1>

        {/* Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-8 w-fit bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg"
        >
          Talk to a Counselor
        </motion.button>

        {/* Subtext */}
        <p className="text-white/70 mt-3">
          No hidden costs/consultation charges
        </p>

        {/* Highlight */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-blue-500 text-xl font-semibold"
        >
          Count on 12+ years of experience to guide students
        </motion.p>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-white">

          <div>
            <h3 className="text-3xl font-bold">
              <Counter target={12} suffix="K+" />
            </h3>
            <p className="text-sm text-white/70">
              Students received offers
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">
              <Counter target={98} suffix="%" />
            </h3>
            <p className="text-sm text-white/70">
              Visa success rate
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">
              <Counter target={4.8} />
            </h3>
            <p className="text-sm text-white/70">
              Expert rating
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">
              <Counter target={203} suffix="K+" />
            </h3>
            <p className="text-sm text-white/70">
              Scholarships given
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;