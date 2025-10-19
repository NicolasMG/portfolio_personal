import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Neural Architecture Search",
    description:
      "Automated machine learning system for discovering optimal neural network architectures using evolutionary algorithms and reinforcement learning.",
    techStack: ["Python", "PyTorch", "Ray", "NumPy"],
    link: "#",
  },
  {
    title: "Cognitive Model Simulator",
    description:
      "Interactive platform for simulating human cognitive processes including memory, attention, and decision-making using computational models.",
    techStack: ["TypeScript", "React", "D3.js", "TensorFlow.js"],
    link: "#",
  },
  {
    title: "Multi-Agent Reasoning System",
    description:
      "Distributed AI system enabling multiple agents to collaborate, communicate, and solve complex problems through emergent behavior.",
    techStack: ["Python", "FastAPI", "Redis", "Docker"],
    link: "#",
  },
  {
    title: "Knowledge Graph Builder",
    description:
      "Tool for extracting, structuring, and visualizing knowledge from unstructured text using NLP and graph databases.",
    techStack: ["Python", "Neo4j", "spaCy", "Next.js"],
    link: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-medium text-foreground mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:border-accent transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-balance">{project.title}</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                </CardTitle>
                <CardDescription className="leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
