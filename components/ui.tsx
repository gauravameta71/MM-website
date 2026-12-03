"use client";
import { useId, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
const ease = [0.16, 1, 0.3, 1] as const;
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduce ? 0 : 0.7, ease }}>{children}</motion.div>;
}
export function Tabs({ options, value, onChange, label }: { options: string[]; value: string; onChange: (v: string) => void; label: string }) {
  const id = useId();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  return <div className="tabs" role="group" aria-label={label} ref={ref} onKeyDown={e => {
    const index = options.indexOf(value);
    const next = e.key === "ArrowRight" ? (index + 1) % options.length : e.key === "ArrowLeft" ? (index - 1 + options.length) % options.length : e.key === "Home" ? 0 : e.key === "End" ? options.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault(); onChange(options[next]); ref.current?.querySelectorAll("button")[next]?.focus();
  }}>{options.map(option => <button key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)}>{value === option && <motion.span className="tab-active" layoutId={id} transition={{ duration: reduce ? 0 : 0.3, ease }} />}<span>{option}</span></button>)}</div>;
}
