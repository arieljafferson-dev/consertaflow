export default function ConfiguracoesPage() {
  return (
    <div>
      <header className="border-b border-[#dbe4e1] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Sistema</p>
        <h1 className="mt-2 text-3xl font-bold">Configurações</h1>
      </header>

      <section className="mt-6 max-w-3xl border border-[#dbe4e1] bg-white p-6">
        <h2 className="font-bold">Configuração da assistência</h2>
        <p className="mt-2 text-sm leading-6 text-[#65736f]">
          Os dados da empresa e as preferências do sistema poderão ser configurados aqui.
        </p>
      </section>
    </div>
  );
}
