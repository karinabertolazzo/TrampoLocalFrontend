import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Star, MapPin, Phone, ArrowLeft, Plus } from "lucide-react";
import { getProfissionalById } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const mockServicos = [
  { nome: "Instalação básica", preco: 150 },
  { nome: "Manutenção preventiva", preco: 200 },
  { nome: "Reparo emergencial", preco: 300 },
];

const mockAvaliacoes = [
  { nome: "Maria S.", texto: "Excelente profissional! Muito pontual e cuidadoso.", nota: 5 },
  { nome: "João P.", texto: "Ótimo serviço, recomendo a todos.", nota: 5 },
  { nome: "Ana L.", texto: "Bom trabalho, preço justo. Voltaria a contratar.", nota: 4 },
];

const ProfessionalProfile = () => {
  const { id } = useParams<{ id: string }>();

  const { data: prof, isLoading, error } = useQuery({
    queryKey: ["profissional", id],
    queryFn: () => getProfissionalById(Number(id)),
    enabled: !!id,
  });

  const getCategoriaNome = () => {
    if (!prof) return "";
    if (typeof prof.categoria === "string") return prof.categoria;
    if (prof.categoria && typeof prof.categoria === "object") return prof.categoria.nome;
    return "";
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 flex-1">
        <Link to="/profissionais" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        {isLoading ? (
          <div className="bg-card rounded-xl p-8 animate-pulse h-64" />
        ) : error ? (
          <div className="text-center py-16 text-muted-foreground">Profissional não encontrado.</div>
        ) : prof ? (
          <div className="space-y-6">
            {/* Info principal */}
            <div className="bg-card rounded-xl p-6 md:p-8 shadow-[var(--card-shadow)]">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold mb-1">{prof.nome}</h1>
                  <span className="text-primary font-medium">{getCategoriaNome()}</span>
                  <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {prof.cidade}</span>
                    <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {prof.telefone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="flex items-center gap-1 text-lg font-bold">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" /> 4.8
                    </div>
                    <span className="text-xs text-muted-foreground">127 avaliações</span>
                  </div>
                  <Link
                    to={`/profissional/${id}/servicos`}
                    className="flex items-center gap-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
                  >
                    <Plus className="w-4 h-4" /> Adicionar Serviço
                  </Link>
                </div>
              </div>
              {prof.descricao && (
                <p className="mt-4 text-muted-foreground leading-relaxed">{prof.descricao}</p>
              )}
            </div>

            {/* Serviços */}
            <div className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)]">
              <h2 className="font-bold text-lg mb-4">Serviços</h2>
              <div className="space-y-3">
                {mockServicos.map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                    <span className="font-medium">{s.nome}</span>
                    <span className="text-primary font-bold">R$ {s.preco.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Avaliações */}
            <div className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)]">
              <h2 className="font-bold text-lg mb-4">Avaliações</h2>
              <div className="space-y-4">
                {mockAvaliacoes.map((a, i) => (
                  <div key={i} className="border-b last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{a.nome}</span>
                      <div className="flex">
                        {[...Array(a.nota)].map((_, j) => (
                          <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{a.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
      <Footer />
    </div>
  );
};

export default ProfessionalProfile;
