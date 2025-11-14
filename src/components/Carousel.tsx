import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Plan {
  title: string;
  description: string[];
  price: string;
}

const plans: Plan[] = [
  {
    title: 'Asistent Standard',
    description: [
      'Include asistentul virtual care răspunde instant clienților la orice întrebare legată de afacerea dvs., produse, servicii sau orar.',
      'Agentul preia complet sarcina de comunicare de la angajați, economisind timp și oferind răspunsuri clare și rapide non-stop.'
    ],
    price: '€99/lună'
  },
  {
    title: 'Asistent Smart',
    description: [
      'Include toate funcțiile Planului Principal, plus:',
      '– Posibilitatea de a face programări direct în conversație (creare, modificare, anulare)',
      '– Acces și sincronizare cu calendarul afacerii',
      '– Reminder automat pentru ziua programării'
    ],
    price: '€199/lună'
  }
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? plans.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === plans.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="relative">
        <div className="overflow-hidden rounded-2xl bg-[#203531]/80 backdrop-blur-md border border-[#116466]/30 shadow-2xl">
          <div className="p-6 md:p-10 min-h-[320px] md:min-h-[280px] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#FFCB9A] mb-4 md:mb-6">
                {plans[currentIndex].title}
              </h3>
              <div className="space-y-3 text-[#D1E8E2] text-sm md:text-base leading-relaxed">
                {plans[currentIndex].description.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>
            <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-[#116466]/50">
              <p className="text-3xl md:text-4xl font-bold text-[#D9B08C]">
                {plans[currentIndex].price}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={goToPrevious}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 bg-[#116466]/90 hover:bg-[#116466] text-[#D1E8E2] p-2 md:p-3 rounded-full transition-all shadow-lg backdrop-blur-sm"
          aria-label="Plan anterior"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 bg-[#116466]/90 hover:bg-[#116466] text-[#D1E8E2] p-2 md:p-3 rounded-full transition-all shadow-lg backdrop-blur-sm"
          aria-label="Plan următor"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <div className="flex justify-center gap-2 mt-6">
          {plans.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-[#FFCB9A] w-8'
                  : 'bg-[#116466]/50'
              }`}
              aria-label={`Mergi la planul ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
