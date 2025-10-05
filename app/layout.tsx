import type React from "react"
import type { Metadata } from "next"
import { Raleway } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Mariana - Uma história para ninar, lembrar e amar",
  description:
    "Livro infantil de Samanta Farias com ilustrações de Camile Brick. Uma história sobre coragem, superação de medos e a magia do mar.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${raleway.variable} antialiased`}>
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Carregando...</div>}>
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
