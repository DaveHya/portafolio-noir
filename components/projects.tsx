"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Github, ArrowRight } from "lucide-react"

const categories = ["Todos", "Web App", "E-commerce", "Landing Page", "Dashboard"]

const projects = [
  {
    id: 1,
    title: "FinTrack Pro",
    description:
      "Dashboard de finanzas personales con gráficos interactivos, seguimiento de gastos y metas de ahorro.",
    image: "/projects/fintrack.jpg",
    category: "Dashboard",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Recharts", "Supabase"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 2,
    title: "ShopNova",
    description:
      "Plataforma de e-commerce moderna con carrito de compras, pasarela de pagos y gestión de inventario.",
    image: "/projects/shopnova.jpg",
    category: "E-commerce",
    technologies: ["React", "Node.js", "Stripe", "MongoDB", "Redux"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 3,
    title: "TaskFlow",
    description:
      "Aplicación de gestión de proyectos con tableros Kanban, colaboración en tiempo real y automatizaciones.",
    image: "/projects/taskflow.jpg",
    category: "Web App",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Socket.io", "Tailwind"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: 4,
    title: "EcoLife",
    description:
      "Landing page para startup de productos ecológicos con animaciones fluidas y diseño minimalista.",
    image: "/projects/ecolife.jpg",
    category: "Landing Page",
    technologies: ["Next.js", "Framer Motion", "Tailwind", "Sanity CMS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: 5,
    title: "HealthSync",
    description:
      "Panel de administración para clínicas médicas con gestión de citas, pacientes y reportes.",
    image: "/projects/healthsync.jpg",
    category: "Dashboard",
    technologies: ["React", "TypeScript", "Material-UI", "Chart.js", "Firebase"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: 6,
    title: "CryptoWallet",
    description:
      "Aplicación web para seguimiento de criptomonedas con precios en tiempo real y alertas personalizadas.",
    image: "/projects/cryptowallet.jpg",
    category: "Web App",
    technologies: ["Next.js", "TypeScript", "TanStack Query", "WebSocket", "Tailwind"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filteredProjects =
    activeCategory === "Todos"
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="proyectos" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">
            Portafolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Proyectos Destacados
          </h2>
          <p className="text-muted-foreground text-lg">
            Una selección de mis trabajos más recientes y relevantes en 
            desarrollo frontend.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden bg-secondary">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-background text-foreground hover:bg-secondary transition-colors"
                    aria-label="Ver proyecto en vivo"
                  >
                    <ExternalLink size={20} />
                  </Link>
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-background text-foreground hover:bg-secondary transition-colors"
                    aria-label="Ver código en GitHub"
                  >
                    <Github size={20} />
                  </Link>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <Badge className="absolute top-4 left-4 bg-foreground text-background">
                    Destacado
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                <Badge variant="outline" className="mb-3 text-xs">
                  {project.category}
                </Badge>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              Ver más proyectos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
