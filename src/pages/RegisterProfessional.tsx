import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getCategorias, createProfissional, type ProfissionalPayload } from "@/lib/api";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const RegisterProfessional = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<ProfissionalPayload>({
    nome: "", cpf: "", telefone: "", cidade: "", categoriaId: 0, descricao: "",
  });

  const { data: categorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: getCategorias,
  });

  const mutation = useMutation({
    mutationFn: createProfissional,
    onSuccess: (data) => {
      toast.success("Cadastro realizado com sucesso!");
      navigate(`/profissional/${data.id}`);
    },
    onError: () => toast.error("Erro ao cadastrar. Tente novamente."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome || !form.cpf || !form.telefone || !form.cidade || !form.categoriaId || !form.descricao) {
      toast.error("Preencha todos os campos.");
      return;
    }
    mutation.mutate(form);
  };

  const update = (field: keyof ProfissionalPayload, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 flex-1 max-w-xl">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Cadastro de Profissional</h1>
        <p className="text-muted-foreground mb-8">Preencha seus dados para se cadastrar na plataforma.</p>

        <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nome</label>
            <input type="text" value={form.nome} onChange={(e) => update("nome", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Seu nome completo" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">CPF</label>
            <input type="text" value={form.cpf} onChange={(e) => update("cpf", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="000.000.000-00" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Telefone</label>
            <input type="text" value={form.telefone} onChange={(e) => update("telefone", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="(00) 00000-0000" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cidade</label>
            <input type="text" value={form.cidade} onChange={(e) => update("cidade", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Sua cidade" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Categoria</label>
            <select value={form.categoriaId} onChange={(e) => update("categoriaId", Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring">
              <option value={0}>Selecione uma categoria</option>
              {categorias?.map((c) => (
                <option key={c.id} value={c.id}>{c.nome}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Descrição</label>
            <textarea value={form.descricao} onChange={(e) => update("descricao", e.target.value)} rows={4}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Descreva seus serviços e experiência..." />
          </div>

          <button type="submit" disabled={mutation.isPending}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
            {mutation.isPending ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default RegisterProfessional;
