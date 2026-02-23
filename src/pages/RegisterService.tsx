import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { createServico, type ServicoPayload } from "@/lib/api";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const RegisterService = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: "", descricao: "", preco: "" });

  const mutation = useMutation({
    mutationFn: createServico,
    onSuccess: () => {
      toast.success("Serviço cadastrado com sucesso!");
      navigate(`/profissional/${id}`);
    },
    onError: () => toast.error("Erro ao cadastrar serviço. Tente novamente."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome || !form.descricao || !form.preco) {
      toast.error("Preencha todos os campos.");
      return;
    }
    const payload: ServicoPayload = {
      nome: form.nome,
      descricao: form.descricao,
      preco: parseFloat(form.preco),
      profissionalId: Number(id),
    };
    mutation.mutate(payload);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 flex-1 max-w-xl">
        <Link to={`/profissional/${id}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Voltar ao perfil
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold mb-2">Cadastrar Serviço</h1>
        <p className="text-muted-foreground mb-8">Adicione um novo serviço ao seu perfil.</p>

        <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nome do serviço</label>
            <input type="text" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="Ex: Instalação de chuveiro" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Descrição</label>
            <textarea value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} rows={3}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Descreva o serviço..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Preço (R$)</label>
            <input type="number" step="0.01" min="0" value={form.preco} onChange={(e) => setForm({ ...form, preco: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="0.00" />
          </div>

          <button type="submit" disabled={mutation.isPending}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
            {mutation.isPending ? "Cadastrando..." : "Cadastrar Serviço"}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default RegisterService;
