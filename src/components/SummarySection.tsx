import React from "react";
import { ArrowRight, Smartphone, RefreshCw, FileText, Blocks } from "lucide-react";

export function SummarySection({ totalTools }: { totalTools: number }) {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">How it all connects</h2>
          <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">
            A secure, frictionless architecture binding WhatsApp directly into the existing Microsoft ecosystem.
          </p>
        </div>

        {/* Flow Diagram */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-20 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/20 mb-3">
              <Smartphone className="w-8 h-8 text-white fill-white" />
            </div>
            <span className="font-bold text-sm uppercase tracking-wide">WhatsApp</span>
          </div>
          
          <ArrowRight className="w-8 h-8 text-slate-500 rotate-90 md:rotate-0" />
          
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-[#0077BB] rounded-full flex items-center justify-center shadow-lg shadow-[#0077BB]/20 mb-3 border-4 border-slate-900 border-opacity-50">
              <span className="font-bold text-xl tracking-tighter">TTT Bot</span>
            </div>
            <span className="text-slate-300 font-medium text-sm text-center">AI Orchestration<br/>(OpenAI + Azure)</span>
          </div>
          
          <ArrowRight className="w-8 h-8 text-slate-500 rotate-90 md:rotate-0" />
          
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <div className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-center font-bold text-sm">
              Dynamics 365
            </div>
            <div className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-center font-bold text-sm">
              SharePoint
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700">
            <Blocks className="w-8 h-8 text-[#0077BB] mb-4" />
            <h3 className="text-3xl font-bold mb-1">{totalTools}</h3>
            <p className="text-slate-400 text-sm font-medium">Tools Built</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700">
            <Smartphone className="w-8 h-8 text-[#25D366] mb-4" />
            <h3 className="text-3xl font-bold mb-1">4</h3>
            <p className="text-slate-400 text-sm font-medium">User Journeys</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700">
            <RefreshCw className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-3xl font-bold mb-1">Live</h3>
            <p className="text-slate-400 text-sm font-medium">CRM Sync</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700">
            <FileText className="w-8 h-8 text-amber-400 mb-4" />
            <h3 className="text-3xl font-bold mb-1">Any</h3>
            <p className="text-slate-400 text-sm font-medium">Document Supp.</p>
          </div>
        </div>

      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] bg-[#0077BB]/10 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
