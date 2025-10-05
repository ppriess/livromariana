import { BeachHeader } from "@/components/beach-header"
import { BeachFooter } from "@/components/beach-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wind, Eye, Scan, Heart, Play } from "lucide-react"

export default function TecnicasRelaxamentoPage() {
  return (
    <div className="min-h-screen bg-muted">
      <BeachHeader />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-sand-800 mb-6 text-balance">Técnicas de Relaxamento</h1>
          <p className="text-xl text-sand-600 max-w-3xl mx-auto text-pretty">
            Técnicas que podem ajudar a manter a presença e calma durante os momentos de contação de histórias.
          </p>
        </div>

        {/* Técnicas Grid */}
        <div className="grid gap-8 mb-16">
          {/* Respiração */}
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Wind className="h-6 w-6 text-ocean-blue" />
                Técnicas de Respiração
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sand-700 leading-relaxed">
                O simples fato de respirar de maneira consciente irá te ajudar nesse processo. Dentro do yoga existem
                diversos tipos de Pranayamas.
              </p>
              <div className="bg-sand-50 p-4 rounded-lg">
                <h4 className="font-semibold text-sand-800 mb-2">Bhramārī (Respiração da Abelha)</h4>
                <p className="text-sand-700 mb-3">
                  É um dos exercícios mais eficientes de retração dos sentidos ajudando acalmar a mente.
                </p>
                <Button className="bg-ocean-blue hover:bg-ocean-blue-dark text-white">
                  <Play className="h-4 w-4 mr-2" />
                  Assistir Vídeo
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Visualização */}
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Eye className="h-6 w-6 text-ocean-blue" />
                Visualização
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sand-700 leading-relaxed">
                Imagine ou relembre uma cena ou um lugar que te transmite paz e segurança.
              </p>
              <div className="bg-sand-50 p-4 rounded-lg">
                <h4 className="font-semibold text-sand-800 mb-2">Iluminando o Coração</h4>
                <p className="text-sand-700 mb-3">Áudio de visualização especialmente criado para crianças.</p>
                <Button className="bg-ocean-blue hover:bg-ocean-blue-dark text-white">
                  <Play className="h-4 w-4 mr-2" />
                  Ouvir Áudio
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Escaneamento Corporal */}
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Scan className="h-6 w-6 text-ocean-blue" />
                Escaneamento Corporal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sand-700 leading-relaxed">
                Técnica de relaxamento progressivo que ajuda a conectar com o corpo de forma lúdica.
              </p>
              <div className="bg-sand-50 p-4 rounded-lg">
                <h4 className="font-semibold text-sand-800 mb-2">Era uma vez uma gelatina</h4>
                <p className="text-sand-700 mb-3">Áudio de escaneamento corporal criado especialmente para crianças.</p>
                <Button className="bg-ocean-blue hover:bg-ocean-blue-dark text-white">
                  <Play className="h-4 w-4 mr-2" />
                  Ouvir Áudio
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Meditação */}
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Heart className="h-6 w-6 text-ocean-blue" />
                Meditação
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sand-700 leading-relaxed">
                Práticas meditativas que cultivam sentimentos positivos e conexão familiar.
              </p>
              <div className="bg-sand-50 p-4 rounded-lg">
                <h4 className="font-semibold text-sand-800 mb-2">Meditação da Gratidão</h4>
                <p className="text-sand-700 mb-3">Áudio guiado para cultivar a gratidão em família.</p>
                <div className="backdrop-blur-sm border border-sand-200 rounded-lg p-4 mb-4 bg-primary">
                  <audio controls className="w-full">
                    <source src="https://livromariana.art.br/assets/audio/meditacao-gratidao.mp3" type="audio/mpeg" />
                    Seu navegador não suporta o elemento de áudio.
                  </audio>
                </div>
                <Button className="bg-ocean-blue hover:bg-ocean-blue-dark text-white">
                  <Play className="h-4 w-4 mr-2" />
                  Ouvir Áudio
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Fechamento */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-ocean-blue/10 to-sand-200/50 border-ocean-blue/20 shadow-lg max-w-2xl mx-auto bg-primary-foreground">
            <CardContent className="p-8">
              <p className="text-xl font-medium text-sand-800 text-balance">
                &quot;E lembre-se: Cada família é única. Viva e ame a SUA história!&quot;
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <BeachFooter />
    </div>
  )
}
