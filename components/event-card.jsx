"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function formatDateTime(dt) {
  if (!dt) return "-"
  const d = typeof dt === "string" ? new Date(dt) : dt
  try {
    const fmt = new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    })
    return fmt.format(d) + " IST"
  } catch {
    return String(dt)
  }
}

export default function EventCard({ event }) {
  return (
    <Card className="p-4 flex flex-col gap-3">
      <div>
        <h3 className="text-lg font-medium text-balance">{event?.name}</h3>
        <p className="text-muted-foreground">{event?.location}</p>
      </div>

      <div className="text-sm grid grid-cols-1 gap-1">
        <div>
          <span className="text-muted-foreground">Starts: </span>
          <span>{formatDateTime(event?.start_time)}</span>
        </div>
        <div>
          <span className="text-muted-foreground">Ends: </span>
          <span>{formatDateTime(event?.end_time)}</span>
        </div>
      </div>

      <div className="mt-2">
        <Button asChild>
          <Link href={`/events/${event?.id}`}>View Details</Link>
        </Button>
      </div>
    </Card>
  )
}
