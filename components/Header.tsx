"use client";
import { QuickEnquiry } from "./QuickEnquiry";
import Link from "./TransitionLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppWindow, Building2, ChartNoAxesCombined, ChevronDown, Handshake, LayoutGrid, PanelsTopLeft, Route, Workflow } from "lucide-react";
import { Brand } from "./Brand";
import { services } from "@/lib/site";
const capabilityIcons = {
  "software-development": AppWindow,
  "data-reporting": ChartNoAxesCombined,
  "automation-integration": Workflow,
};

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
    { href: "/white-label/", label: "Partnerships", icon: Handshake },
    { href: "/how-we-work/", label: "Delivery", icon: Route },
    { href: "/about/", label: "Company", icon: Building2 },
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
          onClick={event => { if ((event.target as HTMLElement).closest("a")) { setOpen(false); setMobile(false); } }}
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
              <LayoutGrid size={16} className="nav-symbol" aria-hidden="true" />
              Capabilities{" "}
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
                    Explore all capabilities
                  </Link>
                </div>
                <div className="mega-items">
                  {services.map((s) => {
                    const Icon = capabilityIcons[s.slug];
                    return (
                      <Link key={s.slug} href={`/services/${s.slug}/`} onClick={() => setOpen(false)}>
                        <Icon size={20} className="nav-symbol" aria-hidden="true" />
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
          {primaryLinks.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={path.startsWith(href) ? "active" : ""} aria-current={path.startsWith(href) ? "page" : undefined} onPointerEnter={event => highlightItem(event.currentTarget)} onFocus={event => highlightItem(event.currentTarget)}><Icon size={16} className="nav-symbol" aria-hidden="true" />{label}</Link>)}
        </nav>
        <QuickEnquiry className="button button-small header-cta desktop-enquiry" onOpen={() => { setOpen(false); setMobile(false); }} />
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
          data-lenis-prevent
          className={`mobile-nav${mobile ? " is-open" : ""}`}
          onClick={event => { if ((event.target as HTMLElement).closest("a")) setMobile(false); }}
          aria-label="Mobile navigation"
          inert={!mobile}
          aria-hidden={!mobile}
        >
          <Link href="/services/"><LayoutGrid size={18} className="nav-symbol" aria-hidden="true" />All capabilities</Link>
          {services.map(s => {
            const Icon = capabilityIcons[s.slug];
            return <Link className="mobile-sub" key={s.slug} href={`/services/${s.slug}/`}><Icon size={18} className="nav-symbol" aria-hidden="true" />{s.name}</Link>;
          })}
          {primaryLinks.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}><Icon size={18} className="nav-symbol" aria-hidden="true" />{label}</Link>)}
          <Link href="/examples/"><PanelsTopLeft size={18} className="nav-symbol" aria-hidden="true" />Explore demonstrations</Link>
          <div className="mobile-enquiry-actions">
            <QuickEnquiry label="Enquire" className="button mobile-enquiry-cta" onOpen={() => setMobile(false)} onClose={() => {
              const target = window.matchMedia("(max-width: 980px)").matches ? menuButton.current : root.current?.querySelector<HTMLButtonElement>(".desktop-enquiry");
              target?.focus();
            }} />
            <p>Ask a question. No project brief needed.</p>
          </div>
        </nav>
    </header>
  );
}
