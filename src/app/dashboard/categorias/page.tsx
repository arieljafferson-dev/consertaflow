export default function CategoriasPage() {
  return (
    <div>
      <header className="border-b border-[#dbe4e1] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Organização</p>
        <h1 className="mt-2 text-3xl font-bold">Categorias</h1>
      </header>

      <section className="mt-6 border border-[#dbe4e1] bg-white p-6">
        <h2 className="font-bold">Nenhuma categoria cadastrada</h2>
        <p className="mt-2 text-sm leading-6 text-[#65736f]">
          As categorias de aparelhos e serviços serão exibidas nesta área.
        </p>
      </section>
    </div>
  );
}
