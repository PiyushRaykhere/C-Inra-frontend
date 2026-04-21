import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const reviews = [
  {
    name: "Mewa sing",
    date: "11 March 2024",
    initial: "M",
    color: "bg-gray-300",
    text: "My name is hemant. I got my study visa for malta within 1 month. The service here is so good and fast...",
  },
  {
    name: "Manas kapoor",
    date: "25 January 2024",
    initial: "M",
    color: "bg-green-600",
    text: "I am manas kapoor from amritsar today luckily i get my visa of denmark from edge overseas...",
  },
  {
    name: "Gurlabh singh",
    date: "15 December 2023",
    initial: "G",
    color: "bg-pink-500",
    text: "Hi, I am Gurlabh Singh from Amritsar. I have applied Denmark study visa...",
  },
  {
    name: "Rohit Sharma",
    date: "2 Feb 2024",
    initial: "R",
    color: "bg-blue-500",
    text: "Amazing experience. Staff is very helpful and guided me step by step...",
  },
  {
    name: "Simran Kaur",
    date: "18 Nov 2023",
    initial: "S",
    color: "bg-purple-500",
    text: "Got my visa smoothly. Highly recommend edge overseas to everyone...",
  },
  {
    name: "Aman Verma",
    date: "5 Oct 2023",
    initial: "A",
    color: "bg-yellow-500",
    text: "Very professional team. Process was smooth and quick...",
  },
];

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const visibleCards = 3;

  const nextSlide = () => {
    if (index < reviews.length - visibleCards) {
      setIndex(index + 1);
    }
  };

  const prevSlide = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <section className="py-10 bg-[#f6f6f6]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-2">
            What Students say about us
          </h2>
          <p className="text-muted-foreground text-sm">
            Discover What Our Students Say About Edge Overseas.
          </p>
        </div>

        <div className="flex items-center gap-10">

          {/* LEFT */}
          <div className="min-w-[220px] text-center">
            <h3 className="text-2xl font-semibold mb-3">EXCELLENT</h3>

            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            <p className="text-sm text-muted-foreground mb-2">
              Based on <span className="font-semibold">358 reviews</span>
            </p>

            <p className="text-2xl font-bold">
              <span className="text-blue-500">G</span>
              <span className="text-red-500">o</span>
              <span className="text-yellow-500">o</span>
              <span className="text-blue-500">g</span>
              <span className="text-green-500">l</span>
              <span className="text-red-500">e</span>
            </p>
          </div>

          {/* SLIDER */}
          <div className="relative flex-1 overflow-hidden">

            {/* Arrows */}
            <button
              onClick={prevSlide}
              className="absolute -left-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute -right-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10"
            >
              <ChevronRight size={18} />
            </button>

            {/* Track */}
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${index * (100 / visibleCards)}%)`,
              }}
            >
              {reviews.map((review) => (
                <div
                  key={review.name}
                  className="min-w-[calc(100%/3-16px)] bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold`}
                    >
                      {review.initial}
                    </div>

                    <div>
                      <p className="text-sm font-semibold">{review.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.date}
                      </p>
                    </div>

                    <span className="ml-auto text-blue-500 font-bold">G</span>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-sm text-gray-600">
                    {review.text}
                  </p>

                  <p className="text-sm text-gray-400 mt-3 cursor-pointer">
                    Read more
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;