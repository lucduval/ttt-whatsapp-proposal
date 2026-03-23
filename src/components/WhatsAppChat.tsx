"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChatMessage as ChatMessageType } from "@/data/scenarios";
import { ChatMessageBubble, TypingIndicator } from "./ChatMessage";
import { ArrowLeft, MoreVertical, Phone, Video } from "lucide-react";
import { AnimatePresence } from "framer-motion";

export function WhatsAppChat({ chatSimulation }: { chatSimulation: ChatMessageType[] }) {
  const [visibleMessages, setVisibleMessages] = useState<ChatMessageType[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleMessages([]);
    setIsTyping(false);
    let mounted = true;
    let timeout: NodeJS.Timeout;

    const playNext = async (currentIndex: number) => {
      if (!mounted) return;
      if (currentIndex >= chatSimulation.length) {
        setIsTyping(false);
        return;
      }

      const nextMsg = chatSimulation[currentIndex];

      if (nextMsg.isBot) {
        setIsTyping(true);
        timeout = setTimeout(() => {
          if (!mounted) return;
          setIsTyping(false);
          setVisibleMessages(prev => [...prev, nextMsg]);
          playNext(currentIndex + 1);
        }, nextMsg.delayMs || 1200);
      } else {
        timeout = setTimeout(() => {
          if (!mounted) return;
          setVisibleMessages(prev => [...prev, nextMsg]);
          playNext(currentIndex + 1);
        }, nextMsg.delayMs || 700);
      }
    };

    // Small delay before starting
    timeout = setTimeout(() => {
      playNext(0);
    }, 500);

    return () => {
      mounted = false;
      clearTimeout(timeout);
    };
  }, [chatSimulation]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages, isTyping]);

  return (
    <div className="w-full h-[600px] sm:h-[700px] flex flex-col bg-[#e5ddd5] rounded-[2.5rem] overflow-hidden border-[8px] border-slate-900 relative shadow-2xl shrink-0">
      
      {/* Notch / Dynamic Island */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-3xl z-20"></div>

      {/* Header */}
      <div className="bg-[#008069] text-white px-4 py-3 flex items-center gap-3 relative z-10 pt-10">
        <ArrowLeft className="w-5 h-5 cursor-pointer" />
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-[#008069] font-bold text-xs tracking-tighter">TTT</span>
        </div>
        <div className="flex-1 leading-tight">
          <h3 className="font-semibold text-base">TTT Bot</h3>
          <p className="text-white/80 text-xs">bot</p>
        </div>
        <Video className="w-5 h-5 opacity-80" />
        <Phone className="w-5 h-5 opacity-80" />
        <MoreVertical className="w-5 h-5 opacity-80" />
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 relative custom-scrollbar scroll-smooth bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/86/WhatsApp_Chat_Background.png')] bg-cover bg-center"
      >
        <div className="bg-[#e1f3fb] text-slate-600 text-[11px] font-medium text-center mx-auto rounded-md px-3 py-1.5 w-max mb-6 max-w-[90%] shadow-sm">
          Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.
        </div>

        <div className="flex flex-col">
          <AnimatePresence>
            {visibleMessages.map((msg, idx) => {
              const prevMsg = visibleMessages[idx - 1];
              const showSenderName = msg.isBot && (!prevMsg || !prevMsg.isBot);
              return (
                <ChatMessageBubble 
                  key={msg.id} 
                  message={msg} 
                  showSenderName={showSenderName} 
                />
              );
            })}
            {isTyping && <TypingIndicator key="typing" />}
          </AnimatePresence>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-[#f0f2f5] px-2 py-2.5 flex items-center gap-2 relative z-10">
        <div className="flex-1 bg-white rounded-full px-4 py-2 text-[15px] text-slate-400 font-medium flex items-center gap-2">
          <span>Message</span>
        </div>
        <div className="w-10 h-10 bg-[#008069] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm text-white">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M12 19a1.5 1.5 0 0 1-1.47-1.28L10.4 13 5.3 12.9a1.5 1.5 0 0 1-.2-2.96l.16-.02L20.8 4a1.5 1.5 0 0 1 2.06 1.83l-.04.14-5.3 15.6a1.5 1.5 0 0 1-2.92.1l-.04-.15-.55-2.5-.02-.02z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
