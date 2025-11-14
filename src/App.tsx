import { Phone, Mail } from 'lucide-react';
import Carousel from './components/Carousel';

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 z-0 bg-cover bg-center md:bg-contain md:bg-no-repeat md:bg-center sm:bg-[85%]"
           style={{
             backgroundImage: 'url(/Screenshot%202025-11-14%20100601.png)',
             backgroundPosition: 'center center'
           }}>
      </div>

      <div className="relative z-10 min-h-screen">
        <div className="container mx-auto px-4 py-8 md:py-16 max-w-7xl">
          <section className="text-center mb-12 md:mb-20 pt-4 md:pt-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#D9B08C] mb-4 md:mb-6 leading-tight drop-shadow-2xl">
              Bun venit la Aistants
            </h1>
            <div className="max-w-4xl mx-auto bg-[#203531]/70 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-[#116466]/30 shadow-2xl">
              <p className="text-base md:text-xl lg:text-2xl text-[#D9B08C] leading-relaxed">
                Unde îți preluăm complet suportul clienților:
              </p>
              <ul className="mt-4 md:mt-6 space-y-2 md:space-y-3 text-sm md:text-lg text-[#FFCB9A]">
                <li>– Eliberându-ți zeci de ore săptămânal</li>
                <li>– Ridicându-ți afacerea la un nou nivel profesional</li>
                <li>– Și mulțumindu-ți clienții răspunzându-le instant</li>
              </ul>
            </div>
          </section>

          <section className="mb-12 md:mb-20">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-[#FFCB9A] mb-3 md:mb-4 drop-shadow-lg">
                Super Ofertă
              </h2>
              <div className="max-w-3xl mx-auto bg-[#116466]/70 backdrop-blur-md rounded-xl p-4 md:p-6 border border-[#D9B08C]/40 shadow-xl">
                <p className="text-sm md:text-lg lg:text-xl text-[#D1E8E2] leading-relaxed">
                  În luna Noiembrie, oricine își instalează un recepționist Aistants primește o săptămână gratuită de test.
                </p>
              </div>
            </div>

            <Carousel />
          </section>

          <section className="text-center">
            <div className="max-w-3xl mx-auto bg-[#203531]/80 backdrop-blur-md rounded-2xl p-6 md:p-10 border border-[#116466]/30 shadow-2xl">
              <h2 className="text-2xl md:text-4xl font-bold text-[#D9B08C] mb-4 md:mb-6">
                Contactează-ne
              </h2>
              <p className="text-sm md:text-lg text-[#D1E8E2] mb-6 md:mb-8 leading-relaxed">
                Dacă vrei să încerci gratuit timp de o săptămână recepționistul nostru virtual, contactează-ne:
              </p>
              <div className="space-y-3 md:space-y-4">
                <a
                  href="tel:0755946510"
                  className="flex items-center justify-center gap-3 text-[#FFCB9A] hover:text-[#D9B08C] transition-colors text-base md:text-xl"
                >
                  <Phone className="w-5 h-5 md:w-6 md:h-6" />
                  <span>0755 946 510</span>
                </a>
                <a
                  href="mailto:aisstant.services@gmail.com"
                  className="flex items-center justify-center gap-3 text-[#FFCB9A] hover:text-[#D9B08C] transition-colors text-sm md:text-lg break-all"
                >
                  <Mail className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
                  <span>aisstant.services@gmail.com</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
