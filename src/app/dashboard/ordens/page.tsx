import Link from "next/link";
import { listarOrdens } from "@/lib/ordens";

export const instant = false;

export default async function OrdensPage({
  searchParams,
}: {
  searchParams: Promise<{ cadastrada?: string }>;
}) {
  const { cadastrada } = await searchParams;
  const ordens = await listarOrdens();

  return (
    <div>
      <header className="flex flex-col gap-4 border-b border-[#dbe4e1] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Ordens de serviço</p>
          <h1 className="mt-2 text-3xl font-bold">Ordens</h1>
        </div>
        <Link href="/dashboard/ordens/nova" className="rounded-md bg-[#2d7d62] px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-[#24664f]">
          Nova ordem
        </Link>
      </header>

      {cadastrada === "1" && (
        <p role="status" className="mt-6 border border-[#a8d5bf] bg-[#edf8f1] px-4 py-3 text-sm font-semibold text-[#24664f]">
          Ordem cadastrada com sucesso.
        </p>
      )}

      {ordens.length === 0 ? (
        <p className="mt-6 border border-[#dbe4e1] bg-white p-6 text-sm leading-6 text-[#65736f]">
          Nenhuma ordem cadastrada. Crie a primeira ordem de serviço para começar.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {ordens.map((ordem) => (
            <li key={ordem.id} className="border border-[#dbe4e1] bg-white p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-bold">{ordem.cliente}</h2>
                  <p className="mt-1 text-sm text-[#65736f]">{ordem.aparelho}</p>
                </div>
                <time dateTime={ordem.criadaEm} className="text-xs text-[#65736f]">
                  {ordem.criadaEm}
                </time>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-6">{ordem.defeito}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
