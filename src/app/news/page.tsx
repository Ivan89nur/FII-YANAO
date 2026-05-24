"use client";

import React, { useState, useEffect } from 'react';
import { ChevronRight, Calendar, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NewsItem {
  id: string;
  date: string;
  year: string;
  title: string;
  excerpt: string;
  category?: string;
}

const YEARS = ["Все", "2024", "2023", "2022"];

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeYear, setActiveYear] = useState("Все");

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then((data) => setNews(data))
      .finally(() => setLoading(false));
  }, []);

  const filteredNews = activeYear === "Все" 
    ? news 
    : news.filter(item => item.year === activeYear);

  return (
    <div className="min-h-screen bg-[#f5f5f7] font-['Inter',sans-serif] text-[#1d1d1f] antialiased selection:bg-[#0066cc]/20">
      
      <section className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:text-left"
        >
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight mb-6">
            Новости и события
          </h1>
          <p className="text-[17px] leading-relaxed text-[#86868b] max-w-2xl mb-12">
            Развитие искусственного интеллекта в Арктическом регионе: 
            научные открытия, технологические релизы и ключевые мероприятия ФИИ ЯНАО.
          </p>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {YEARS.map((year) => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`
                  px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeYear === year 
                    ? "bg-[#0066cc] text-white shadow-md" 
                    : "bg-white border border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#e8e8ed]"}
                `}
              >
                {year}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="pb-32 px-6 max-w-7xl mx-auto">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredNews.map((news) => (
              <motion.article
                key={news.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: "circOut" }}
                className="group relative flex flex-col h-full p-8 bg-white border border-[#d2d2d7]/50 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-black/5 transition-all duration-500"
              >
                <div className="flex items-center gap-2 mb-6 text-[13px] font-medium text-[#86868b] tracking-wider uppercase">
                  <Calendar size={14} strokeWidth={2.5} />
                  <span>{news.date}</span>
                  <span className="mx-1">•</span>
                  <span>{news.year}</span>
                </div>

                <h3 className="text-[22px] font-semibold tracking-tight leading-snug mb-4 group-hover:text-[#0066cc] transition-colors duration-300">
                  {news.title}
                </h3>

                <p className="text-[15px] leading-relaxed text-[#424245] mb-8 flex-grow">
                  {news.excerpt}
                </p>

                <div className="pt-6 border-t border-[#f5f5f7] flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#0066cc] flex items-center gap-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    Подробнее <ChevronRight size={16} />
                  </span>
                  <ArrowUpRight 
                    size={20} 
                    className="text-[#d2d2d7] group-hover:text-[#0066cc] transition-colors duration-300" 
                  />
                </div>

                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0066cc] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredNews.length === 0 && !loading && (
          <div className="py-32 text-center text-[#86868b]">
            <p className="text-lg">Новостей пока нет. Добавьте их в админ-панели.</p>
          </div>
        )}
        {loading && (
          <div className="py-32 text-center text-[#86868b]">
            <p className="text-lg">Загрузка новостей...</p>
          </div>
        )}
      </section>

      <section className="bg-white py-24 px-6 border-t border-[#d2d2d7]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-4 tracking-tight">Подпишитесь на дайджест Арктики</h2>
          <p className="text-[#86868b] mb-10 text-[17px]">Будьте в курсе последних технологических обновлений ФИИ ЯНАО.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full sm:w-80 px-6 py-3 rounded-full bg-[#f5f5f7] border-none focus:ring-2 focus:ring-[#0066cc] outline-none transition-all text-[17px]"
            />
            <button className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#1d1d1f] text-white font-medium hover:bg-black transition-colors text-[17px]">
              Подписаться
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
