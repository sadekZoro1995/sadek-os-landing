import LogoMark from "./LogoMark";
import { navLinks } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="page-shell py-10">
      <div className="flex flex-col gap-8 border-b border-white/[0.07] pb-9 sm:flex-row sm:items-center sm:justify-between">
        <LogoMark />
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-[11px] text-slate-500 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 py-7 text-[10px] leading-5 text-slate-600 sm:flex-row sm:items-start sm:justify-between">
        <p>© {new Date().getFullYear()} SADEK OS. System architecture in development.</p>
        <p className="max-w-xl sm:text-right">
          SADEK OS is experimental software and does not provide financial advice. Trading involves risk, including possible loss of capital.
        </p>
      </div>
    </footer>
  );
}
