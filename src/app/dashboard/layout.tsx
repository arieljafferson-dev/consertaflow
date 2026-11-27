"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/dashboard", label: "Visão geral" },
  { href: "/dashboard/clientes", label: "Clientes" },
  { href: "/dashboard/ordens", label: "Ordens de serviço" },
  { href: "/dashboard/categorias", label: "Categorias" },
  { href: "/dashboard/configuracoes", label: "Configurações" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f4f7f6] text-[#14201d] lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-[#dbe4e1] bg-[#14201d] px-4 py-4 text-white lg:min-h-screen lg:border-r lg:border-b-0 lg:px-5 lg:py-6">
        <Link href="/" className="block px-2 text-lg font-bold tracking-tight">
          Conserta<span className="text-[#73b79a]">Flow</span>
        </Link>

        <nav aria-label="Menu do painel" className="mt-5 flex gap-2 overflow-x-auto lg:mt-10 lg:flex-col">
          {menuItems.map((item) => {
            const active = item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#2d7d62] text-white"
                    : "text-[#cad8d3] hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/"
          className="mt-6 hidden px-3 py-2 text-sm font-semibold text-[#cad8d3] hover:text-white lg:block"
        >
          Voltar ao site
        </Link>
      </aside>

      <main className="min-w-0 px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
        {children}
      </main>
    </div>
  );
}
