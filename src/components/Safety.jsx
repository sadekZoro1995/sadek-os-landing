import { motion } from "framer-motion";
import { Check, LockKeyhole, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";

const principles = [
  "Paper trading before capital exposure",
  "Risk validation before execution",
  "Explicit user approval for live trading",
  "Capital protection as the primary constraint",
];

export default function Safety() {
  return (
    <section id="safety" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute right-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-gold/[0.055] blur-[120px]" />
      <div className="page-shell">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Safety architecture"
              title="Execution is a privilege, not a default."
              description="SADEK OS is designed around controlled progression. The system learns and proves itself in simulation before any live-execution pathway can be considered."
            />
            <div className="mt-9 space-y-4">
              {principles.map((principle, index) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="flex items-center gap-4 text-sm text-slate-300"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/20 bg-gold/[0.06] text-gold">
                    <Check size={13} />
                  </span>
                  {principle}
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-10 rounded-full border border-gold/[0.06]" />
            <div className="absolute -inset-5 rounded-full border border-gold/[0.1]" />
            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 shadow-gold-glow sm:p-10">
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/25 bg-gold/[0.07] text-gold">
                  <ShieldCheck size={25} strokeWidth={1.4} />
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-gold">Policy enforced</span>
              </div>
              <div className="mt-12">
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">Execution status</div>
                <div className="mt-3 flex items-center gap-3 text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
                  Live trading
                  <LockKeyhole size={25} className="text-gold" />
                </div>
                <div className="mt-2 text-3xl font-medium tracking-[-0.04em] text-slate-600 sm:text-4xl">locked by default.</div>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-6">
                <div>
                  <div className="font-mono text-[8px] text-slate-600">ENVIRONMENT</div>
                  <div className="mt-2 font-mono text-[10px] text-electric">PAPER</div>
                </div>
                <div>
                  <div className="font-mono text-[8px] text-slate-600">USER CONSENT</div>
                  <div className="mt-2 font-mono text-[10px] text-gold">REQUIRED</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
