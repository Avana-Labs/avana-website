"use client"

import { Check, Globe2 } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useEffect, useRef, useState, useTransition } from "react"
import { usePathname, useRouter } from "@/i18n/navigation"
import { locales, type AppLocale } from "@/i18n/locales"
import { LanguageFlag } from "@/components/language-flag"

export default function HeaderLanguageDropdown({
  variant = "desktop",
}: {
  variant?: "desktop" | "mobile"
}) {
  const t = useTranslations("common")
  const locale = useLocale() as AppLocale
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()
  const [isOpen, setIsOpen] = useState(false)
  const closeTimeoutRef = useRef<number | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const focusOnOpen = useRef(false)
  const isMobile = variant === "mobile"

  const selected = locales.find((entry) => entry.code === locale) ?? locales[0]

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const openMenu = () => {
    clearCloseTimeout()
    setIsOpen(true)
  }

  const scheduleClose = () => {
    clearCloseTimeout()
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsOpen(false)
      closeTimeoutRef.current = null
    }, 110)
  }

  useEffect(() => () => clearCloseTimeout(), [])

  useEffect(() => {
    if (!isOpen) return
    if (focusOnOpen.current) {
      rootRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
      focusOnOpen.current = false
    }
    const outside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [isOpen])

  const selectLocale = (nextLocale: AppLocale) => {
    setIsOpen(false)
    if (nextLocale === locale) return

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale })
    })
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          event.preventDefault()
          setIsOpen(false)
          triggerRef.current?.focus()
          return
        }
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
        event.preventDefault()
        clearCloseTimeout()
        if (!isOpen) {
          focusOnOpen.current = true
          setIsOpen(true)
          return
        }
        const items = [...(rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])]
        const index = items.indexOf(document.activeElement as HTMLElement)
        const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length
        items[next]?.focus()
      }}
      onMouseEnter={() => {
        if (!isMobile) openMenu()
      }}
      onMouseLeave={() => {
        if (!isMobile) scheduleClose()
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => { focusOnOpen.current = true; setIsOpen((current) => !current) }}
        aria-label={t("a11y.language", { language: selected.label })}
        disabled={isPending}
        className={`site-header-nav-link group relative inline-flex items-center justify-center font-medium tracking-[-0.02em] transition-[color,opacity] duration-200 ease-out ${
          isMobile
            ? `size-10 rounded-md text-foreground/70 ${isOpen ? "text-foreground" : ""}`
            : `size-8 rounded-md text-foreground/60 hover:text-foreground focus-visible:text-foreground ${isOpen ? "text-foreground" : ""}`
        }`}
      >
        <Globe2
          aria-hidden="true"
          className={isMobile ? "size-5 shrink-0" : "size-[19px] shrink-0 transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.08]"}
          strokeWidth={isMobile ? 2 : 1.9}
        />
      </button>

      {isOpen ? (
        <div role="menu" className={`absolute z-50 ${isMobile ? "end-[-3rem] pt-3" : "end-0 pt-[25px]"}`}>
          <div
            className={`max-h-[min(520px,calc(100dvh-96px))] overflow-y-auto border border-border bg-background p-1 ${
              isMobile ? "w-[min(20rem,calc(100vw-2rem))] rounded-lg" : "w-56 rounded-b-lg border-t-0"
            }`}
          >
            {locales.map((language) => {
              const isSelected = language.code === locale

              return (
                <button
                  key={language.code}
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  onClick={() => selectLocale(language.code)}
                  className="flex w-full items-center justify-between gap-2.5 rounded-md px-2.5 py-2 text-start text-[14px] text-foreground outline-none transition-colors duration-150 ease-out hover:bg-black/[0.045] focus:bg-black/[0.045]"
                >
                  <span className="flex items-center gap-2.5">
                    <LanguageFlag code={language.code} className="size-4 shrink-0" />
                    <span lang={language.code}>{language.label}</span>
                  </span>
                  {isSelected ? <Check aria-hidden="true" className="size-4 shrink-0 text-brand" strokeWidth={2.2} /> : null}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
