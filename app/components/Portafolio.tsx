"use client"

import type React from "react"
import { useState, useRef, useCallback, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import Image from "next/image"

const elementosPortafolio = [
  {
    titulo: "Rediseño de Blog",
    video:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/no%20ando%20con%20amigos%20pobres-3ooBDwSaNBxz1zdg5CL6SsndEJZXUL.mp4",
    vistas: "+353K",
    thumbnail: undefined,
  },
  {
    titulo: "Serie de Videos",
    video:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/video%20de%20los%20carrosmp4-cXVinxsuzaqqVEYaN40Vj2ov2ng7MZ.mp4",
    vistas: "+237K",
    thumbnail: "/thumbnails/video-2-thumb.jpg",
  },
  {
    titulo: "Campaña de Redes Sociales",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/campaign-video-fQCtx4OS9o84pxPtjmfy0yP1bSbV2U.mp4",
    vistas: "+230K",
    thumbnail: "/thumbnails/video-3-thumb.jpg",
  },
  {
    titulo: "Colaboración con Influencers",
    video:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Entrevista%20real%201%20(1)-bi8sFC2ckUnuif9T0DoSsaO8LkmR8Y.mp4",
    vistas: "+100K",
    thumbnail: "/thumbnails/video-4-thumb.jpg",
  },
]

export default function Portafolio() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null)
  const [mutedStates, setMutedStates] = useState<boolean[]>(elementosPortafolio.map(() => true))
  const [progress, setProgress] = useState<number[]>(elementosPortafolio.map(() => 0))
  const [videoErrors, setVideoErrors] = useState<boolean[]>(elementosPortafolio.map(() => false))
  const [thumbnailErrors, setThumbnailErrors] = useState<boolean[]>(elementosPortafolio.map(() => false))
  const [showThumbnail, setShowThumbnail] = useState<boolean[]>(elementosPortafolio.map(() => true))
  const videoRefs = useRef<(HTMLVideoElement | null)[]>(elementosPortafolio.map(() => null))
  const sectionRef = useRef<HTMLDivElement>(null)

  // Intersection Observer para cargar videos cuando la sección sea visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Cargar todos los videos cuando la sección sea visible
            videoRefs.current.forEach((video) => {
              if (video) {
                video.load()
              }
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const handleVideoError = useCallback((index: number) => {
    console.log(`Video ${index} failed to load`)
    setVideoErrors((prev) => {
      const newErrors = [...prev]
      newErrors[index] = true
      return newErrors
    })
  }, [])

  const handleThumbnailError = useCallback((index: number) => {
    console.log(`Thumbnail ${index} failed to load, will use fallback`)
    setThumbnailErrors((prev) => {
      const newErrors = [...prev]
      newErrors[index] = true
      return newErrors
    })
  }, [])

  const togglePlay = useCallback(
    async (index: number) => {
      const video = videoRefs.current[index]
      if (!video) return

      try {
        if (playingVideo === index) {
          video.pause()
          setPlayingVideo(null)
        } else {
          // Pausar otros videos
          if (playingVideo !== null && videoRefs.current[playingVideo]) {
            videoRefs.current[playingVideo]?.pause()
          }
          // Ocultar thumbnail cuando se reproduce
          setShowThumbnail((prev) => {
            const newShow = [...prev]
            newShow[index] = false
            return newShow
          })
          // Reproducir desde el inicio
          video.currentTime = 0
          await video.play()
          setPlayingVideo(index)
        }
      } catch (error) {
        console.error(`Error playing video ${index}:`, error)
        handleVideoError(index)
      }
    },
    [playingVideo, handleVideoError],
  )

  const toggleMute = useCallback(
    (index: number) => {
      const video = videoRefs.current[index]
      if (video) {
        const newMutedState = !mutedStates[index]
        video.muted = newMutedState
        setMutedStates((prev) => {
          const newStates = [...prev]
          newStates[index] = newMutedState
          return newStates
        })
      }
    },
    [mutedStates],
  )

  const updateProgress = useCallback((index: number) => {
    const video = videoRefs.current[index]
    if (video && video.duration) {
      const progressValue = (video.currentTime / video.duration) * 100
      setProgress((prev) => {
        const newProgress = [...prev]
        newProgress[index] = progressValue
        return newProgress
      })
    }
  }, [])

  const handleProgressBarClick = useCallback(
    (index: number, event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
      const video = videoRefs.current[index]
      const progressBar = event.currentTarget
      if (video && video.duration && progressBar) {
        const rect = progressBar.getBoundingClientRect()

        let clientX: number
        if ("touches" in event && event.touches.length > 0) {
          clientX = event.touches[0].clientX
        } else if ("changedTouches" in event && event.changedTouches.length > 0) {
          clientX = event.changedTouches[0].clientX
        } else {
          clientX = (event as React.MouseEvent).clientX
        }

        const clickPosition = (clientX - rect.left) / rect.width
        const newTime = Math.max(0, Math.min(clickPosition * video.duration, video.duration))
        video.currentTime = newTime
        updateProgress(index)
      }
    },
    [updateProgress],
  )

  return (
    <section id="portafolio" className="py-20 bg-[#1A1A1A]" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-[#F5F5F5]">Trabajos Recientes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-4">
          {elementosPortafolio.map((elemento, index) => (
            <div key={index} className="bg-[#2A2A2A] rounded-lg overflow-hidden shadow-md">
              <div className="aspect-[9/16] relative group">
                {videoErrors[index] ? (
                  // Fallback con diseño atractivo
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#E50914] to-[#8B0000]">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto">
                        <Play className="w-8 h-8 text-[#E50914] ml-1" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-2">{elemento.titulo}</h3>
                      <p className="text-white text-sm opacity-80 mb-2">{elemento.vistas} visualizaciones</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Custom Thumbnail usando Next Image */}
                    {showThumbnail[index] && !thumbnailErrors[index] && elemento.thumbnail && (
                      <div className="absolute inset-0 z-10">
                        <Image
                          src={elemento.thumbnail || "/placeholder.svg"}
                          alt={`Thumbnail de ${elemento.titulo}`}
                          fill
                          className="object-cover"
                          unoptimized={true}
                          onError={() => handleThumbnailError(index)}
                        />
                      </div>
                    )}

                    {/* Video Element */}
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el
                      }}
                      className="absolute inset-0 w-full h-full object-cover"
                      loop
                      muted={mutedStates[index]}
                      playsInline
                      preload="metadata"
                      onError={() => handleVideoError(index)}
                      onTimeUpdate={() => updateProgress(index)}
                      onPlay={() => setPlayingVideo(index)}
                      onPause={() => {
                        if (playingVideo === index) {
                          setPlayingVideo(null)
                          // Mostrar thumbnail nuevamente cuando se pausa
                          setShowThumbnail((prev) => {
                            const newShow = [...prev]
                            newShow[index] = true
                            return newShow
                          })
                        }
                      }}
                      onEnded={() => {
                        setPlayingVideo(null)
                        setProgress((prev) => {
                          const newProgress = [...prev]
                          newProgress[index] = 0
                          return newProgress
                        })
                        // Mostrar thumbnail nuevamente cuando termina
                        setShowThumbnail((prev) => {
                          const newShow = [...prev]
                          newShow[index] = true
                          return newShow
                        })
                      }}
                    >
                      <source src={elemento.video} type="video/mp4" />
                    </video>

                    {/* Play/Pause Overlay */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 z-30 ${
                        playingVideo === index ? "opacity-0 pointer-events-none" : "opacity-100"
                      } ${showThumbnail[index] ? "bg-transparent" : "bg-black bg-opacity-30"}`}
                    >
                      <button
                        onClick={() => togglePlay(index)}
                        className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-300 transform hover:scale-110 shadow-lg"
                        aria-label={playingVideo === index ? "Pausar video" : "Reproducir video"}
                      >
                        {playingVideo === index ? (
                          <Pause className="w-8 h-8 text-[#E50914]" />
                        ) : (
                          <Play className="w-8 h-8 text-[#E50914] ml-1" />
                        )}
                      </button>
                    </div>

                    {/* Badge de visualizaciones sobre el thumbnail */}
                    {playingVideo !== index && (
                      <div className="absolute top-4 left-4 bg-[#E50914] text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg z-20">
                        {elemento.vistas} views
                      </div>
                    )}

                    {/* Progress Bar */}
                    <div
                      className="absolute bottom-0 left-0 w-full h-4 bg-black bg-opacity-50 cursor-pointer touch-manipulation z-40"
                      onClick={(e) => handleProgressBarClick(index, e)}
                      onTouchEnd={(e) => {
                        e.preventDefault()
                        handleProgressBarClick(index, e)
                      }}
                    >
                      <div
                        className="h-full bg-[#E50914] transition-all duration-150 relative"
                        style={{ width: `${progress[index]}%` }}
                      >
                        <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-md border-2 border-[#E50914]"></div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="absolute bottom-4 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-40">
                      <button
                        className="p-2 bg-black bg-opacity-70 rounded-full hover:bg-opacity-90 transition-all duration-300"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleMute(index)
                        }}
                        aria-label={mutedStates[index] ? "Activar sonido" : "Silenciar"}
                      >
                        {mutedStates[index] ? (
                          <VolumeX className="w-5 h-5 text-white" />
                        ) : (
                          <Volume2 className="w-5 h-5 text-white" />
                        )}
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 flex justify-between items-center bg-[#E50914]">
                <p className="text-2xl font-bold text-[#F5F5F5]">{elemento.vistas}</p>
                <p className="text-sm text-[#F5F5F5]">visualizaciones</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
