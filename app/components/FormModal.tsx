"use client"

import { useEffect } from "react"
import { X, CheckCircle, Clock } from "lucide-react"

interface FormModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function FormModal({ isOpen, onClose }: FormModalProps) {
  // Cerrar modal con la tecla Escape
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      // Prevenir scroll cuando el modal está abierto
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleEscKey)
    }

    return () => {
      // Restaurar scroll cuando se desmonta
      document.body.style.overflow = "auto"
      window.removeEventListener("keydown", handleEscKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8 flex flex-col relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10 bg-white rounded-full p-2 shadow-lg"
          aria-label="Cerrar formulario"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header atractivo */}
        <div className="bg-gradient-to-r from-[#E50914] to-[#B81D24] text-white rounded-t-2xl p-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white text-[#E50914] px-4 py-2 rounded-full text-sm font-bold animate-pulse">
              🔥 ESPACIOS LIMITADOS
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-3">¡Da el Primer Paso hacia tu Éxito!</h2>
          <p className="text-lg text-center max-w-2xl mx-auto">
            Completa este formulario (solo toma 5 minutos) y te responderemos en menos de 24 horas para comenzar tu
            proceso de desarrollo de marca personal
          </p>
        </div>

        {/* Beneficios rápidos */}
        <div className="bg-gray-50 p-4 grid grid-cols-2 gap-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <div className="bg-green-100 rounded-full p-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm font-semibold text-gray-700">Sin compromiso</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-blue-100 rounded-full p-2">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-semibold text-gray-700">Solo 5 minutos</span>
          </div>
        </div>

        {/* Formulario */}
        <div className="flex-grow overflow-auto max-h-[60vh]">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLScQj7tHdbdJ5OEORGfuY_q5I4x3pmR8V4pCmEDtXg_LnuRK0A/viewform?embedded=true"
            width="100%"
            height="100%"
            frameBorder="0"
            className="block w-full min-h-[500px]"
          >
            Cargando formulario...
          </iframe>
        </div>

        {/* Footer motivacional */}
        <div className="bg-[#2A2A2A] text-white p-6 rounded-b-2xl text-center">
          <p className="font-bold text-lg mb-2">🚀 Después de enviar el formulario</p>
          <p className="text-sm text-gray-300">
            Nos pondremos en contacto contigo en menos de 24 horas para diseñar la estrategia perfecta que transformará
            tu marca personal
          </p>
          <p className="text-xs text-gray-400 mt-3">
            ¿Problemas?{" "}
            <a href="mailto:keiijakvisuals@gmail.com" className="text-[#E50914] hover:underline">
              keiijakvisuals@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
