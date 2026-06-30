import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GitFork, Menu, X } from "lucide-react";
import LogoMark from "./LogoMark";
import { navLinks } from "../data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-white/[0.07] bg-ink/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="page-shell flex h-[76px] items-center justify-between" aria-label="Primary navigation">
        <LogoMark />

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="focus-ring rounded-sm text-xs font-medium text-mist transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex h-9 items-center gap-2 rounded-full border border-white/10 px-4 text-[11px] font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            <GitFork size={14} />
            GitHub
          </a>
          <a
            href="#early-access"
            className="focus-ring inline-flex h-9 items-center rounded-full bg-white px-4 text-[11px] font-semibold text-ink transition hover:bg-electric"
          >
            Early Access
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white sm:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.07] bg-ink/95 backdrop-blur-xl sm:hidden"
          >
            <div className="page-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 text-xs text-white"
                >
                  <GitFork size={15} /> GitHub
                </a>
                <a
                  href="#early-access"
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center rounded-lg bg-white text-xs font-semibold text-ink"
                >
                  Early Access
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
