import { useState } from "react";
import studyAbroad from "@/assets/studyAbroad.svg";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    destination: "", startTime: "", counselling: "", studyLevel: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="bg-[#eef2f7] py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Get FREE Counselling Today!
          </h2>

          {/* Description */}
          <p className="text-gray-600 mb-8">
            Enter your details and our expert will reach out to you to discuss your plans.
            By the way, all our services are free!
          </p>

          {/* FORM */}
          <form className="space-y-5">

            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="firstName"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="lastName"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  name="phone"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-red-500 outline-none"
                />
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold">
                  Your preferred study destination <span className="text-red-500">*</span>
                </label>
                <select
                  name="destination"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white"
                >
                  <option>Select</option>
                  <option>UK</option>
                  <option>USA</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">
                  When would you like to start studying? <span className="text-red-500">*</span>
                </label>
                <select
                  name="startTime"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white"
                >
                  <option>Select</option>
                  <option>2025</option>
                  <option>2026</option>
                </select>
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold">
                  Preferred mode of counselling <span className="text-red-500">*</span>
                </label>
                <select
                  name="counselling"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white"
                >
                  <option>Select</option>
                  <option>Online</option>
                  <option>Offline</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Preferred study level <span className="text-red-500">*</span>
                </label>
                <select
                  name="studyLevel"
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-300 bg-white"
                >
                  <option>Select</option>
                  <option>UG</option>
                  <option>PG</option>
                </select>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-6 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition"
            >
              Avail Free Counselling
            </button>

          </form>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hidden md:flex justify-center">
          <img
            src={studyAbroad}
            alt="study abroad"
            className="max-w-md w-full"
          />
        </div>

      </div>
    </section>
  );
};

export default EnquiryForm;