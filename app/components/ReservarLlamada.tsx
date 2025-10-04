"use client"

export default function ReservarLlamada() {
  return (
    <section id="reservar-llamada" className="py-20 bg-gradient-to-b from-[#1A1A1A] to-[#0A0A0A] text-[#F5F5F5]">
      <div className="container mx-auto px-4">
        {/* Header con CTA fuerte */}
        <div className="text-center mb-12">
          <div className="inline-block bg-[#E50914] text-white px-6 py-2 rounded-full text-sm font-bold mb-4 animate-pulse">
            🔥 ESPACIOS LIMITADOS
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 tracking-tight leading-tight">
            ¿Listo para Transformar tu Marca Personal?
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Completa este formulario ahora y nosotros nos pondremos en contacto contigo en menos de 24 horas para
            comenzar a desarrollar tu contenido que vende.
          </p>
        </div>

        {/* Formulario destacado */}
        <div className="relative max-w-5xl mx-auto">
          {/* Efecto de brillo alrededor del formulario */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#E50914] via-[#FF0A16] to-[#E50914] rounded-2xl blur-lg opacity-75 animate-pulse"></div>

          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Banner superior del formulario */}
            <div className="bg-gradient-to-r from-[#E50914] to-[#B81D24] text-white p-6 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">👇 Completa el Formulario Ahora 👇</h3>
              <p className="text-lg">Solo toma 5 minutos • Respuesta garantizada en menos de 24 horas</p>
            </div>

            {/* Formulario */}
            <div className="p-4 md:p-8">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLScQj7tHdbdJ5OEORGfuY_q5I4x3pmR8V4pCmEDtXg_LnuRK0A/viewform?embedded=true"
                width="100%"
                height="800"
                frameBorder="0"
                className="block w-full"
              >
                Cargando formulario...
              </iframe>
            </div>

            {/* Banner inferior */}
            <div className="bg-[#2A2A2A] text-white p-6 text-center">
              <p className="text-lg font-semibold mb-2">🔒 Tu información está segura con nosotros</p>
              <p className="text-sm text-gray-300">
                Si tienes problemas con el formulario, contáctanos directamente:{" "}
                <a href="mailto:keiijakvisuals@gmail.com" className="text-[#E50914] hover:underline font-bold">
                  keiijakvisuals@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* CTA adicional abajo */}
        <div className="text-center mt-12">
          <p className="text-2xl md:text-3xl font-bold mb-4">⏰ Te respondemos en menos de 24 horas</p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Únete a los profesionales y emprendedores que ya están transformando su marca personal con contenido que
            realmente genera resultados
          </p>
        </div>
      </div>
    </section>
  )
}
