"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const dynamic = 'force-dynamic';
import { 
  FileText, 
  Target, 
  Cpu, 
  History, 
  Users, 
  ExternalLink 
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const PillButton = ({ 
  children, 
  variant = "primary" 
}: { 
  children: React.ReactNode; 
  variant?: "primary" | "secondary" 
}) => (
  <button
    className={cn(
      "px-6 py-2.5 rounded-full font-medium transition-all active:scale-95 text-[15px]",
      variant === "primary" 
        ? "bg-[#0066cc] text-white hover:bg-[#0052a3]" 
        : "bg-white text-[#0066cc] border border-[#0066cc] hover:bg-gray-50"
    )}
  >
    {children}
  </button>
);

export default function AboutPage() {
  const [sections, setSections] = useState<Record<string, any>>({});

  useEffect(() => {
    fetch("/api/content?page=about")
      .then((r) => r.json())
      .then((data) => {
        const map: Record<string, any> = {};
        data.forEach((s: any) => {
          const parsed = s.jsonData ? JSON.parse(s.jsonData) : {};
          map[s.section] = {
            ...s,
            data: {
              events: parsed.events || [],
              members: parsed.members || [],
              docs: parsed.docs || [],
              valuesTitle: parsed.valuesTitle || "",
              valuesText: parsed.valuesText || "",
              ...parsed,
            },
          };
        });
        setSections(map);
      });
  }, []);

  const hero = sections.hero || { title: "О федерации", subtitle: "АНО «Федерация искусственного интеллекта ЯНАО»", data: { heroImage: "" } };
  const mission = sections.mission || { title: "Миссия", content: "", data: { valuesTitle: "Ценности", valuesText: "" } };
  const history = sections.history || { title: "История", data: { events: [] } };
  const team = sections.team || { title: "Команда", data: { members: [] } };
  const docs = sections.documents || { title: "Документы", data: { docs: [] } };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }
  };

  return (
    <div className="bg-white text-[#1d1d1f] font-['Inter',-apple-system,sans-serif] selection:bg-[#0066cc]/20">
      
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-white px-6">
        <div className="max-w-screen-xl w-full text-center">
          {hero.data?.heroImage && (
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              src={hero.data.heroImage}
              alt=""
              className="max-h-[200px] mx-auto mb-8 rounded-2xl object-contain"
            />
          )}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#0066cc] font-semibold tracking-tight mb-4 uppercase text-xs"
          >
            АНО «Федерация искусственного интеллекта ЯНАО»
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-[48px] md:text-[72px] font-bold tracking-tight leading-[1.1] mb-8"
          >
            {hero.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-4"
          >
            <PillButton variant="primary">Перейти к документам</PillButton>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <Target className="w-6 h-6 text-[#0066cc]" />
                </div>
                <h2 className="text-[32px] font-bold tracking-tight">{mission.title}</h2>
              </div>
              <p className="text-[17px] leading-[1.6] text-[#424245]">
                {mission.content}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <Cpu className="w-6 h-6 text-[#0066cc]" />
                </div>
                <h2 className="text-[32px] font-bold tracking-tight">{mission.data.valuesTitle || "Ценности"}</h2>
              </div>
              <p className="text-[17px] leading-[1.6] text-[#424245]">
                {mission.data.valuesText}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-16 justify-center">
            <History className="w-8 h-8 text-[#0066cc]" />
            <h2 className="text-[32px] font-bold tracking-tight">{history.title}</h2>
          </div>
          
          <div className="relative border-l-2 border-[#f5f5f7] ml-4 md:ml-auto">
            {history.data.events.map((item: any, idx: number) => (
              <motion.div 
                key={item.year}
                {...fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="mb-12 ml-8 relative"
              >
                <div className="absolute -left-[43px] top-1 p-2 bg-white rounded-full border-2 border-[#0066cc]">
                  <div className="w-2 h-2 rounded-full bg-[#0066cc]" />
                </div>
                <span className="text-[#0066cc] font-bold text-xl block mb-2">{item.year}</span>
                <h3 className="text-[21px] font-semibold mb-2">{item.title}</h3>
                <p className="text-[17px] text-[#424245] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-16 px-4">
            <Users className="w-8 h-8 text-[#0066cc]" />
            <h2 className="text-[32px] font-bold tracking-tight">{team.title}</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.data.members.map((member: any) => (
              <motion.div 
                key={member.name}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-[24px] shadow-sm flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 bg-[#f5f5f7] rounded-full mb-6 border border-gray-100 flex items-center justify-center overflow-hidden">
                  <Users className="w-10 h-10 text-gray-300" />
                </div>
                <h4 className="text-[19px] font-semibold mb-1">{member.name}</h4>
                <p className="text-[14px] text-[#86868b] mb-4 uppercase tracking-wider">{member.role}</p>
                <div className="w-full h-[1px] bg-gray-100 mb-4" />
                <p className="text-[14px] text-[#424245] line-clamp-3">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <FileText className="w-8 h-8 text-[#0066cc]" />
            <h2 className="text-[32px] font-bold tracking-tight">{docs.title}</h2>
          </div>
          
          <div className="space-y-4">
            {docs.data.docs.map((doc: any) => (
              <motion.a
                key={doc.name}
                href="#"
                whileHover={{ x: 10 }}
                className="flex items-center justify-between p-6 bg-[#f5f5f7] rounded-[18px] group transition-colors hover:bg-white border border-transparent hover:border-[#0066cc]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center group-hover:bg-[#0066cc]/10 shadow-sm transition-colors">
                    <FileText className="w-5 h-5 text-[#0066cc]" />
                  </div>
                  <span className="text-[17px] font-medium">{doc.name}</span>
                </div>
                <div className="flex items-center gap-2 text-[#86868b] group-hover:text-[#0066cc]">
                  <span className="text-sm font-medium">{doc.size}</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
