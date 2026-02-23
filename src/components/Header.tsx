import { Link } from "react-router-dom";
import { Briefcase, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card border-b shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <Briefcase className="w-6 h-6" />
          TrampoLocal
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Início</Link>
          <Link to="/profissionais" className="hover:text-primary transition-colors">Profissionais</Link>
          <Link to="/cadastro" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
            Cadastre-se
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="md:hidden border-t bg-card px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <Link to="/" onClick={() => setOpen(false)} className="py-2 hover:text-primary">Início</Link>
          <Link to="/profissionais" onClick={() => setOpen(false)} className="py-2 hover:text-primary">Profissionais</Link>
          <Link to="/cadastro" onClick={() => setOpen(false)} className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-center">
            Cadastre-se
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
