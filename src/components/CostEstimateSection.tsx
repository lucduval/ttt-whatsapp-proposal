import React from "react";
import { Calculator, TrendingUp, ShieldCheck } from "lucide-react";

export function CostEstimateSection() {
  const rampUpData = [
    { month: "April", msgs: "100", sessions: "~30", waCost: "R0 (Free)", aiCost: "R3", base: "R810", total: "R813" },
    { month: "May", msgs: "500", sessions: "~150", waCost: "R0 (Free)", aiCost: "R15", base: "R810", total: "R825" },
    { month: "June", msgs: "1,000", sessions: "~300", waCost: "R0 (Free)", aiCost: "R30", base: "R810", total: "R840" },
    { month: "July", msgs: "2,500", sessions: "~750", waCost: "R0 (Free)", aiCost: "R75", base: "R810", total: "R885" },
    { month: "August", msgs: "5,000", sessions: "~1,500", waCost: "R140", aiCost: "R150", base: "R810", total: "R1,100" },
    { month: "September", msgs: "10,000", sessions: "~3,000", waCost: "R560", aiCost: "R300", base: "R810", total: "R1,670" },
    { month: "October", msgs: "20,000", sessions: "~6,000", waCost: "R1,400", aiCost: "R600", base: "R810", total: "R2,810" },
    { month: "November", msgs: "35,000", sessions: "~10,600", waCost: "R2,688", aiCost: "R1,050", base: "R810", total: "R4,548" },
    { month: "December", msgs: "50,000", sessions: "~15,000", waCost: "R3,920", aiCost: "R1,500", base: "R810", total: "R6,230" },
  ];

  return (
    <section className="py-24 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calculator className="w-8 h-8 text-[#0077BB]" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Cost Estimates & Scaling</h2>
          </div>
          <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto">
            A conservative 2026 ramp-up projection into your 15k client base. 
            Estimated in <span className="font-bold text-slate-800">ZAR</span> with South African API rates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-[#25D366]/10 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-[#25D366]" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">WhatsApp API (Meta)</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                The first 1,000 user-initiated sessions each month are completely free. Afterwards, Meta charges ~R0.28 per 24-hour window.
              </p>
            </div>
          </div>
          
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-[#0077BB]/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#0077BB]" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">AI Processing</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Optimized high-speed LLMs (e.g. GPT-4o-mini / Haiku) cost incredibly little, averaging ~R0.03 per generated reply including context reading.
              </p>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Infrastructure Base</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                A fixed base of R810/mo covers Supabase Pro ($25) and Vercel Pro ($20) to ensure the database and Webhooks never go to sleep.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-600 text-sm uppercase tracking-wider">
                  <th className="p-4 pl-6 font-semibold">Month (2026)</th>
                  <th className="p-4 font-semibold">Messages</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Meta API Cost</th>
                  <th className="p-4 font-semibold">AI Cost</th>
                  <th className="p-4 font-semibold">Infra Base</th>
                  <th className="p-4 pr-6 font-bold text-right">Total (ZAR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rampUpData.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 pl-6 font-medium text-slate-900">{row.month}</td>
                    <td className="p-4 text-slate-600 font-medium">
                      {row.msgs} <span className="text-xs text-slate-400 block font-normal">{row.sessions} sessions</span>
                    </td>
                    <td className="p-4 text-slate-600">
                      <span className={row.waCost.includes("Free") ? "text-[#25D366] font-medium bg-[#25D366]/10 px-2 py-1 rounded-md text-xs" : ""}>
                        {row.waCost}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">{row.aiCost}</td>
                    <td className="p-4 text-slate-600">{row.base}</td>
                    <td className="p-4 pr-6 text-right font-bold tracking-tight text-[#0077BB]">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
          <p>This estimate acts as a conservative guideline modeling progressive adoption among the 15,000 client base.</p>
        </div>

      </div>
    </section>
  );
}
