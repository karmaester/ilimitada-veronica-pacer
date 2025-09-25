import './globals.css'

export const metadata = {
  title: 'ILIMITADA - Desbloquea Tu Poder Interior | Veronica Pacer',
  description: 'Descubre los 7 hábitos de abundancia para manifestar tu grandeza. Un libro transformacional de crecimiento espiritual por Veronica Pacer.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {children}
      </body>
    </html>
  )
}