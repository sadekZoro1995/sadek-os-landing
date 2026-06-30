import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { roadmap } from "../data/siteData";

export default function Roadmap() {
  return (
    <section id="roadmap" className="border-y border-white/[0.06] bg-white/[0.015] py-24 sm:py-32">
      <div className="page-shell">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Roadmap"
              title="Autonomy is earned in layers."
              description="The path to execution is deliberately incremental. Every release expands capability only after the layer beneath it is proven."
            />
            <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-gold/20 bg-gold/[0.045] px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(214,177,95,.8)]" />
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-gold">Safety-gated progression</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute bottom-4 left-[5px] top-4 w-px bg-gradient-to-b from-electric via-electric/30 to-gold/40" />
            <div className="space-y-1">
              {roadmap.map((item, index) => (
                <motion.div
                  key={item.version}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: (index % 5) * 0.04 }}
                  className="group relative grid grid-cols-[28px_52px_1fr] items-center gap-3 rounded-xl px-0 py-3.5 transition hover:bg-white/[0.025] sm:grid-cols-[32px_64px_1fr_auto] sm:px-3"
                >
                  <span className={`relative z-10 h-[11px] w-[11px] rounded-full border-2 border-ink ${index === roadmap.length - 1 ? "bg-gold" : "bg-electric"}`} />
                  <span className={`font-mono text-[9px] ${index === roadmap.length - 1 ? "text-gold" : "text-electric"}`}>
                    {item.version}
                  </span>
                  <span className="text-xs font-medium text-slate-200 sm:text-sm">{item.title}</span>
                  <span className="col-start-3 font-mono text-[7px] uppercase tracking-[0.14em] text-slate-600 sm:col-start-4">
                    {item.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
