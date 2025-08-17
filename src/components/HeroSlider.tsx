import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import pakistanFlag from "@/assets/pakistan-flag.jpg";
import pakistanArmy from "@/assets/pakistan-army.jpg";
import cpecDevelopment from "@/assets/cpec-development.jpg";

const slides = [
  {
    id: 1,
    title: "Pakistan Zindabad",
    subtitle: "Celebrating 77 Years of Independence",
    description: "Honoring our freedom, celebrating our heritage, and building our future together.",
    image: pakistanFlag,
    cta: "Explore History"
  },
  {
    id: 2,
    title: "Pakistan Armed Forces",
    subtitle: "Guardians of Our Nation",
    description: "Saluting the brave soldiers who protect our motherland with courage and honor.",
    image: pakistanArmy,
    cta: "Military Heritage"
  },
  {
    id: 3,
    title: "Building Tomorrow",
    subtitle: "Pakistan's Future Development",
    description: "Advancing towards prosperity through innovation, infrastructure, and international cooperation.",
    image: cpecDevelopment,
    cta: "Future Projects"
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
            index === currentSlide ? "translate-x-0" : 
            index < currentSlide ? "-translate-x-full" : "translate-x-full"
          }`}
        >
          <div className="relative h-full">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl px-6 animate-fade-up">
                <h1 className="text-6xl md:text-8xl font-bold mb-4 text-pakistan-white">
                  {slide.title}
                </h1>
                <h2 className="text-2xl md:text-3xl mb-6 text-pakistan-gold font-semibold">
                  {slide.subtitle}
                </h2>
                <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
                  {slide.description}
                </p>
                <Button variant="hero" size="lg" className="animate-slide-in">
                  <Play className="w-5 h-5 mr-2" />
                  {slide.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-pakistan-green/80 hover:bg-pakistan-green text-white p-3 rounded-full transition-all duration-300 hover:shadow-glow"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-pakistan-green/80 hover:bg-pakistan-green text-white p-3 rounded-full transition-all duration-300 hover:shadow-glow"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      
      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "bg-pakistan-gold shadow-glow" 
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}