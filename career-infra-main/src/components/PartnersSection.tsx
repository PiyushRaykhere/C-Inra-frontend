const row1 = [
  "https://edgeoverseas.com/wp-content/uploads/2025/01/1.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/2.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/3.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/4.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/5.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/6.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/7.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/8.webp",
];
 
const row2 = [
  "https://edgeoverseas.com/wp-content/uploads/2025/01/9.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/10.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/11.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/12.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/13.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/14.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/15.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/16.webp",
];
 
const row3 = [
  "https://edgeoverseas.com/wp-content/uploads/2025/01/17.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/18.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/19.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/20.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/21.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/22.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/23.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/24.webp",
  "https://edgeoverseas.com/wp-content/uploads/2025/01/25.webp",
];
 
const marqueeStyles = `
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes marquee-reverse {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0); }
  }
  .marquee-track {
    display: flex;
    width: max-content;
    animation: marquee 30s linear infinite;
  }
  .marquee-track-reverse {
    display: flex;
    width: max-content;
    animation: marquee-reverse 30s linear infinite;
  }
  .marquee-track:hover,
  .marquee-track-reverse:hover {
    animation-play-state: paused;
  }
`;
 
const MarqueeRow = ({ logos, reverse = false }: { logos: string[]; reverse?: boolean }) => {
  // Duplicate logos to create seamless loop
  const doubled = [...logos, ...logos];
 
  return (
    <div style={{ overflow: "hidden" }}>
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"} style={{ gap: "3rem" }}>
        {doubled.map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt="logo"
            style={{ height: "3rem", objectFit: "contain", opacity: 1, transition: "opacity 0.2s", flexShrink: 0 }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "0.7")}
          />
        ))}
      </div>
    </div>
  );
};
 
const PartnersSection = () => {
  return (
    <>
      <style>{marqueeStyles}</style>
      <section className="py-20 bg-background text-center">
        <p className="text-xl font-bold mb-0 mt-2 text-red-500 mb-2">PARTNERS</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Leading Universities</h2>
 
        <div className="space-y-10">
          <MarqueeRow logos={row1} />
          <MarqueeRow logos={row2} reverse />
          <MarqueeRow logos={row3} />
        </div>
      </section>
    </>
  );
};
 
export default PartnersSection;