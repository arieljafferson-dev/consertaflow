import { criarOrdem, DatabaseConfigurationError } from "@/lib/ordens";

type DadosOrdem = {
  cliente: string;
  aparelho: string;
  defeito: string;
};

function isDadosOrdem(value: unknown): value is DadosOrdem {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const dados = value as Record<string, unknown>;
  return (
    typeof dados.cliente === "string" &&
    typeof dados.aparelho === "string" &&
    typeof dados.defeito === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Os dados enviados não são um JSON válido." }, { status: 400 });
  }

  if (!isDadosOrdem(body)) {
    return Response.json({ error: "Preencha os dados da ordem corretamente." }, { status: 400 });
  }

  const ordem = {
    cliente: body.cliente.trim(),
    aparelho: body.aparelho.trim(),
    defeito: body.defeito.trim(),
  };

  if (!ordem.cliente || !ordem.aparelho || !ordem.defeito) {
    return Response.json({ error: "Preencha todos os campos da ordem." }, { status: 400 });
  }

  try {
    const id = await criarOrdem(ordem);
    return Response.json({ id }, { status: 201 });
  } catch (error) {
    console.error("Erro no PostgreSQL do Supabase ao cadastrar ordem:", error);
    if (error instanceof DatabaseConfigurationError) {
      return Response.json({ error: error.message }, { status: 503 });
    }

    return Response.json(
      { error: "Falha ao gravar no PostgreSQL do Supabase. Confira os logs do servidor." },
      { status: 500 },
    );
  }
}
