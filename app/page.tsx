import { CustomerSurvey } from "@/components/customer-survey"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto max-w-2xl px-6 py-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Customer Survey</p>
          <h1 className="mt-2 font-serif text-3xl text-foreground text-balance sm:text-4xl">
            We&apos;d love your feedback
          </h1>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            It takes about two minutes. As a thank you, we&apos;ll send you a gift card.
          </p>
        </div>
      </header>
      <CustomerSurvey />
    </main>
  )
}
