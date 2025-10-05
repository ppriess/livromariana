import { BeachHeader } from "@/components/beach-header"
import { BeachFooter } from "@/components/beach-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PenBoxIcon, Palette, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function QuemSomosPage() {
  return (
    <div className="min-h-screen bg-muted">
      <BeachHeader />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-sand-800 mb-6 text-balance">Quem Somos</h1>
          <p className="text-xl text-sand-600 max-w-3xl mx-auto text-pretty">
            Conheça as pessoas por trás desta história especial que nasceu do amor pela literatura infantil.
          </p>
        </div>

        {/* Autora */}
        <section className="mb-16">
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <PenBoxIcon className="h-6 w-6 text-ocean-blue" />
                Samanta Farias - Autora
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Author Photo */}
                <div className="flex flex-col items-center space-y-6">
                  <div className="relative">
                    {/* Decorative background elements */}
                    <div className="absolute inset-0 bg-gradient-to-br from-ocean-blue/20 to-sand-200/30 rounded-full blur-2xl transform scale-110"></div>
                    <div className="absolute -inset-4 bg-gradient-to-r from-ocean-blue/10 to-sand-300/20 rounded-full blur-xl"></div>

                    {/* Main photo container */}
                    <div className="relative">
                      <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
                        <img
                          src="/images/samanta.png"
                          alt="Samanta Farias - Autora do livro Mariana"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Decorative dots */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-ocean-blue rounded-full opacity-80"></div>
                      <div className="absolute -bottom-3 -left-3 w-4 h-4 bg-sand-400 rounded-full opacity-70"></div>
                      <div className="absolute top-1/2 -right-6 w-3 h-3 bg-ocean-blue/60 rounded-full"></div>
                    </div>
                  </div>

                  <Card className="bg-ocean-blue/10 border-ocean-blue/20 shadow-md w-80 md:max-w-md md:w-full">
                    <CardContent className="p-6 text-center">
                      <h4 className="font-semibold text-sand-800 mb-4">Contato da Autora</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-center gap-2">
                          <Mail className="h-4 w-4 text-ocean-blue" />
                          <a
                            href="mailto:samanta.escritora@gmail.com"
                            className="text-sand-700 hover:text-ocean-blue transition-colors text-sm"
                          >
                            samanta.escritora@gmail.com
                          </a>
                        </div>
                        <Button asChild size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                          <a
                            href="https://wa.link/i5kmlv"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                            </svg>
                            WhatsApp
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Author Bio and Details */}
                <div className="space-y-6">
                  {/* Main Bio */}
                  <div className="prose prose-sand max-w-none">
                    <p className="text-sand-700 leading-relaxed">
                      Samanta Farias da Silva Zoboli, nascida em Criciúma, SC. Apaixonada pela dança, se graduou em
                      Educação Física para seguir nesta área, deixando de lado sua segunda opção, o Jornalismo. Em 2015,
                      começou a se aprofundar na prática de yoga, transformando sua vida pessoal e profissional. Com o
                      nascimento do Ramon e da Ísis, a literatura infantil tornou-se presente no dia a dia, aumentando
                      sua vontade de voltar a escrever e lançar um livro. E nas histórias de ninar para seus filhos,
                      nasceu sua primeira obra: Mariana.
                    </p>
                  </div>

                  {/* Detailed Info */}
                  <Card className="bg-amber-50/80 border-sand-200 shadow-md">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-sand-800 mb-4">Mais detalhes sobre a autora...</h4>
                      <div className="prose prose-sand max-w-none text-sm">
                        <p className="text-sand-700 leading-relaxed mb-3">
                          Nasci em Criciúma, no extremo sul de SC. Aprendi cedo a ler e a escrever, e já fazia pequenos
                          poemas, para seus pais, familiares e amigos. Tendo como inspiração minha mãe, autora do livro
                          Meus Delírios.
                        </p>
                        <p className="text-sand-700 leading-relaxed mb-3">
                          Apaixonada pela dança, me graduei em Ed.Física, para seguir nesta área, deixando a segunda
                          opção, Jornalismo. Minhas ideias se transformaram em movimentos. Mas os poemas, homenagens e
                          textos, seguiram espalhados por meus cadernos e anotações.
                        </p>
                        <p className="text-sand-700 leading-relaxed mb-3">
                          Em 2015 comecei a me aprofundar na prática de yoga, transformando minha vida pessoal e
                          profissional. No ano de 2019 conheci meu marido, e fiquei encantada ao saber que lia Alan Dias
                          Castro. E já nos primeiros encontros lhe escrevi um poema.
                        </p>
                        <p className="text-sand-700 leading-relaxed mb-3">
                          O nascimento do Ramon e da Ísis, foi a melhor coisa da minha vida. Ressignificando tudo ao meu
                          redor. Os romances nas prateleiras foram trocados pela literatura infantil, os poemas viraram
                          canções para as crianças. Os textos sumiram, pois não sobrou tempo para escrevê-los. As
                          histórias para ninar são criadas na hora e as que fazem mais sucesso com as crianças ficam
                          sendo repetidas por um bom tempo. Assim aconteceu com Mariana.
                        </p>
                        <p className="text-sand-700 leading-relaxed">
                          E inspirada dessa vez no meu pai, um grande sonhador estou me aventurando como escritora,
                          desejando que este livro seja o primeiro de muitos. Cuidando para "Que meu querer não seja
                          maior que o encanto daquilo que já é." (Samanta Farias)
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Ilustradora */}
        <section className="mb-16">
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Palette className="h-6 w-6 text-ocean-blue" />
                Camile Brick - Ilustradora
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Illustrator Photo */}
                <div className="flex justify-center">
                  <div className="relative">
                    {/* Decorative background elements */}
                    <div className="absolute inset-0 bg-gradient-to-br from-ocean-blue/20 to-sand-200/30 rounded-full blur-2xl transform scale-110"></div>
                    <div className="absolute -inset-4 bg-gradient-to-r from-ocean-blue/10 to-sand-300/20 rounded-full blur-xl"></div>

                    {/* Main photo container */}
                    <div className="relative">
                      <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
                        <img
                          src="/images/camile-foto.jpg"
                          alt="Camile Brick - Ilustradora do livro Mariana"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Decorative dots */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-ocean-blue rounded-full opacity-80"></div>
                      <div className="absolute -bottom-3 -left-3 w-4 h-4 bg-sand-400 rounded-full opacity-70"></div>
                      <div className="absolute top-1/2 -right-6 w-3 h-3 bg-ocean-blue/60 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Illustrator Bio */}
                <div className="space-y-6">
                  <div className="prose prose-sand max-w-none">
                    <p className="text-sand-700 leading-relaxed">
                      Natural de Blumenau - SC, Camile Brick começou a estudar desenho na adolescência, com o incentivo
                      da família, e formou-se em Artes Visuais pela FURB em 2007. Transitou por diferentes linguagens
                      artísticas, mas foi no desenho que encontrou sua expressão mais autêntica.
                    </p>
                    <p className="text-sand-700 leading-relaxed mt-4">
                      Atua como professora de Artes Visuais, além de desenvolver projetos autorais na área artística. É
                      mãe do Cássio e esposa do Anderson, com quem compartilha o amor pela literatura infantil. Todas as
                      noites, juntos, embarcam em histórias cheias de ideias e ilustrações, cultivando a imaginação e o
                      afeto em família.
                    </p>
                  </div>

                  <div className="flex justify-center lg:justify-start">
                    <Card className="bg-ocean-blue/10 border-ocean-blue/20 shadow-md w-80 md:max-w-md md:w-full">
                      <CardContent className="p-6 text-center">
                        <h4 className="font-semibold text-sand-800 mb-4">Contato da Ilustradora</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-center gap-2">
                            <Mail className="h-4 w-4 text-ocean-blue" />
                            <a
                              href="mailto:camile.brick@gmail.com"
                              className="text-sand-700 hover:text-ocean-blue transition-colors text-sm"
                            >
                              camile.brick@gmail.com
                            </a>
                          </div>
                          <Button asChild size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                            <a
                              href="https://wa.link/camile"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                              </svg>
                              WhatsApp
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <BeachFooter />
    </div>
  )
}
