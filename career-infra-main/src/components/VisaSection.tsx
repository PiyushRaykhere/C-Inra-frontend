import { useState } from "react";
import studentVisaImg from "@/assets/student-visa.jpg";
import touristVisaImg from "@/assets/tourist-visa.jpg";
import permanentResImg from "@/assets/permanent-residence.jpg";
import businessVisaImg from "@/assets/business-visa.jpg";

const visaTypes = [
  { title: "Student Visa", img: studentVisaImg },
  { title: "Tourist Visa", img: touristVisaImg },
  { title: "Permanent Residence", img: permanentResImg },
  { title: "Business Visa", img: businessVisaImg },
];

const VisaSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-cream py-20">
      <div className="max-w-6xl mx-auto px-4 text-center mb-12">
        <p className="text-xl font-bold mb-0 mt-2 text-red-500 tracking-widest mb-2">
          COURSES
        </p>
        <h2 className="text-3xl md:text-5xl font-bold">
          Get into the programme of your choice
        </h2>
      </div>

      {/* FLEX CONTAINER */}
      <div className="max-w-6xl mx-auto px-4 flex gap-4 h-[420px]">
        {visaTypes.map((visa, i) => (
          <div
            key={i}
            onMouseEnter={() => setActive(i)}
            className={`
              relative rounded-2xl overflow-hidden cursor-pointer
              transition-all duration-500 ease-in-out
              ${active === i ? "flex-[3]" : "flex-[1]"}
            `}
          >
            {/* IMAGE */}
            <img
              src={visa.img}
              className="w-full h-full object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/40" />

            {/* DEFAULT (VERTICAL TEXT) */}
            <div
              className={`
                absolute bottom-10 left-6
                transition-all duration-300
                ${active === i ? "opacity-0" : "opacity-100"}
              `}
            >
              <p className="rotate-[-90deg] origin-bottom-left text-white font-semibold text-lg whitespace-nowrap">
                {visa.title}
              </p>
            </div>

            {/* HOVER CONTENT */}
            <div
              className={`
    absolute inset-0 flex flex-col justify-end p-6
    transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]
    ${active === i
                  ? "opacity-100 translate-y-0 delay-150"
                  : "opacity-0 translate-y-8"}
  `}
            >
              <h3
                className={`
      text-white text-2xl font-bold mb-2
      transition-all duration-700
      ${active === i ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-4"}
    `}
              >
                {visa.title}
              </h3>

              <p
                className={`
      text-white/80 text-sm mb-3
      transition-all duration-700
      ${active === i ? "opacity-100 translate-y-0 delay-300" : "opacity-0 translate-y-4"}
    `}
              >
                Career Infra, established in 2014, is one of the most successful international student recruitment companies in the world today.
              </p>

              <span
                className={`
      text-white font-semibold text-sm
      transition-all duration-700
      ${active === i ? "opacity-100 translate-y-0 delay-500" : "opacity-0 translate-y-4"}
    `}
              >
                LEARN MORE
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VisaSection;