import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = ['Masculino', 'Feminino', 'Ariat', 'Botas'];

function Logo() {
  return (
    <Link to="/" className="text-center leading-none block">
      <span className="block font-serif font-bold text-[#3a2a1d] text-[26px] md:text-3xl leading-[0.95] tracking-[0.02em]">
        TROPA 88
      </span>
      <span className="block font-mono text-[8px] tracking-[0.34em] text-[#8b4513] mt-1">
        EST. · MODA COUNTRY · IBIÚNA
      </span>
    </Link>
  );
}

function SacolaPill({ as = 'link' }: { as?: 'link' | 'static' }) {
  const { cartCount } = useCart();
  const inner = (
    <>
      Sacola
      <span className="bg-[#c8a064] text-[#3a2a1d] rounded-full min-w-[20px] h-5 inline-flex items-center justify-center text-[11px] px-[5px]">
        {cartCount}
      </span>
    </>
  );
  const cls =
    'flex items-center gap-2 bg-[#3a2a1d] text-[#efe4d2] rounded px-[15px] py-[9px] text-[13px] font-semibold';
  return as === 'link' ? (
    <Link to="/sacola" className={`${cls} hover:bg-[#2a1e15] transition-colors`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function Header({ variant = 'home' }: { variant?: 'home' | 'cart' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (variant === 'cart') {
    return (
      <header className="bg-[#efe4d2] border-b-2 border-[#3a2a1d] sticky top-0 z-50">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-16 grid grid-cols-[1fr_auto_1fr] items-center py-6">
          <Link
            to="/"
            className="font-mono text-[12px] font-semibold tracking-[0.06em] uppercase text-[#8b4513] hover:text-[#3a2a1d] transition-colors justify-self-start"
          >
            ← Continuar comprando
          </Link>
          <Logo />
          <div className="justify-self-end">
            <SacolaPill as="static" />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-[#efe4d2] border-b-2 border-[#3a2a1d] sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-16 grid grid-cols-[1fr_auto_1fr] items-center py-6">
        {/* Left: nav (desktop) */}
        <nav className="hidden md:flex items-center gap-6 justify-self-start text-[13px] font-semibold uppercase tracking-[0.04em]">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`/${link.toLowerCase()}`}
              className={`transition-colors ${
                link === 'Ariat'
                  ? 'text-[#8b4513] hover:text-[#3a2a1d]'
                  : 'text-[#3a2a1d] hover:text-[#8b4513]'
              }`}
            >
              {link}
            </a>
          ))}
        </nav>
        {/* Left: hamburger (mobile) */}
        <button
          aria-label="Menu"
          className="md:hidden justify-self-start text-[#3a2a1d]"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>

        {/* Center: logo */}
        <Logo />

        {/* Right: actions */}
        <div className="flex items-center gap-[18px] justify-self-end text-[13px] font-semibold">
          <a href="/buscar" className="hidden sm:inline text-[#3a2a1d] hover:text-[#8b4513] transition-colors">
            Buscar
          </a>
          <a href="/conta" className="hidden sm:inline text-[#3a2a1d] hover:text-[#8b4513] transition-colors">
            Conta
          </a>
          <SacolaPill />
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-[#efe4d2] border-t border-[#3a2a1d]/20 px-6 py-4 flex flex-col gap-4 text-[13px] font-semibold uppercase tracking-[0.04em]">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`/${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={link === 'Ariat' ? 'text-[#8b4513]' : 'text-[#3a2a1d]'}
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
