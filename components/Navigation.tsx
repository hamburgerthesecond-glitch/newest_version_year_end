import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  goToSlide: (index: number) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSlide, totalSlides, onNext, onPrev, goToSlide }) => {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-6 flex flex-col items-center pointer-events-none">
      
      {/* Interactive Controls Area */}
      <div className="flex items-center gap-8 mb-4 pointer-events-auto">
        <button 
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="p-2 rounded-full border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
        >
          <ChevronLeft size={24} />
        </button>

        <span className="font-display text-xl text-blue-100 tracking-widest">
          {String(currentSlide + 1).padStart(2, '0')} <span className="text-red-500">/</span> {String(totalSlides).padStart(2, '0')}
        </span>

        <button 
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="p-2 rounded-full border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-4xl h-1 bg-gray-800 rounded-full overflow-hidden relative">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 to-red-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Dot Navigation */}
      <div className="flex gap-2 mt-2 pointer-events-auto">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'bg-blue-400 w-6' : 'bg-gray-700 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Navigation;