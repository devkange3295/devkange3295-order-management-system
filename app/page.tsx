"use client"

import { useMemo, useState } from "react"
import { Package, Bell, MoreVertical, Search, CalendarDays, Sunrise, Moon, Plus } from "lucide-react"
import { ORDERS } from "@/lib/orders"
import { OrderCard } from "@/components/order-card"

type Day = "today" | "tomorrow" | "custom"
type Slot = "morning" | "evening"

export default function OrdersPage() {
  const [day, setDay] = useState<Day>("today")
  const [slot, setSlot] = useState<Slot>("morning")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ORDERS.filter((o) => {
      const matchesDay = day === "custom" ? true : o.day === day
      const matchesSlot = o.slot === slot
      const matchesQuery =
        q === "" ||
        o.name.toLowerCase().includes(q) ||
        o.area.toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q))
      return matchesDay && matchesSlot && matchesQuery
    })
  }, [day, slot, query])

  const pendingCount = filtered.filter((o) => o.status === "pending").length

  return (
    <main className="mx-auto min-h-dvh max-w-xl px-4 pb-32">
      {/* Header */}
      <header className="flex items-center justify-between py-4">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
          <Package className="size-7 text-primary" aria-hidden="true" />
          Orders
        </h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex size-10 items-center justify-center rounded-xl border border-white/10 bg-card/60 backdrop-blur-md transition-colors hover:bg-white/10 active:scale-95"
          >
            <Bell className="size-5 text-muted-foreground" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-danger-foreground">
              3
            </span>
          </button>
          <button
            type="button"
            aria-label="More options"
            className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-card/60 backdrop-blur-md transition-colors hover:bg-white/10 active:scale-95"
          >
            <MoreVertical className="size-5 text-muted-foreground" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Sticky slot control + search */}
      <div className="sticky top-0 z-30 -mx-4 space-y-3 bg-background/80 px-4 pb-3 pt-2 backdrop-blur-xl">
        {/* Row 1: Day */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <DayPill active={day === "today"} onClick={() => setDay("today")}>
            Today
          </DayPill>
          <DayPill active={day === "tomorrow"} onClick={() => setDay("tomorrow")}>
            Tomorrow
          </DayPill>
          <DayPill active={day === "custom"} onClick={() => setDay("custom")}>
            <CalendarDays className="size-4" aria-hidden="true" />
            Custom
          </DayPill>
        </div>

        {/* Row 2: Slot */}
        <div className="grid grid-cols-2 gap-2">
          <SlotPill active={slot === "morning"} onClick={() => setSlot("morning")}>
            <Sunrise className="size-4" aria-hidden="true" />
            Morning
          </SlotPill>
          <SlotPill active={slot === "evening"} onClick={() => setSlot("evening")}>
            <Moon className="size-4" aria-hidden="true" />
            Evening
          </SlotPill>
        </div>

        {/* Search */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Name, Area, or Items..."
            aria-label="Search orders"
            className="h-12 w-full rounded-xl border border-white/10 bg-card/60 pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground backdrop-blur-md outline-none transition-colors focus:border-primary/60"
          />
        </div>
      </div>

      {/* Count */}
      <p className="mb-3 mt-1 text-sm text-muted-foreground">
        <span className="font-bold text-foreground">{filtered.length}</span> order{filtered.length === 1 ? "" : "s"}
        {pendingCount > 0 && (
          <>
            {" · "}
            <span className="font-semibold text-warning">{pendingCount} pending</span>
          </>
        )}
      </p>

      {/* Orders */}
      <div className="flex flex-col gap-4">
        {filtered.length > 0 ? (
          filtered.map((order) => <OrderCard key={order.id} order={order} />)
        ) : (
          <div className="rounded-2xl border border-white/10 bg-card/60 p-10 text-center backdrop-blur-md">
            <Package className="mx-auto mb-3 size-10 text-muted-foreground" aria-hidden="true" />
            <p className="font-semibold text-foreground">No orders found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try a different slot or search term.</p>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        type="button"
        aria-label="Create new order"
        className="fab-glow fixed bottom-6 right-6 z-40 flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform active:scale-90"
      >
        <Plus className="size-8" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </main>
  )
}

function DayPill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors active:scale-95 ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-white/10 bg-card/60 text-muted-foreground backdrop-blur-md hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  )
}

function SlotPill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-colors active:scale-95 ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-white/10 bg-card/60 text-muted-foreground backdrop-blur-md hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  )
}
