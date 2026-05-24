import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerNavigation = {
    about: {
      title: 'О ФОНДЕ',
      links: [
        { label: 'Миссия', href: '/about' },
        { label: 'Команда', href: '/about#team' },
        { label: 'Документы', href: '/about#docs' },
      ],
    },
    projects: {
      title: 'ПРОЕКТЫ',
      links: [
        { label: 'AI в промышленности', href: '/projects' },
        { label: 'AI в экологии', href: '/projects' },
        { label: 'AI в образовании', href: '/projects' },
        { label: 'AI в управлении', href: '/projects' },
      ],
    },
    news: {
      title: 'НОВОСТИ',
      links: [
        { label: 'Пресс-центр', href: '/news' },
        { label: 'Мероприятия', href: '/news#events' },
        { label: 'СМИ о нас', href: '/news#media' },
      ],
    },
    contacts: {
      title: 'КОНТАКТЫ',
      content: [
        { label: 'г. Салехард, ул. Республики, 72', isInfo: true },
        { label: 'info@fii-yanao.ru', href: 'mailto:info@fii-yanao.ru' },
        { label: '+7 (34922) 3-00-00', href: 'tel:+73492230000' },
      ],
    },
  };

  return (
    <footer className="bg-[#f5f5f7] text-[#1d1d1f]/80 px-4 md:px-8 lg:px-16 py-[64px] font-sans border-t border-black/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <h3 className="text-[14px] font-[600] uppercase tracking-wider text-[#1d1d1f]">
              {footerNavigation.about.title}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerNavigation.about.links.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-[14px] hover:text-[#0066cc] transition-colors duration-200 ease-in-out"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[14px] font-[600] uppercase tracking-wider text-[#1d1d1f]">
              {footerNavigation.projects.title}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerNavigation.projects.links.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-[14px] hover:text-[#0066cc] transition-colors duration-200 ease-in-out"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[14px] font-[600] uppercase tracking-wider text-[#1d1d1f]">
              {footerNavigation.news.title}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerNavigation.news.links.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-[14px] hover:text-[#0066cc] transition-colors duration-200 ease-in-out"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-[14px] font-[600] uppercase tracking-wider text-[#1d1d1f]">
              {footerNavigation.contacts.title}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerNavigation.contacts.content.map((item, idx) => (
                <li key={idx}>
                  {item.isInfo ? (
                    <span className="text-[14px] cursor-default">
                      {item.label}
                    </span>
                  ) : (
                    <Link 
                      href={item.href || '#'}
                      className="text-[14px] hover:text-[#0066cc] transition-colors duration-200 ease-in-out"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-[12px] text-[#1d1d1f]/60 leading-relaxed">
            &copy; {currentYear} НО «Фонд инновационного и инвестиционного развития Ямало-Ненецкого автономного округа». Все права защищены.
          </div>
          <div className="flex gap-6">
            <Link href="#" className="text-[12px] text-[#1d1d1f]/60 hover:underline">
              Политика конфиденциальности
            </Link>
            <Link href="#" className="text-[12px] text-[#1d1d1f]/60 hover:underline">
              Карта сайта
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
