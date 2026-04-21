import {
  MessageSquare,
  Wrench,
  RefreshCw,
  Headphones,
  Plane,
  ArrowDownWideNarrow,
} from "lucide-react";
import { useState } from "react";

import chatsupport from "@/assets/chatSupport.png";
import advancetool from "@/assets/advancetool.png";
import nonstopupdates from "@/assets/nonstop-update.png";
import dedicated from "@/assets/dedicated.png";
import visa from "@/assets/visa.png";

const steps = [
  {
    icon: MessageSquare,
    title: "A friendly chat to understand your goals",
    description:
      "Share your preferences with our expert, clear your doubts, and receive a personalized plan within 30 minutes.",
    cta: "Evaluate Your Profile",
    image: chatsupport,
  },
  {
    icon: Wrench,
    title: "Advanced Tools",
    description:
      "Add more power to Elementor using our creative elements and make your projects look prettier than ever before.",
    cta: "Learn More",
    image: advancetool,
  },
  {
    icon: RefreshCw,
    title: "Nonstop Updates",
    description:
      "We strive to innovate when it comes to functionality.",
    cta: "More Updates",
    image: nonstopupdates,
  },
  {
    icon: Headphones,
    title: "24/7 Dedicated Support",
    description:
      "Each and every one of our customers receives personalised assistance.",
    cta: "Contact",
    image: dedicated,
  },
  {
    icon: Plane,
    title: "Getting your visa ready and beyond",
    description:
      "We help you till visa and beyond.",
    cta: "Learn More",
    image: visa,
  },
];

const ProcessSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-[#f5f1ea] py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-red-500 font-semibold mb-2">Our Process</p>

          <h2 className="text-3xl md:text-5xl font-bold mb-10">
            Personalized Abroad Education Counselling in Punjab.
          </h2>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                onClick={() => setActiveIdx(i)}
                className={`p-5 rounded-xl cursor-pointer transition ${
                  i === activeIdx
                    ? "bg-white shadow-md"
                    : "bg-transparent border"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <step.icon className="w-5 h-5 text-gray-600" />
                    <p className="font-semibold">{step.title}</p>
                  </div>

                  <ArrowDownWideNarrow
                    className={`transition-transform ${
                      i === activeIdx ? "rotate-180" : ""
                    }`}
                  />
                </div>

                {i === activeIdx && (
                  <div className="mt-3">
                    <p className="text-gray-600 text-sm">
                      {step.description}
                    </p>

                    <a
                      href="#"
                      className="text-red-500 text-sm font-semibold mt-2 inline-block"
                    >
                      {step.cta}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (DYNAMIC IMAGE) */}
        <div className="flex justify-center relative">

          <img
            key={activeIdx}
            src={steps[activeIdx].image}
            alt="process"
            className="w-[350px] transition-all duration-500"
          />

        </div>
      </div>
    </section>
  );
};

export default ProcessSection;