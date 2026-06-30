import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { problemPoints, systemLayers } from "../data/siteData";

export default function ProblemSection() {
  return (
    <>
      <section className="border-y border-white/[0.06] bg-white/[0.018] py-24 sm:py-28">
        <div className="page-shell">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              eyebrow="The problem"
              title="Markets are complex. Most trading software is not."
              description="A signal is not a strategy. A chatbot is not an operating system. Automation without disciplined risk is simply faster exposure."
            />

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {problemPoints.map((point, index) => (
                <motion.div
                  key={point.number}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="grid grid-cols-[42px_1fr] gap-4 py-6 sm:grid-cols-[60px_0.7fr_1fr] sm:items-start"
                >
                  <span className="font-mono text-[9px] text-electric">{point.number}</span>
                  <h3 className="text-sm font-medium text-white sm:text-base">{point.title}</h3>
                  <p className="col-start-2 text-xs leading-6 text-mist sm:col-start-3 sm:text-sm">{point.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="system" className="py-24 sm:py-32">
        <div className="page-shell">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="The solution"
              title="One operating system. Eight coordinated layers."
              description="SADEK OS treats trading as a complete decision system—from intent and observation to risk validation and execution."
            />
            <div className="hidden items-center gap-2 pb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600 lg:flex">
              System topology
              <ArrowDown size={13} />
            </div>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {systemLayers.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
                className="group relative min-h-[230px] bg-[#050a14] p-6 transition-colors hover:bg-[#071221] sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-electric/15 bg-electric/[0.05] text-electric transition group-hover:border-electric/30 group-hover:bg-electric/[0.09]">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[8px] text-slate-700">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-sm font-medium tracking-[-0.01em] text-white">{title}</h3>
                <p className="mt-3 text-xs leading-6 text-mist">{text}</p>
                <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-electric to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
