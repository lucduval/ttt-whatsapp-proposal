import React from "react";
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full bg-gradient-to-br from-[#0168A2] to-[#005a8e] text-white pt-20 pb-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-start relative z-10">
        
        {/* Logo Placeholder */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0168A2] font-bold text-xl tracking-tighter">
            TTT
          </div>
          <span className="text-white/80 font-medium tracking-wide text-sm uppercase">Prototype</span>
        </div>

        {/* Headline */}
        <div className="flex items-center gap-4 mb-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            TTT WhatsApp AI Bot
          </h1>
          <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/20">
            <MessageCircle className="w-7 h-7 text-white fill-white" />
          </div>
        </div>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-blue-100 max-w-2xl font-medium mb-10">
          Intelligent client and staff assistance — available 24/7, fully connected to Dynamics 365
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap gap-3">
          {["15,000 Clients", "100+ Staff", "24/7 Available", "5 Integrations"].map((stat, i) => (
            <div key={i} className="px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-semibold text-white">
              {stat}
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
         <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] rounded-full mix-blend-overlay bg-white blur-3xl" />
      </div>
    </section>
  );
}
