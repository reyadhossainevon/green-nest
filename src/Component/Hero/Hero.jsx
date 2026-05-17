import React, { useState } from 'react';


const Hero = () => {
 
  const slides = [
    {
      
      img: "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=2000", 
      title: "Pure Air, Better Living",
      desc: "Our collection of air-purifying plants ensures you breathe clean."
    },
    {
      
      img: "https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=2000",
      title: "Green Your Space",
      desc: "Transform your home into a peaceful indoor jungle."
    },
    {
      
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000",
      title: "Expert Plant Care",
      desc: "Get the best tips and tools to keep your plants thriving."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div className="relative w-full h-[300px] md:h-[300px] overflow-hidden bg-[#001F13]">
      
      
      <img
        src={slides[currentIndex].img}
        alt="GreenNest Hero"
        key={currentIndex} 
        className="absolute inset-0 w-full h-full object-cover brightness-50 transition-all duration-1000 ease-in-out"
      />

      
      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-16 lg:px-24">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white max-w-xl leading-tight">
          {slides[currentIndex].title.split(',').map((text, i) => (
             <React.Fragment key={i}>{text}{i === 0 && <br />}</React.Fragment>
          ))}
        </h1>

        <p className="mt-4 text-lg text-gray-200 max-w-lg">
          {slides[currentIndex].desc}
        </p>

        <div className="mt-8">
          <button className="bg-[#059669] hover:bg-[#10B981] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95">
            Shop Collection
          </button>
        </div>
      </div>

      {/* নেভিগেশন বাটন (বাম ও ডান) */}
      <div className="absolute inset-0 flex items-center justify-between px-4 z-20 pointer-events-none">
        <button 
          onClick={prevSlide}
          className="pointer-events-auto w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-sm"
        >
          ❮
        </button>
        <button 
          onClick={nextSlide}
          className="pointer-events-auto w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white backdrop-blur-sm"
        >
          ❯
        </button>
      </div>

      {/* স্লাইড ডটস (ইন্ডিকেটর) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <div 
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-white w-4' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;