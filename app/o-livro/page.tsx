import { BeachHeader } from "@/components/beach-header"
import { BeachFooter } from "@/components/beach-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Headphones, Mic } from "lucide-react"

export default function OLivroPage() {
  return (
    <div className="min-h-screen bg-muted">
      <BeachHeader />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-sand-800 mb-6 text-balance">O Livro Mariana</h1>
          <p className="text-xl text-sand-600 max-w-3xl mx-auto text-pretty">
            Uma história para ninar, lembrar e amar. Descubra como nasceu esta obra especial e como aproveitá-la ao
            máximo.
          </p>
        </div>

        {/* Curiosidades Section */}
        <section className="mb-16">
          <div className="relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-ocean-blue/5 via-transparent to-sand-100/30 rounded-3xl"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-ocean-blue/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-sand-200/40 rounded-full blur-2xl"></div>

            <Card className="relative bg-white/90 backdrop-blur-sm border-0 shadow-2xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-ocean-blue/10 to-sand-100/20 pb-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-ocean-blue/20 rounded-full mb-4">
                    <Heart className="h-8 w-8 text-ocean-blue" />
                  </div>
                  <CardTitle className="text-3xl md:text-4xl font-bold text-sand-800 mb-3 text-balance">
                    Como "Nasceu" a Mariana...
                  </CardTitle>
                  <div className="w-24 h-1 bg-gradient-to-r from-ocean-blue to-sand-300 mx-auto rounded-full"></div>
                </div>
              </CardHeader>

              <CardContent className="p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  {/* Image Column */}
                  <div className="order-2 lg:order-1">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-ocean-blue/20 to-sand-200/30 rounded-2xl blur-xl transform rotate-3"></div>
                      <img
                        src="/images/picole.jpg"
                        alt="Ilustração de uma criança sonhando com um picolé rosa em uma nuvem de pensamento"
                        className="relative rounded-2xl shadow-xl w-1/2 h-auto mx-auto transform -rotate-1 hover:rotate-0 transition-transform duration-300"
                      />
                      <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-ocean-blue/30 rounded-full blur-sm"></div>
                      <div className="absolute -top-2 -left-2 w-6 h-6 bg-sand-300/50 rounded-full blur-sm"></div>
                    </div>
                  </div>

                  {/* Text Column */}
                  <div className="order-1 lg:order-2 space-y-6">
                    <div className="bg-gradient-to-r from-ocean-blue/5 to-transparent p-6 rounded-xl border-l-4 border-ocean-blue/30">
                      <p className="text-sand-700 leading-relaxed text-lg font-medium italic">
                        "Mãe de dois, sei bem como as noites podem ser desafiadoras. Aqui em casa aquela ideia de ler
                        uma história e a criança dormir calmamente demorou um bom tempo a acontecer."
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-3 h-3 bg-ocean-blue/60 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sand-700 leading-relaxed">
                          Na minha primeira gestação, se tivesse uma menina, se chamaria Mariana, em homenagem a música
                          Ana e o mar da banda O Teatro Mágico. Para nossa alegria nasceu o Ramon.
                        </p>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-3 h-3 bg-sand-400/60 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sand-700 leading-relaxed">
                          Dois anos depois, na segunda gestação, já não estávamos em sintonia com o nome, e então Ísis
                          chegou para completar a família.
                        </p>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-3 h-3 bg-ocean-blue/60 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sand-700 leading-relaxed">
                          Foi durante as noites, ao contar histórias para Ramon e Ísis, antes de dormirem, que "Nasceu"
                          a Mariana. E nessa história comecei a incluir elementos do yoga para relaxar as crianças.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom section with final message */}
                <div className="mt-12 pt-8 border-t border-sand-200/50">
                  <div className="bg-gradient-to-br from-sand-50/80 to-ocean-blue/5 rounded-2xl p-8 text-center">
                    <p className="text-sand-700 leading-relaxed text-lg mb-4">
                      Eu realmente espero que a sua história seja diferente da minha. Mas, caso não seja, sinta-se
                      abraçada por esta narrativa, criada para ajudar a{" "}
                      <strong className="text-ocean-blue">ninar, lembrar e amar</strong>.
                    </p>
                    <div className="inline-block bg-white/80 rounded-full px-6 py-3 shadow-sm">
                      <p className="text-sand-800 font-semibold">✨ E sim: numa noite, a dificuldade vai passar! ✨</p>
                    </div>
                    <div className="mt-8 pt-6 border-t border-sand-200/30">
                      <p className="text-sand-700 leading-relaxed font-medium mb-3">
                        Espero que ela possa trazer calma e alegria nos momentos de ninar dentro do seu lar.
                      </p>
                      <p className="text-sand-600 italic text-lg">— Samanta Farias da Silva Zoboli</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Dicas Section */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-white/90 to-sand-50/80 backdrop-blur-sm border-sand-200 shadow-xl">
            <CardHeader className="text-center pb-6">
              <CardTitle className="flex items-center justify-center gap-3 text-3xl text-sand-800 mb-2">
                <BookOpen className="h-8 w-8 text-ocean-blue" />
                Dicas para Contação da História
              </CardTitle>
              <CardDescription className="text-lg text-sand-600 max-w-2xl mx-auto">
                Transforme este momento em uma experiência mágica e relaxante
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="bg-ocean-blue/10 rounded-lg p-6 border-l-4 border-ocean-blue">
                <p className="text-sand-700 leading-relaxed text-lg font-medium">
                  Antes de contar essa história, olhe para a criança de maneira amorosa e cheia de admiração. Traga a
                  sua presença para este momento especial.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="flex items-start gap-4 p-4 bg-white/60 rounded-lg border border-sand-200/50">
                  <div className="w-8 h-8 bg-ocean-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-ocean-blue font-bold text-sm">1</span>
                  </div>
                  <p className="text-sand-700 font-medium leading-relaxed">
                    <strong className="text-sand-800">Comece animado:</strong> Conte de forma animada, mas sem agitação
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white/60 rounded-lg border border-sand-200/50">
                  <div className="w-8 h-8 bg-ocean-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-ocean-blue font-bold text-sm">2</span>
                  </div>
                  <p className="text-sand-700 font-medium leading-relaxed">
                    <strong className="text-sand-800">Suavize gradualmente:</strong> Conforme a narrativa acontece,
                    suavize o tom e diminua o volume da voz
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white/60 rounded-lg border border-sand-200/50">
                  <div className="w-8 h-8 bg-ocean-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-ocean-blue font-bold text-sm">3</span>
                  </div>
                  <p className="text-sand-700 font-medium leading-relaxed">
                    <strong className="text-sand-800">Respire nas pausas:</strong> Faça pausas para respirar
                    profundamente ao trocar as páginas
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white/60 rounded-lg border border-sand-200/50">
                  <div className="w-8 h-8 bg-ocean-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-ocean-blue font-bold text-sm">4</span>
                  </div>
                  <p className="text-sand-700 font-medium leading-relaxed">
                    <strong className="text-sand-800">Use o "Shiiiiii":</strong> Quando Mariana pegar as ondas,
                    reproduza o som de ninar - pode repetir quantas vezes quiser
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white/60 rounded-lg border border-sand-200/50">
                  <div className="w-8 h-8 bg-ocean-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-ocean-blue font-bold text-sm">5</span>
                  </div>
                  <p className="text-sand-700 font-medium leading-relaxed">
                    <strong className="text-sand-800">Admire as ilustrações:</strong> A atenção aos detalhes ajuda a
                    manter a presença no momento
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white/60 rounded-lg border border-sand-200/50">
                  <div className="w-8 h-8 bg-ocean-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-ocean-blue font-bold text-sm">6</span>
                  </div>
                  <p className="text-sand-700 font-medium leading-relaxed">
                    <strong className="text-sand-800">Finalize com oração:</strong> Ao final, podem unir as mãos e fazer
                    uma oração juntos
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-ocean-blue/10 to-sand-100/50 rounded-lg p-6 border border-ocean-blue/20">
                <p className="text-sand-700 leading-relaxed text-lg font-medium text-center">
                  💙 <strong className="text-sand-800">Momento especial:</strong> Quando sua criança dormir ou se
                  acalmar, admire-a por alguns instantes. Este momento pode acontecer durante, após ou um tempo depois
                  da história - mas não perca esta oportunidade única.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Recursos Adicionais */}
        <section>
          <h2 className="text-3xl font-bold text-sand-800 mb-8 text-center">Recursos Adicionais</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-sand-800">
                  <Headphones className="h-5 w-5 text-ocean-blue" />
                  Áudio Descrição
                </CardTitle>
                <CardDescription className="text-sand-600">
                  Versão acessível da história para pessoas com deficiência visual
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-ocean-blue hover:bg-ocean-blue-dark text-white">Em breve</Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-sand-800">
                  <Mic className="h-5 w-5 text-ocean-blue" />
                  Contação da História
                </CardTitle>
                <CardDescription className="text-sand-600">
                  Áudio completo da história narrada pela autora
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-ocean-blue hover:bg-ocean-blue-dark text-white">Em breve</Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <BeachFooter />
    </div>
  )
}
