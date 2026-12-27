import Link from "next/link";
import { Calculator, ChartNoAxesCombined, Fuel, Gauge, Truck, Wallet, ArrowUpRight, type LucideIcon } from "lucide-react";

type Tool = {
  name: string;
  description: string;
  icon: LucideIcon;
  shortName?: string;
  href?: string;
};

export const truckingTools: Tool[] = [
  {
    name: "Trucking Cost Per Mile Calculator",
    shortName: "Cost Per Mile Calculator",
    description: "Operating costs and break-even freight rates.",
    icon: Calculator,
    href: "/tools/trucking-cost-per-mile-calculator",
  },
  {
    name: "Trucking Trip Profit Calculator",
    shortName: "Trip Profit Calculator",
    description: "Estimate profit or loss on individual loads.",
    icon: ChartNoAxesCombined,
    href: "/tools/trucking-trip-profit-calculator",
  },
  {
    name: "Fuel Surcharge Calculator",
    description: "Calculate fuel surcharges per mile and load.",
    icon: Fuel,
    href: "/tools/fuel-surcharge-calculator",
  },
  {
    name: "Deadhead Cost Calculator",
    description: "Estimate empty-mile costs and their impact on trip profit.",
    icon: Truck,
    href: "/tools/deadhead-cost-calculator",
  },
  {
    name: "Fuel Cost Calculator",
    description: "Estimate gas or diesel trip costs for any vehicle, plus detailed truck fuel budgets.",
    icon: Gauge,
    href: "/tools/trucking-fuel-cost-calculator",
  },
  {
    name: "Truck Payment Calculator",
    description: "Estimate truck and trailer payments, interest and payoff schedules.",
    icon: Wallet,
    href: "/tools/truck-payment-calculator",
  },
];

export const availableTools = truckingTools.filter((tool) => tool.href);
export default function TruckingToolsGrid() {
  return (
    <>
      <Link href="/diesel-prices" className="group mb-3 flex items-center justify-between gap-3 rounded-2xl border border-orange-400/50 bg-gradient-to-r from-slate-900 to-slate-800 p-4 hover:border-orange-300 focus-visible:outline-2 focus-visible:outline-orange-400 sm:mb-5 sm:p-6">
        <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4"><Fuel aria-hidden="true" className="mt-1 h-7 w-7 shrink-0 text-orange-400 sm:mt-0 sm:h-9 sm:w-9"/><div><h3 className="text-lg font-black text-white sm:text-2xl">Diesel Prices &amp; Fuel Surcharge Tracker</h3><p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">Weekly EIA data, interactive state map, price history and fuel estimates.</p></div></div>
        <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-orange-300 transition-transform group-hover:translate-x-0.5 sm:h-6 sm:w-6"/>
      </Link>
      <div className="grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-3 lg:gap-5">
            {truckingTools.map((tool) => (
              <article key={tool.name} className="min-w-0">
                {tool.href ? (
                  <Link
                    href={tool.href}
                    aria-label={`Open ${tool.name}`}
                    className="group flex h-full min-w-0 flex-col rounded-2xl border border-emerald-700/70 bg-slate-900 p-3 transition-colors hover:border-orange-400 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:rounded-3xl sm:p-6"
                  >
                    <ToolCardContent tool={tool} />
                  </Link>
                ) : (
                  <div className="flex h-full min-w-0 flex-col rounded-2xl border border-slate-700 bg-slate-900 p-3 sm:rounded-3xl sm:p-6">
                    <ToolCardContent tool={tool} />
                  </div>
                )}
              </article>
            ))}
          </div>
    </>
  );
}

function ToolCardContent({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <>
      <div className="flex items-start justify-between gap-1">
        <Icon aria-hidden="true" strokeWidth={1.8} className={`h-6 w-6 shrink-0 sm:h-8 sm:w-8 ${tool.href ? "text-emerald-400" : "text-slate-400"}`} />
        {tool.href && <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-orange-400 sm:h-5 sm:w-5" />}
      </div>
      <h3 className="mt-3 break-words text-[15px] font-bold leading-[1.3] tracking-tight text-white sm:mt-5 sm:text-xl lg:text-2xl">{tool.shortName ?? tool.name}</h3>
      <p className="mt-2 flex-1 text-[13px] leading-[1.5] text-slate-300 sm:mt-3 sm:text-base sm:leading-7">{tool.description}</p>
      <div className="mt-3 sm:mt-5">
        <span className={`inline-flex max-w-full items-center rounded-full px-2 py-1 text-[11px] font-semibold leading-none sm:px-3 sm:py-1.5 sm:text-xs ${tool.href ? "bg-emerald-950 text-emerald-300 ring-1 ring-inset ring-emerald-800/60" : "bg-slate-800 text-slate-300 ring-1 ring-inset ring-slate-700"}`}>
          {tool.href ? "Available" : "Coming soon"}
        </span>
      </div>
    </>
  );
}
