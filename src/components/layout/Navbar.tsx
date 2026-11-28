"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FlagIcon } from "@/components/ui/FlagIcon";
import { TopographicPattern } from "@/components/ui/TopographicPattern";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary["nav"];
  brandName: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  phone: string;
}

export function Navbar({
  locale,
  dict,
  brandName,
  whatsappNumber,
  whatsappDefaultMessage,
  phone,
}: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  const navLinks = [
    { href: `/${locale}`, label: dict.home, exact: true },
    { href: `/${locale}/experiencias`, label: dict.experiences },
    { href: `/${locale}/destinos`, label: dict.destinations },
    { href: `/${locale}/sostenibilidad`, label: dict.sustainability },
    { href: `/${locale}/nosotros`, label: dict.about },
  ];

  const targetLocale: Locale = locale === "es" ? "en" : "es";
  const switchedPath = pathname.replace(
    new RegExp(`^/${locale}(?=/|$)`),
    `/${targetLocale}`
  );
  const whatsappHref = buildWhatsAppUrl(whatsappNumber, whatsappDefaultMessage);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          useTransparent
            ? "bg-gradient-to-b from-brand-forest/70 via-brand-forest/35 to-transparent text-brand-canvas"
            : "bg-brand-canvas/95 backdrop-blur-md border-b border-brand-sand/40 text-brand-forest shadow-xs"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
          <Link
            href={`/${locale}`}
            aria-label={brandName}
            className="flex items-center shrink-0"
          >
            <BrandLogo
              variant={useTransparent ? "negativo" : "positivo"}
              alt={brandName}
              className="h-11 w-auto min-w-[100px] md:h-12"
            />
          </Link>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((link) => {
              const active = link.exact
                ? pathname === link.href || pathname === `${link.href}/`
                : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors ${
                    active
                      ? "font-semibold text-brand-sand"
                      : useTransparent
                        ? "text-brand-canvas/90 hover:text-brand-sand"
                        : "text-brand-forest/85 hover:text-brand-sand"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div
              className={`flex items-center gap-1 rounded-full border p-1 text-xs font-medium ${
                useTransparent
                  ? "border-brand-canvas/30 text-brand-canvas"
                  : "border-brand-forest/20 text-brand-forest"
              }`}
            >
              <Link
                href={locale === "es" ? pathname : switchedPath}
                aria-label="Español"
                title="Español"
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition ${
                  locale === "es"
                    ? "bg-brand-sand text-brand-canvas"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <FlagIcon locale="es" className="h-4 w-4" />
                <span>ES</span>
              </Link>
              <Link
                href={locale === "en" ? pathname : switchedPath}
                aria-label="English"
                title="English"
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition ${
                  locale === "en"
                    ? "bg-brand-sand text-brand-canvas"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <FlagIcon locale="en" className="h-4 w-4" />
                <span>EN</span>
              </Link>
            </div>

            <Link
              href={`/${locale}/contacto`}
              className="rounded-full bg-brand-sand px-5 py-2.5 text-sm font-medium text-brand-canvas transition hover:bg-brand-forest hover:text-brand-canvas"
            >
              {dict.contact}
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href={switchedPath}
              aria-label={targetLocale === "es" ? "Cambiar a Español" : "Switch to English"}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold uppercase ${
                useTransparent
                  ? "border-brand-canvas/40 text-brand-canvas"
                  : "border-brand-forest/25 text-brand-forest"
              }`}
            >
              <FlagIcon locale={targetLocale} className="h-4 w-4" />
              <span>{targetLocale}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={dict.openMenu}
              className="rounded-full p-2 transition hover:bg-brand-sand/20"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-brand-forest text-brand-canvas px-6 py-6 overflow-y-auto"
        >
          <TopographicPattern className="opacity-[0.08]" />

          <div className="relative z-10 flex items-center justify-between">
            <Link href={`/${locale}`} onClick={() => setMobileOpen(false)}>
              <BrandLogo
                variant="negativo"
                alt={brandName}
                className="h-11 w-auto min-w-[100px]"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={dict.closeMenu}
              className="rounded-full border border-brand-canvas/25 p-2 text-brand-canvas hover:border-brand-sand"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="relative z-10 my-10 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-brand-canvas transition hover:text-brand-sand"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/contacto`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-brand-sand px-6 py-3 text-base font-medium text-brand-canvas"
            >
              {dict.contact}
            </Link>
          </nav>

          <div className="relative z-10 space-y-3 border-t border-brand-canvas/15 pt-6 text-sm">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-brand-canvas hover:text-brand-sand"
            >
              <MessageCircle className="h-5 w-5 text-brand-sand" />
              <span>{dict.whatsappDirect}</span>
            </a>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 text-brand-canvas/85 hover:text-brand-sand"
            >
              <Phone className="h-5 w-5 text-brand-sand" />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
