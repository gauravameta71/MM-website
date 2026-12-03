"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Brand } from "./Brand";
import { services, site } from "@/lib/site";
export function Header() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [highlight, setHighlight] = useState({ left: 0, top: 0, width: 0, height: 0, visible: false });
  const navigation = useRef<HTMLElement>(null);
  const root = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const primaryLinks = [
    { href: "/white-label/", label: "White-label" },
    { href: "/how-we-work/", label: "How we work" },
    { href: "/about/", label: "Company" },
  ];
  function highlightItem(item: HTMLElement) {
    const parent = navigation.current?.getBoundingClientRect();
    if (!parent) return;
    const rect = item.getBoundingClientRect();
    setHighlight({ left: rect.left - parent.left, top: rect.top - parent.top, width: rect.width, height: rect.height, visible: true });
  }
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    setOpen(false);
    setMobile(false);
  }, [path]);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setOpen(false);
        setMobile(false);
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (open) {
          setOpen(false);
          servicesButton.current?.focus();
        }
        if (mobile) {
          setMobile(false);
          menuButton.current?.focus();
        }
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", key);
    };
  }, [open, mobile]);
  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${mobile ? " mobile-open" : ""}`} ref={root}>
      <div className="header-inner">
        <Brand />
        <nav
          aria-label="Main navigation"
          className="desktop-nav"
          ref={navigation}
          onPointerLeave={() => setHighlight(value => ({ ...value, visible: false }))}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHighlight(value => ({ ...value, visible: false })); }}
        >
          <span className="nav-hover-surface" aria-hidden="true" style={{ width: highlight.width, height: highlight.height, transform: `translate(${highlight.left}px, ${highlight.top}px)`, opacity: highlight.visible ? 1 : 0 }} />
          <div className="nav-services">
            <button
              ref={servicesButton}
              className={`nav-link ${path.startsWith("/services") ? "active" : ""}`}
              aria-expanded={open}
              aria-controls="services-menu"
              onClick={() => setOpen(!open)}
              onPointerEnter={event => highlightItem(event.currentTarget)}
              onFocus={event => highlightItem(event.currentTarget)}
            >
              Services{" "}
              <ChevronDown size={13} className={open ? "rotate" : ""} />
            </button>
              <div id="services-menu" className={`mega-menu${open ? " is-open" : ""}`} inert={!open} aria-hidden={!open}>
                <div className="mega-intro">
                  <span className="eyebrow">OUR CAPABILITIES</span>
                  <p>
                    One delivery partner.
                    <br />
                    Connected expertise.
                  </p>
                  <Link href="/services/" onClick={() => setOpen(false)}>
                    Explore all services
                  </Link>
                </div>
                <div className="mega-items">
                  {services.map((s, i) => {
                    return (
                      <Link key={s.slug} href={`/services/${s.slug}/`}>
                        <img
                          src={`/technology/${["nextdotjs", "postgresql", "n8n"][i]}.svg`}
                          width="22"
                          height="22"
                          alt=""
                        />
                        <span>
                          <strong>{s.name}</strong>
                          <small>{s.description}</small>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
          </div>
          {primaryLinks.map(link => <Link key={link.href} href={link.href} className={path.startsWith(link.href) ? "active" : ""} aria-current={path.startsWith(link.href) ? "page" : undefined} onPointerEnter={event => highlightItem(event.currentTarget)} onFocus={event => highlightItem(event.currentTarget)}>{link.label}</Link>)}
        </nav>
        <Link className="button button-small header-cta" href={site.calendarUrl || "/contact/?reason=scoping-call"}>
          <span className="cta-label-full">{site.calendarUrl ? "Book a scoping call" : "Request a scoping call"}</span>
          <span className="cta-label-short">{site.calendarUrl ? "Book a call" : "Request a call"}</span>
        </Link>
        <button
          ref={menuButton}
          className="mobile-toggle icon-button"
          onClick={() => setMobile(!mobile)}
          aria-expanded={mobile}
          aria-controls="mobile-nav"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
        >
          <span className="menu-strokes" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
        <nav
          id="mobile-nav"
          className={`mobile-nav${mobile ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          inert={!mobile}
          aria-hidden={!mobile}
        >
          <Link href="/services/">All services</Link>
          {services.map((s) => (
            <Link
              className="mobile-sub"
              key={s.slug}
              href={`/services/${s.slug}/`}
            >
              {s.name}
            </Link>
          ))}
          <Link href="/white-label/">White-label delivery</Link>
          <Link href="/how-we-work/">How we work</Link>
          <Link href="/about/">Company</Link>
          <Link href="/examples/">Explore demonstrations</Link>
          <Link href="/contact/" className="button">
            Request a scoping call
          </Link>
        </nav>
    </header>
  );
}
