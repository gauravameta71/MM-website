"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Code2,
  ChartNoAxesCombined,
  Workflow,
  Menu,
  X,
} from "lucide-react";
import { Brand } from "./Brand";
import { services } from "@/lib/site";
const icons = [Code2, ChartNoAxesCombined, Workflow];
export function Header() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = usePathname();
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
    <header className="site-header" ref={root}>
      <div className="header-inner">
        <Brand />
        <nav aria-label="Main navigation" className="desktop-nav">
          <div className="nav-services">
            <button
              ref={servicesButton}
              className={`nav-link ${path.startsWith("/services") ? "active" : ""}`}
              aria-expanded={open}
              aria-controls="services-menu"
              onClick={() => setOpen(!open)}
            >
              Services{" "}
              <ChevronDown size={13} className={open ? "rotate" : ""} />
            </button>
            {open && (
              <div id="services-menu" className="mega-menu">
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
                    const Icon = icons[i];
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
            )}
          </div>
          <Link
            className={path === "/white-label/" ? "active" : ""}
            href="/white-label/"
          >
            White-label
          </Link>
          <Link href="/how-we-work/">How we work</Link>
          <Link href="/about/">Company</Link>
        </nav>
        <Link className="button button-small header-cta" href="/contact/">
          Discuss a project
        </Link>
        <button
          ref={menuButton}
          className="mobile-toggle icon-button"
          onClick={() => setMobile(!mobile)}
          aria-expanded={mobile}
          aria-controls="mobile-nav"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
        >
          {mobile ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {mobile && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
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
            Discuss a project
          </Link>
        </nav>
      )}
    </header>
  );
}
