import { Pool, type QueryResultRow } from "pg";

export type Ordem = {
  id: string;
  cliente: string;
  aparelho: string;
  defeito: string;
  criadaEm: string;
};

export class DatabaseConfigurationError extends Error {
  constructor() {
    super("DATABASE_URL não está configurada. Defina a URL do PostgreSQL do Supabase em .env.local.");
    this.name = "DatabaseConfigurationError";
  }
}

type OrdemRow = QueryResultRow & {
  id: string;
  cliente: string;
  aparelho: string;
  defeito: string;
  criada_em: string;
};

type GlobalWithSupabasePool = typeof globalThis & {
  supabasePostgresPool?: Pool;
};

const globalForPool = globalThis as GlobalWithSupabasePool;

function getPool(): Pool {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new DatabaseConfigurationError();
  }

  if (!globalForPool.supabasePostgresPool) {
    const pool = new Pool({
      connectionString,
      max: 1,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 10_000,
      ssl: { rejectUnauthorized: true },
    });
    pool.on("error", (error) => {
      console.error("Erro no pool PostgreSQL do Supabase:", error);
    });
    globalForPool.supabasePostgresPool = pool;
  }

  return globalForPool.supabasePostgresPool;
}

export async function criarOrdem(
  input: Pick<Ordem, "cliente" | "aparelho" | "defeito">,
): Promise<string> {
  const result = await getPool().query<{ id: string }>(
    `INSERT INTO public.ordens (cliente, aparelho, defeito)
     VALUES ($1, $2, $3)
     RETURNING id::text AS id`,
    [input.cliente, input.aparelho, input.defeito],
  );
  const id = result.rows[0]?.id;

  if (!id) {
    throw new Error("O PostgreSQL não retornou o identificador da ordem cadastrada.");
  }

  return id;
}

export async function listarOrdens(): Promise<Ordem[]> {
  const result = await getPool().query<OrdemRow>(
    `SELECT id::text AS id, cliente, aparelho, defeito, criada_em::text AS criada_em
     FROM public.ordens
     ORDER BY id DESC`,
  );

  return result.rows.map((row) => ({
    id: String(row.id),
    cliente: String(row.cliente),
    aparelho: String(row.aparelho),
    defeito: String(row.defeito),
    criadaEm: String(row.criada_em),
  }));
}
