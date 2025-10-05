import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function BeachActivities() {
  const authors = [
    {
      name: "Samanta Farias",
      role: "Autora",
      description:
        "Nascida em Criciúma, SC. Com o nascimento do Ramon e da Ísis, a literatura infantil tornou-se presente no dia a dia, aumentando sua vontade de escrever e lançar um livro.",
      image: "/images/samanta.jpeg",
    },
    {
      name: "Camile Brick",
      role: "Ilustradora",
      description:
        "Natural de Blumenau - SC, começou a estudar desenho na adolescência e formou-se em Artes Visuais pela FURB em 2007.",
      image: "/images/camile-foto.jpg",
    },
  ]

  return (
    <section className="py-20 px-4 bg-amber-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Conheça as Autoras</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Descubra as mentes criativas por trás do livro Mariana, duas profissionais dedicadas a criar histórias que
            tocam o coração.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {authors.map((author, index) => (
            <Card key={index} className="bg-white border-border shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="p-0">
                <img
                  src={author.image || "/placeholder.svg"}
                  alt={`${author.name} - ${author.role}`}
                  className="w-full aspect-square object-cover rounded-t-lg"
                />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-semibold text-card-foreground mb-2">{author.name}</CardTitle>
                <p className="text-ocean-blue font-medium mb-3">{author.role}</p>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {author.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/quem-somos">
            <Button size="lg" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3">
              Conheça Mais Sobre as Autoras
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
