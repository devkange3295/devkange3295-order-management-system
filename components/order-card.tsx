"use client"

import type { Order } from "@/lib/orders"
import { MapPin, AlertTriangle, StickyNote, Pencil, ShoppingCart, MessageCircle, Trash2, Plus, CheckCircle2 } from "lucide-react"

const actions = [
  { key: "note", label: "Note", Icon: StickyNote },
  { key: "edit", label: "Edit", Icon: Pencil },
  { key: "pos", label: "POS", Icon: ShoppingCart },
  { key: "wa", label: "WA", Icon: MessageCircle, accent: "wa" as const },
  { key: "del", label: "Del", Icon: Trash2, accent: "danger" as const },
  { key: "add", label: "Add", Icon: Plus, accent: "primary" as const },
]

export function OrderCard({ order }: { order: Order }) {
  const delivered = order.status === "delivered"

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border bg-card/60 backdrop-blur-md transition-transform active:scale-[0.99] ${
        delivered ? "border-primary/40" : "border-white/10"
      }`}
    >
      {/* status accent bar */}
      <div
        className={`absolute inset-y-0 left-0 w-1.5 ${delivered ? "bg-primary" : "bg-warning"}`}
        aria-hidden="true"
      />

      <div className="p-4 pl-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-pretty text-lg font-bold leading-tight text-foreground">{order.name}</h3>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                <MapPin className="size-3" aria-hidden="true" />
                {order.area}
              </span>
            </div>

            {/* Conditional alert badges */}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {delivered && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Delivered
                </span>
              )}
              {order.priceMismatch && (
                <span className="inline-flex items-center gap-1 rounded-full bg-danger/15 px-2.5 py-1 text-xs font-bold text-danger">
                  <AlertTriangle className="size-3.5" aria-hidden="true" />
                  Price Mismatch
                </span>
              )}
            </div>
          </div>

          <span className="shrink-0 rounded-lg bg-white/5 px-2 py-1 text-xs font-semibold capitalize text-muted-foreground">
            {order.slot}
          </span>
        </div>

        {/* Items list */}
        <ul className="mt-3 flex flex-wrap gap-2">
          {order.items.map((item) => (
            <li
              key={item.name}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-sm font-semibold ${
                item.wishlist
                  ? "border-accent/40 bg-accent/15 text-accent"
                  : "border-white/10 bg-white/5 text-foreground"
              }`}
            >
              {item.name} <span className="font-normal text-muted-foreground">{item.qty}</span>
              {item.wishlist && <span className="ml-0.5 text-[10px] font-bold uppercase tracking-wide">wish</span>}
            </li>
          ))}
        </ul>

        {/* Note */}
        {order.note && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-warning/25 bg-warning/10 px-3 py-2 text-sm text-warning-foreground">
            <StickyNote className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
            <p className="leading-relaxed text-foreground/90">{order.note}</p>
          </div>
        )}

        {/* Action row */}
        <div className="mt-4 grid grid-cols-6 gap-2 border-t border-dashed border-white/10 pt-3">
          {actions.map(({ key, label, Icon, accent }) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              className={`flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl border text-[10px] font-bold transition-colors active:scale-95 ${
                accent === "primary"
                  ? "border-primary/40 bg-primary/15 text-primary hover:bg-primary/25"
                  : accent === "danger"
                    ? "border-danger/40 bg-danger/15 text-danger hover:bg-danger/25"
                    : accent === "wa"
                      ? "border-primary/30 bg-white/5 text-primary hover:bg-primary/15"
                      : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10"
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}
