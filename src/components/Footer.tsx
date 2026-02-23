import { Briefcase, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300">
    {/* Onda decorativa no topo (opcional) */}
    <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
    
    <div className="container mx-auto px-4 py-16">
      {/* Grid principal */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        {/* Coluna 1 - Logo e descrição */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">TrampoLocal</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
            Conectando profissionais autônomos locais a clientes que precisam de serviços de qualidade. 
            Transformando o trabalho informal em oportunidades formais.
          </p>
        </div>

        {/* Coluna 2 - Links rápidos */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Links Rápidos</h4>
          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                Início
              </Link>
            </li>
            <li>
              <Link to="/profissionais" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                Profissionais
              </Link>
            </li>
            <li>
              <Link to="/cadastro" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                Cadastre-se
              </Link>
            </li>
            <li>
              <Link to="/sobre" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                Sobre nós
              </Link>
            </li>
          </ul>
        </div>

        {/* Coluna 3 - Contato */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Contato</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span className="text-sm">Av. Paulista, 1000 - Bela Vista<br />São Paulo, SP - 01310-100</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="text-sm">(11) 99999-9999</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-400" />
              <span className="text-sm">contato@trampolocal.com.br</span>
            </li>
          </ul>
        </div>

        {/* Coluna 4 - Redes sociais e newsletter */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Redes Sociais</h4>
          <div className="flex gap-3 mb-6">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          
          {/* Newsletter */}
          <h4 className="text-white font-semibold text-lg mb-3">Newsletter</h4>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Seu e-mail" 
              className="flex-1 px-4 py-2 bg-gray-800 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-blue-400 text-white"
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors">
              Enviar
            </button>
          </div>
        </div>
      </div>

      {/* Selos de confiança */}
      <div className="flex flex-wrap justify-center gap-6 py-8 border-t border-gray-800">
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Pagamento 100% seguro</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Profissionais verificados</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Garantia de satisfação</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Atendimento 24h</span>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-500 border-t border-gray-800 pt-8">
        <p>© {new Date().getFullYear()} TrampoLocal. Todos os direitos reservados.</p>
        <p className="mt-2">
          <Link to="/termos" className="hover:text-blue-400 mx-2">Termos de uso</Link>
          <span className="text-gray-700">|</span>
          <Link to="/privacidade" className="hover:text-blue-400 mx-2">Política de privacidade</Link>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;