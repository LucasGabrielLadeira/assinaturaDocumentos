'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useParams } from 'next/navigation'
import { assinarDocumento } from '@/services/documentos'

export default function AssinaturaPage() {

    const params = useParams()
    const id = params.id as string

    const videoRef = useRef<HTMLVideoElement | null>(null)
    const canvasRef = useRef<HTMLCanvasElement | null>(null)

    const [stream, setStream] = useState<MediaStream | null>(null)
    const [photo, setPhoto] = useState<string | null>(null)

    // 🔥 Abrir câmera
    useEffect(() => {
        async function initCamera() {
            try {
                const mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: 'user', // câmera frontal
                    },
                    audio: false,
                })

                setStream(mediaStream)

                if (videoRef.current) {
                    videoRef.current.srcObject = mediaStream
                }
            } catch (error) {
                console.error('Erro ao acessar câmera:', error)
            }
        }

        initCamera()

        return () => {
            stream?.getTracks().forEach(track => track.stop())
        }
    }, [])

    // 📸 Capturar foto
    const capturePhoto = () => {
        const video = videoRef.current
        const canvas = canvasRef.current

        if (!video || !canvas) return

        const context = canvas.getContext('2d')
        if (!context) return

        canvas.width = video.videoWidth
        canvas.height = video.videoHeight

        context.drawImage(video, 0, 0)

        const imageData = canvas.toDataURL('image/png')
        setPhoto(imageData)
    }

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 space-y-4">

            {/* Texto */}
            <div className="text-center space-y-2">
                <h1 className="text-xl font-semibold">
                    Confirmação de identidade
                </h1>
                <p className="text-sm text-muted-foreground">
                    Tire uma selfie para confirmar sua assinatura
                </p>
            </div>

            {/* Preview da câmera */}
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden border shadow-sm bg-black">
                {!photo ? (
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <img
                        src={photo}
                        alt="Selfie"
                        className="w-full h-full object-cover"
                    />
                )}
            </div>

            {/* Botões */}
            <div className="w-full max-w-sm flex flex-col gap-2">
                {!photo ? (
                    <Button
                        onClick={capturePhoto}
                        className="w-full"
                    >
                        Tirar selfie
                    </Button>
                ) : (
                    <>
                        <Button
                            onClick={() => setPhoto(null)}
                            variant="outline"
                            className="w-full"
                        >
                            Tirar novamente
                        </Button>

                        <Button
                            onClick={() => assinarDocumento(id, photo)}
                            className="w-full"
                        >
                            Confirmar assinatura
                        </Button>
                    </>
                )}
            </div>

            {/* Canvas escondido */}
            <canvas ref={canvasRef} className="hidden" />
        </div>
    )
}