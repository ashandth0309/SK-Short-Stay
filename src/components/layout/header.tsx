"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/site";
import brandLogo from "../../../public/images/brand/sk-short-stays-logo.webp";
export default function Header() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 30);
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
    >
      <div className="header-inner">
        <Link
  href="/"
  className="brand official-brand"
  aria-label="SK Short Stays Home"
  onClick={() => setOpen(false)}
>
  <Image
  src={brandLogo}
  alt="SK Short Stays"
  loading="eager"
  unoptimized
  className="official-brand-logo"
/>
</Link>

        <nav
          className="desktop-nav"
          aria-label="Main navigation"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname === item.href ? "nav-active" : ""
              }
              aria-current={
                pathname === item.href ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          className="header-booking"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire now
          <ArrowUpRight size={17} />
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={open ? "mobile-navigation" : undefined}
          onClick={() => setOpen((previous) => !previous)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname === item.href ? "nav-active" : ""
              }
              aria-current={
                pathname === item.href ? "page" : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={18} />
            </Link>
          ))}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Enquire now
            <ArrowUpRight size={18} />
          </a>
        </nav>
      )}
    </header>
  );
}
