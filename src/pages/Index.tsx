import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Search, UserCheck, MessageSquare, Briefcase } from "lucide-react";
import { getCategorias, getProfissionais } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import '../components/SobreSection.css'
import { motion } from "framer-motion";

const Index = () => {
  const [busca, setBusca] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);
  const navigate = useNavigate();

  const { data: categorias, isLoading: loadingCategorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: getCategorias,
  });

  const { data: profissionais, isLoading: loadingProfissionais } = useQuery({
    queryKey: ["profissionais"],
    queryFn: getProfissionais,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (busca.trim()) navigate(`/profissionais?busca=${encodeURIComponent(busca.trim())}`);
  };

  // ===== FUNÇÕES AUXILIARES (ORDEM CORRETA) =====
  const getNomeCategoria = (cat) => {
    if (!cat) return '';
    return typeof cat === 'object' ? cat.nome : cat;
  };

  const getIdCategoria = (cat) => {
    if (!cat) return null;
    return typeof cat === 'object' ? cat.id : cat;
  };

  // Função para extrair ID da categoria com segurança
  const getCategoriaIdFromProfissional = (profissional) => {
    // Se tiver categoriaId direto
    if (profissional.categoriaId) {
      return profissional.categoriaId;
    }
    
    // Se tiver categoria como objeto
    if (profissional.categoria && typeof profissional.categoria === 'object') {
      return profissional.categoria.id;
    }
    
    // Se tiver categoria como string, tenta encontrar nas categorias
    if (profissional.categoria && typeof profissional.categoria === 'string') {
      const catEncontrada = categorias?.find(c => {
        const nomeCat = getNomeCategoria(c);
        return typeof nomeCat === 'string' && nomeCat === profissional.categoria;
      });
      return catEncontrada ? getIdCategoria(catEncontrada) : null;
    }
    
    return null;
  };

  // Filtrar profissionais pela categoria selecionada
  const profissionaisFiltrados = categoriaSelecionada 
    ? profissionais?.filter(p => getCategoriaIdFromProfissional(p) === categoriaSelecionada)
    : profissionais;

  const steps = [
    { icon: Search, title: "Busque", desc: "Encontre o profissional ideal para o serviço que você precisa." },
    { icon: UserCheck, title: "Escolha", desc: "Compare perfis, avaliações e preços dos profissionais." },
    { icon: MessageSquare, title: "Contrate", desc: "Entre em contato e feche o serviço com segurança." },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

   {/* HERO - VERSÃO FINAL (SEM ESTATÍSTICAS E SEM BADGE) */}
<section className="relative min-h-[600px] flex items-center overflow-hidden">
  {/* Background com gradiente animado */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800">
    {/* Padrão de ondas SVG */}
    <svg className="absolute bottom-0 left-0 w-full text-white/5" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
    </svg>
  </div>

  {/* Elementos decorativos flutuantes */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl animate-bounce"></div>
  </div>

  {/* Conteúdo principal */}
  <div className="container mx-auto px-4 relative z-10">
    <div className="max-w-4xl mx-auto text-center text-white">
      
      {/* Título principal */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
      >
        Encontre profissionais de{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
          confiança
        </span>{' '}
        <br />na sua região
      </motion.h1>

      {/* Subtítulo */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
      >
        Conectamos você aos melhores autônomos da sua cidade. 
        Rápido, fácil e 100% seguro.
      </motion.p>

      {/* Formulário de busca estilizado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-2xl mx-auto"
      >
        <form onSubmit={handleSearch} className="relative">
          <div className="flex flex-col sm:flex-row gap-3 p-1 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
              <input
                type="text"
                placeholder="O que você precisa? Ex: Encanador, Pintor..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-transparent text-white placeholder-white/60 focus:outline-none"
              />
            </div>
            <button 
              type="submit" 
              className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Buscar
            </button>
          </div>
        </form>

        {/* Sugestões de busca rápidas */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          <span className="text-sm text-white/60">Mais buscados:</span>
          {['Encanador', 'Eletricista', 'Pintor', 'Manicure'].map((item) => (
            <button
              key={item}
              onClick={() => setBusca(item)}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-sm text-white transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.div>

    </div>
  </div>
</section>

   {/* SOBRE - VERSÃO COMPLETA (SEM ODS) */}
<section className="py-20 bg-gradient-to-b from-white to-gray-50">
  <div className="container mx-auto px-4">
    
    {/* Cabeçalho sem badge */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        Sobre o <span className="text-blue-600">TrampoLocal</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Conectando profissionais autônomos a quem precisa de serviços de confiança
      </p>
    </div>

    {/* Cards com ícones e imagens */}
    <div className="grid md:grid-cols-3 gap-8 mb-20">
      
      {/* Card 1 - Missão */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        <div className="h-48 overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Profissional autônomo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-3 rounded-2xl">
            <span className="text-4xl">💡</span>
          </div>
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Nossa Missão</h3>
          <p className="text-gray-600 leading-relaxed">
            Transformar a realidade do trabalho informal no Brasil, dando visibilidade 
            e oportunidades justas para profissionais autônomos locais.
          </p>
        </div>
      </div>

      {/* Card 2 - Impacto */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        <div className="h-48 overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Comunidade local"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent"></div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-3 rounded-2xl">
            <span className="text-4xl">🌱</span>
          </div>
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Impacto Local</h3>
          <p className="text-gray-600 leading-relaxed">
            Fortalecer a economia das comunidades conectando moradores a profissionais 
            próximos, gerando renda e desenvolvendo negócios locais.
          </p>
        </div>
      </div>

      {/* Card 3 - Conexão */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        <div className="h-48 overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Conexão de confiança"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent"></div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-3 rounded-2xl">
            <span className="text-4xl">🤝</span>
          </div>
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Conexão de Confiança</h3>
          <p className="text-gray-600 leading-relaxed">
            Digitalizar a rede do "boca a boca" com perfis organizados, avaliações públicas 
            e serviços estruturados para uma contratação segura.
          </p>
        </div>
      </div>
    </div>

    {/* Como funciona */}
<section className="bg-card py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Como Funciona</h2>
    <div className="grid md:grid-cols-3 gap-8">
      {steps.map((step, i) => (
        <div key={i} className="text-center">
          <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-6">
            <step.icon className="w-9 h-9 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3">{step.title}</h3>
          <p className="text-muted-foreground text-base max-w-xs mx-auto">{step.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

    {/* Seção de números/estatísticas (opcional) */}
    <div className="bg-blue-600 rounded-3xl p-12 text-white text-center">
      <h3 className="text-3xl font-bold mb-8">Nosso impacto em números</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="text-4xl font-bold mb-2">500+</div>
          <div className="text-blue-100">Profissionais cadastrados</div>
        </div>
        <div>
          <div className="text-4xl font-bold mb-2">1000+</div>
          <div className="text-blue-100">Serviços realizados</div>
        </div>
        <div>
          <div className="text-4xl font-bold mb-2">50+</div>
          <div className="text-blue-100">Cidades atendidas</div>
        </div>
        <div>
          <div className="text-4xl font-bold mb-2">4.8</div>
          <div className="text-blue-100">Avaliação média</div>
        </div>
      </div>
    </div>

    {/* Chamada para ação final */}
    <div className="text-center mt-16">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
        Faça parte dessa transformação!
      </h3>
      <div className="flex gap-4 justify-center">
        <Link 
          to="/cadastro" 
          className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Quero me cadastrar
        </Link>
        <Link 
          to="/profissionais" 
          className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
        >
          Buscar profissionais
        </Link>
      </div>
    </div>

  </div>
</section>

      {/* SEÇÃO DE CATEGORIAS E PROFISSIONAIS */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Categorias de Serviços</h2>
        <p className="text-muted-foreground text-center mb-8">Explore os serviços disponíveis na sua região</p>
        
        {/* TABS DE CATEGORIAS */}
        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex gap-2 min-w-max justify-center">
            {/* Botão "Todos" */}
            <button
              onClick={() => setCategoriaSelecionada(null)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                categoriaSelecionada === null
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Todos
            </button>

            {/* Botões das categorias */}
            {categorias?.map((cat) => (
              <button
                key={getIdCategoria(cat)}
                onClick={() => setCategoriaSelecionada(getIdCategoria(cat))}
                className={`px-6 py-3 rounded-full font-medium transition-colors whitespace-nowrap ${
                  categoriaSelecionada === getIdCategoria(cat)
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {getNomeCategoria(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* TÍTULO E CONTADOR */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-800">
            {categoriaSelecionada 
              ? (() => {
                  const cat = categorias?.find(c => getIdCategoria(c) === categoriaSelecionada);
                  return getNomeCategoria(cat) || "Profissionais";
                })()
              : "Todos os Profissionais"}
          </h3>
          <span className="text-gray-600">
            {profissionaisFiltrados?.length || 0} profissionais encontrados
          </span>
        </div>

        {/* LISTA DE PROFISSIONAIS */}
        {loadingProfissionais ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="bg-gray-100 rounded-xl h-64 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profissionaisFiltrados?.slice(0, 6).map((prof) => {
              // Extrair nome da categoria corretamente
              let nomeCategoria = "Profissional";
              
              if (prof.categoria) {
                if (typeof prof.categoria === 'object') {
                  nomeCategoria = prof.categoria.nome;
                } else if (typeof prof.categoria === 'string') {
                  nomeCategoria = prof.categoria;
                }
              } else if (prof.categoriaId && categorias) {
                // Se tiver só categoriaId, buscar nas categorias
                const catEncontrada = categorias.find(c => getIdCategoria(c) === prof.categoriaId);
                if (catEncontrada) {
                  nomeCategoria = getNomeCategoria(catEncontrada);
                }
              }

              return (
                <div key={prof.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                          {prof.nome?.charAt(0) || "P"}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800">{prof.nome}</h3>
                          <span className="text-sm text-blue-600 font-medium">
                            {nomeCategoria}
                          </span>
                        </div>
                      </div>
                      <span className="text-yellow-500 font-bold">4.8 ★</span>
                    </div>

                    <p className="text-gray-600 mb-4 flex items-center">
                      <span className="mr-2">📍</span> {prof.cidade || "Cidade não informada"}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-500 text-sm">
                        127 avaliações
                      </span>
                    </div>

                    <Link
                      to={`/profissional/${prof.id}`}
                      className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Ver Perfil
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Link para ver todos */}
        {profissionaisFiltrados?.length > 6 && (
          <div className="text-center mt-8">
            <Link 
              to="/profissionais" 
              className="inline-block text-blue-600 font-semibold hover:underline"
            >
              Ver todos os profissionais →
            </Link>
          </div>
        )}
      </section>

      

 {/* Principais Serviços */}
<section className="py-16 bg-gradient-to-b from-white to-gray-50">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">Serviços em Alta</h2>
      <p className="text-muted-foreground text-base">Os profissionais mais procurados da semana</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 - Eletricista */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-48 bg-gradient-to-r from-yellow-400 to-yellow-600 relative">
          <img 
            src="https://plus.unsplash.com/premium_photo-1661908782924-de673a5c6988?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Eletricista"
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <span className="text-white font-bold text-xl p-4">⚡ Elétrica</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">Eletricista</h3>
          <p className="text-gray-600 text-sm mb-4">Instalações, reparos, troca de chuveiros e quadro de luz</p>
          <Link 
            to="/profissionais?busca=eletricista" 
            className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>
      {/* Card 2 - Encanador */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-48 bg-gradient-to-r from-cyan-400 to-cyan-600 relative">
          <img 
            src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Encanador"
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <span className="text-white font-bold text-xl p-4">🔧 Hidráulica</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">Encanador</h3>
          <p className="text-gray-600 text-sm mb-4">Desentupimentos, vazamentos, instalação de torneiras e caixas d'água</p>
          <Link 
            to="/profissionais?busca=encanador" 
            className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>

      {/* Card 3 - Pintor */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-48 bg-gradient-to-r from-purple-400 to-purple-600 relative">
          <img 
            src="https://plus.unsplash.com/premium_photo-1723914086891-a40262f0c5cb?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Pintor"
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <span className="text-white font-bold text-xl p-4">🎨 Pintura</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">Pintor</h3>
          <p className="text-gray-600 text-sm mb-4">Pintura interna e externa, textura, acabamento fino e efeitos</p>
          <Link 
            to="/profissionais?busca=pintor" 
            className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>

      {/* Card 4 - Jardineiro */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-48 bg-gradient-to-r from-green-400 to-green-600 relative">
          <img 
            src="https://images.unsplash.com/photo-1557429287-b2e26467fc2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Jardineiro"
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <span className="text-white font-bold text-xl p-4">🌿 Jardinagem</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">Jardineiro</h3>
          <p className="text-gray-600 text-sm mb-4">Podas, plantio, manutenção de jardins e paisagismo</p>
          <Link 
            to="/profissionais?busca=jardineiro" 
            className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>

      {/* Card 5 - Chaveiro */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-48 bg-gradient-to-r from-amber-400 to-amber-600 relative">
          <img 
            src="https://images.pexels.com/photos/64609/pexels-photo-64609.jpeg" 
            alt="Chaveiro"
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <span className="text-white font-bold text-xl p-4">🔑 Chaves</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">Chaveiro</h3>
          <p className="text-gray-600 text-sm mb-4">Abertura de portas, cópia de chaves, troca de fechaduras</p>
          <Link 
            to="/profissionais?busca=chaveiro" 
            className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>

      {/* Card 6 - Manicure */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="h-48 bg-gradient-to-r from-pink-400 to-pink-600 relative">
          <img 
            src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Manicure"
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <span className="text-white font-bold text-xl p-4">💅 Beleza</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2">Manicure</h3>
          <p className="text-gray-600 text-sm mb-4">Alongamento de unhas, esmaltação, unhas decoradas e cuidados</p>
          <Link 
            to="/profissionais?busca=manicure" 
            className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Solicitar orçamento
          </Link>
        </div>
      </div>
    </div>
    
      

     

    {/* Link para ver mais serviços */}
    <div className="text-center mt-10">
      <Link 
        to="/profissionais" 
        className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
      >
        Ver todos os profissionais disponíveis
        <span className="text-xl">→</span>
      </Link>
    </div>
  </div>
</section>



      <div className="flex-1" />
      <Footer />
    </div>
  );
};

export default Index;