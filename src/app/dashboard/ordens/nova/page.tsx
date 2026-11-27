"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function NovaOrdemPage() {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const [cadastrando, setCadastrando] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setCadastrando(true);

    const formData = new FormData(event.currentTarget);

    try {
      let response: Response;
      try {
        response = await fetch("/api/ordens", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cliente: formData.get("cliente"),
            aparelho: formData.get("aparelho"),
            defeito: formData.get("defeito"),
          }),
        });
      } catch (error) {
        console.error("Falha na requisição POST /api/ordens:", error);
        setErro("Não foi possível acessar a API de ordens. Verifique se o servidor está em execução.");
        return;
      }

      let resultado: unknown;
      try {
        resultado = await response.json();
      } catch (error) {
        console.error("A API de ordens retornou uma resposta que não é JSON:", error);
        setErro(`A API respondeu com HTTP ${response.status}, mas sem uma resposta JSON válida.`);
        return;
      }

      const payload =
        typeof resultado === "object" && resultado !== null
          ? resultado as Record<string, unknown>
          : {};

      if (!response.ok) {
        setErro(
          typeof payload.error === "string"
            ? payload.error
            : `A API recusou o cadastro (HTTP ${response.status}).`,
        );
        return;
      }

      if (typeof payload.id !== "string" || !payload.id) {
        console.error("A API respondeu com sucesso HTTP, mas sem um ID de ordem:", resultado);
        setErro("A API não confirmou o cadastro com um identificador de ordem.");
        return;
      }

      router.push("/dashboard/ordens?cadastrada=1");
    } finally {
      setCadastrando(false);
    }
  }

  return (
    <div>
      <header className="border-b border-[#dbe4e1] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2d7d62]">Ordens de serviço</p>
        <h1 className="mt-2 text-3xl font-bold">Nova ordem</h1>
      </header>

      <form onSubmit={handleSubmit} className="mt-6 max-w-3xl border border-[#dbe4e1] bg-white p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold">
            Cliente
            <input name="cliente" required className="mt-2 w-full rounded-md border border-[#bdcbc6] px-3 py-2.5 font-normal" placeholder="Nome do cliente" />
          </label>
          <label className="text-sm font-bold">
            Aparelho
            <input name="aparelho" required className="mt-2 w-full rounded-md border border-[#bdcbc6] px-3 py-2.5 font-normal" placeholder="Modelo do celular" />
          </label>
          <label className="text-sm font-bold sm:col-span-2">
            Defeito informado
            <textarea name="defeito" required rows={4} className="mt-2 w-full rounded-md border border-[#bdcbc6] px-3 py-2.5 font-normal" placeholder="Descreva o problema apresentado" />
          </label>
        </div>
        {erro && <p role="alert" className="mt-4 text-sm font-semibold text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={cadastrando}
          className="mt-6 rounded-md bg-[#2d7d62] px-5 py-3 text-sm font-bold text-white hover:bg-[#24664f] disabled:cursor-wait disabled:opacity-60"
        >
          {cadastrando ? "Cadastrando..." : "Cadastrar ordem"}
        </button>
      </form>
    </div>
  );
}
