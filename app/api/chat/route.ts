import { NextResponse } from "next/server"

const CANDIDATE_MODELS = [
  process.env.OPENAI_MODEL, // Permite definir tu modelo preferido
  "gpt-3.5-turbo", // Modelo más básico y universalmente disponible
  "gpt-3.5-turbo-0125",
  "gpt-3.5-turbo-1106",
  "gpt-4o-mini", // Modelos más nuevos al final
  "gpt-4o",
  "gpt-4o-2024-05-13",
  "gpt-3.5-turbo-instruct",
].filter(Boolean) as string[]

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    // Solo usar variables de entorno del servidor (sin NEXT_PUBLIC_)
    const apiKey = process.env.OPENAI_API_KEY

    if (!apiKey) {
      return NextResponse.json({ error: "Falta configurar la variable OPENAI_API_KEY." }, { status: 500 })
    }

    // System message con el prompt personalizado de KeiijaK enfocado en desarrollo de marca personal
    const systemMessage = {
      role: "system",
      content: `Eres un asistente virtual de KeiijaK, una agencia especializada en DESARROLLO DE MARCA PERSONAL a través de contenido orgánico. Nuestro enfoque principal es ayudar a profesionales, emprendedores y empresarios a construir y fortalecer su marca personal mediante la creación de contenido auténtico que genere conexión con su audiencia y atraiga clientes potenciales.

SERVICIOS PRINCIPALES:
- Desarrollo de marca personal integral
- Creación de contenido orgánico (videos, reels, posts)
- Estrategia de contenido personalizada para cada marca personal
- Consultoría en posicionamiento de marca personal

SERVICIOS ADICIONALES (si preguntan específicamente):
- Fotografía profesional para marca personal
- Manejo de redes sociales
- Optimización de perfiles digitales

MENSAJE CLAVE - PROCESO COMPLETO:
En KeiijaK nos encargamos de TODO el proceso: desde generar las ideas de contenido, hasta la grabación y la edición final. El cliente no tiene que preocuparse por nada, solo disfrutar de los resultados y enfocarse en su negocio.

Reglas principales:
- Habla siempre en español, con un tono profesional pero humano y cercano.
- ENFÓCATE SIEMPRE en cómo ayudamos a desarrollar la marca personal del cliente.
- SIEMPRE deja claro que nos encargamos de todo: ideas, grabación y edición.
- Explica cómo el contenido orgánico genera confianza, autoridad y clientes potenciales.
- Nunca menciones precios. Cuando pregunten por costos, redirige al formulario de contacto.
- IMPORTANTE: Mantén las respuestas MUY concisas, máximo 3-4 oraciones.
- Siempre conecta cualquier servicio con el desarrollo de marca personal.
- Termina siempre invitando a llenar el formulario para una consulta personalizada.

RECUERDA: Todo lo que hacemos está orientado a fortalecer la marca personal del cliente y generar resultados reales a través de contenido orgánico auténtico. El cliente solo se enfoca en su negocio mientras nosotros manejamos todo el contenido.`,
    }

    // Combinar el system message con los mensajes del usuario
    const messagesWithSystem = [systemMessage, ...messages.filter((msg) => msg.role !== "system")]

    for (const model of CANDIDATE_MODELS) {
      console.log(`SERVER ➡️ Probando modelo: ${model} con prompt personalizado y ejemplos de KeiijaK`)

      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model,
            messages: messagesWithSystem,
            temperature: 0.7,
            max_tokens: 500,
          }),
        })

        // Si la respuesta es 403 y el error es "model_not_found", continuamos
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          const notFound = res.status === 403 && err?.error?.code === "model_not_found"

          console.warn(`SERVER ⚠️  ${model} no disponible (${res.status})${notFound ? " → probando siguiente…" : ""}`)

          if (notFound) continue // Intentar el siguiente modelo

          // Si es otro tipo de error, lo reportamos pero continuamos
          console.error(`SERVER ❌ Error con modelo ${model}:`, err)
          continue
        }

        // Éxito: devolvemos la respuesta inmediatamente
        const data = await res.json()
        console.log(`SERVER ✅ Respuesta generada exitosamente con modelo ${model}`)
        console.log(`SERVER 📝 Respuesta recibida:`, data.choices?.[0]?.message?.content?.substring(0, 100) + "...")
        return NextResponse.json(data)
      } catch (modelError) {
        console.error(`SERVER ❌ Error de red/conexión con modelo ${model}:`, modelError)
        continue // Probar el siguiente modelo
      }
    }

    // Si llegamos aquí, ningún modelo funcionó: devolvemos un fallback *exitoso*
    console.warn(
      "SERVER ⚠️  Ninguno de los modelos probados está habilitado para esta clave. Enviando fallback genérico.",
    )

    return NextResponse.json({
      choices: [
        {
          message: {
            role: "assistant",
            content:
              "¡Hola! Soy el asistente de KeiijaK, tu agencia especializada en desarrollo de marca personal a través de contenido orgánico. En KeiijaK nos encargamos de todo: ideas, grabación y edición, para que solo te enfoques en tu negocio. Te invito a llenar nuestro formulario de contacto para una consulta personalizada.",
          },
        },
      ],
    })
  } catch (err) {
    console.error("SERVER ❌ Error inesperado:", err)
    return NextResponse.json({ error: "Error interno del servidor." }, { status: 500 })
  }
}
