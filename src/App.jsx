import React, { useState } from 'react'

export default function App() {
  const [semanas, setSemanas] = useState(500);
  const [salario, setSalario] = useState(20000);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Datos de contacto optimizados para conversión
  const telefono = "526674663785"; 
  const mensaje = encodeURIComponent("Hola, me gustaría recibir una asesoría gratuita sobre mi Afore y Modalidad 40.");
  const urlWhatsApp = `https://wa.me/${telefono}?text=${mensaje}`;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">
      
      {/* --- BOTÓN WHATSAPP FLOTANTE (Optimizado con aria-label) --- */}
      <a 
        href={urlWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a un asesor experto por WhatsApp"
        className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all active:scale-95 animate-pulse"
      >
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* --- NAVBAR SEMÁNTICO --- */}
      <nav className="bg-white/95 backdrop-blur-md fixed w-full top-0 z-[90] border-b border-slate-200" role="navigation">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#001A3D] text-[#B89355] p-1.5 rounded font-bold text-xs uppercase">Afore</div>
            <span className="font-black text-xl md:text-2xl text-[#001A3D] tracking-tighter uppercase">Consultores</span>
          </div>

          <div className="hidden lg:flex gap-8 items-center text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#inicio" className="hover:text-[#B89355] transition-colors">Inicio</a>
            <a href="#simulador" className="hover:text-[#B89355] transition-colors">Calculadora</a>
            <a href="#servicios" className="hover:text-[#B89355] transition-colors">Servicios</a>
            <a href="#experta" className="hover:text-[#B89355] transition-colors">Asesoría</a>
            <a href={urlWhatsApp} target="_blank" rel="noreferrer" className="bg-[#001A3D] text-white px-6 py-2.5 rounded-full hover:bg-slate-800 transition shadow-lg">Diagnóstico Gratis</a>
          </div>

          <button 
            aria-label="Abrir menú de navegación"
            className="lg:hidden p-2 text-[#001A3D]"
            onClick={toggleMenu}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>

        {/* Menú Móvil */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-b ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-6 gap-5 text-sm font-bold uppercase text-slate-600">
            <a href="#inicio" onClick={toggleMenu}>Inicio</a>
            <a href="#simulador" onClick={toggleMenu}>Simulador</a>
            <a href="#servicios" onClick={toggleMenu}>Servicios</a>
            <a href={urlWhatsApp} target="_blank" rel="noreferrer" className="text-[#B89355]">Contactar Experto</a>
          </div>
        </div>
      </nav>

      <main>
        {/* --- HERO: H1 OPTIMIZADO PARA SEO --- */}
        <header id="inicio" className="pt-32 pb-20 px-6 bg-[#001A3D] text-white text-center relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
              Especialistas en <br />
              <span className="text-[#B89355] italic font-light">Modalidad 40 y Ley 73.</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Maximiza tu pensión IMSS con asesoría profesional en Culiacán y todo México. Recupera semanas y asegura tu futuro financiero.
            </p>
            <a href={urlWhatsApp} target="_blank" rel="noreferrer" className="inline-block bg-[#B89355] text-[#001A3D] px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition shadow-2xl uppercase">
              Obtener Mi Estrategia de Retiro
            </a>
          </div>
        </header>

        {/* --- SIMULADOR: ID PARA NAVEGACIÓN --- */}
        <section id="simulador" className="max-w-4xl mx-auto -mt-12 px-4 relative z-20">
          <div className="bg-white p-6 md:p-10 rounded-[2rem] shadow-2xl border border-slate-100">
            <h2 className="text-xl md:text-2xl font-bold mb-8 text-[#001A3D] text-center uppercase tracking-tight">Calculadora de Pensión Estimada</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-slate-600">
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Semanas Cotizadas: <span className="text-[#001A3D] text-lg">{semanas}</span></label>
                <input type="range" min="500" max="2500" step="50" value={semanas} onChange={(e) => setSemanas(e.target.value)} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#B89355]" />
              </div>
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Salario Promedio Últimos 5 Años</label>
                <input type="number" value={salario} onChange={(e) => setSalario(e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-xl outline-none focus:border-[#B89355] transition" />
              </div>
            </div>
            <div className="bg-[#001A3D] rounded-3xl p-8 text-center text-white border-b-8 border-[#B89355]">
              <p className="text-[#B89355] text-xs font-bold uppercase tracking-widest mb-2 opacity-80">Monto Mensual Proyectado</p>
              <p className="text-4xl md:text-6xl font-black">${(salario * (semanas / 1800)).toLocaleString('es-MX', {maximumFractionDigits: 0})} <span className="text-sm font-normal text-slate-400">MXN</span></p>
              <p className="text-[10px] mt-4 text-slate-500 italic">*Cálculo informativo sujeto a diagnóstico profesional.</p>
            </div>
          </div>
        </section>

        {/* --- SERVICIOS CON PALABRAS CLAVE --- */}
        <section id="servicios" className="py-24 max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-[#001A3D] mb-4">Servicios de Consultoría en Pensiones</h2>
          <p className="text-slate-500 mb-12 max-w-2xl mx-auto italic text-sm">Todo lo que necesitas para una jubilación digna bajo la Ley del Seguro Social.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { t: "Estrategia Modalidad 40", d: "Incrementa tu salario promedio y tus semanas para una pensión de hasta $80,000 mensuales.", i: "📈" },
              { t: "Asesoría Ley 73 IMSS", d: "Derechos y beneficios exclusivos para quienes cotizaron antes del 1 de julio de 1997.", i: "⚖️" },
              { t: "Recuperación de Semanas", d: "Localizamos periodos cotizados no reconocidos para aumentar tu monto final.", i: "🔍" },
              { t: "Gestión de Afore", d: "Unificación de cuentas, corrección de datos y retiro de recursos SAR 92.", i: "📑" },
              { t: "Proyecciones Financieras", d: "Análisis técnico de costo-beneficio para tu inversión en Modalidad 40.", i: "💎" },
              { t: "Asesoría en Culiacán", d: "Atención presencial en Sinaloa y soporte digital a toda la República Mexicana.", i: "📍" }
            ].map((s, idx) => (
              <article key={idx} className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all border-t-4 hover:border-[#B89355] group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{s.i}</div>
                <h3 className="text-xl font-bold text-[#001A3D] mb-3">{s.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* --- EXPERTA Y CONFIANZA --- */}
        <section id="experta" className="py-24 bg-[#001A3D] text-white">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800" 
                className="rounded-[3rem] border-4 border-[#B89355]/30 shadow-2xl mx-auto" 
                alt="Consultora experta en pensiones IMSS y Afore" 
              />
              <div className="absolute -bottom-6 -right-2 bg-[#B89355] text-[#001A3D] p-6 rounded-2xl font-black hidden sm:block">
                <p className="text-3xl text-center">15+</p>
                <p className="text-[10px] uppercase text-center">Años de <br/> Trayectoria</p>
              </div>
            </div>
            <div className="text-center lg:text-left">
              <span className="text-[#B89355] font-bold tracking-widest uppercase text-xs mb-4 block underline decoration-2">Ética y Transparencia</span>
              <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight text-white">Tu jubilación en manos <br/> de profesionales.</h2>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8">
                "Entendemos que cada caso es único. Nuestra misión es realizar un análisis exhaustivo de tu historial laboral para que no pierdas ni un centavo de lo que te corresponde por ley."
              </p>
              <div className="flex flex-wrap gap-4 font-bold text-[#B89355] text-[10px] uppercase justify-center lg:justify-start">
                <span className="border-l-2 border-[#B89355] pl-3">Estrategias de Inversión</span>
                <span className="border-l-2 border-[#B89355] pl-3">Resolución de Conflictos IMSS</span>
                <span className="border-l-2 border-[#B89355] pl-3">Cálculos Actuariales</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER OPTIMIZADO PARA SEO LOCAL --- */}
      <footer className="bg-slate-900 text-white py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#B89355] font-black text-lg mb-4 tracking-widest uppercase">📍 Culiacán, Sinaloa | Cobertura Nacional</p>
          <div className="text-slate-500 text-sm max-w-md mx-auto space-y-4 mb-8">
            <p className="italic underline underline-offset-4 decoration-[#B89355]">Consultoría Privada en Seguridad Social IMSS.</p>
            <p>Especialistas en la Ley del Seguro Social 1973 y planeación estratégica para el retiro.</p>
          </div>
          <div className="w-full h-[1px] bg-slate-800 mb-8"></div>
          <p className="text-[10px] text-slate-600 tracking-[0.3em] font-bold">© 2026 CONSULTA AFORE PROFESIONAL | TODOS LOS DERECHOS RESERVADOS</p>
        </div>
      </footer>
    </div>
  )
}