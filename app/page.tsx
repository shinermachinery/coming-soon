export default function ComingSoonPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center space-y-6">
        <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium">
          Coming Soon
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold text-foreground tracking-tight text-balance">
          Something exciting is on the way
        </h1>

        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          {"We're working hard to bring you something amazing. Stay tuned."}
        </p>
      </div>
    </main>
  )
}
