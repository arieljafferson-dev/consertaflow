import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Clientes",
    description: "Cadastre contatos e mantenha os dados de cada cliente organizados.",
  },
  {
    number: "02",
    title: "Aparelhos",
    description: "Associe celulares, modelos e informações técnicas às ordens.",
  },
  {
    number: "03",
    title: "Ordens de serviço",
    description: "Acompanhe diagnósticos, etapas e atualizações de cada reparo.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f7f6] text-[#14201d]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="text-lg font-bold tracking-tight">
          Conserta<span className="text-[#2d7d62]">Flow</span>
        </a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm font-medium sm:flex">
          <a href="#recursos" className="transition-colors hover:text-[#2d7d62]">Recursos</a>
          <a href="#fluxo" className="transition-colors hover:text-[#2d7d62]">Como funciona</a>
        </nav>
        <Link href="/dashboard" className="rounded-md bg-[#14201d] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2d7d62]">
          Acessar sistema
        </Link>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:pt-20">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-[#b9cbc4] bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#3d6657]">
            Gestão para assistência técnica
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] sm:text-6xl lg:text-[68px]">
            Cada reparo, organizado do início ao fim.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5a6964]">
            Centralize clientes, aparelhos e ordens de serviço em um fluxo claro, rápido e preparado para a rotina da sua assistência.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard/ordens/nova" className="rounded-md bg-[#2d7d62] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#24664f]">
              Criar primeira ordem
            </Link>
            <a href="#recursos" className="rounded-md border border-[#bdcbc6] bg-white px-5 py-3.5 text-center text-sm font-bold transition-colors hover:border-[#7fa394]">
              Conhecer recursos
            </a>
          </div>
        </div>

        <div id="fluxo" className="border border-[#cad5d1] bg-white p-3 shadow-[0_24px_60px_rgba(20,32,29,.10)]">
          <div className="border-b border-[#e1e7e5] px-4 pb-4 pt-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7a8984]">Painel principal</p>
                <p className="mt-1 font-bold">Ordens de serviço</p>
              </div>
              <span className="rounded-full bg-[#edf5f1] px-3 py-1 text-xs font-bold text-[#39735e]">Em andamento</span>
            </div>
          </div>
          <div className="space-y-3 p-2 pt-4">
            {["Diagnóstico", "Aguardando peça", "Reparo finalizado"].map((status, index) => (
              <div key={status} className="flex items-center gap-4 border border-[#e6ecea] px-4 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14201d] text-xs font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold">OS-{1024 + index}</p>
                  <p className="mt-0.5 text-xs text-[#74827d]">{status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="recursos" className="border-t border-[#dbe4e1] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Base do sistema</p>
          <div className="mt-3 grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number} className="border-t-2 border-[#14201d] pt-5">
                <span className="text-xs font-bold text-[#8a9994]">{feature.number}</span>
                <h2 className="mt-3 text-xl font-bold">{feature.title}</h2>
                <p className="mt-2 leading-7 text-[#65736f]">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
