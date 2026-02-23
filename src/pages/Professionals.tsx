import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Star, MapPin, Filter } from "lucide-react";
import { getProfissionais, getCategorias } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Professionals = () => {
  const [searchParams] = useSearchParams();
  const buscaInicial = searchParams.get("busca") || "";
  const [busca, setBusca] = useState(buscaInicial);
  const [cidadeFiltro, setCidadeFiltro] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("");

  const { data: profissionais, isLoading } = useQuery({
    queryKey: ["profissionais"],
    queryFn: getProfissionais,
  });

  const { data: categorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: getCategorias,
  });

  const cidades = useMemo(() => {
    if (!profissionais) return [];
    return [...new Set(profissionais.map((p) => p.cidade).filter(Boolean))];
  }, [profissionais]);

  const getCategoriaNome = (p: typeof profissionais extends (infer T)[] ? T : never) => {
    if (typeof p.categoria === "string") return p.categoria;
    if (p.categoria && typeof p.categoria === "object") return p.categoria.nome;
    if (p.categoriaId && categorias) {
      const cat = categorias.find((c) => c.id === p.categoriaId);
      return cat?.nome || "";
    }
    return "";
  };

  const filtered = useMemo(() => {
    if (!profissionais) return [];
    return profissionais.filter((p) => {
      const catNome = getCategoriaNome(p).toLowerCase();
      const matchBusca = !busca || p.nome.toLowerCase().includes(busca.toLowerCase()) || catNome.includes(busca.toLowerCase());
      const matchCidade = !cidadeFiltro || p.cidade === cidadeFiltro;
      const matchCategoria = !categoriaFiltro || catNome === categoriaFiltro.toLowerCase();
      return matchBusca && matchCidade && matchCategoria;
    });
  }, [profissionais, busca, cidadeFiltro, categoriaFiltro, categorias]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Profissionais</h1>

        {/* Filtros */}
        <div className="bg-card rounded-xl p-4 mb-8 shadow-[var(--card-shadow)] flex flex-col md:flex-row gap-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filtros:</span>
          </div>
          <input
            type="text"
            placeholder="Buscar por nome ou serviço..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border bg-background text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <select
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
            className="px-3 py-2 rounded-lg border bg-background text-sm outline-none"
          >
            <option value="">Todas categorias</option>
            {categorias?.map((c) => (
              <option key={c.id} value={c.nome}>{c.nome}</option>
            ))}
          </select>
          <select
            value={cidadeFiltro}
            onChange={(e) => setCidadeFiltro(e.target.value)}
            className="px-3 py-2 rounded-lg border bg-background text-sm outline-none"
          >
            <option value="">Todas cidades</option>
            {cidades.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Resultados */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card rounded-xl p-6 animate-pulse h-48" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">Nenhum profissional encontrado.</p>
            <p className="text-sm mt-1">Tente alterar os filtros de busca.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <div key={p.id} className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{p.nome}</h3>
                    <span className="text-sm text-primary font-medium">{getCategoriaNome(p)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  {p.cidade}
                </div>
                <Link
                  to={`/profissional/${p.id}`}
                  className="block w-full text-center bg-primary text-primary-foreground py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Ver perfil
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Professionals;
