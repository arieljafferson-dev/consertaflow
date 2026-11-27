import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      <header className="flex flex-col gap-4 border-b border-[#dbe4e1] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Painel</p>
          <h1 className="mt-2 text-3xl font-bold">Visão geral</h1>
        </div>
        <Link
          href="/dashboard/ordens/nova"
          className="rounded-md bg-[#2d7d62] px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-[#24664f]"
        >
          Nova ordem de serviço
        </Link>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {["Clientes", "Ordens abertas", "Ordens concluídas"].map((label) => (
          <article key={label} className="border border-[#dbe4e1] bg-white p-5">
            <p className="text-sm font-semibold text-[#65736f]">{label}</p>
            <p className="mt-3 text-3xl font-bold">0</p>
          </article>
        ))}
      </section>

      <section className="mt-6 border border-[#dbe4e1] bg-white p-6">
        <h2 className="text-lg font-bold">Ordens recentes</h2>
        <p className="mt-2 text-sm leading-6 text-[#65736f]">
          Nenhuma ordem cadastrada. Crie a primeira ordem de serviço para começar.
        </p>
      </section>
    </div>
  );
}
