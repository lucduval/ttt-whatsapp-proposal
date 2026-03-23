"use client";

import React, { useEffect, useState } from "react";
import { userTypes } from "@/data/scenarios";
import { User, Star, Briefcase, HelpCircle } from "lucide-react";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "User": return <User className="w-4 h-4" />;
    case "Star": return <Star className="w-4 h-4" />;
    case "Briefcase": return <Briefcase className="w-4 h-4" />;
    case "HelpCircle": return <HelpCircle className="w-4 h-4" />;
    default: return null;
  }
};

export function UserTypeTabs() {
  const [activeTab, setActiveTab] = useState<string>("client");

  useEffect(() => {
    const handleScroll = () => {
      const sections = userTypes.map((u) => document.getElementById(u.id));
      let currentId = activeTab;

      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          // If the section is near the top of the viewport
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentId = section.id;
          }
        }
      }

      if (currentId !== activeTab) {
        setActiveTab(currentId);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab]);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      const y = section.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex flex-wrap gap-2 md:gap-4">
          {userTypes.map((u) => {
            const isActive = activeTab === u.id;
            return (
              <button
                key={u.id}
                onClick={() => scrollToSection(u.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#0077BB] text-white shadow-md shadow-brand-primary/20"
                    : "bg-white text-[#0077BB] border border-[#0077BB]/30 hover:bg-slate-50"
                }`}
              >
                {getIcon(u.icon)}
                {u.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
