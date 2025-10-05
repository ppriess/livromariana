"use client"

import Link from "next/link"
import { useState } from "react"

export function BeachHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="border-b" style={{ backgroundColor: "#b58764", borderBottomColor: "#9a7356" }}>
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src="/images/logo.png"
            alt="Mariana - personagem do livro"
            className="w-10 h-10 rounded-full object-cover"
          />
          <h1 className="text-2xl font-bold text-stone-100">{"Mariana"}</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-stone-100 hover:text-orange-100 transition-colors font-medium">
            Home
          </Link>
          <Link href="/o-livro" className="text-stone-100 hover:text-orange-100 transition-colors font-medium">
            O Livro
          </Link>
          <Link
            href="/tecnicas-relaxamento"
            className="text-stone-100 hover:text-orange-100 transition-colors font-medium"
          >
            Técnicas de Relaxamento
          </Link>
          <Link href="/quem-somos" className="text-stone-100 hover:text-orange-100 transition-colors font-medium">
            Quem Somos
          </Link>
          <Link href="/contato" className="text-stone-100 hover:text-orange-100 transition-colors font-medium">
            Contato
          </Link>
        </nav>

        <button
          className="md:hidden flex flex-col space-y-1 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <span
            className={`w-6 h-0.5 bg-stone-100 transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-stone-100 transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`w-6 h-0.5 bg-stone-100 transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t" style={{ backgroundColor: "#b58764", borderTopColor: "#9a7356" }}>
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <Link
              href="/"
              className="text-stone-100 hover:text-orange-100 transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/o-livro"
              className="text-stone-100 hover:text-orange-100 transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              O Livro
            </Link>
            <Link
              href="/tecnicas-relaxamento"
              className="text-stone-100 hover:text-orange-100 transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Técnicas de Relaxamento
            </Link>
            <Link
              href="/quem-somos"
              className="text-stone-100 hover:text-orange-100 transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Quem Somos
            </Link>
            <Link
              href="/contato"
              className="text-stone-100 hover:text-orange-100 transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contato
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
