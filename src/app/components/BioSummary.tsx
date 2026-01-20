import { GraduationCap, Briefcase, Heart, Award } from 'lucide-react';
import Link from 'next/link';

export default function BioSummary() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Imagen / Decoración */}
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-orange-500"></div>
            <img 
              src="/images/ramon-familia.jpg" // Sugerencia: imagen con sus hijos o institucional
              alt="Ramón Daza en Cochabamba"
              className="rounded-br-[80px] shadow-2xl w-full object-cover h-[500px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-8 rounded-xl shadow-xl hidden md:block">
              <p className="text-3xl font-black">2026</p>
              <p className="text-sm font-bold uppercase tracking-widest">El año del cambio</p>
            </div>
          </div>

          {/* Texto Biográfico */}
          <div className="lg:w-1/2">
            <h2 className="text-orange-500 font-bold mb-2 uppercase tracking-widest">Conoce al Candidato</h2>
            <h3 className="text-4xl font-black text-gray-900 mb-6">¿Quién es Ramón Daza?</h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Cochabambino de nacimiento y formado en el <strong>Colegio La Salle</strong> y la <strong>UCB</strong>, Ramón es un líder que entiende la gestión pública no como un ciclo corto, sino como una responsabilidad intergeneracional.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Heart size={20} /></div>
                <div>
                  <h4 className="font-bold">Padre de 3 hijos</h4>
                  <p className="text-xs text-gray-500">Motivación por el futuro de la ciudad.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Briefcase size={20} /></div>
                <div>
                  <h4 className="font-bold">Ex-Presidente ICAM</h4>
                  <p className="text-xs text-gray-500">Impulsor del desarrollo industrial.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><GraduationCap size={20} /></div>
                <div>
                  <h4 className="font-bold">Gestión Estratégica</h4>
                  <p className="text-xs text-gray-500">Especialista en inversión y competitividad.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Award size={20} /></div>
                <div>
                  <h4 className="font-bold">Alianza Patria</h4>
                  <p className="text-xs text-gray-500">Liderando el proyecto Clima Perfecto.</p>
                </div>
              </div>
            </div>

            <Link href="/biografia" className="inline-block bg-gray-900 text-white px-10 py-4 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-lg">
              LEER BIOGRAFÍA COMPLETA
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}