"use client";

import React, { useState } from "react";
import { Hero } from "@/components/Hero";
import { UserTypeTabs } from "@/components/UserTypeTabs";
import { UserTypeSection } from "@/components/UserTypeSection";
import { ToolModal } from "@/components/ToolModal";
import { SummarySection } from "@/components/SummarySection";
import { CostEstimateSection } from "@/components/CostEstimateSection";
import { Footer } from "@/components/Footer";
import { userTypes, tools, Tool } from "@/data/scenarios";

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

  return (
    <main className="min-h-screen flex flex-col">
      <Hero />
      <UserTypeTabs />
      
      <div className="flex-1">
        {userTypes.map((userType) => {
          const typeTools = tools.filter((t) => t.userTypeId === userType.id);
          return (
            <UserTypeSection 
              key={userType.id}
              userType={userType}
              tools={typeTools}
              onViewDemo={(tool) => setSelectedTool(tool)}
            />
          );
        })}
      </div>

      <SummarySection totalTools={tools.length} />
      <CostEstimateSection />
      <Footer />

      <ToolModal 
        tool={selectedTool} 
        isOpen={!!selectedTool} 
        onClose={() => setSelectedTool(null)} 
      />
    </main>
  );
}
