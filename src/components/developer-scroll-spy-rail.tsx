import dynamic from "next/dynamic"
import type { CSSProperties } from "react"

const DeferredScrollSpySidebar = dynamic(
  () => import("@/components/scroll-spy-sidebar").then((module) => module.ScrollSpySidebar),
  {
    loading: () => null,
  },
)

interface DeveloperScrollSpyRailProps {
  sections: Array<{ id: string; title: string }>
  pageSummary?: string
  sectionColor?: "blue" | "emerald" | "violet" | "amber" | "purple" | "rose" | "slate"
}

export function DeveloperScrollSpyRail({
  sections,
  pageSummary,
}: DeveloperScrollSpyRailProps) {
  return (
    <aside
      className="hidden w-[17rem] shrink-0 xl:block xl:sticky xl:top-32 xl:self-start xl:pr-2"
      // Every developer page's "On this page" label, summary and entries match the left nav's text size.
      style={
        {
          "--type-sidebar-link-size": "var(--type-docs-nav-size)",
          "--type-sidebar-summary-size": "var(--type-docs-nav-size)",
        } as CSSProperties
      }
    >
      <DeferredScrollSpySidebar
        sections={sections}
        pageSummary={pageSummary}
        sectionColor="purple"
      />
    </aside>
  )
}
