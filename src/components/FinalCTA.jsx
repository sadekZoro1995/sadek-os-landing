import { motion } from "framer-motion";
import { ArrowRight, GitFork } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="early-access" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#06101d] px-5 py-20 sm:px-8 sm:py-28">
        <div className="absolute inset-0 bg-grid bg-[size:48px_48px] opacity-50 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-electric/15 blur-[100px]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <div className="eyebrow mb-6">The system is evolving</div>
          <h2 className="text-balance text-4xl font-medium leading-tight tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            Built to Think. Built to Trade.
            <span className="block bg-gradient-to-r from-electric via-sky-200 to-gold bg-clip-text text-transparent">
              Built to Evolve.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-sm leading-7 text-mist sm:text-base">
            Follow the architecture as SADEK OS moves from coordinated intelligence to safe, permissioned execution.
          </p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href="mailto:early-access@sadekos.ai?subject=SADEK%20OS%20Early%20Access"
              className="focus-ring group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-6 text-xs font-semibold text-ink transition hover:bg-electric"
            >
              Join Early Access
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex h-12 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.035] px-6 text-xs font-semibold text-white transition hover:bg-white/[0.07]"
            >
              <GitFork size={15} />
              View on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
