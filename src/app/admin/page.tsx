"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  LogIn, FileText, Newspaper, FolderGit2, Phone, Plus, Trash2, Save, LogOut, ChevronDown, ChevronUp,
} from "lucide-react";

const API = "/api";
const tokenKey = "fii_admin_token";

interface Section {
  id?: string;
  page: string;
  section: string;
  title: string;
  subtitle: string;
  content: string;
  jsonData: string;
  order: number;
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState("content");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem(tokenKey);
    if (stored) setToken(stored);
  }, []);

  const headers = useCallback(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const login = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await res.json();
      if (data.token) { localStorage.setItem(tokenKey, data.token); setToken(data.token); }
      else setError("Неверный пароль");
    } catch { setError("Ошибка соединения"); }
    setLoading(false);
  };

  const logout = () => { localStorage.removeItem(tokenKey); setToken(null); setPassword(""); };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f7]">
        <div className="bg-white p-10 rounded-2xl shadow-sm border max-w-sm w-full">
          <h1 className="text-2xl font-semibold mb-6 text-center">Админ-панель ФИИ ЯНАО</h1>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} placeholder="Пароль" className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] border-none outline-none focus:ring-2 focus:ring-[#0066cc] mb-3" />
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <button onClick={login} disabled={loading} className="w-full bg-[#0066cc] text-white py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-[#0052a3] transition">
            <LogIn size={18} /> {loading ? "Вход..." : "Войти"}
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "content", label: "Контент страниц", icon: FileText },
    { id: "news", label: "Новости", icon: Newspaper },
    { id: "projects", label: "Проекты", icon: FolderGit2 },
    { id: "contacts", label: "Контакты", icon: Phone },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <h1 className="font-semibold">Админ-панель ФИИ ЯНАО</h1>
          <button onClick={logout} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500">
            <LogOut size={16} /> Выйти
          </button>
        </div>
        <nav className="max-w-7xl mx-auto px-6 flex gap-1 pb-2">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition ${tab === t.id ? "bg-[#0066cc] text-white" : "hover:bg-gray-100"}`}>
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-8">
        {tab === "content" && <ContentEditor headers={headers()} token={token!} />}
        {tab === "news" && <NewsManager headers={headers()} />}
        {tab === "projects" && <ProjectManager headers={headers()} />}
        {tab === "contacts" && <ContactEditor headers={headers()} />}
      </main>
    </div>
  );
}

function ContentEditor({ headers, token }: { headers: Record<string, string>; token: string }) {
  const [sections, setSections] = useState<Section[]>([]);
  const [page, setPage] = useState("home");
  const [saving, setSaving] = useState<string | null>(null);
  const [expandAll, setExpandAll] = useState(false);
  const [sectionUploading, setSectionUploading] = useState(false);
  const [lastUploaded, setLastUploaded] = useState("");

  const uploadSectionImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setSectionUploading(true);
    const fd = new FormData(); fd.append("file", file);
    const res = await fetch(`${API}/upload`, { method: "POST", headers: { Authorization: headers.Authorization }, body: fd });
    const data = await res.json();
    if (data.url) setLastUploaded(data.url);
    setSectionUploading(false);
  };

  const load = async () => {
    const res = await fetch(`${API}/content?page=${page}`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setSections(data.length ? data : [{ page, section: "new", title: "", subtitle: "", content: "", jsonData: "{}", order: 0 }]);
  };

  useEffect(() => { load(); }, [page]);

  const update = (idx: number, field: string, value: string) => {
    const updated = [...sections];
    (updated[idx] as any)[field] = value;
    setSections(updated);
  };

  const save = async (section: Section) => {
    setSaving(section.section);
    await fetch(`${API}/content`, { method: "PUT", headers, body: JSON.stringify(section) });
    setSaving(null);
    load();
  };

  const addNew = () => {
    setSections([...sections, { page, section: "", title: "", subtitle: "", content: "", jsonData: "{}", order: sections.length }]);
  };

  const remove = async (section: Section) => {
    if (!section.id) { setSections(sections.filter((s) => s.section !== section.section)); return; }
    await fetch(`${API}/content`, { method: "DELETE", headers, body: JSON.stringify({ id: section.id, page: section.page, section: section.section }) });
    load();
  };

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {["home", "about", "projects", "news", "contacts"].map((p) => (
          <button key={p} onClick={() => setPage(p)} className={`px-4 py-1.5 rounded-full text-sm ${page === p ? "bg-[#1d1d1f] text-white" : "bg-white"}`}>
            {p === "home" ? "Главная" : p === "about" ? "О фонде" : p === "projects" ? "Проекты" : p === "news" ? "Новости" : "Контакты"}
          </button>
        ))}
        <button onClick={addNew} className="ml-auto px-4 py-1.5 rounded-full text-sm bg-[#0066cc] text-white flex items-center gap-1"><Plus size={14} /> Секция</button>
      </div>

      <div className="bg-white p-4 rounded-xl mb-4 flex items-center gap-3">
        <span className="text-xs font-semibold uppercase text-gray-400">Загрузить изображение:</span>
        <label className="px-3 py-1.5 bg-[#f5f5f7] rounded-lg cursor-pointer hover:bg-gray-200 text-sm flex items-center gap-1">
          📁 {sectionUploading ? "Загрузка..." : "Выбрать файл"}
          <input type="file" accept="image/*" onChange={uploadSectionImage} className="hidden" />
        </label>
        {lastUploaded && (
          <div className="flex items-center gap-2 flex-1">
            <code className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">{lastUploaded}</code>
            <button onClick={() => navigator.clipboard.writeText(lastUploaded)} className="text-xs text-[#0066cc]">Копировать</button>
            <img src={lastUploaded} alt="" className="h-8 rounded" />
          </div>
        )}
      </div>

      <div className="space-y-4">
        {sections.map((s, i) => (
          <div key={s.section || i} className="bg-white p-5 rounded-xl">
            <div className="flex gap-4 mb-3">
              <div className="flex-1">
                <label className="text-xs font-semibold uppercase text-gray-400">Ключ секции</label>
                <input value={s.section} onChange={(e) => update(i, "section", e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg font-mono text-sm outline-none" placeholder="hero, mission, directions..." />
              </div>
              <div className="w-24">
                <label className="text-xs font-semibold uppercase text-gray-400">Порядок</label>
                <input type="number" value={s.order} onChange={(e) => update(i, "order", e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" />
              </div>
            </div>
            <label className="text-xs font-semibold uppercase text-gray-400">Заголовок</label>
            <input value={s.title} onChange={(e) => update(i, "title", e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg text-lg font-medium outline-none" placeholder="Заголовок" />
            <label className="text-xs font-semibold uppercase text-gray-400 mt-3 block">Подзаголовок</label>
            <input value={s.subtitle || ""} onChange={(e) => update(i, "subtitle", e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" placeholder="Подзаголовок" />
            <label className="text-xs font-semibold uppercase text-gray-400 mt-3 block">Текст</label>
            <textarea value={s.content || ""} onChange={(e) => update(i, "content", e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none min-h-[80px]" placeholder="Основной текст" />
            <label className="text-xs font-semibold uppercase text-gray-400 mt-3 block">JSON-данные (структурированный контент)</label>
            <textarea value={s.jsonData || "{}"} onChange={(e) => update(i, "jsonData", e.target.value)} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none min-h-[100px] font-mono text-sm" placeholder='{"key": "value"}' spellCheck={false} />
            <div className="flex gap-2 mt-3">
              <button onClick={() => save(s)} disabled={saving === s.section} className="flex items-center gap-1.5 bg-[#0066cc] text-white px-4 py-1.5 rounded-full text-sm hover:bg-[#0052a3]">
                <Save size={14} /> {saving === s.section ? "Сохранение..." : "Сохранить"}
              </button>
              <button onClick={() => remove(s)} className="flex items-center gap-1.5 text-red-500 px-3 py-1.5 rounded-full text-sm hover:bg-red-50">
                <Trash2 size={14} /> Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsManager({ headers }: { headers: Record<string, string> }) {
  const [news, setNews] = useState<any[]>([]);
  const [form, setForm] = useState<Record<string, string>>({ title: "", excerpt: "", date: "", year: "2024", category: "news", image: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => { const res = await fetch(`${API}/news`); setNews(await res.json()); };
  useEffect(() => { load(); }, []);

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true);
    const fd = new FormData(); fd.append("file", file);
    const res = await fetch(`${API}/upload`, { method: "POST", headers: { Authorization: headers.Authorization }, body: fd });
    const data = await res.json();
    if (data.url) setForm({ ...form, image: data.url });
    setUploading(false);
  };

  const save = async () => {
    if (editId) await fetch(`${API}/news/${editId}`, { method: "PUT", headers, body: JSON.stringify(form) });
    else await fetch(`${API}/news`, { method: "POST", headers, body: JSON.stringify(form) });
    setForm({ title: "", excerpt: "", date: "", year: "2024", category: "news", image: "" }); setEditId(null); load();
  };
  const del = async (id: string) => { await fetch(`${API}/news/${id}`, { method: "DELETE", headers }); load(); };

  return (
    <div>
      <div className="bg-white p-5 rounded-xl mb-6">
        <h3 className="font-semibold mb-3">{editId ? "Редактировать" : "Новая"} новость</h3>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Заголовок" className="w-full mb-2 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" />
        <textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Краткий текст" className="w-full mb-2 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" rows={3} />
        <div className="flex gap-2">
          <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="Дата (дд.мм.гггг)" className="flex-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" />
          <input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="Год" className="w-24 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" />
        </div>
        <div className="mt-2">
          <label className="text-xs font-semibold uppercase text-gray-400">Изображение</label>
          <div className="flex gap-2 mt-1">
            <input value={form.image || ""} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="URL изображения" className="flex-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none text-sm" />
            <label className="px-3 py-2 bg-[#f5f5f7] rounded-lg cursor-pointer hover:bg-gray-200 text-sm flex items-center gap-1">
              📁 {uploading ? "..." : "Файл"}
              <input type="file" accept="image/*" onChange={uploadFile} className="hidden" />
            </label>
          </div>
          {form.image && <img src={form.image} alt="preview" className="mt-2 h-24 rounded-lg object-cover" />}
        </div>
        <button onClick={save} className="mt-3 bg-[#0066cc] text-white px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5"><Save size={14} /> {editId ? "Обновить" : "Создать"}</button>
      </div>
      <div className="space-y-3">
        {news.map((n: any) => (
          <div key={n.id} className="bg-white p-4 rounded-xl flex justify-between items-start">
            <div><p className="font-medium">{n.title}</p><p className="text-sm text-gray-500">{n.date} • {n.year}</p></div>
            <div className="flex gap-2">
              <button onClick={() => { setForm(n); setEditId(n.id); }} className="text-[#0066cc] text-sm">Ред.</button>
              <button onClick={() => del(n.id)} className="text-red-500 text-sm"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectManager({ headers }: { headers: Record<string, string> }) {
  const [projects, setProjects] = useState<any[]>([]);
  const [form, setForm] = useState<Record<string, string>>({ title: "", description: "", category: "Промышленность", status: "В разработке", image: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => { const res = await fetch(`${API}/projects`); setProjects(await res.json()); };
  useEffect(() => { load(); }, []);

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true);
    const fd = new FormData(); fd.append("file", file);
    const res = await fetch(`${API}/upload`, { method: "POST", headers: { Authorization: headers.Authorization }, body: fd });
    const data = await res.json();
    if (data.url) setForm({ ...form, image: data.url });
    setUploading(false);
  };

  const save = async () => {
    if (editId) await fetch(`${API}/projects/${editId}`, { method: "PUT", headers, body: JSON.stringify(form) });
    else await fetch(`${API}/projects`, { method: "POST", headers, body: JSON.stringify(form) });
    setForm({ title: "", description: "", category: "Промышленность", status: "В разработке", image: "" }); setEditId(null); load();
  };
  const del = async (id: string) => { await fetch(`${API}/projects/${id}`, { method: "DELETE", headers }); load(); };

  return (
    <div>
      <div className="bg-white p-5 rounded-xl mb-6">
        <h3 className="font-semibold mb-3">{editId ? "Редактировать" : "Новый"} проект</h3>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Название" className="w-full mb-2 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" />
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Описание" className="w-full mb-2 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" rows={3} />
        <div className="flex gap-2">
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="flex-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none">
            <option>Промышленность</option><option>Экология</option><option>Образование</option><option>Управление</option>
          </select>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="flex-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none">
            <option>В разработке</option><option>Пилот</option><option>Внедрено</option><option>Тестирование</option>
          </select>
        </div>
        <div className="mt-2">
          <label className="text-xs font-semibold uppercase text-gray-400">Изображение</label>
          <div className="flex gap-2 mt-1">
            <input value={form.image || ""} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="URL изображения" className="flex-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none text-sm" />
            <label className="px-3 py-2 bg-[#f5f5f7] rounded-lg cursor-pointer hover:bg-gray-200 text-sm flex items-center gap-1">
              📁 {uploading ? "..." : "Файл"}
              <input type="file" accept="image/*" onChange={uploadFile} className="hidden" />
            </label>
          </div>
          {form.image && <img src={form.image} alt="preview" className="mt-2 h-24 rounded-lg object-cover" />}
        </div>
        <button onClick={save} className="mt-3 bg-[#0066cc] text-white px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5"><Save size={14} /> {editId ? "Обновить" : "Создать"}</button>
      </div>
      <div className="space-y-3">
        {projects.map((p: any) => (
          <div key={p.id} className="bg-white p-4 rounded-xl flex justify-between items-start">
            <div><p className="font-medium">{p.title}</p><p className="text-sm text-gray-500">{p.category} • {p.status}</p></div>
            <div className="flex gap-2">
              <button onClick={() => { setForm(p); setEditId(p.id); }} className="text-[#0066cc] text-sm">Ред.</button>
              <button onClick={() => del(p.id)} className="text-red-500 text-sm"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactEditor({ headers }: { headers: Record<string, string> }) {
  const [contacts, setContacts] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => { fetch(`${API}/contacts`).then((r) => r.json()).then(setContacts); }, []);

  const save = async () => { await fetch(`${API}/contacts`, { method: "PUT", headers, body: JSON.stringify(contacts) }); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const fields = [
    { key: "address", label: "Адрес" }, { key: "phone", label: "Телефон" }, { key: "email", label: "Email" },
    { key: "schedule", label: "Режим работы" }, { key: "orgName", label: "Полное наименование" },
    { key: "inn", label: "ИНН / КПП" }, { key: "ogrn", label: "ОГРН" },
  ];

  return (
    <div className="bg-white p-5 rounded-xl max-w-2xl">
      <h3 className="font-semibold mb-4">Контактная информация</h3>
      <div className="space-y-3">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-xs font-semibold uppercase text-gray-400">{f.label}</label>
            <input value={contacts[f.key] || ""} onChange={(e) => setContacts({ ...contacts, [f.key]: e.target.value })} className="w-full mt-1 px-3 py-2 bg-[#f5f5f7] rounded-lg outline-none" />
          </div>
        ))}
      </div>
      <button onClick={save} className="mt-4 bg-[#0066cc] text-white px-4 py-2 rounded-full text-sm flex items-center gap-1.5"><Save size={14} /> {saved ? "Сохранено!" : "Сохранить"}</button>
    </div>
  );
}
