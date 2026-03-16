import { useState, useEffect } from "react";
import bigPlant from "../assets/hero.png";
import smallPlant from "../assets/hero2.png";

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title1: "LET'S MAKE A",
      title2: "BETTER",
      highlight: "PLANET",
      subtitle: "We are an online plant shop offering a wide range",
      imageMain: bigPlant,
      imageSub: smallPlant
    },
    {
      id: 2,
      title1: "LET'S MAKE A",
      title2: "GREENER",
      highlight: "WORLD",
      subtitle: "Discover the best plants to freshen up your home space",
      imageMain: bigPlant,
      imageSub: smallPlant
    },
    {
      id: 3,
      title1: "LET'S BUILD A",
      title2: "FRESH",
      highlight: "ENVIRONMENT",
      subtitle: "We provide exquisite indoor and outdoor plants",
      imageMain: bigPlant,
      imageSub: smallPlant
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="mx-4 md:mx-auto max-w-[1200px] mt-6 md:mt-12 relative overflow-hidden rounded-[20px] md:rounded-[0]">
      <div className="bg-gradient-to-r from-[#deeee3] to-[#f4faf5] w-full h-[210px] md:h-[400px] relative rounded-[20px] md:rounded-[0px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute top-0 left-0 w-full h-full flex flex-row items-center justify-between transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
            <div className="w-[62%] md:w-1/2 text-left pl-5 md:pl-[40px] z-20 mb-[16px] md:mb-0 mt-6 md:mt-0">
              <p className="uppercase text-[11px] md:text-[14px] tracking-wide md:tracking-[2px] text-[#3D3D3D] font-medium md:font-normal mb-1 md:mb-0">
                Welcome to Greenshop
              </p>
              <h1 className="text-[25px] md:text-[60px] font-black md:font-extrabold leading-[28px] md:leading-[70px] mt-1 md:mt-4 text-[#3D3D3D]">
                {slide.title1}<br className="md:hidden" />
                <span className="hidden md:inline"> </span>
                {slide.title2} <span className="text-[#46A358]">{slide.highlight}</span>
              </h1>
              <p className="text-[#727272] mt-2 md:mt-4 text-[12px] md:text-[14px] leading-[17px] md:leading-[24px] pr-2 md:pr-0">
                {slide.subtitle}
                <span className="hidden md:inline"> of cheap and trendy plants.</span>
              </p>

              <button className="hidden md:flex mt-6 bg-[#46A358] text-white px-7 py-3 rounded hover:bg-[#3d944f] transition font-bold text-[16px] leading-[20px] uppercase items-center justify-center">
                Shop Now
              </button>

              <button className="md:hidden mt-3 text-[#46A358] font-bold text-[13px] flex items-center gap-1 uppercase tracking-wide">
                Shop Now
              </button>
            </div>

            <div className="absolute right-0 bottom-0 md:relative md:w-1/2 flex justify-end items-end h-[100%] z-10">
              <img
                src={slide.imageMain}
                className="w-[145px] md:w-[400px] relative z-10 bottom-[-15px] md:bottom-0 object-contain right-[-10px] md:right-[40px]"
                alt="Plant" />
              <img
                src={slide.imageSub}
                className="w-[45px] md:w-[120px] absolute bottom-[10px] left-[20px] md:left-[80px] z-20 object-contain"
                alt="Small Plant" />
            </div>
          </div>
        ))}

        <div className="absolute bottom-[16px] md:bottom-[20px] left-1/2 transform -translate-x-1/2 flex gap-[8px] z-30">
          {slides.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-[7px] h-[7px] md:w-[8px] md:h-[8px] rounded-full cursor-pointer transition-all duration-300 ${index === currentSlide ? 'bg-[#46A358]' : 'bg-[#46A358]/30'}`}></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;