export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} Nicolas Greiner. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
