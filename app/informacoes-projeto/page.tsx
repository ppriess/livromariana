import { BeachHeader } from "@/components/beach-header"
import { BeachFooter } from "@/components/beach-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Building, Users, FileText } from "lucide-react"

export default function InformacoesProjeto() {
  return (
    <div className="min-h-screen bg-muted">
      <BeachHeader />

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-sand-800 mb-6 text-balance">Informações do Projeto</h1>
          <p className="text-xl text-sand-600 max-w-3xl mx-auto text-pretty">
            Conheça os apoiadores e a equipe que tornaram este projeto possível através da Lei Rouanet.
          </p>
        </div>

        {/* Lei Rouanet */}
        <section className="mb-12">
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <Award className="h-6 w-6 text-ocean-blue" />
                Lei Rouanet
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sand-700 leading-relaxed text-lg">
                Projeto viabilizado através da Lei Rouanet de apoio à produção cultural, promovendo o acesso à
                literatura infantil e técnicas de bem-estar familiar.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Apoiadores */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-sand-800 mb-8 text-center">Apoiadores</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-3 text-xl text-sand-800">
                  <Building className="h-5 w-5 text-ocean-blue" />
                  Patrocínio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center">
                  <img src="/images/design-mode/mueller-logo.png" alt="Mueller Logo" className="h-28" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-3 text-xl text-sand-800">
                  <Users className="h-5 w-5 text-ocean-blue" />
                  Apoio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center">
                  <img src="/images/design-mode/guianna-logo.png" alt="GuiAnna Logo" className="h-28" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Produção */}
        <section className="mb-12">
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl text-sand-800">
                <FileText className="h-6 w-6 text-ocean-blue" />
                Produção
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sand-800 mb-2">Realização</h4>
                  <p className="text-sand-700">Sam Farias Editora, Ascari Assessoria, Ministério da Cultura</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h4 className="font-semibold text-sand-800 mb-2">Equipe Criativa</h4>
                    <ul className="text-sand-700 space-y-1">
                      <li>
                        <strong>Texto:</strong> Sam Farias
                      </li>
                      <li>
                        <strong>Ilustrações:</strong> Camile Brick
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sand-800 mb-2">Equipe Técnica</h4>
                    <ul className="text-sand-700 space-y-1">
                      <li>
                        <strong>Revisão:</strong> Luana Ewald
                      </li>
                      <li>
                        <strong>Editoração Eletrônica e Website:</strong> Paulo Priess
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Dados Técnicos */}
        <section>
          <Card className="bg-white/80 backdrop-blur-sm border-sand-200 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-sand-800">Dados Técnicos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-sand-800 mb-2">Publicação</h4>
                  <ul className="text-sand-700 space-y-1">
                    <li>
                      <strong>ISBN:</strong> 978-65-988109-0-0
                    </li>
                    <li>
                      <strong>Editora:</strong> Sam Farias
                    </li>
                    <li>
                      <strong>Ano:</strong> 2025
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sand-800 mb-2">Classificação</h4>
                  <ul className="text-sand-700 space-y-1">
                    <li>
                      <strong>CDD:</strong> 028.5
                    </li>
                    <li>
                      <strong>Categoria:</strong> Literatura infantojuvenil
                    </li>
                    <li>
                      <strong>Temas:</strong> Coragem, Respiração
                    </li>
                  </ul>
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
