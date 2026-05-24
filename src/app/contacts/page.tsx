"use client";

import React, { useState, useEffect } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  FileText, 
  Send as SendIcon,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/contacts")
      .then((r) => r.json())
      .then(setContacts);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="min-h-screen bg-[#f5f5f7] font-['Inter',_sans-serif] text-[#1d1d1f] antialiased selection:bg-[#0066cc]/20">
      <div className="max-w-[1200px] mx-auto px-6 py-24 md:py-32">
        
        <motion.header 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mb-20"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-6xl font-semibold tracking-tight mb-4"
          >
            Контакты
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-[17px] text-[#86868b] max-w-2xl leading-relaxed"
          >
            Свяжитесь с нами для сотрудничества, партнёрства или получения информации о деятельности федерации.
          </motion.p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-12"
          >
            <div className="space-y-8">
              <motion.div variants={itemVariants} className="flex gap-5 group">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/5 shrink-0 transition-transform group-hover:scale-105">
                  <MapPin size={20} className="text-[#0066cc]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#86868b] uppercase tracking-wider mb-1">Адрес</h3>
                  <p className="text-[17px] leading-snug">{contacts.address || "г. Салехард"}</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex gap-5 group">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/5 shrink-0 transition-transform group-hover:scale-105">
                  <Phone size={20} className="text-[#0066cc]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#86868b] uppercase tracking-wider mb-1">Телефон</h3>
                  <p className="text-[17px] leading-snug">{contacts.phone || "+7 (34922) 0-00-00"}</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex gap-5 group">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/5 shrink-0 transition-transform group-hover:scale-105">
                  <Mail size={20} className="text-[#0066cc]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#86868b] uppercase tracking-wider mb-1">Электронная почта</h3>
                  <p className="text-[17px] leading-snug">{contacts.email || "info@fii-yanao.ru"}</p>
                </div>
              </motion.div>
              
              <motion.div variants={itemVariants} className="flex gap-5 group">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/5 shrink-0 transition-transform group-hover:scale-105">
                  <Clock size={20} className="text-[#0066cc]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#86868b] uppercase tracking-wider mb-1">Режим работы</h3>
                  <p className="text-[17px] leading-snug">{contacts.schedule || "Пн–Пт: 09:00 – 18:00"}</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              variants={itemVariants}
              className="p-8 rounded-2xl bg-white border border-black/5 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <FileText size={20} className="text-[#0066cc]" />
                <h3 className="text-lg font-semibold">Реквизиты организации</h3>
              </div>
              <ul className="space-y-4 text-[15px]">
                <li className="flex justify-between border-b border-[#f5f5f7] pb-2">
                  <span className="text-[#86868b]">Полное наименование</span>
                  <span className="font-medium text-right">{contacts.orgName || "АНО «Федерация искусственного интеллекта ЯНАО»"}</span>
                </li>
                <li className="flex justify-between border-b border-[#f5f5f7] pb-2">
                  <span className="text-[#86868b]">ИНН / КПП</span>
                  <span className="font-medium tracking-tight">{contacts.inn || "8900000000 / 890000000"}</span>
                </li>
                <li className="flex justify-between border-b border-[#f5f5f7] pb-2">
                  <span className="text-[#86868b]">ОГРН</span>
                  <span className="font-medium tracking-tight">{contacts.ogrn || "1208900000001"}</span>
                </li>
              </ul>
            </motion.div>
          </motion.section>

          <motion.section 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-black/5">
              <h2 className="text-2xl font-semibold mb-8">Напишите нам</h2>
              
              <form 
                onSubmit={(e) => e.preventDefault()}
                className="space-y-6"
              >
                <div className="space-y-1">
                  <label htmlFor="name" className="text-[13px] font-medium text-[#86868b] ml-4">Имя</label>
                  <input 
                    type="text" 
                    id="name"
                    placeholder="Ваше имя"
                    className="w-full bg-[#f5f5f7] border-none rounded-2xl px-5 py-4 text-[17px] focus:ring-2 focus:ring-[#0066cc]/20 transition-all outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-[13px] font-medium text-[#86868b] ml-4">E-mail</label>
                  <input 
                    type="email" 
                    id="email"
                    placeholder="email@example.com"
                    className="w-full bg-[#f5f5f7] border-none rounded-2xl px-5 py-4 text-[17px] focus:ring-2 focus:ring-[#0066cc]/20 transition-all outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject" className="text-[13px] font-medium text-[#86868b] ml-4">Тема сообщения</label>
                  <input 
                    type="text" 
                    id="subject"
                    placeholder="Выберите тему"
                    className="w-full bg-[#f5f5f7] border-none rounded-2xl px-5 py-4 text-[17px] focus:ring-2 focus:ring-[#0066cc]/20 transition-all outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-[13px] font-medium text-[#86868b] ml-4">Сообщение</label>
                  <textarea 
                    id="message"
                    rows={4}
                    placeholder="Введите ваше сообщение..."
                    className="w-full bg-[#f5f5f7] border-none rounded-2xl px-5 py-4 text-[17px] focus:ring-2 focus:ring-[#0066cc]/20 transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#0066cc] text-white rounded-full py-4 text-[17px] font-medium flex items-center justify-center gap-2 shadow-lg shadow-[#0066cc]/20 transition-all hover:bg-[#005bb8]"
                >
                  <SendIcon size={18} />
                  Отправить
                </motion.button>
              </form>
            </div>

            <p className="mt-8 text-[13px] text-[#86868b] text-center px-4">
              Нажимая кнопку «Отправить», вы даёте согласие на обработку персональных данных в соответствии с Политикой конфиденциальности.
            </p>
          </motion.section>

        </div>

      </div>
    </main>
  );
}
