export default function Hero() {
  return (
    <section className="relative pt-20 overflow-hidden bg-gray-50">
      <div className="flex flex-col md:flex-row items-center max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="md:w-1/2 z-10">
          <h2 className="text-orange-500 font-bold tracking-widest mb-2">COCHABAMBA 2026</h2>
          <h1 className="text-6xl md:text-8xl font-black leading-none text-gray-900 mb-6">
            ORDEN Y <br /> <span className="text-orange-500">CONFIANZA.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-lg">
            "No administramos la inercia, ordenamos el futuro para las próximas generaciones."
          </p>
          <div className="flex gap-4">
            <button className="bg-black text-white px-8 py-4 rounded-lg font-bold hover:bg-gray-800 transition">
              VER PROPUESTA
            </button>
            <button className="border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-lg font-bold hover:bg-orange-50 transition">
              UNIRSE AL EQUIPO
            </button>
          </div>
        </div>
        <div className="md:w-1/2 relative mt-12 md:mt-0">
          <div className="absolute inset-0 bg-orange-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <img 
            src="/images/ramon-daza-hero.png" // Reemplazar con imagen real
            alt="Ramón Daza Candidato" 
            className="relative z-10 w-full max-w-md mx-auto"
          />
        </div>
      </div>
    </section>
  );
}