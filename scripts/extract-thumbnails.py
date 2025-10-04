import subprocess
import os

# Configuración de los videos y sus URLs
videos = [
    {
        "url": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/no%20ando%20con%20amigos%20pobres-3ooBDwSaNBxz1zdg5CL6SsndEJZXUL.mp4",
        "output": "public/thumbnails/video-1-thumb.jpg",
        "nombre": "Video 1 - 353K views"
    },
    {
        "url": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/video%20de%20los%20carrosmp4-cXVinxsuzaqqVEYaN40Vj2ov2ng7MZ.mp4",
        "output": "public/thumbnails/video-2-thumb.jpg",
        "nombre": "Video 2 - 237K views"
    },
    {
        "url": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/campaign-video-fQCtx4OS9o84pxPtjmfy0yP1bSbV2U.mp4",
        "output": "public/thumbnails/video-3-thumb.jpg",
        "nombre": "Video 3 - 230K views"
    },
    {
        "url": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Entrevista%20real%201%20(1)-bi8sFC2ckUnuif9T0DoSsaO8LkmR8Y.mp4",
        "output": "public/thumbnails/video-4-thumb.jpg",
        "nombre": "Video 4 - 100K views"
    }
]

def extract_thumbnail(video_url, output_path):
    """
    Extrae un frame del video en el segundo 1 como thumbnail
    usando ffmpeg
    """
    try:
        # Crear directorio si no existe
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        
        # Comando ffmpeg para extraer el frame
        # -ss 1: buscar al segundo 1 del video
        # -i: input (URL del video)
        # -vframes 1: extraer solo 1 frame
        # -q:v 2: calidad alta (escala de 2-31, menor = mejor)
        command = [
            'ffmpeg',
            '-ss', '1',  # Buscar al segundo 1
            '-i', video_url,
            '-vframes', '1',  # Extraer solo 1 frame
            '-q:v', '2',  # Calidad alta
            '-y',  # Sobrescribir si existe
            output_path
        ]
        
        print(f"Extrayendo thumbnail de: {video_url}")
        print(f"Guardando en: {output_path}")
        
        result = subprocess.run(command, capture_output=True, text=True)
        
        if result.returncode == 0:
            print(f"✓ Thumbnail extraído exitosamente: {output_path}")
            return True
        else:
            print(f"✗ Error al extraer thumbnail: {result.stderr}")
            return False
            
    except Exception as e:
        print(f"✗ Error: {str(e)}")
        return False

# Procesar todos los videos
print("=" * 60)
print("Extrayendo thumbnails de los videos...")
print("=" * 60)

successful = 0
failed = 0

for video in videos:
    print(f"\n{video['nombre']}")
    if extract_thumbnail(video['url'], video['output']):
        successful += 1
    else:
        failed += 1

print("\n" + "=" * 60)
print(f"Resumen: {successful} exitosos, {failed} fallidos")
print("=" * 60)

# Información adicional
if successful > 0:
    print("\n✓ Los thumbnails se han guardado en la carpeta 'public/thumbnails/'")
    print("✓ Ahora puedes actualizar el componente Portafolio.tsx para usar estos thumbnails")
