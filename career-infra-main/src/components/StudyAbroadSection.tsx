import { useEffect, useRef } from "react";

const countries = [
  { name: "New Zealand", img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad" },
  { name: "Europe", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba" },
  { name: "Denmark", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  { name: "Germany", img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b" },
  { name: "Australia", img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9" },
  { name: "Ireland", img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29" },
  { name: "Canada", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
];

// 🔥 duplicate for infinite effect
const loopData = [...countries, ...countries];

const StudyAbroadSection = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;

    let scrollAmount = 0;

    const autoScroll = () => {
      scrollAmount += 0.5; // speed

      container.scrollLeft = scrollAmount;

      // 🔁 reset for infinite loop
      if (scrollAmount >= container.scrollWidth / 2) {
        scrollAmount = 0;
      }
    };

    const interval = setInterval(autoScroll, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#eef2f7] py-20 overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-semibold">
          Explore Top Countries To
        </h2>
        <p className="text-3xl md:text-5xl italic text-purple-600 mt-2">
          Study Abroad
        </p>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-hidden px-6"
      >
        {loopData.map((country, index) => (
          <div
            key={index}
            className="min-w-[220px] h-[300px] rounded-2xl overflow-hidden relative group"
          >
            <img
              src={country.img}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition" />

            {/* Text */}
            <p className="absolute bottom-4 left-4 text-white font-semibold text-lg">
              Study in {country.name}
            </p>

            {/* 🔥 Hover Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <button className="bg-white text-black px-4 py-2 rounded-full font-semibold shadow">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default StudyAbroadSection;