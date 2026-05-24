"use client";

import React, { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Cpu, 
  Leaf, 
  GraduationCap, 
  Settings, 
  Mail, 
  ChevronRight,
  Snowflake
} from "lucide-react";
import { motion } from "framer-motion";
import AiBackground from "@/components/AiBackground";

export default function YanaoiPage() {
  const [heroData, setHeroData] = useState({ title: "Федерация искусственного интеллекта ЯНАО", subtitle: "Технологическая экосистема будущего Арктики", btn1: "О фонде", btn2: "Проекты" });
  const [missionData, setMissionData] = useState({ title: "Миссия и показатели", stats: [{ value: "12", label: "Проектов" }, { value: "800+", label: "Специалистов" }, { value: "4", label: "Направления" }, { value: "2021", label: "Год основания" }] });
  const [directionsData, setDirectionsData] = useState({ title: "Направления развития", items: [] as { icon: string; title: string; desc: string; image?: string }[] });

  useEffect(() => {
    fetch("/api/content?page=home")
      .then((r) => r.json())
      .then((sections) => {
        const hero = sections.find((s: any) => s.section === "hero");
        const mission = sections.find((s: any) => s.section === "mission");
        const directions = sections.find((s: any) => s.section === "directions");
        if (hero) {
          const j = hero.jsonData ? JSON.parse(hero.jsonData) : {};
          setHeroData({ title: hero.title || "", subtitle: hero.subtitle || "", btn1: j.btn1 || "", btn2: j.btn2 || "" });
        }
        if (mission && mission.jsonData) {
          const j = JSON.parse(mission.jsonData);
          setMissionData({ title: mission.title || "", stats: Array.isArray(j.stats) ? j.stats : [] });
        }
        if (directions && directions.jsonData) {
          const j = JSON.parse(directions.jsonData);
          setDirectionsData({ title: directions.title || "", items: Array.isArray(j.items) ? j.items : [] });
        } else {
          setDirectionsData({ title: "Направления развития", items: [{ icon: "Cpu", title: "AI в промышленности", desc: "Предиктивная аналитика" }, { icon: "Leaf", title: "AI в экологии", desc: "Мониторинг среды" }, { icon: "GraduationCap", title: "AI в образовании", desc: "Подготовка кадров" }, { icon: "Settings", title: "AI в управлении", desc: "Цифровизация госсектора" }] });
        }
        if (mission && mission.jsonData) {
          const j = JSON.parse(mission.jsonData);
          setMissionData({ title: mission.title || missionData.title, stats: j.stats || missionData.stats });
        }
        if (directions && directions.jsonData) {
          const j = JSON.parse(directions.jsonData);
          setDirectionsData({ title: directions.title || directionsData.title, items: j.items || [] });
        } else {
          setDirectionsData({ title: "Направления развития", items: [{ icon: "Cpu", title: "AI в промышленности", desc: "Предиктивная аналитика для нефтегазового сектора Арктики" }, { icon: "Leaf", title: "AI в экологии", desc: "Мониторинг арктической среды" }, { icon: "GraduationCap", title: "AI в образовании", desc: "Подготовка кадров для северных регионов" }, { icon: "Settings", title: "AI в управлении", desc: "Цифровизация государственного сектора" }] });
        }
      })
      .catch(() => {});
  }, []);

  const iconMap: Record<string, React.ElementType> = { Cpu, Leaf, GraduationCap, Settings };

  return (
    <main className="font-sans antialiased text-[#1d1d1f] selection:bg-[#0066cc] selection:text-white">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-center px-6 overflow-hidden bg-[#0a0a0f]">
        
        <AiBackground />
        
        <div className="relative z-10 max-w-[800px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-[56px] font-[600] leading-[1.07] tracking-tight text-white mb-6">
              {heroData.title}
            </h1>
            <p className="text-[21px] font-[400] leading-[1.47] text-white/80 mb-10 max-w-[600px] mx-auto">
              {heroData.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#0066cc] text-white px-[22px] py-[11px] rounded-[9999px] text-[17px] font-[600] transition-transform hover:scale-[1.02] active:scale-[0.98]">
                {heroData.btn1 || "О фонде"}
              </button>
              <button className="bg-transparent border border-white text-white px-[22px] py-[11px] rounded-[9999px] text-[17px] font-[600] hover:bg-white/10 transition-colors">
                {heroData.btn2 || "Проекты"}
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <ArrowRight className="rotate-90" size={24} />
        </div>
      </section>

      {/* SECTION 2: MISSION (TILE PARCHMENT) */}
      <section className="bg-[#f5f5f7] py-[80px] px-6">
        <div className="max-w-[1200px] mx-auto text-center mb-16">
          <h2 className="text-[40px] font-[600] leading-[1.1] mb-4">{missionData.title}</h2>
        </div>
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
          {missionData.stats.map((item, i) => (
            <div key={i} className="bg-white p-[40px] rounded-[18px] text-center">
              <span className="block text-[48px] font-[600] text-[#0066cc] mb-2">{item.value}</span>
              <span className="text-[14px] text-[#333333] tracking-widest uppercase">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: DIRECTIONS (TILE LIGHT) */}
      <section className="bg-white py-[80px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[40px] font-[600] leading-[1.1] mb-12">{directionsData.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {directionsData.items.map((dir, i) => {
              const Icon = iconMap[dir.icon] || Cpu;
              return (
              <div key={i} className="group p-[60px] bg-[#f5f5f7] rounded-[18px] transition-all hover:bg-[#0066cc] hover:text-white flex flex-col">
                <div className="mb-6 h-[48px] flex items-center">
                  {dir.image ? (
                    <img src={dir.image} alt={dir.title} className="h-full w-auto object-contain rounded-lg" />
                  ) : (
                    <div className="text-[#0066cc] group-hover:text-white transition-colors">
                      <Icon size={40} />
                    </div>
                  )}
                </div>
                <h3 className="text-[24px] font-[600] mb-4">{dir.title}</h3>
                <p className="text-[17px] opacity-80">{dir.desc}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: PROJECTS (TILE DARK) */}
      <section className="bg-[#272729] py-[80px] px-6 text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-[40px] font-[600] leading-[1.1]">Ключевые проекты</h2>
            <button className="text-[#2997ff] flex items-center gap-1 font-[400] text-[17px] hover:underline">
              Все проекты <ChevronRight size={18} />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex flex-col md:flex-row bg-[#1d1d1f] rounded-[18px] overflow-hidden group cursor-pointer">
                <div className="w-full md:w-[400px] h-[300px] bg-[#333333] relative overflow-hidden">
                   <div className="absolute inset-0 bg-[#0066cc]/10 group-hover:bg-[#0066cc]/20 transition-colors" />
                   <Snowflake className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10" size={120} />
                </div>
                <div className="p-[40px] flex flex-col justify-center">
                  <span className="text-[#2997ff] text-[14px] font-[600] uppercase tracking-wider mb-4">[Категория проекта]</span>
                  <h3 className="text-[28px] font-[600] mb-4">[Название масштабного арктического ИИ-проекта {item}]</h3>
                  <p className="text-white/60 text-[17px]">
                    [Краткое описание технологического решения и его значимости для Ямало-Ненецкого автономного округа]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: NEWS (TILE LIGHT) */}
      <section className="bg-white py-[80px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[40px] font-[600] leading-[1.1] mb-12">Новости и события</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((news) => (
              <div key={news} className="group cursor-pointer">
                <div className="aspect-[16/10] bg-[#f5f5f7] rounded-[18px] mb-6 overflow-hidden">
                   <div className="w-full h-full bg-[#e0e0e0] group-hover:scale-105 transition-transform duration-500" />
                </div>
                <span className="text-[14px] text-[#333333] mb-2 block">[00.00.2024]</span>
                <h3 className="text-[20px] font-[600] leading-tight mb-2 group-hover:text-[#0066cc] transition-colors">[Заголовок актуальной новости федерации {news}]</h3>
                <p className="text-[17px] text-[#333333] line-clamp-2">[Анонс или краткое содержание информационного повода...]</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CONTACTS (TILE PARCHMENT) */}
      <section className="bg-[#f5f5f7] py-[80px] px-6">
        <div className="max-w-[700px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[40px] font-[600] leading-[1.1] mb-4">Присоединиться</h2>
            <p className="text-[17px] text-[#333333]">Оставьте заявку на сотрудничество или станьте резидентом экосистемы</p>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="[Ваше имя]" 
              className="w-full px-6 py-4 bg-white rounded-[12px] border border-[#e0e0e0] focus:border-[#0066cc] focus:outline-none transition-colors" 
            />
            <input 
              type="email" 
              placeholder="[Электронная почта]" 
              className="w-full px-6 py-4 bg-white rounded-[12px] border border-[#e0e0e0] focus:border-[#0066cc] focus:outline-none transition-colors" 
            />
            <textarea 
              rows={4} 
              placeholder="[Сообщение]" 
              className="w-full px-6 py-4 bg-white rounded-[12px] border border-[#e0e0e0] focus:border-[#0066cc] focus:outline-none transition-colors"
            />
            <button className="w-full bg-[#0066cc] text-white py-[14px] rounded-[9999px] text-[17px] font-[600] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              <Mail size={18} /> [Отправить заявку]
            </button>
          </form>
        </div>
      </section>

      {/* SECTION 7: FOOTER */}
      <footer className="bg-[#f5f5f7] border-t border-[#e0e0e0] pt-[64px] pb-[40px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 font-[600] text-[20px] mb-6">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <Snowflake className="text-white" size={16} />
                </div>
                ФИИ ЯНАО
              </div>
              <p className="text-[14px] leading-relaxed text-[#333333]/70">
                Автономная некоммерческая организация содействия развитию искусственного интеллекта в Арктическом регионе.
              </p>
            </div>
            <div>
              <h4 className="font-[600] mb-6 text-[14px] uppercase tracking-wider">[Навигация]</h4>
              <ul className="space-y-4 text-[14px] text-[#333333]">
                <li><a href="#" className="hover:text-[#0066cc]">[Миссия]</a></li>
                <li><a href="#" className="hover:text-[#0066cc]">[Проекты]</a></li>
                <li><a href="#" className="hover:text-[#0066cc]">[Направления]</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-[600] mb-6 text-[14px] uppercase tracking-wider">[Документы]</h4>
              <ul className="space-y-4 text-[14px] text-[#333333]">
                <li><a href="#" className="hover:text-[#0066cc]">[Устав]</a></li>
                <li><a href="#" className="hover:text-[#0066cc]">[Политика конфиденциальности]</a></li>
                <li><a href="#" className="hover:text-[#0066cc]">[Отчетность]</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-[600] mb-6 text-[14px] uppercase tracking-wider">[Контакты]</h4>
              <ul className="space-y-4 text-[14px] text-[#333333]">
                <li>[Адрес, г. Салехард]</li>
                <li>[Email для связи]</li>
                <li>[Телефон]</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-[#e0e0e0] flex flex-col md:flex-row justify-between text-[12px] text-[#333333]/50">
            <span>&copy; {new Date().getFullYear()} [Федерация ИИ ЯНАО]. [Все права защищены].</span>
            <div className="flex gap-6 mt-4 md:mt-0">
              <span className="hover:text-[#0066cc] cursor-pointer">[Сделано в Арктике]</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
