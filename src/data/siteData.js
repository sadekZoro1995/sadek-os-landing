import {
  Activity,
  BarChart3,
  Bot,
  BrainCircuit,
  Cable,
  ChartCandlestick,
  CircleGauge,
  Database,
  GitBranch,
  Layers3,
  MessageSquareText,
  Network,
  Radar,
  Route,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  WalletCards,
  Zap,
} from "lucide-react";

export const navLinks = [
  { label: "System", href: "#system" },
  { label: "Architecture", href: "#architecture" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Safety", href: "#safety" },
];

export const systemLayers = [
  {
    icon: BrainCircuit,
    title: "AI Kernel",
    text: "The reasoning layer that interprets intent, maintains context, and coordinates every system.",
  },
  {
    icon: Network,
    title: "Command Bus",
    text: "A structured messaging backbone connecting signals, services, decisions, and actions.",
  },
  {
    icon: Radar,
    title: "Market Intelligence",
    text: "Transforms fragmented market information into a coherent, queryable intelligence layer.",
  },
  {
    icon: Layers3,
    title: "Multi-Timeframe Analysis",
    text: "Reads structure across timeframes to separate local noise from broader market context.",
  },
  {
    icon: GitBranch,
    title: "Decision Engine",
    text: "Converts validated evidence into explainable trade decisions—or a deliberate no-trade.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Engine",
    text: "Applies exposure, sizing, drawdown, and execution constraints before any order can pass.",
  },
  {
    icon: WalletCards,
    title: "Paper Trading Engine",
    text: "Tests system behavior in simulated execution before capital is ever placed at risk.",
  },
  {
    icon: Zap,
    title: "Future Live Execution",
    text: "A permissioned path toward Binance, MT5, and other execution venues when the system is ready.",
  },
];

export const features = [
  {
    icon: Route,
    title: "AI Router",
    text: "Understands requests and dispatches them to the right service with structured context.",
    meta: "Intent → service",
  },
  {
    icon: Layers3,
    title: "Multi-Timeframe Analysis",
    text: "Aligns structure, momentum, and confirmation across strategic market horizons.",
    meta: "Context first",
  },
  {
    icon: ScanSearch,
    title: "Market Intelligence",
    text: "Builds a living market view from price action, indicators, events, and system memory.",
    meta: "Signal synthesis",
  },
  {
    icon: BrainCircuit,
    title: "Decision Engine",
    text: "Scores evidence, resolves conflicts, and produces traceable decisions—not black-box guesses.",
    meta: "Explainable logic",
  },
  {
    icon: ShieldCheck,
    title: "Risk Engine",
    text: "Gates every action through hard limits, scenario checks, and capital-protection rules.",
    meta: "Policy enforced",
  },
  {
    icon: ChartCandlestick,
    title: "Paper Trading",
    text: "Simulates orders, positions, and portfolio behavior in a controlled environment.",
    meta: "Safe iteration",
  },
  {
    icon: Cable,
    title: "Binance Integration",
    text: "Designed for authenticated market data and a future permissioned execution pipeline.",
    meta: "Exchange ready",
  },
  {
    icon: Bot,
    title: "OpenClaw Ready",
    text: "Built to connect autonomous agents with constrained, observable trading capabilities.",
    meta: "Agent native",
  },
];

export const architectureNodes = [
  { icon: MessageSquareText, label: "User / Telegram / OpenClaw", type: "Input" },
  { icon: Route, label: "AI Router", type: "Interpret" },
  { icon: Network, label: "Command Bus", type: "Coordinate" },
  { icon: Activity, label: "Analysis Service", type: "Analyze" },
  { icon: Layers3, label: "Multi-Timeframe Engine", type: "Context" },
  { icon: CircleGauge, label: "Indicator Engine", type: "Measure" },
  { icon: Radar, label: "Market Intelligence", type: "Synthesize" },
  { icon: BrainCircuit, label: "Decision Engine", type: "Decide" },
  { icon: ShieldCheck, label: "Risk Engine", type: "Protect" },
  { icon: TerminalSquare, label: "Paper / Binance / MT5", type: "Execute" },
];

export const roadmap = [
  { version: "v0.1", title: "Core Architecture", status: "Foundation" },
  { version: "v0.2", title: "Binance Integration", status: "Connectivity" },
  { version: "v0.3", title: "Market Analysis", status: "Intelligence" },
  { version: "v0.4", title: "Multi-Timeframe Intelligence", status: "Context" },
  { version: "v0.5", title: "Decision Engine", status: "Reasoning" },
  { version: "v0.6", title: "Paper Trading", status: "Simulation" },
  { version: "v0.7", title: "SMC Engine", status: "Structure" },
  { version: "v0.8", title: "Risk Engine", status: "Protection" },
  { version: "v1.0", title: "Autonomous Trading", status: "Evolution" },
];

export const stats = [
  { label: "System mode", value: "PAPER", tone: "blue" },
  { label: "Risk state", value: "GUARDED", tone: "gold" },
  { label: "Live execution", value: "LOCKED", tone: "slate" },
];

export const tickerItems = [
  { symbol: "BTC", price: "67,421.20", delta: "+2.41%" },
  { symbol: "ETH", price: "3,492.06", delta: "+1.78%" },
  { symbol: "SOL", price: "148.73", delta: "+4.12%" },
];

export const decisionChecks = [
  { label: "Market structure", value: "Bullish", icon: BarChart3 },
  { label: "MTF alignment", value: "4 / 5", icon: Layers3 },
  { label: "Risk validation", value: "Passed", icon: ShieldCheck },
  { label: "Final action", value: "Observe", icon: Sparkles },
];

export const intelligenceBars = [42, 51, 46, 62, 57, 71, 65, 78, 74, 88, 82, 94];

export const problemPoints = [
  {
    number: "01",
    title: "Indicators without context",
    text: "Most bots reduce complex markets to a crossover, threshold, or isolated signal.",
  },
  {
    number: "02",
    title: "Intelligence without action",
    text: "Most AI tools can discuss a chart, but cannot coordinate a reliable trading workflow.",
  },
  {
    number: "03",
    title: "Automation without memory",
    text: "Serious traders need persistent context, explicit risk policy, and controlled execution.",
  },
];
