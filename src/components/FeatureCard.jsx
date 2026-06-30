import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeatureCard({ icon: Icon, title, text, meta, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      className="glass-panel group relative min-h-[248px] overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/20 hover:bg-white/[0.05] sm:p-7"
    >
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.09] bg-white/[0.035] text-electric transition group-hover:border-electric/25 group-hover:bg-electric/[0.07]">
          <Icon size={19} strokeWidth={1.5} />
        </span>
        <ArrowUpRight size={15} className="text-slate-700 transition group-hover:text-electric" />
      </div>
      <h3 className="mt-8 text-base font-medium tracking-[-0.02em] text-white">{title}</h3>
      <p className="mt-3 text-xs leading-6 text-mist">{text}</p>
      <div className="absolute bottom-6 left-6 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-600 sm:left-7">
        {meta}
      </div>
      <div className="absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-electric/[0.08] blur-3xl transition group-hover:bg-electric/[0.15]" />
    </motion.article>
  );
}
