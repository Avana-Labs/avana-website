"use client"

import { useTranslations } from "next-intl"
import HeaderDesktopNavigation from "@/components/header-desktop-navigation"
import HeaderLanguageDropdown from "@/components/header-language-dropdown"
import HeaderMobileNavigation from "@/components/header-mobile-navigation"
import HeaderUseAvanaMenu from "@/components/header-use-avana-menu"
import { Link } from "@/i18n/navigation"
import { AvanaWordmark } from "@/components/avana-wordmark"
import { SITE_NAME, siteRoutes } from "@/lib/site"

export default function Header(): React.JSX.Element {
  const t = useTranslations("common")

  return (
    <header className="sticky top-0 z-50 bg-[var(--header-surface)] backdrop-blur-[10px]">
      <div className="site-content-shell flex h-16 items-center justify-between gap-4 md:h-[54px] md:gap-3 lg:h-[82px] lg:max-w-[1000px]! lg:gap-6">
        <div className="inline-flex shrink-0 items-center">
          <Link href={siteRoutes.home} aria-label={SITE_NAME} data-framer-name="Logo" className="avana-wordmark-link inline-flex items-center">
            <AvanaWordmark title={t("a11y.logo", { site: SITE_NAME })} wingsOnly className="h-8 w-auto text-[#0F1518] md:hidden" />
            <AvanaWordmark title={t("a11y.logo", { site: SITE_NAME })} className="hidden h-[42px] w-auto text-[#0F1518] md:block lg:h-[44px]" />
          </Link>
        </div>

        <div className="hidden items-center gap-6 lg:ml-auto lg:flex xl:gap-7">
          <HeaderDesktopNavigation />
          <div className="flex items-center gap-1.5 xl:gap-2">
          <HeaderLanguageDropdown />
          <HeaderUseAvanaMenu />
          </div>
        </div>

        <HeaderMobileNavigation />
      </div>
    </header>
  )
}
