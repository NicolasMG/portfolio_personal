import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Sparkles } from "lucide-react"

const technicalBooks = [
  "Artificial Intelligence: A Modern Approach - Russell & Norvig",
  "Deep Learning - Goodfellow, Bengio & Courville",
  "The Master Algorithm - Pedro Domingos",
  "Gödel, Escher, Bach - Douglas Hofstadter",
  "Thinking, Fast and Slow - Daniel Kahneman",
  "The Society of Mind - Marvin Minsky",
]

const fictionSeries = [
  "Dune - Frank Herbert",
  "The Lord of the Rings - J.R.R. Tolkien",
  "The Chronicles of Narnia - C.S. Lewis",
  "Dungeons & Dragons Campaign Settings",
  "Foundation Series - Isaac Asimov",
  "The Expanse - James S.A. Corey",
]

export function ReadingSection() {
  return (
    <section id="reading" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-medium text-foreground mb-12">Reading & Influences</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-accent" />
                Technical & AI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {technicalBooks.map((book, index) => (
                  <li key={index} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>{book}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                Fiction & Fantasy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {fictionSeries.map((series, index) => (
                  <li key={index} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>{series}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
