import React from "react";
import { ChatMessage as ChatMessageType } from "@/data/scenarios";
import { motion } from "framer-motion";
import { CheckCheck, FileText, CheckCircle2 } from "lucide-react";

interface ChatMessageProps {
  message: ChatMessageType;
  showSenderName?: boolean;
}

export function ChatMessageBubble({ message, showSenderName = false }: ChatMessageProps) {
  const isBot = message.isBot;
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`flex w-full mb-2 ${isBot ? "justify-start" : "justify-end"}`}
    >
      <div 
        className={`relative max-w-[85%] rounded-lg px-3 py-2 text-[15px] leading-snug shadow-sm ${
          isBot ? "bg-white text-slate-800 rounded-tl-none" : "bg-[#dcf8c6] text-slate-900 rounded-tr-none"
        }`}
      >
        {isBot && showSenderName && (
          <div className="font-bold text-[13px] text-[#0077BB] mb-1">
            TTT Bot
          </div>
        )}

        {/* Text Message */}
        {message.type === "text" && (
          <div className="whitespace-pre-wrap">{message.content}</div>
        )}

        {/* Document Message */}
        {message.type === "document" && (
          <div className="flex items-center gap-3 p-2 bg-black/5 rounded-md my-1 border border-black/5">
            <div className="w-10 h-10 bg-red-500 rounded flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{message.fileName}</p>
              <p className="text-xs text-slate-500 uppercase">PDF • 1.2 MB</p>
            </div>
          </div>
        )}

        {/* Card Data */}
        {message.type === "card" && message.cardData && (
          <div className="my-1 border-l-2 border-[#0077BB] pl-3 py-1">
            <div className="space-y-1.5">
              {message.cardData.map((item, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{item.label}</span>
                  <span className="text-sm font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* List Message */}
        {message.type === "list" && message.options && (
          <div className="mt-2 space-y-1">
            {message.options.map((opt, i) => (
              <div key={i} className="bg-white border border-[#0077BB]/20 text-[#0077BB] font-semibold text-center rounded py-2 px-3 cursor-pointer hover:bg-blue-50 transition-colors">
                {opt}
              </div>
            ))}
          </div>
        )}

        {/* Confirmation Message */}
        {message.type === "confirmation" && (
          <div className="mt-2 flex gap-2">
            <div className="flex-1 bg-white border border-[#25D366] text-[#25D366] font-semibold text-center rounded py-2 px-3 cursor-pointer hover:bg-green-50">
              {message.confirmText || "Confirm"}
            </div>
            <div className="flex-1 bg-white border border-slate-300 text-slate-600 font-semibold text-center rounded py-2 px-3 cursor-pointer hover:bg-slate-50">
              {message.cancelText || "Cancel"}
            </div>
          </div>
        )}

        {/* Success Message */}
        {message.type === "success" && (
          <div className="flex items-start gap-2 mt-1">
            <CheckCircle2 className="w-5 h-5 text-[#25D366] mt-0.5 flex-shrink-0" />
            <div>
              <p>{message.content}</p>
              {message.reference && (
                <p className="mt-1 font-mono text-sm font-bold bg-black/5 px-2 py-0.5 rounded inline-block">
                  {message.reference}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Timestamp */}
        <div className={`text-[11px] text-slate-500 text-right mt-1 -mb-1 flex justify-end items-center gap-1 ${
          message.type === "list" || message.type === "confirmation" ? "pt-1" : ""
        }`}>
          {timeStr}
          {!isBot && (
            <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" /> // WhatsApp blue double tick
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
      className="flex w-full justify-start mb-2"
    >
      <div className="bg-white rounded-lg px-4 py-3 shadow-sm rounded-tl-none flex items-center gap-1.5 w-16 h-10">
        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
        <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
      </div>
    </motion.div>
  );
}
