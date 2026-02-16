import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from '@mui/icons-material';

const SaleSlider = () => {
    const [salesData, setSalesData] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        fetch('http://localhost:3001/sales')
            .then(res => res.json())
            .then(data => setSalesData(data))
            .catch(err => console.error('Error fetching sales:', err));
    }, []);

    const prevSlide = () => {
        setCurrentSlide(currentSlide === 0 ? salesData.length - 1 : currentSlide - 1);
    };

    const nextSlide = () => {
        setCurrentSlide(currentSlide === salesData.length - 1 ? 0 : currentSlide + 1);
    };

    // Auto-play functionality
    useEffect(() => {
        if (salesData.length === 0) return;
        const interval = setInterval(() => {
            nextSlide();
        }, 5000); // Change slide every 5 seconds
        return () => clearInterval(interval);
    }, [currentSlide, salesData.length]);

    if (salesData.length === 0) return null;

    return (
        <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-xl shadow-lg mt-4">
            {/* Slides Container */}
            <div
                className="flex transition-transform duration-700 ease-out h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {salesData.map((slide) => (
                    <div
                        key={slide.id}
                        className={`min-w-full h-full flex items-center justify-center p-8 md:p-16 ${slide.bg} relative`}
                    >
                        {/* Background Image Overlay with Blend Mode */}
                        <div className="absolute inset-0 z-0">
                            <img src={slide.img} alt="" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
                        </div>

                        <div className="z-10 text-center text-white max-w-2xl px-4">
                            <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider uppercase bg-white/20 backdrop-blur-sm rounded-full">
                                {slide.discount}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">
                                {slide.title}
                            </h2>
                            <p className="text-lg md:text-xl mb-8 font-light drop-shadow-sm">
                                {slide.desc}
                            </p>
                            <button className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-full shadow-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300">
                                Shop Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-md p-2 rounded-full hover:bg-white/50 transition-colors z-20 text-white"
            >
                <ArrowLeft fontSize="large" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-md p-2 rounded-full hover:bg-white/50 transition-colors z-20 text-white"
            >
                <ArrowRight fontSize="large" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {salesData.map((_, index) => (
                    <div
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${currentSlide === index ? 'bg-white scale-110' : 'bg-white/50 hover:bg-white/70'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default SaleSlider;
