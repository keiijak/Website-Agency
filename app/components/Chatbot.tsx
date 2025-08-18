"use client"

import type React from "react"
import FormModal from "./FormModal"

import { useState, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Send, Loader2, Bot, User } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Message {
  role: "user" | "assistant" | "system"
  content: string
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "¡Hola! Soy tu asistente de KeiijaK. ¿En qué puedo ayudarte hoy?" },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [showFormModal, setShowFormModal] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const closeFormModal = () => {
    setShowFormModal(false)
  }

  const shouldShowFormButton = (content: string) => {
    const formKeywords = [
      "formulario",
      "contacto",
      "cotización",
      "agendar",
      "reunión",
      "más detalles",
      "llenar",
      "formulario de contacto",
    ]
    return formKeywords.some((keyword) => content.toLowerCase().includes(keyword))
  }

  useEffect(scrollToBottom, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = { role: "user", content: input }
    // Incluimos los mensajes anteriores para mantener el contexto de la conversación
    const conversationMessages = [...messages.filter((msg) => msg.role !== "system"), userMessage]

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    console.log("CLIENT: Enviando solicitud al chatbot con mensajes:", conversationMessages)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: conversationMessages }), // Enviamos el array de mensajes
      })

      console.log("CLIENT: Respuesta recibida, status:", response.status, "ok:", response.ok)

      const data = await response.json()
      console.log("CLIENT: Datos recibidos del servidor:", data)

      // ① Si la API devolvió directamente un texto (fallback)
      const assistantContent =
        typeof data.text === "string"
          ? data.text
          : data.choices?.[0]?.message?.content || "No se pudo obtener una respuesta."

      const assistantMessage: Message = { role: "assistant", content: assistantContent }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("CLIENT: Error de red u otro problema:", error)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Lo siento, hubo un problema de conexión. Por favor, inténtalo de nuevo más tarde o contáctanos directamente.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full h-full flex flex-col bg-white shadow-lg rounded-lg">
      <CardHeader className="bg-[#E50914] text-white rounded-t-lg p-4">
        <CardTitle className="text-xl font-bold flex items-center">
          <Bot className="w-6 h-6 mr-2" />
          Asistente de KeiijaK
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-4 overflow-hidden">
        <ScrollArea className="h-[calc(100%-0px)] pr-4">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-start ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                    <Bot className="w-4 h-4 text-gray-600" />
                  </div>
                )}
                <div className="flex flex-col">
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      msg.role === "user"
                        ? "bg-[#E50914] text-white rounded-br-none"
                        : "bg-gray-100 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "assistant" && shouldShowFormButton(msg.content) && (
                    <button
                      onClick={() => setShowFormModal(true)}
                      className="mt-2 self-start bg-[#E50914] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#B81D24] transition-colors duration-300 flex items-center"
                    >
                      📝 Ir al Formulario
                    </button>
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center ml-2">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                  <Bot className="w-4 h-4 text-gray-600" />
                </div>
                <div className="max-w-[80%] p-3 rounded-lg bg-gray-100 text-gray-800 rounded-bl-none">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex w-full space-x-2">
          <Input
            placeholder="Escribe tu mensaje..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span className="sr-only">Enviar mensaje</span>
          </Button>
        </form>
      </CardFooter>
      {/* Modal del Formulario */}
      <FormModal isOpen={showFormModal} onClose={closeFormModal} />
    </Card>
  )
}
