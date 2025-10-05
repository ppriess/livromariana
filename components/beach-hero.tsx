import { Button } from "@/components/ui/button"

export function BeachHero() {
  return (
    <section
      className="py-20 px-4 relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/fundo-mar.jpg')" }}
    >
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]"></div>

      <div className="container mx-auto text-center relative z-10">
        <div className="mb-8">
          <img
            src="/images/livrio-hoje-mockup-fechado.jpg"
            alt="Capa do livro Mariana - Uma história para ninar, lembrar e amar"
            className="w-full max-w-6xl mx-auto rounded-lg shadow-lg object-cover"
            style={{ height: "500px" }}
          />
        </div>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-secondary-foreground mb-6 text-balance">
            Mariana: Uma história para ninar, lembrar e amar
          </h1>
          <p className="text-xl text-secondary-foreground/80 mb-8 text-pretty leading-relaxed">
            Acompanhe Mariana em sua aventura na praia, onde ela aprende a superar seus medos e descobrir a coragem que
            existe dentro dela. Uma história cheia de carinho, técnicas de relaxamento e a magia do mar.
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-4">
            Conheça a História
          </Button>
        </div>
      </div>
    </section>
  )
}
