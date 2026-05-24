"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Leaf, 
  GraduationCap, 
  LayoutDashboard, 
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Category = 'Все' | 'Промышленность' | 'Экология' | 'Образование' | 'Управление';

interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  status: string;
}

const CATEGORIES: Category[] = ['Все', 'Промышленность', 'Экология', 'Образование', 'Управление'];

const categoryIcons: Record<string, React.ElementType> = {
  Промышленность: Cpu,
  Экология: Leaf,
  Образование: GraduationCap,
  Управление: LayoutDashboard,
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category>('Все');

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => setProjects(data))
      .finally(() => setLoading(false));
  }, []);

  const filteredProjects = activeCategory === 'Все' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white font-['Inter',sans-serif] text-[17px] leading-relaxed antialiased text-[#1d1d1f]">
      
      <section className="relative overflow-hidden bg-[#000000] py-24 md:py-32 lg:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0066cc22,transparent_70%)]" />
        <div className="container relative mx-auto px-6">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 block text-sm font-semibold tracking-[0.1em] text-[#0066cc] uppercase"
            >
              Искусственный интеллект Ямала
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-bold tracking-tight text-white md:text-7xl"
            >
              Проекты <br />
              <span className="text-[#a1a1a6]">федерации</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 max-w-xl text-lg text-[#a1a1a6] md:text-xl"
            >
              Разрабатываем и внедряем передовые решения на базе машинного обучения для трансформации экономики и жизни в Арктической зоне.
            </motion.p>
          </div>
          <div className="mt-16 flex flex-wrap gap-3">
            {CATEGORIES.map((cat, idx) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === cat 
                    ? "bg-[#0066cc] text-white" 
                    : "bg-[#1d1d1f] text-[#a1a1a6] hover:bg-[#2c2c2e] hover:text-white"
                )}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f7] py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="bg-white py-32 border-t border-[#d2d2d7]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Есть идея для реализации?
          </h2>
          <p className="mt-4 text-[#86868b]">
            Мы всегда открыты для новых технологических партнёрств и амбициозных задач.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-full bg-[#0066cc] px-8 py-3 text-white transition-all hover:bg-[#0077ed] font-medium active:scale-95">
              Предложить проект
            </button>
            <button className="flex items-center gap-2 px-8 py-3 text-[#0066cc] transition-all hover:underline font-medium">
              Документация ФИИ <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = categoryIcons[project.category] || Cpu;
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-all duration-500 hover:shadow-[0_20px_48px_rgba(0,0,0,0.1)] active:scale-[0.99]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8e8ed]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0066cc]/10 to-[#0066cc]/5 flex items-center justify-center">
          <Icon size={64} className="text-[#0066cc]/20" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full bg-[#f5f5f7] px-3 py-1 text-[13px] font-semibold text-[#86868b] tracking-tight">
            <Icon size={14} className="text-[#0066cc]" />
            {project.category}
          </div>
          <span className="text-[13px] font-medium text-[#0066cc]">
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#1d1d1f]">
          {project.title}
        </h3>
        
        <p className="mt-3 flex-1 text-[#86868b]">
          {project.description}
        </p>

        <div className="mt-8 flex items-center justify-between border-t border-[#f5f5f7] pt-6">
          <span className="text-sm font-semibold text-[#1d1d1f]">Подробнее о проекте</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition-all group-hover:bg-[#0066cc] group-hover:text-white">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
