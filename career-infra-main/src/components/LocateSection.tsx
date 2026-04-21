const MapSection = () => {
  return (
    <section className="py-16 bg-[#f6f6f6]">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-semibold text-center mb-10">
          Locate Us
        </h2>

        <div >

          {/* Map 1 */}
          <div className="rounded-xl overflow-hidden shadow-md">
            {/* <iframe
              src="https://www.google.com/maps?q=Edge%20Overseas%20Amritsar&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe> */}
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58882.34553064495!2d75.81478622167968!3d22.722791999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd4e759a3e19%3A0x6f361afb49b67d28!2sCareer%20Infra%20Edu%20Overseas!5e0!3m2!1sen!2sin!4v1776424032197!5m2!1sen!2sin" 
            width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              ></iframe>
          </div>

          {/* Map 2 */}
          {/* <div className="rounded-xl overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps?q=Edge%20Overseas%20Mohali&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div> */}

        </div>
      </div>
    </section>
  );
};

export default MapSection;