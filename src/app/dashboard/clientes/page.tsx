export default function ClientesPage() {
  return (
    <div>
      <header className="border-b border-[#dbe4e1] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Cadastros</p>
        <h1 className="mt-2 text-3xl font-bold">Clientes</h1>
      </header>

      <section className="mt-6 border border-[#dbe4e1] bg-white p-6">
        <h2 className="font-bold">Nenhum cliente cadastrado</h2>
        <p className="mt-2 text-sm leading-6 text-[#65736f]">
          Os clientes cadastrados aparecerão nesta área.
        </p>
      </section>
    </div>
  );
}
