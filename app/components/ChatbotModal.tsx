"use client"

import { useState, useEffect } from "react"
import { MessageSquare, X } from "lucide-react"
import Chatbot from "./Chatbot"

export default function ChatbotModal() {
  const [isOpen, setIsOpen] = useState(false)

  // Cerrar modal con la tecla Escape
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.body.style.overflow = "hidden" // Prevenir scroll cuando el modal está abierto
      window.addEventListener("keydown", handleEscKey)
    } else {
      document.body.style.overflow = "auto" // Restaurar scroll
    }

    return () => {
      window.removeEventListener("keydown", handleEscKey)
    }
  }, [isOpen])

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-[#E50914] text-white p-4 rounded-full shadow-lg hover:bg-[#B81D24] transition-all duration-300 transform hover:scale-110 z-40"
        aria-label="Abrir chat"
      >
        <MessageSquare className="w-8 h-8" />
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md h-[90vh] flex flex-col relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
              aria-label="Cerrar chat"
            >
              <X className="w-8 h-8" />
            </button>
            <Chatbot />
          </div>
        </div>
      )}
    </>
  )
}
