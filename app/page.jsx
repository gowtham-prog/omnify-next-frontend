"use client"

import useSWR from "swr"
import Link from "next/link"
import EventCard from "@/components/event-card"
import { Button } from "@/components/ui/button"
import { apiFetch } from "@/lib/api"

const fetcher = (path) => apiFetch(path)

export default function HomePage() {
  const { data, error, isLoading, mutate } = useSWR("/events", fetcher)

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold text-balance">Upcoming Events</h1>
        <Button asChild>
          <Link href="/events/new">Create New Event</Link>
        </Button>
      </header>

      <section className="mt-6">
        {isLoading && <p className="text-muted-foreground ">Loading events...</p>}
        {error && <div className="text-destructive !text-gray-500">Failed to load events.</div>}
        {!isLoading && !error && Array.isArray(data) && data.length === 0 && (
          <p className="text-muted-foreground !text-gray-500">No events yet. Be the first to create one.</p>
        )}

        {!isLoading && !error && Array.isArray(data) && data.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
