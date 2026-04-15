function App() {
  return (
    <div className="min-h-screen bg-surface font-body selection:bg-primary/30">
      {/* Top Navigation Shell */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-stone-200/20">
        <div className="flex justify-between items-center w-full px-8 md:px-12 py-6 max-w-[1920px] mx-auto">
          <span className="text-2xl font-bold tracking-tighter text-on-surface">ActivaTN</span>
          <div className="hidden md:flex gap-10">
            <a className="font-headline tracking-tight font-semibold text-on-surface/70 hover:text-primary transition-colors duration-300" href="#">Estrategia</a>
            <a className="font-headline tracking-tight font-semibold text-on-surface/70 hover:text-primary transition-colors duration-300" href="#">Consultoría</a>
            <a className="font-headline tracking-tight font-semibold text-on-surface/70 hover:text-primary transition-colors duration-300" href="#">Sectores</a>
            <a className="font-headline tracking-tight font-semibold text-on-surface/70 hover:text-primary transition-colors duration-300" href="#">Metodología</a>
          </div>
          <button className="bg-primary-container text-on-primary px-6 py-3 rounded-md font-headline font-bold hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary-container/20">
            Solicitar información
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-8 md:px-12 bg-[#0a0a0a] overflow-hidden">
          {/* Ambient background glows */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-container/10 to-transparent pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-container/5 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="max-w-[1920px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-6 z-10">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-white mb-8 font-headline">
                  Integra la IA en tu empresa con <span className="text-secondary-container">criterio, foco</span> y menos fricción
                </h1>
                <p className="text-xl md:text-2xl text-stone-300 leading-relaxed max-w-2xl mb-12 font-light">
                  Acompañamos a directivos y equipos en la adopción práctica de la IA para mejorar procesos, decisiones y productividad sin perder control ni identidad de marca.
                </p>
                <div className="flex flex-wrap gap-6">
                  <button className="bg-primary-container text-on-primary px-8 py-5 rounded-md font-headline font-bold text-lg hover:bg-secondary transition-all duration-300 shadow-xl shadow-primary-container/30">
                    Solicitar información
                  </button>
                  <button className="border border-stone-700 text-stone-300 hover:text-white hover:border-primary-container px-8 py-5 rounded-md font-headline font-bold text-lg hover:bg-stone-800/50 transition-all duration-300">
                    Ver el programa
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-2xl group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary-container to-secondary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <img
                      alt="Activa la IA en tu equipo con criterio"
                      className="w-full h-auto object-cover"
                      src="https://lh3.googleusercontent.com/aida/ADBb0ujjhJsrFidD62Po2H9as3I-pc0YzEfI3yYJ1bves1mQbquMOj3DOzkw1wLKeZh2ckTz_1FlDRS-q9czEIXPCECXMIKcmyXvKoJSH2gENpCpSKMFwky9O73GWKeR4xdJ3brZ47HKlTnyLi55OPP1p_MhjQk7P5i239Q9HJA5Ffw1OarnGYeMwa0ieaUL1LFELlD47ROwYJhnevB9se1ONnL4JrpMojI9A65mUs86ejMf3k3esFgr2IXQCsJiOQ2bsjfgYSPqYK4k"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-surface-container-low py-20 px-8 md:px-12">
          <div className="max-w-[1920px] mx-auto">
            <div className="mb-12">
              <h2 className="text-sm font-label uppercase tracking-[0.2em] text-on-surface-variant font-bold">Empresas que ya confían</h2>
              <p className="text-lg text-on-surface-variant mt-2">Experiencia real en estrategia digital, datos y evolución de negocio.</p>
            </div>
            <div className="flex flex-wrap justify-between items-center gap-12 opacity-50 grayscale">
              <div className="h-8 md:h-10 w-32 bg-stone-400/30 rounded"></div>
              <div className="h-8 md:h-10 w-40 bg-stone-400/30 rounded"></div>
              <div className="h-8 md:h-10 w-28 bg-stone-400/30 rounded"></div>
              <div className="h-8 md:h-10 w-36 bg-stone-400/30 rounded"></div>
              <div className="h-8 md:h-10 w-32 bg-stone-400/30 rounded"></div>
            </div>
          </div>
        </section>

        {/* Pain Points (Asymmetric) */}
        <section className="py-32 px-8 md:px-12">
          <div className="max-w-[1920px] mx-auto">
            <div className="max-w-3xl mb-24">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 font-headline">El coste de la incertidumbre</h2>
              <p className="text-xl text-on-surface-variant leading-relaxed">Cuando la IA entra en la empresa sin criterio, aparecen más dudas que resultados.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group">
                <div className="w-16 h-1 w-0 bg-primary mb-8 transition-all duration-500 group-hover:w-full"></div>
                <h3 className="text-2xl font-bold mb-4 font-headline">Se prueban herramientas, pero sin método</h3>
                <p className="text-on-surface-variant leading-relaxed">La IA aparece en el equipo, pero sin un criterio claro sobre cuándo usarla, para qué y con qué reglas.</p>
              </div>
              <div className="group md:mt-12">
                <div className="w-16 h-1 w-0 bg-primary mb-8 transition-all duration-500 group-hover:w-full"></div>
                <h3 className="text-2xl font-bold mb-4 font-headline">Se pierde tiempo en tareas repetitivas</h3>
                <p className="text-on-surface-variant leading-relaxed">Muchos procesos consumen tiempo valioso que podría dedicarse a decisiones, coordinación y trabajo de más valor.</p>
              </div>
              <div className="group md:mt-24">
                <div className="w-16 h-1 w-0 bg-primary mb-8 transition-all duration-500 group-hover:w-full"></div>
                <h3 className="text-2xl font-bold mb-4 font-headline">Falta alineación y foco</h3>
                <p className="text-on-surface-variant leading-relaxed">Cada persona entiende la IA de forma distinta y eso genera ruido, desorden y poco avance real.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Method (Dark Section) */}
        <section className="bg-stone-950 text-stone-50 py-32 px-8 md:px-12">
          <div className="max-w-[1920px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div className="max-w-2xl">
                <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Metodología</span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight font-headline">El sistema operativo de la IA para tu negocio</h2>
              </div>
              <div className="text-stone-400 text-lg max-w-sm">
                Un despliegue por etapas diseñado para mantener la operatividad mientras evolucionamos el modelo.
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-800">
              <div className="bg-stone-950 p-10 flex flex-col h-full">
                <span className="text-primary-container text-4xl font-black mb-12">01</span>
                <h3 className="text-2xl font-bold mb-4 font-headline">Claridad y prioridades</h3>
                <p className="text-stone-400 mt-auto">Identificamos los puntos de apalancamiento donde la IA genera impacto inmediato.</p>
              </div>
              <div className="bg-stone-950 p-10 flex flex-col h-full">
                <span className="text-primary-container text-4xl font-black mb-12">02</span>
                <h3 className="text-2xl font-bold mb-4 font-headline">Activación y adopción</h3>
                <p className="text-stone-400 mt-auto">Formamos al equipo en el uso práctico y ético de las herramientas corporativas.</p>
              </div>
              <div className="bg-stone-950 p-10 flex flex-col h-full">
                <span className="text-primary-container text-4xl font-black mb-12">03</span>
                <h3 className="text-2xl font-bold mb-4 font-headline">Aplicación y resultados</h3>
                <p className="text-stone-400 mt-auto">Ejecución de casos de uso específicos que liberan tiempo y mejoran la calidad del output.</p>
              </div>
              <div className="bg-stone-950 p-10 flex flex-col h-full">
                <span className="text-primary-container text-4xl font-black mb-12">04</span>
                <h3 className="text-2xl font-bold mb-4 font-headline">Dirección y control</h3>
                <p className="text-stone-400 mt-auto">Establecemos el marco de gobierno para que la empresa evolucione de forma segura.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Program Block */}
        <section className="py-32 px-8 md:px-12 bg-white">
          <div className="max-w-[1920px] mx-auto">
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 font-headline">Programa de adopción de IA para empresas</h2>
              <p className="text-xl text-on-surface-variant">12 horas para activar al equipo y sentar las bases del crecimiento.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-surface-container-low p-12 rounded-xl flex items-start gap-8">
                <span className="material-symbols-outlined text-4xl text-primary">terminal</span>
                <div>
                  <h3 className="text-2xl font-bold mb-4 font-headline">Fundamentos y criterio</h3>
                  <p className="text-on-surface-variant leading-relaxed">Entender qué es y qué no es la IA generativa para evitar falsas expectativas y riesgos técnicos.</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-12 rounded-xl flex items-start gap-8">
                <span className="material-symbols-outlined text-4xl text-primary">bolt</span>
                <div>
                  <h3 className="text-2xl font-bold mb-4 font-headline">Productividad y casos de uso</h3>
                  <p className="text-on-surface-variant leading-relaxed">Aplicación directa a flujos de trabajo actuales: redacción, análisis, programación y síntesis.</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-12 rounded-xl flex items-start gap-8">
                <span className="material-symbols-outlined text-4xl text-primary">hub</span>
                <div>
                  <h3 className="text-2xl font-bold mb-4 font-headline">Sistemas y fuentes de verdad</h3>
                  <p className="text-on-surface-variant leading-relaxed">Cómo conectar la IA con los datos de tu empresa para que sea útil y fiel a la realidad de tu negocio.</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-12 rounded-xl flex items-start gap-8">
                <span className="material-symbols-outlined text-4xl text-primary">map</span>
                <div>
                  <h3 className="text-2xl font-bold mb-4 font-headline">Aterrizaje y siguientes pasos</h3>
                  <p className="text-on-surface-variant leading-relaxed">Definición de la hoja de ruta personalizada y protocolos de seguridad y privacidad corporativa.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outcomes (Editorial Layout) */}
        <section className="py-32 px-8 md:px-12 bg-surface">
          <div className="max-w-[1920px] mx-auto flex flex-col lg:flex-row gap-24">
            <div className="lg:w-1/3">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight sticky top-32 font-headline">Qué se lleva tu empresa al terminar</h2>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-12">
              <div className="flex flex-col border-l-4 border-primary/20 pl-8 py-4">
                <h4 className="text-xl font-bold mb-2 font-headline">Más claridad para decidir</h4>
                <p className="text-on-surface-variant">Saber exactamente dónde aporta valor la IA y dónde es prescindible.</p>
              </div>
              <div className="flex flex-col border-l-4 border-primary/20 pl-8 py-4">
                <h4 className="text-xl font-bold mb-2 font-headline">Criterios comunes dentro del equipo</h4>
                <p className="text-on-surface-variant">Un lenguaje y protocolo compartido para que todos remen en la misma dirección.</p>
              </div>
              <div className="flex flex-col border-l-4 border-primary/20 pl-8 py-4">
                <h4 className="text-xl font-bold mb-2 font-headline">Primeros casos de uso útiles</h4>
                <p className="text-on-surface-variant">Soluciones ya implementadas y operativas desde la primera semana.</p>
              </div>
              <div className="flex flex-col border-l-4 border-primary/20 pl-8 py-4">
                <h4 className="text-xl font-bold mb-2 font-headline">Más foco y menos fricción</h4>
                <p className="text-on-surface-variant">Eliminación de la parálisis por exceso de herramientas irrelevantes.</p>
              </div>
              <div className="flex flex-col border-l-4 border-primary/20 pl-8 py-4">
                <h4 className="text-xl font-bold mb-2 font-headline">Una base para seguir avanzando</h4>
                <p className="text-on-surface-variant">Un marco de trabajo sólido preparado para las próximas olas tecnológicas.</p>
              </div>
              <div className="flex flex-col border-l-4 border-primary/20 pl-8 py-4">
                <h4 className="text-xl font-bold mb-2 font-headline">Mayor confianza para aplicar IA</h4>
                <p className="text-on-surface-variant">Seguridad jurídica y técnica para liderar el sector.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-32 px-8 md:px-12 bg-surface-container-high/50">
          <div className="max-w-[1920px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative order-2 lg:order-1">
                <div className="aspect-square rounded-2xl overflow-hidden bg-primary/5 p-4 border border-outline-variant">
                  <img
                    alt="Raül Riera Founder ActivaTN"
                    className="w-full h-full object-cover rounded-xl filter contrast-[1.05] saturate-[0.8]"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1od6z_nsZuYs-eLbDxec2tJlVlZU57M-EVYLYTNEwVOep_HoxkaLvJpxlLeHam4wUYeQpA8L-HGparPzARWypsZg_8KrCnkdLEXvVH8hYjb7oW3WjPuLikytxXGNKa6YsZN0bvlr-aQuXrZMNusgP7Bjko5rvDottux7BibCXaQr0_0aW4rcUJEvEVSfWhEiwryPuY8f0TTiIp3zUa91RtkKiJvNO0CgVom-7FKsXdrcQSd9L4PRXDN0w3JFbfUIBp3lymDEOWZU"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-primary font-bold uppercase tracking-widest text-sm block mb-6">El Fundador</span>
                <h2 className="text-4xl font-extrabold mb-2 font-headline">Raül Riera</h2>
                <p className="text-xl font-medium text-primary mb-8">Estrategia digital, datos e integración de IA para empresas</p>
                <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
                  <p>Más de dos décadas ayudando a empresas a navegar la transformación digital desde una perspectiva de negocio pragmática.</p>
                  <p>ActivaTN nace con la misión de democratizar la IA avanzada, traduciendo la complejidad técnica en resultados de negocio tangibles para equipos directivos que no tienen tiempo que perder.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA & Form */}
        <section className="py-32 px-8 md:px-12 bg-white">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-5">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 font-headline">Empieza a integrar la IA con una base clara y bien guiada</h2>
              <p className="text-2xl text-on-surface-variant mb-12 font-light">Si quieres explorar cómo aplicar la IA para ganar eficiencia y ventaja competitiva en tu organización... cuéntanos tu caso.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span>Consultoría directa con Raül Riera</span>
                </div>
                <div className="flex items-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span>Análisis de viabilidad gratuito</span>
                </div>
                <div className="flex items-center gap-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span>Propuesta personalizada por sectores</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface-container-low p-10 md:p-16 rounded-2xl">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Nombre</label>
                  <input className="bg-white border-0 ring-1 ring-outline-variant focus:ring-2 focus:ring-primary rounded-md p-4 transition-all outline-none" type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Empresa</label>
                  <input className="bg-white border-0 ring-1 ring-outline-variant focus:ring-2 focus:ring-primary rounded-md p-4 transition-all outline-none" type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Email</label>
                  <input className="bg-white border-0 ring-1 ring-outline-variant focus:ring-2 focus:ring-primary rounded-md p-4 transition-all outline-none" type="email" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Teléfono</label>
                  <input className="bg-white border-0 ring-1 ring-outline-variant focus:ring-2 focus:ring-primary rounded-md p-4 transition-all outline-none" type="tel" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-bold text-on-surface-variant uppercase tracking-wider">Mensaje</label>
                  <textarea className="bg-white border-0 ring-1 ring-outline-variant focus:ring-2 focus:ring-primary rounded-md p-4 transition-all outline-none" rows={4}></textarea>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button className="w-full bg-primary-container text-on-primary py-5 rounded-md font-headline font-bold text-xl hover:opacity-90 transition-all duration-300">
                    Solicitar información
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Shell */}
      <footer className="bg-stone-100 w-full py-20 px-12 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 max-w-[1920px] mx-auto">
          <div className="max-w-xs">
            <span className="font-headline font-black text-2xl text-on-surface block mb-6">ActivaTN</span>
            <p className="text-stone-500 text-sm leading-relaxed">Strategic Monolith for high-end AI implementation in corporate ecosystems.</p>
          </div>
          <div className="flex flex-wrap gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <span className="font-label text-xs font-black uppercase tracking-widest text-primary">Recursos</span>
              <a className="font-label text-sm tracking-wide uppercase text-on-surface/50 hover:text-primary transition-all" href="#">Whitepapers</a>
              <a className="font-label text-sm tracking-wide uppercase text-on-surface/50 hover:text-primary transition-all" href="#">LinkedIn</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label text-xs font-black uppercase tracking-widest text-primary">Legal</span>
              <a className="font-label text-sm tracking-wide uppercase text-on-surface/50 hover:text-primary transition-all" href="#">Aviso Legal</a>
              <a className="font-label text-sm tracking-wide uppercase text-on-surface/50 hover:text-primary transition-all" href="#">Privacidad</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-label text-xs font-black uppercase tracking-widest text-primary">Contacto</span>
              <a className="font-label text-sm tracking-wide uppercase text-on-surface/50 hover:text-primary transition-all" href="#">Contactar</a>
            </div>
          </div>
        </div>
        <div className="max-w-[1920px] mx-auto mt-20 pt-12 border-t border-stone-200">
          <p className="font-label text-xs tracking-wide uppercase text-on-surface/50">© 2024 ActivaTN Strategic Monolith. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
