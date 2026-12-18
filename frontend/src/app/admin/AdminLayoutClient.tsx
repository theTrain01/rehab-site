"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getToken, getUser, logout } from "@/lib/admin-api";
import {
  LayoutDashboard, Inbox, Briefcase, BookOpen, Users, Star, HelpCircle,
  Settings, Globe, LogOut, Menu, X, Image as ImageIcon, FileText, Newspaper, FolderPlus,
} from "lucide-react";
import { ConfirmProvider } from "@/lib/confirm-context";

const navItems = [
  { title: "Дашборд", href: "/admin", icon: LayoutDashboard },
  { title: "Заявки", href: "/admin/leads", icon: Inbox },
  { title: "Услуги", href: "/admin/services", icon: Briefcase },
  { title: "Программы", href: "/admin/programs", icon: BookOpen },
  { title: "Специалисты", href: "/admin/specialists", icon: Users },
  { title: "Отзывы", href: "/admin/reviews", icon: Star },
  { title: "FAQ", href: "/admin/faq", icon: HelpCircle },
  { title: "Галерея", href: "/admin/gallery", icon: ImageIcon },
  { title: "Документы", href: "/admin/documents", icon: FileText },
  { title: "Страницы", href: "/admin/pages", icon: FolderPlus },
  { title: "Новости", href: "/admin/news", icon: Newspaper },
  { title: "Настройки сайта", href: "/admin/site-settings", icon: Globe },
  { title: "Безопасность", href: "/admin/settings", icon: Settings },
];

export function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setIsCheckingAuth(false);
      return;
    }

    const token = getToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    setUser(getUser());
    setIsCheckingAuth(false);
  }, [pathname, isLoginPage, router]);

  // Пока проверяем — спиннер
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-milk">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  // Страница логина — без сайдбара и без ConfirmProvider (не нужен)
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <ConfirmProvider>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Оверлей для мобильного меню */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Сайдбар */}
        <aside
          className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-40 transition-transform lg:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Логотип */}
          <div className="p-6 border-b border-gray-100">
            <Link href="/admin" className="flex flex-col items-start">
              <span className="text-2xl font-serif font-bold text-brand-500 leading-none">
                DeNAL
              </span>
              <span className="text-[10px] tracking-widest text-gray-500 mt-1 uppercase">
                Админ-панель
              </span>
            </Link>
          </div>

          {/* Навигация */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-500 text-white"
                      : "text-graphite hover:bg-brand-50"
                  }`}
                >
                  <item.icon size={18} />
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Пользователь */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center font-bold">
                {user?.name?.substring(0, 1) || "A"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-graphite truncate">
                  {user?.name || "Администратор"}
                </p>
                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut size={16} />
              Выйти
            </button>
          </div>
        </aside>

        {/* Основной контент */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Топбар (мобильный) */}
          <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-graphite"
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <span className="text-lg font-serif font-bold text-brand-500">DeNAL</span>
            <div className="w-8" />
          </header>

          <main className="flex-1 p-6 md:p-10">{children}</main>
        </div>
      </div>
    </ConfirmProvider>
  );
}