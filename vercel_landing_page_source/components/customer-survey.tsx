"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const RATING_QUESTIONS = [
  { id: "overall", label: "Overall, how satisfied were you with your experience?" },
  { id: "quality", label: "How would you rate the quality of our products?" },
  { id: "service", label: "How helpful and friendly was our team?" },
  { id: "value", label: "How would you rate the value for the price you paid?" },
]

const SCALE = [1, 2, 3, 4, 5]

export function CustomerSurvey() {
  const [started, setStarted] = useState(false)
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const [recommend, setRecommend] = useState<string>("")
  const [comments, setComments] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const allRated = RATING_QUESTIONS.every((q) => ratings[q.id])
  const canSubmit = allRated && recommend !== "" && email.trim() !== ""

  function setRating(id: string, value: number) {
    setRatings((prev) => ({ ...prev, [id]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    window.location.href = "https://trksy.org/aff_c?offer_id=250&aff_id=43336"
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">
          <h2 className="font-serif text-3xl text-card-foreground text-balance">Thank you for your feedback!</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Your responses have been recorded. Keep an eye on your inbox at{" "}
            <span className="font-medium text-card-foreground">{email}</span> for your gift card.
          </p>
          <div className="mt-8">
            <GiftCard />
          </div>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-12">
        <section className="rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-10">
          <div className="flex justify-center mb-6">
            <GiftCard className="w-full max-w-[280px]" />
          </div>
          <span className="inline-block rounded-full bg-primary px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
            Exclusive Reward
          </span>
          <h2 className="mt-4 font-serif text-3xl text-card-foreground text-balance">
            Complete the survey, get a gift card
          </h2>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-md mx-auto">
            Share your honest feedback in about two minutes and receive your gift card as a thank you.
          </p>
          <div className="mt-8">
            <Button onClick={() => setStarted(true)} className="h-12 px-8 rounded-xl text-base font-semibold">
              Take Survey
            </Button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl px-6 py-12">
      <div className="space-y-10">
        {/* Reward banner */}
        <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:text-left">
            <GiftCard className="w-full max-w-[240px] shrink-0" />
            <div className="text-center sm:text-left">
              <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                Reward
              </span>
              <h2 className="mt-3 font-serif text-2xl text-card-foreground text-balance">
                Complete the survey, get a gift card
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Share your honest feedback and we&apos;ll email a gift card to the address you provide below as a thank
                you for your time.
              </p>
            </div>
          </div>
        </section>

        {/* Rating questions */}
        <section className="space-y-8">
          {RATING_QUESTIONS.map((q) => (
            <fieldset key={q.id}>
              <legend className="text-base font-medium text-foreground text-pretty">{q.label}</legend>
              <div className="mt-3 flex items-center justify-between gap-2" role="radiogroup" aria-label={q.label}>
                {SCALE.map((value) => {
                  const active = ratings[q.id] === value
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRating(q.id, value)}
                      className={`flex h-12 flex-1 items-center justify-center rounded-xl border text-sm font-semibold transition-colors ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {value}
                    </button>
                  )
                })}
              </div>
              <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
                <span>Poor</span>
                <span>Excellent</span>
              </div>
            </fieldset>
          ))}
        </section>

        {/* Recommend */}
        <fieldset>
          <legend className="text-base font-medium text-foreground text-pretty">
            Would you recommend us to a friend?
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {["Yes", "Maybe", "No"].map((option) => {
              const active = recommend === option
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRecommend(option)}
                  className={`h-12 rounded-xl border text-sm font-semibold transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </fieldset>

        {/* Comments */}
        <div>
          <label htmlFor="comments" className="text-base font-medium text-foreground">
            Anything else you&apos;d like to share?
          </label>
          <textarea
            id="comments"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={4}
            placeholder="Your thoughts help us improve..."
            className="mt-3 w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        {/* Contact */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-base font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="mt-3 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-base font-medium text-foreground">
              Email <span className="text-destructive">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="mt-3 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
        </div>

        <Button type="submit" disabled={!canSubmit} className="h-12 w-full rounded-xl text-base">
          Submit &amp; claim gift card
        </Button>
        {!canSubmit && (
          <p className="text-center text-xs text-muted-foreground">
            Please answer all rating questions and enter your email to submit.
          </p>
        )}
      </div>
    </form>
  )
}

function GiftCard({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <img
        src="/images/gift-card.jpeg"
        alt="Gift card with a red ribbon and bow"
        className="w-full rounded-xl border border-border"
      />
    </figure>
  )
}
