import React, { useState, useEffect } from "react";
import slideOne from "../assets/slider/s-1.jpg";
import slideTwo from "../assets/slider/s-2.jpg";
import slideThree from "../assets/slider/s-3.jpg";
import slideFour from "../assets/slider/s-4.jpg";

const slides: { image: string; title: string; description: string }[] = [
  {
    image: slideOne,
    title: "Premium Carpet Solutions",
    description: "Optimised layouts for every room with smart roll planning.",
  },
  {
    image: slideTwo,
    title: "Precision Measurements",
    description: "Accurate calculations across multiple floor plans.",
  },
  {
    image: slideThree,
    title: "Visual Room Mapping",
    description: "Generate clean diagrams that simplify installation.",
  },
  {
    image: slideFour,
    title: "Smart Roll Usage",
    description: "Reduce wastage with advanced material optimisation.",
  },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden shadow-xl">
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-[900ms] ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div key={i} className="min-w-full h-full relative">
            <img
              src={slide.image}
              alt={`Slide ${i + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Text Overlay */}
            <div className="absolute bottom-10 text-white p-4 md:p-6 rounded-lg max-w-xs md:max-w-sm animate-fadeIn">
              <h2 className="text-lg md:text-2xl font-semibold mb-1">{slide.title}</h2>
              <p className="text-sm md:text-base text-white">{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === i ? "bg-white scale-110" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" /> */}
    </section>
  );
}