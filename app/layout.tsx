import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mi Nuevo Launcher',
  description: 'Mi Servidor - Minecraft Bedrock Launcher',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}