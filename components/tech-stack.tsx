"use client"

const technologies = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "TypeScript", icon: "TS" },
  { name: "Tailwind", icon: "🎨" },
  { name: "Node.js", icon: "🟢" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Git", icon: "📦" },
  { name: "Figma", icon: "🎯" },
]

export function TechStack() {
  return (
    <section className="py-16 border-y border-border bg-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <p className="text-center text-muted-foreground text-sm uppercase tracking-wider mb-8">
          Tecnologías que utilizo
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <span className="text-2xl">{tech.icon}</span>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
