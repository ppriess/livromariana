export function BeachContent() {
  return (
    <section className="py-20 px-4 bg-primary-foreground">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-6">A História</h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Mariana adora o mar, mas precisa vencer alguns medos para se divertir com seu presente de Natal. Com
            técnicas suaves de respiração e visualização integradas à narrativa, a história traz leveza e calmaria na
            hora de dormir.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Ouça um Trecho</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Escute este momento especial da história, quando Mariana está com medo na água:
            </p>

            <div className="backdrop-blur-sm border border-sand-200 rounded-lg p-4 mb-6 bg-primary">
              <audio controls className="w-full">
                <source src="/audio/trecho-home.mp3" type="audio/mpeg" />
                Seu navegador não suporta o elemento de áudio.
              </audio>
            </div>

            <div className="bg-ocean-blue/10 border-ocean-blue rounded-lg p-6 border-l-0 bg-background">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-ocean-blue rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sand-800 font-medium leading-relaxed">
                  <strong>Inclui técnicas de respiração e visualização para acalmar as crianças</strong>
                </p>
              </div>
            </div>
          </div>

          <div>
            <img
              src="/images/design-mode/mariana-e-o-salva-vidas.jpg.jpeg"
              alt="Ilustração da Mariana na praia com o salva-vidas, mostrando a interação entre os personagens da história"
              className="w-full rounded-lg object-cover shadow-none"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
