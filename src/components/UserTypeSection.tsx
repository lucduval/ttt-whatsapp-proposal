"use client";

import React from "react";
import { UserType, Tool } from "@/data/scenarios";
import { ToolCard } from "./ToolCard";
import { ArrowRight } from "lucide-react";

interface UserTypeSectionProps {
  userType: UserType;
  tools: Tool[];
  onViewDemo: (tool: Tool) => void;
}

export function UserTypeSection({ userType, tools, onViewDemo }: UserTypeSectionProps) {
  const getBadgeColor = (type: string) => {
    switch (type) {
      case "client": return "bg-blue-100 text-blue-800";
      case "lead": return "bg-amber-100 text-amber-800";
      case "staff": return "bg-teal-100 text-teal-800";
      case "unknown": return "bg-slate-200 text-slate-800";
      default: return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <section id={userType.id} className="py-24 border-b border-slate-200 last:border-0 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              {userType.label}
            </h2>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getBadgeColor(userType.badgeType)}`}>
              {userType.badgeType}
            </span>
          </div>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            {userType.description}
          </p>
        </div>

        {/* Identification Flow */}
        <div className="mb-12 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Identification Flow</h3>
          <div className="flex flex-wrap items-center gap-2 md:gap-4">
            {userType.identificationFlow.map((step, i) => (
              <React.Fragment key={i}>
                <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700">
                  {step}
                </div>
                {i < userType.identificationFlow.length - 1 && (
                  <ArrowRight className="w-5 h-5 text-slate-300 flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <ToolCard key={tool.id} tool={tool} onViewDemo={onViewDemo} />
          ))}
        </div>

      </div>
    </section>
  );
}
