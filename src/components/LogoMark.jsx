export default function LogoMark({ compact = false }) {
  return (
    <a href="#top" className="focus-ring group inline-flex items-center gap-3 rounded-md" aria-label="SADEK OS home">
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-lg border border-electric/30 bg-electric/[0.08] shadow-glow">
        <span className="absolute inset-[5px] rotate-45 border border-electric/60" />
        <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(214,177,95,.9)]" />
      </span>
      {!compact && (
        <span className="flex items-baseline gap-2">
          <span className="text-sm font-semibold tracking-[0.22em] text-white">SADEK</span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-mist">OS</span>
        </span>
      )}
    </a>
  );
}
