import { BeachHeader } from "@/components/beach-header"
import { BeachFooter } from "@/components/beach-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-muted">
      <BeachHeader />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-sand-800 mb-6 text-balance">Contato</h1>
          <p className="text-xl text-sand-600 max-w-3xl mx-auto text-pretty">
            Entre em contato conosco. Adoraríamos ouvir sua experiência com o livro Mariana!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulário */}
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Send className="h-6 w-6 text-ocean-blue" />
                Envie sua Mensagem
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome" className="text-sand-700">
                      Nome
                    </Label>
                    <Input
                      id="nome"
                      placeholder="Seu nome completo"
                      className="border-sand-300 focus:border-ocean-blue"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sand-700">
                      E-mail
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      className="border-sand-300 focus:border-ocean-blue"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assunto" className="text-sand-700">
                    Assunto
                  </Label>
                  <Input
                    id="assunto"
                    placeholder="Sobre o que você gostaria de falar?"
                    className="border-sand-300 focus:border-ocean-blue"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem" className="text-sand-700">
                    Mensagem
                  </Label>
                  <Textarea
                    id="mensagem"
                    placeholder="Conte-nos sua experiência com o livro, dúvidas ou sugestões..."
                    rows={6}
                    className="border-sand-300 focus:border-ocean-blue resize-none"
                  />
                </div>

                <Button className="w-full bg-ocean-blue hover:bg-ocean-blue-dark text-white">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Informações de Contato */}
          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-sand-800">
                  <Mail className="h-5 w-5 text-ocean-blue" />
                  E-mail
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sand-700">contato@livromariana.art.br</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-sand-800">
                  <Phone className="h-5 w-5 text-ocean-blue" />
                  Telefone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sand-700">Em breve</p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-sand-800">
                  <MapPin className="h-5 w-5 text-ocean-blue" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sand-700">Timbó, Santa Catarina - Brasil</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-ocean-blue/10 to-sand-200/50 border-ocean-blue/20 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-sand-800 mb-2">Compartilhe sua experiência!</h3>
                <p className="text-sand-700 text-sm">
                  Adoraríamos saber como foi a experiência de ler Mariana com sua família. Suas histórias nos inspiram a
                  continuar criando!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <BeachFooter />
    </div>
  )
}
