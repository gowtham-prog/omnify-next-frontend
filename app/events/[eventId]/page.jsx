"use client"

import { useMemo, useState } from "react"
import { useParams } from "next/navigation"
import useSWR from "swr"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/hooks/use-toast"
import { apiFetch } from "@/lib/api"

const fetcher = (path) => apiFetch(path)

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

export default function EventDetailPage() {
  const { eventId } = useParams()
  const {
    data: event,
    error: eventError,
    isLoading: eventLoading,
  } = useSWR(eventId ? `/events/${eventId}` : null, fetcher)
  const {
    data: attendees,
    error: attendeesError,
    isLoading: attendeesLoading,
    mutate: mutateAttendees,
  } = useSWR(eventId ? `/events/${eventId}/attendees` : null, fetcher)

  const [regName, setRegName] = useState("")
  const [regEmail, setRegEmail] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const capacityText = useMemo(() => {
    if (!event) return ""
    const total = event?.max_capacity ?? 0
    const current = Array.isArray(attendees) ? attendees.length : 0
    return `${current} / ${total} registered`
  }, [event, attendees])

  async function onRegister(e) {
    e.preventDefault()
    if (!regName || !regEmail) {
      toast({
        title: "Missing fields",
        description: "Please provide both name and email.",
        variant: "destructive",
      })
      return
    }
    setSubmitting(true)
    try {
      await apiFetch(`/events/${eventId}/register`, {
        method: "POST",
        body: JSON.stringify({ name: regName, email: regEmail }),
      })
      toast({ title: "Registration successful!", description: "You are registered for this event." })
      setRegName("")
      setRegEmail("")
      await mutateAttendees()
    } catch (err) {
      toast({
        title: "Registration failed",
        description: err?.message || "Please try again.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {eventLoading && <p className="text-muted-foreground">Loading event...</p>}
      {eventError && <div className="text-destructive">Failed to load event.</div>}

      {event && (
        <Card className="p-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl md:text-3xl font-semibold text-balance">{event?.name}</h1>
            <p className="text-muted-foreground">{event?.location}</p>
            <div className="text-sm grid gap-1 md:grid-cols-2">
              <div>
                <span className="text-muted-foreground">Starts: </span>
                <span>{formatDateTime(event?.start_time)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Ends: </span>
                <span>{formatDateTime(event?.end_time)}</span>
              </div>
              <div className="md:col-span-2">
                <span className="text-muted-foreground">Capacity: </span>
                <span>{capacityText}</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-medium mb-4">Register</h2>
          <form onSubmit={onRegister} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="reg_name">Name</Label>
              <Input
                id="reg_name"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reg_email">Email</Label>
              <Input
                id="reg_email"
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={submitting}>
                {submitting ? "Registering..." : "Register"}
              </Button>
            </div>
          </form>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-medium mb-4">Registered Attendees</h2>
          {attendeesLoading && <p className="text-muted-foreground">Loading attendees...</p>}
          {attendeesError && <div className="text-destructive">Failed to load attendees.</div>}
          {!attendeesLoading && !attendeesError && (
            <>
              {Array.isArray(attendees) && attendees.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendees.map((a) => (
                      <TableRow key={`${a.email}-${a.name}`}>
                        <TableCell>{a.name}</TableCell>
                        <TableCell>{a.email}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-muted-foreground">No attendees yet.</p>
              )}
            </>
          )}
        </Card>
      </div>
    </main>
  )
}
