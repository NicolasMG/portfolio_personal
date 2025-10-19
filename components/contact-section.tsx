import { Mail, Github, Linkedin } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-medium text-foreground mb-8">Contact</h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
          Interested in collaboration or want to discuss AI and cognitive systems? Feel free to reach out.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <a
            href="mailto:nicolas.greiner@example.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="text-sm">nicolas.greiner@example.com</span>
          </a>
          <a
            href="https://github.com/nicolasgreiner"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
          >
            <Github className="w-5 h-5" />
            <span className="text-sm">GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/nicolasgreiner"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
          >
            <Linkedin className="w-5 h-5" />
            <span className="text-sm">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}
