"use client"

import { ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { useEffect, useRef, useState } from "react"
import { AvanaWordmark } from "@/components/avana-wordmark"

const APP_URL = "https://app.avana.cc"

/** The app's two networks; `?network=` opens the app straight into one. */
export const APP_NETWORK_LINKS = [
  { id: "sandbox", label: "Practice Mode", href: `${APP_URL}/?network=sandbox` },
  { id: "ethereum-sepolia", label: "Ethereum Sepolia", href: `${APP_URL}/?network=ethereum-sepolia` },
] as const

export function AppNetworkIcon({ id }: { id: (typeof APP_NETWORK_LINKS)[number]["id"] }): React.JSX.Element {
  if (id === "sandbox") {
    return (
      <span className="inline-flex size-6 shrink-0 items-center justify-center text-[#0F1518]">
        <AvanaWordmark wingsOnly still className="h-5 w-auto" />
      </span>
    )
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/Asset-Icons/eth.webp" alt="" width={24} height={24} className="size-6 shrink-0 rounded-full" />
}

export default function HeaderUseAvanaMenu(): React.JSX.Element {
  const t = useTranslations("common")
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimeout = useRef<number | null>(null)

  const clearClose = () => {
    if (closeTimeout.current !== null) window.clearTimeout(closeTimeout.current)
    closeTimeout.current = null
  }
  const scheduleClose = () => {
    clearClose()
    closeTimeout.current = window.setTimeout(() => setIsOpen(false), 110)
  }

  useEffect(() => () => clearClose(), [])

  useEffect(() => {
    if (!isOpen) return
    const outside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [isOpen])

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        clearClose()
        setIsOpen(true)
      }}
      onMouseLeave={scheduleClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsOpen(false)
          triggerRef.current?.focus()
          return
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
        event.preventDefault()
        const items = [...(rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])]
        if (!isOpen) {
          setIsOpen(true)
          window.requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus())
          return
        }
        const index = items.indexOf(document.activeElement as HTMLElement)
        const next = (index + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length
        items[next]?.focus()
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#0F1518] px-3.5 py-2 text-xs font-semibold leading-none text-white transition-colors [font-variation-settings:'wght'_600] hover:bg-[#0F1518]/85"
      >
        {t("cta.useAvana")}
      </button>

      {isOpen ? (
        <div className="absolute end-0 top-full z-50 pt-2">
          <div
            role="menu"
            className="w-60 rounded-xl border border-border bg-background p-1.5 shadow-[0_10px_30px_rgba(15,21,24,0.08)]"
          >
            {APP_NETWORK_LINKS.map((network) => (
              <a
                key={network.id}
                role="menuitem"
                href={network.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-[14px] text-foreground outline-none transition-colors duration-150 hover:bg-black/[0.045] focus:bg-black/[0.045]"
              >
                <AppNetworkIcon id={network.id} />
                <span className="flex-1">{network.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-foreground/40 transition-colors group-hover:text-foreground/70 rtl:-scale-x-100"
                />
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
