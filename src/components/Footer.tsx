import React from "react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500 py-8 text-center text-sm font-medium border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <span>TTT WhatsApp AI Bot — Internal Documentation</span>
        <div className="flex gap-4">
          <span>Version 1.0</span>
          <span>{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
      </div>
    </footer>
  );
}
