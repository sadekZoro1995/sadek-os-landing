import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { architectureNodes } from "../data/siteData";

export default function ArchitectureDiagram() {
  return (
    <section id="architecture" className="relative overflow-hidden border-y border-white/[0.06] bg-[#040914] py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(circle_at_center,black,transparent_76%)]" />
      <div className="page-shell relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Architecture"
            title="From human intent to controlled action."
            description="Every instruction moves through explicit, observable system boundaries. Intelligence can recommend. Risk policy decides what is allowed."
          />
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-electric shadow-[0_0_14px_rgba(40,167,255,.8)]" />
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">Data / command flow</span>
          </div>
        </div>

        <div className="architecture-scroll mt-14 overflow-x-auto pb-5">
          <div className="flex min-w-max items-stretch">
            {architectureNodes.map(({ icon: Icon, label, type }, index) => (
              <div key={label} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.5) }}
                  className={`relative flex h-[172px] w-[154px] flex-col justify-between overflow-hidden rounded-xl border p-4 ${
                    index === 8
                      ? "border-gold/30 bg-gold/[0.055] shadow-gold-glow"
                      : index === 9
                        ? "border-white/15 bg-white/[0.05]"
                        : "border-white/[0.09] bg-[#07101e]/90"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon size={17} className={index === 8 ? "text-gold" : "text-electric"} strokeWidth={1.5} />
                    <span className="font-mono text-[7px] text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <div className={`font-mono text-[7px] uppercase tracking-[0.17em] ${index === 8 ? "text-gold" : "text-slate-600"}`}>
                      {type}
                    </div>
                    <div className="mt-2 max-w-[120px] text-xs font-medium leading-5 text-slate-100">{label}</div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />
                </motion.div>
                {index < architectureNodes.length - 1 && (
                  <div className="relative flex w-9 items-center justify-center">
                    <span className="absolute h-px w-full bg-gradient-to-r from-electric/15 via-electric/60 to-electric/15" />
                    <ArrowRight size={11} className="relative bg-[#040914] text-electric" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["OBSERVE", "Market data enters; no action implied."],
            ["REASON", "Evidence is synthesized and scored."],
            ["GOVERN", "Risk policy gates every possible output."],
          ].map(([title, text], index) => (
            <div key={title} className="glass-panel rounded-xl p-5">
              <div className="flex items-center gap-3">
                <span className={`h-1.5 w-1.5 rounded-full ${index === 2 ? "bg-gold" : "bg-electric"}`} />
                <span className="font-mono text-[8px] tracking-[0.16em] text-slate-400">{title}</span>
              </div>
              <p className="mt-3 text-[11px] leading-5 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
