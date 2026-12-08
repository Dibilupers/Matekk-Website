import { useState, useCallback, useEffect, useRef } from "react";
import TestimonialCard from "../cards/TestimonialCard";
import { testimonials } from "../data/testimonials";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const [selectedCategory, setSelectedCategory] = useState("ccna");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [cardsPerSlide, setCardsPerSlide] = useState(4);
  const [isMobile, setIsMobile] = useState(false);
  const cardsPerSlideRef = useRef(cardsPerSlide);
  const categoryPrefix =
    selectedCategory === "ccna" ? "CCNA Passer" : "CCNP ENCOR Passer";
  const categoryLabel =
    selectedCategory === "ccna" ? "CCNA Passers" : "ENCOR Passers";
  const filteredTestimonials = testimonials.filter((testimonial) =>
    testimonial.course.startsWith(categoryPrefix),
  );

  // Dynamic cards per slide based on screen size
  useEffect(() => {
    const calculateCardsPerSlide = () => {
      const width = window.innerWidth;
      const nextCardsPerSlide = width < 768 ? 1 : width < 1024 ? 2 : 4;
      if (cardsPerSlideRef.current !== nextCardsPerSlide) {
        cardsPerSlideRef.current = nextCardsPerSlide;
        setCurrentSlide(0);
      }
      setCardsPerSlide(nextCardsPerSlide);
      if (width < 768) {
        setIsMobile(true);
      } else if (width >= 768 && width < 1024) {
        setIsMobile(false);
      } else {
        setIsMobile(false);
      }
    };

    calculateCardsPerSlide();
    window.addEventListener("resize", calculateCardsPerSlide);
    return () => window.removeEventListener("resize", calculateCardsPerSlide);
  }, []);

  const totalSlides = Math.ceil(filteredTestimonials.length / cardsPerSlide);

  const visibleTestimonials = filteredTestimonials.slice(
    currentSlide * cardsPerSlide,
    currentSlide * cardsPerSlide + cardsPerSlide,
  );

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category);
    setCurrentSlide(0);
    setAnimating(false);
    setHasUserInteracted(false);
  }, []);

  const handleUserInteraction = useCallback(() => {
    setHasUserInteracted(true);
  }, []);

  const handleSlideChange = useCallback(
    (i) => {
      if (animating || i === currentSlide) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrentSlide(i);
        setAnimating(false);
      }, 300);
    },
    [animating, currentSlide],
  );

  // Next/Previous handlers
  const handleNext = useCallback(() => {
    handleUserInteraction();
    const nextSlide = (currentSlide + 1) % totalSlides;
    handleSlideChange(nextSlide);
  }, [currentSlide, totalSlides, handleSlideChange, handleUserInteraction]);

  const handlePrev = useCallback(() => {
    handleUserInteraction();
    const prevSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    handleSlideChange(prevSlide);
  }, [currentSlide, totalSlides, handleSlideChange, handleUserInteraction]);

  // Auto-scroll
  useEffect(() => {
    if (hasUserInteracted) return;

    const autoScrollInterval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = (prev + 1) % totalSlides;
        setAnimating(true);
        setTimeout(() => setAnimating(false), 300);
        return nextSlide;
      });
    }, 6000);

    return () => clearInterval(autoScrollInterval);
  }, [totalSlides, hasUserInteracted]);

  return (
    <section
      id="feedbacks"
      className="py-10 md:py-15 mx-[2.063rem] md:mx-16 xl:mx-[7.438rem] space-y-8 scroll-mt-18"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h3>
            Hear From Our{" "}
            <span className="text-[#1775EE] block sm:inline">
              {categoryLabel}
            </span>
          </h3>
          <p>
            {selectedCategory === "ccna"
              ? "Discover how our learners built practical networking skills and passed the CCNA exam."
              : "Discover how our learners prepared for and passed the CCNP ENCOR exam."}
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label="Choose certification passers"
        className="flex flex-wrap gap-3"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "ccna"}
          onClick={() => handleCategoryChange("ccna")}
          className={`rounded-xl px-5 py-3 font-semibold transition-colors ${
            selectedCategory === "ccna"
              ? "bg-[#1775EE] text-white shadow-md"
              : "bg-[#EBF5FD] text-gray-800 hover:bg-blue-100"
          }`}
        >
          CCNA Passers
        </button>
        <button
          type="button"
          aria-pressed={selectedCategory === "encor"}
          onClick={() => handleCategoryChange("encor")}
          className={`rounded-xl px-5 py-3 font-semibold transition-colors ${
            selectedCategory === "encor"
              ? "bg-[#1775EE] text-white shadow-md"
              : "bg-[#EBF5FD] text-gray-800 hover:bg-blue-100"
          }`}
        >
          ENCOR Passers
        </button>
      </div>

      {/* Cards Grid */}
      <div
        onMouseDown={handleUserInteraction}
        onTouchStart={handleUserInteraction}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {visibleTestimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            {...testimonial}
            animating={animating}
          />
        ))}
      </div>

      {/* Navigation Buttons Below Card (Mobile Only) */}
      {isMobile && totalSlides > 1 && (
        <div className="flex justify-center items-center gap-4">
          {/* Previous Button */}
          <button
            onClick={handlePrev}
            disabled={animating}
            className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#1775EE]" />
          </button>

          {/* Page Counter */}
          <span className="text-sm text-gray-600 font-medium min-w-[50px] text-center">
            {currentSlide + 1} / {totalSlides}
          </span>

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={animating}
            className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#1775EE]" />
          </button>
        </div>
      )}

      {/* Dot Indicators - ALL SCREEN SIZES */}
      {totalSlides > 1 && !isMobile && (
        <div className="flex justify-center gap-2">
          {Array(totalSlides)
            .fill(null)
            .map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  handleUserInteraction();
                  handleSlideChange(i);
                }}
                disabled={animating || i === currentSlide}
                className={`h-2 rounded-full transition-all duration-300 hover:scale-125
                disabled:cursor-default ${
                  currentSlide === i
                    ? "bg-[#1775EE] w-6"
                    : "bg-gray-300 hover:bg-[#1775EE] w-2"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
        </div>
      )}
    </section>
  );
}