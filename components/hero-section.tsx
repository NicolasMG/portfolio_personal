export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-medium text-foreground text-balance">Nicolas Greiner</h1>
          <p className="text-xl sm:text-2xl text-muted-foreground font-light">
            AI Researcher & Cognitive Systems Developer
          </p>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Exploring the intersection of artificial intelligence, human cognition, and computational systems. Building
            intelligent systems that bridge the gap between machine learning and cognitive science.
          </p>
        </div>
      </div>
    </section>
  )
}
