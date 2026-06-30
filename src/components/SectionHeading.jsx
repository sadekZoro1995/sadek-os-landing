import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "mx-auto items-center text-center" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={`flex max-w-2xl flex-col ${alignment}`}
    >
      <div className="eyebrow mb-5 flex items-center gap-3">
        <span className="h-px w-6 bg-electric" />
        {eyebrow}
      </div>
      <h2 className="text-balance text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-pretty text-sm leading-7 text-mist sm:text-base">{description}</p>
      )}
    </motion.div>
  );
}
