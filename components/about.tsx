"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Download, Award, Briefcase, GraduationCap } from "lucide-react"
import Link from "next/link"

const stats = [
  { value: "5+", label: "Años de experiencia" },
  { value: "50+", label: "Proyectos completados" },
  { value: "30+", label: "Clientes satisfechos" },
  { value: "99%", label: "Tasa de satisfacción" },
]

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Node.js", level: 80 },
  { name: "UI/UX Design", level: 85 },
  { name: "Testing (Jest/Cypress)", level: 75 },
]

const experience = [
  {
    icon: Briefcase,
    title: "Senior Frontend Developer",
    company: "TechCorp Solutions",
    period: "2022 - Presente",
  },
  {
    icon: Briefcase,
    title: "Frontend Developer",
    company: "Digital Agency",
    period: "2020 - 2022",
  },
  {
    icon: GraduationCap,
    title: "Ingeniería en Sistemas",
    company: "Universidad Nacional",
    period: "2016 - 2020",
  },
]

export function About() {
  return (
    <section id="sobre-mi" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image & Stats */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Background Decoration */}
              <div className="absolute -inset-4 bg-muted rounded-3xl" />
              
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden bg-secondary">
                <Image
                  src="/profile.jpg"
                  alt="Alex Rivera - Frontend Developer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">5+</p>
                    <p className="text-sm text-muted-foreground">Años de experiencia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-secondary/50">
                  <p className="text-2xl lg:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              Sobre Mí
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
              Creando experiencias digitales memorables
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Soy un desarrollador frontend apasionado por crear interfaces de usuario 
              excepcionales. Con más de 5 años de experiencia, me especializo en 
              transformar diseños en código limpio y eficiente.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Mi enfoque combina las últimas tecnologías con las mejores prácticas de 
              desarrollo para entregar productos que no solo se ven increíbles, sino 
              que también ofrecen un rendimiento óptimo y una excelente experiencia de usuario.
            </p>

            {/* Skills */}
            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-semibold">Habilidades Técnicas</h3>
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-muted-foreground">{skill.name}</span>
                    <span className="text-sm text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-foreground rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Experience Timeline */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Experiencia</h3>
              <div className="space-y-4">
                {experience.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.company} • {item.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Button size="lg" asChild>
              <Link href="/cv.pdf" target="_blank">
                <Download className="mr-2 h-4 w-4" />
                Descargar CV
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
