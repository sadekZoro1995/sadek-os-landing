import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_4%,rgba(40,167,255,.16),transparent_36%),radial-gradient(circle_at_86%_24%,rgba(214,177,95,.08),transparent_25%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[640px] bg-grid bg-[size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="page-shell">
        <div className="mx-auto mb-14 flex max-w-4xl flex-col items-center text-center sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-electric/20 bg-electric/[0.055] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-electric"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-electric" />
            </span>
            Intelligence infrastructure for markets
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="text-[17vw] font-medium leading-[0.82] tracking-[-0.075em] text-white sm:text-8xl lg:text-[9.2rem]"
          >
            SADEK <span className="bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">OS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-8 max-w-2xl text-balance text-base leading-7 text-slate-300 sm:text-xl sm:leading-8"
          >
            An AI Trading Operating System Built to
            <span className="text-white"> Analyze, Decide, and Execute.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 max-w-xl text-pretty text-xs leading-6 text-mist sm:text-sm"
          >
            One modular intelligence layer connecting market context, system memory, risk policy, and controlled execution.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <a
              href="#architecture"
              className="focus-ring group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-6 text-xs font-semibold text-ink transition hover:bg-electric"
            >
              View Architecture
              <ArrowDownRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#early-access"
              className="focus-ring group inline-flex h-12 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.035] px-6 text-xs font-semibold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              Join Early Access
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>

        <DashboardMockup />

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-600 sm:justify-between">
          <span>Built for structured intelligence</span>
          <span className="text-slate-700">01 — 08 modules</span>
          <span>Paper-first architecture</span>
        </div>
      </div>
    </section>
  );
}
