const BASE_URL = import.meta.env.VITE_API_URL || "https://localhost:7253";

export interface Categoria {
  id: number;
  nome: string;
}

export interface Profissional {
  id: number;
  nome: string;
  cpf?: string;
  telefone: string;
  cidade: string;
  descricao: string;
  categoriaId?: number;
  categoria?: Categoria | string;
}

export interface ServicoPayload {
  nome: string;
  descricao: string;
  preco: number;
  profissionalId: number;
}

export interface ProfissionalPayload {
  nome: string;
  cpf: string;
  telefone: string;
  cidade: string;
  categoriaId: number;
  descricao: string;
}

export async function getCategorias(): Promise<Categoria[]> {
  const res = await fetch(`${BASE_URL}/api/categorias`);
  if (!res.ok) throw new Error("Erro ao buscar categorias");
  return res.json();
}

export async function getProfissionais(): Promise<Profissional[]> {
  const res = await fetch(`${BASE_URL}/api/profissionais`);
  if (!res.ok) throw new Error("Erro ao buscar profissionais");
  return res.json();
}

export async function getProfissionalById(id: number): Promise<Profissional> {
  const res = await fetch(`${BASE_URL}/api/profissionais/${id}`);
  if (!res.ok) throw new Error("Erro ao buscar profissional");
  return res.json();
}

export async function createProfissional(data: ProfissionalPayload): Promise<Profissional> {
  const res = await fetch(`${BASE_URL}/api/profissionais`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erro ao cadastrar profissional");
  return res.json();
}

export async function createServico(data: ServicoPayload): Promise<unknown> {
  const res = await fetch(`${BASE_URL}/api/servicos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Erro ao cadastrar serviço");
  return res.json();
}