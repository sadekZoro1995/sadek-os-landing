import { motion } from "framer-motion";
import { ChevronDown, Radio, ShieldCheck } from "lucide-react";
import { decisionChecks, intelligenceBars, stats, tickerItems } from "../data/siteData";

const candles = [
  { x: 24, y: 99, h: 23, up: true }, { x: 44, y: 91, h: 28, up: true },
  { x: 64, y: 83, h: 32, up: false }, { x: 84, y: 79, h: 27, up: true },
  { x: 104, y: 67, h: 35, up: true }, { x: 124, y: 73, h: 24, up: false },
  { x: 144, y: 59, h: 34, up: true }, { x: 164, y: 50, h: 31, up: true },
  { x: 184, y: 56, h: 25, up: false }, { x: 204, y: 42, h: 35, up: true },
  { x: 224, y: 35, h: 27, up: true }, { x: 244, y: 40, h: 22, up: false },
  { x: 264, y: 25, h: 34, up: true }, { x: 284, y: 19, h: 25, up: true },
];

export default function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative mx-auto w-full max-w-[1220px]"
    >
      <div className="absolute -inset-8 -z-10 rounded-[40px] bg-electric/[0.08] blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#050b15]/95 shadow-[0_45px_120px_rgba(0,0,0,.55)]">
        <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ff6b6b]/70" />
            <span className="h-2 w-2 rounded-full bg-gold/70" />
            <span className="h-2 w-2 rounded-full bg-[#3ddc97]/70" />
            <span className="ml-3 hidden font-mono text-[8px] uppercase tracking-[0.2em] text-slate-500 sm:inline">
              SADEK Intelligence Terminal
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-400">
            <Radio size={10} />
            System online
          </div>
        </div>

        <div className="grid min-h-[470px] grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)_220px] lg:grid-cols-[178px_minmax(0,1fr)_260px]">
          <aside className="hidden border-r border-white/[0.07] p-4 md:block">
            <div className="mb-6 font-mono text-[8px] uppercase tracking-[0.2em] text-slate-600">System state</div>
            <div className="space-y-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                  <div className="text-[8px] text-slate-500">{stat.label}</div>
                  <div
                    className={`mt-1.5 font-mono text-[9px] font-semibold tracking-wider ${
                      stat.tone === "blue"
                        ? "text-electric"
                        : stat.tone === "gold"
                          ? "text-gold"
                          : "text-slate-400"
                    }`}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-white/[0.07] pt-5">
              <div className="mb-3 text-[8px] text-slate-600">Watched markets</div>
              {tickerItems.map((item) => (
                <div key={item.symbol} className="flex items-center justify-between border-b border-white/[0.045] py-2.5">
                  <span className="font-mono text-[9px] font-semibold text-slate-300">{item.symbol}</span>
                  <span className="font-mono text-[8px] text-emerald-400">{item.delta}</span>
                </div>
              ))}
            </div>
          </aside>

          <div className="min-w-0 border-r-0 border-white/[0.07] md:border-r">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  BTC / USDT <ChevronDown size={12} className="text-slate-500" />
                </div>
                <div className="mt-1 font-mono text-[8px] text-slate-600">BINANCE · 1H · PAPER ENVIRONMENT</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm text-white">$67,421.20</div>
                <div className="font-mono text-[8px] text-emerald-400">+2.41% · 24H</div>
              </div>
            </div>

            <div className="chart-grid relative h-[265px] overflow-hidden px-3 pt-4 sm:px-5">
              <div className="absolute left-5 top-4 z-10 flex gap-4 font-mono text-[8px] text-slate-600">
                <span>EMA 21 <b className="font-medium text-electric/80">66,892</b></span>
                <span>EMA 50 <b className="font-medium text-gold/80">65,744</b></span>
              </div>
              <svg viewBox="0 0 310 150" className="h-full w-full overflow-visible" aria-label="Sample market chart">
                <defs>
                  <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#28a7ff" stopOpacity=".18" />
                    <stop offset="100%" stopColor="#28a7ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 121 C30 110, 42 115, 65 98 S100 90, 118 83 S150 75, 171 62 S202 67, 223 48 S250 43, 270 28 S295 24, 310 16 L310 150 L0 150 Z"
                  fill="url(#areaFill)"
                />
                <motion.path
                  d="M0 121 C30 110, 42 115, 65 98 S100 90, 118 83 S150 75, 171 62 S202 67, 223 48 S250 43, 270 28 S295 24, 310 16"
                  fill="none"
                  stroke="#28a7ff"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.8, delay: 0.7 }}
                />
                {candles.map((candle) => (
                  <g key={candle.x} opacity=".8">
                    <line
                      x1={candle.x}
                      x2={candle.x}
                      y1={candle.y - candle.h / 2}
                      y2={candle.y + candle.h / 2}
                      stroke={candle.up ? "#35d49a" : "#f07178"}
                      strokeWidth=".7"
                    />
                    <rect
                      x={candle.x - 2.5}
                      y={candle.y - candle.h / 5}
                      width="5"
                      height={candle.h / 2.5}
                      rx=".5"
                      fill={candle.up ? "#35d49a" : "#f07178"}
                    />
                  </g>
                ))}
              </svg>
              <div className="absolute right-0 top-[36%] flex items-center">
                <span className="h-px w-9 bg-electric/50" />
                <span className="bg-electric px-2 py-1 font-mono text-[8px] font-semibold text-ink">67,421</span>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t border-white/[0.07]">
              {[
                ["Trend state", "BULLISH"],
                ["Volatility", "MODERATE"],
                ["Confidence", "78 / 100"],
              ].map(([label, value]) => (
                <div key={label} className="border-r border-white/[0.07] px-3 py-3 last:border-0 sm:px-5">
                  <div className="text-[7px] text-slate-600 sm:text-[8px]">{label}</div>
                  <div className="mt-1.5 truncate font-mono text-[8px] text-slate-300 sm:text-[9px]">{value}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/[0.07] px-4 py-4 sm:px-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500">Intelligence stream</span>
                <span className="font-mono text-[8px] text-electric">12 inputs</span>
              </div>
              <div className="flex h-8 items-end gap-1.5">
                {intelligenceBars.map((height, index) => (
                  <motion.span
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.04 }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-electric/15 to-electric/70"
                  />
                ))}
              </div>
            </div>
          </div>

          <aside className="border-t border-white/[0.07] p-4 md:border-t-0 lg:p-5">
            <div className="flex items-center justify-between">
              <div className="font-mono text-[8px] uppercase tracking-[0.2em] text-slate-500">Decision trace</div>
              <ShieldCheck size={13} className="text-gold" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-1">
              {decisionChecks.map(({ label, value, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.09 }}
                  className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={12} className="text-slate-500" />
                    <span className="text-[8px] text-slate-500">{label}</span>
                  </div>
                  <span className={`font-mono text-[8px] ${label === "Final action" ? "text-gold" : "text-slate-200"}`}>
                    {value}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-gold/15 bg-gold/[0.045] p-3.5">
              <div className="font-mono text-[8px] uppercase tracking-wider text-gold">Risk gate</div>
              <p className="mt-2 text-[9px] leading-4 text-slate-400">
                Execution remains locked. Paper simulation only.
              </p>
            </div>
            <button
              type="button"
              className="mt-4 h-9 w-full cursor-default rounded-lg border border-white/[0.07] bg-white/[0.025] font-mono text-[8px] uppercase tracking-widest text-slate-500"
            >
              Awaiting approval
            </button>
          </aside>
        </div>
      </div>
    </motion.div>
  );
}
