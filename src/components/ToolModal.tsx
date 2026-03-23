import React from "react";
import { Tool } from "@/data/scenarios";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { WhatsAppChat } from "./WhatsAppChat";
import { getToolIcon } from "./ToolCard";
import { Badge } from "@/components/ui/badge";

interface ToolModalProps {
  tool: Tool | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ToolModal({ tool, isOpen, onClose }: ToolModalProps) {
  if (!tool) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[95vw] md:max-w-5xl h-[95vh] md:h-[800px] p-0 overflow-y-auto md:overflow-hidden bg-slate-50 border-0 flex flex-col md:flex-row rounded-3xl">
        <DialogTitle className="sr-only">{tool.name} simulation</DialogTitle>
        <DialogDescription className="sr-only">{tool.description}</DialogDescription>
        
        {/* Left Side: Details */}
        <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center bg-white border-b md:border-b-0 md:border-r border-slate-200 order-2 md:order-1 shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-[#0077BB]/10 text-[#0077BB] flex items-center justify-center mb-6">
            {getToolIcon(tool.icon, "w-8 h-8")}
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">
            {tool.name}
          </h2>
          
          <p className="text-lg text-slate-600 font-medium mb-8 leading-relaxed">
            {tool.description}
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Tool Type</h4>
              <Badge variant={
                tool.badge === "CRM Write" ? "default" :
                tool.badge === "CRM Read" ? "secondary" :
                tool.badge === "Document" ? "outline" : "destructive"
              } className="text-sm py-1 px-3">
                {tool.badge}
              </Badge>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Systems Touched</h4>
              <div className="flex flex-wrap gap-2">
                {tool.systemsTouched.map((sys, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-md font-semibold text-sm border border-slate-200">
                    {sys}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Available For</h4>
              <span className="inline-flex items-center gap-2 bg-[#0077BB]/5 border border-[#0077BB]/20 text-[#0077BB] font-bold px-3 py-1 rounded-full text-sm capitalize">
                {tool.userTypeId.replace("-", " ")}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Phone Sim */}
        <div className="w-full md:w-[55%] bg-slate-100 flex items-center justify-center p-6 md:p-12 order-1 md:order-2 shrink-0 md:h-full">
           <div className="w-full max-w-[380px] origin-top md:scale-100 transition-transform">
             <WhatsAppChat chatSimulation={tool.chatSimulation} />
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
