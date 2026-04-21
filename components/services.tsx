"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, Smartphone, Zap, Palette, Search, Shield } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Desarrollo Web",
    description:
      "Aplicaciones web modernas y escalables con React, Next.js y TypeScript. Código limpio y mantenible.",
  },
  {
    icon: Smartphone,
    title: "Diseño Responsive",
    description:
      "Interfaces que se adaptan perfectamente a cualquier dispositivo, desde móviles hasta pantallas de escritorio.",
  },
  {
    icon: Zap,
    title: "Optimización de Rendimiento",
    description:
      "Mejora de tiempos de carga y Core Web Vitals para una experiencia de usuario óptima y mejor SEO.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Diseño de interfaces intuitivas y atractivas centradas en el usuario con sistemas de diseño escalables.",
  },
  {
    icon: Search,
    title: "SEO Técnico",
    description:
      "Optimización técnica para motores de búsqueda, metadatos estructurados y rendimiento web.",
  },
  {
    icon: Shield,
    title: "Accesibilidad Web",
    description:
      "Desarrollo inclusivo siguiendo las pautas WCAG para que tu sitio sea accesible para todos.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">
            Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Soluciones que impulsan tu negocio
          </h2>
          <p className="text-muted-foreground text-lg">
            Ofrezco una gama completa de servicios de desarrollo frontend para 
            llevar tu proyecto al siguiente nivel.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group bg-card border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
