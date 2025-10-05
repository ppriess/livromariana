import { BeachHeader } from "@/components/beach-header"
import { BeachFooter } from "@/components/beach-footer"

export const metadata = {
  title: "Política de Privacidade - Livro Mariana",
  description: "Política de privacidade do site do Livro Mariana",
}

export default function PoliticaPrivacidade() {
  return (
    <div className="min-h-screen bg-muted">
      <BeachHeader />

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8 text-center">Política de Privacidade</h1>

          <div className="bg-card rounded-lg shadow-lg p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Informações Gerais</h2>
              <p className="text-muted-foreground leading-relaxed">
                Esta Política de Privacidade descreve como o site do Livro Mariana coleta, usa e protege as informações
                pessoais dos visitantes e usuários.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Coleta de Informações</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Coletamos informações quando você:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Preenche formulários de contato</li>
                <li>Se inscreve em nossa newsletter</li>
                <li>Navega pelo site (dados de navegação)</li>
                <li>Interage com nosso conteúdo</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Uso das Informações</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Utilizamos suas informações para:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Responder às suas mensagens e solicitações</li>
                <li>Enviar informações sobre o livro e projetos relacionados</li>
                <li>Melhorar nosso site e conteúdo</li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Proteção de Dados</h2>
              <p className="text-muted-foreground leading-relaxed">
                Implementamos medidas de segurança adequadas para proteger suas informações pessoais contra acesso não
                autorizado, alteração, divulgação ou destruição.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Compartilhamento de Informações</h2>
              <p className="text-muted-foreground leading-relaxed">
                Não vendemos, trocamos ou transferimos suas informações pessoais para terceiros, exceto quando
                necessário para cumprir a lei ou proteger nossos direitos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Utilizamos cookies para melhorar sua experiência de navegação. Você pode desabilitar os cookies nas
                configurações do seu navegador, mas isso pode afetar algumas funcionalidades do site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Seus Direitos</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Você tem o direito de:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Acessar suas informações pessoais</li>
                <li>Corrigir dados incorretos</li>
                <li>Solicitar a exclusão de seus dados</li>
                <li>Retirar seu consentimento a qualquer momento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Contato</h2>
              <p className="text-muted-foreground leading-relaxed">
                Para questões sobre esta Política de Privacidade ou para exercer seus direitos, entre em contato conosco
                através da página de contato ou pelo e-mail:
                <a href="mailto:contato@livromariana.art.br" className="text-primary hover:underline ml-1">
                  contato@livromariana.art.br
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Alterações</h2>
              <p className="text-muted-foreground leading-relaxed">
                Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos que você revise esta
                página regularmente para se manter informado sobre nossas práticas de privacidade.
              </p>
            </section>

            <div className="bg-muted p-4 rounded-lg mt-8">
              <p className="text-sm text-muted-foreground text-center">
                <strong>Última atualização:</strong> Janeiro de 2025
              </p>
            </div>
          </div>
        </div>
      </main>

      <BeachFooter />
    </div>
  )
}
