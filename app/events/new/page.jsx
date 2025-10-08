"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { toast } from "@/hooks/use-toast"
import { apiFetch } from "@/lib/api"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"

function combineDateAndTime(dateObj, timeStr) {
  if (!dateObj || !timeStr) return null
  const [h, m] = timeStr.split(":").map((v) => Number.parseInt(v, 10))
  const d = new Date(dateObj)
  d.setHours(h || 0, m || 0, 0, 0)
  return d.toISOString()
}

function DateTimeField({ label, date, setDate, time, setTime }) {
  const buttonText = useMemo(() => {
    if (!date) return "Pick a date"
    try {
      return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    } catch {
      return "Pick a date"
    }
  }, [date])

  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <div className="grid grid-cols-1 md:grid-cols-[1fr,auto] gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className={cn("justify-start font-normal", !date && "text-muted-foreground")}>
              <CalendarIcon className="mr-2 size-4" />
              {buttonText}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="p-0">
            <Calendar mode="single" selected={date || undefined} onSelect={(d) => setDate(d ?? null)} initialFocus />
          </PopoverContent>
        </Popover>
        <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} aria-label={`${label} time`} />
      </div>
    </div>
  )
}

export default function CreateEventPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [location, setLocation] = useState("")
  const [startDate, setStartDate] = useState(null)
  const [startTime, setStartTime] = useState("")
  const [endDate, setEndDate] = useState(null)
  const [endTime, setEndTime] = useState("")
  const [maxCapacity, setMaxCapacity] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    const start_time = combineDateAndTime(startDate, startTime)
    const end_time = combineDateAndTime(endDate, endTime)

    if (!name || !location || !start_time || !end_time || !maxCapacity) {
      toast({
        title: "Missing fields",
        description: "Please complete all fields before submitting.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      await apiFetch("/events", {
        method: "POST",
        body: JSON.stringify({
          name,
          location,
          start_time,
          end_time,
          max_capacity: Number(maxCapacity),
        }),
      })
      toast({
        title: "Event created",
        description: "Your event has been created successfully.",
      })
      router.push("/")
    } catch (err) {
      toast({
        title: "Could not create event",
        description: err?.message || "Please try again.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-semibold text-balance mb-6">Create a New Event</h1>

      <Card className="p-6">
        <form onSubmit={onSubmit} className="grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="name">Event Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Product Launch"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Main Hall"
            />
          </div>

          <DateTimeField
            label="Start Time"
            date={startDate}
            setDate={setStartDate}
            time={startTime}
            setTime={setStartTime}
          />

          <DateTimeField label="End Time" date={endDate} setDate={setEndDate} time={endTime} setTime={setEndTime} />

          <div className="grid gap-2">
            <Label htmlFor="max_capacity">Max Capacity</Label>
            <Input
              id="max_capacity"
              type="number"
              min={1}
              value={maxCapacity}
              onChange={(e) => setMaxCapacity(e.target.value)}
              placeholder="e.g., 150"
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Creating..." : "Create Event"}
            </Button>
          </div>
        </form>
      </Card>
    </main>
  )
}
