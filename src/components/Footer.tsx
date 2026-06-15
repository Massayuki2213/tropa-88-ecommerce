import { useState } from 'react';

const lojaLinks = ['Masculino', 'Feminino', 'Ariat', 'Botas'];
const ajudaLinks = ['Trocas', 'Entrega', 'WhatsApp', 'Instagram'];

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-[#2a1e15] text-[#e8dcc6]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-16 pt-14 pb-[30px]">
        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-8 pb-[38px] border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif font-bold text-[26px] text-[#f6ecd9]">TROPA 88</div>
            <div className="font-mono text-[8px] tracking-[0.3em] text-[#a08a6c] mt-[5px] mb-[18px]">
              EST. · MODA COUNTRY · IBIÚNA
            </div>
            <address className="not-italic text-[14px] leading-[1.6] text-[#b3a488] max-w-[260px]">
              Rua José Bonifácio, 113<br />
              Ibiúna / SP<br />
              (15) 99630-2899
            </address>
          </div>

          {/* Loja */}
          <div>
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#a08a6c] mb-4">Loja</div>
            <div className="flex flex-col gap-2.5 text-[14px] text-[#cfc1a8]">
              {lojaLinks.map((l) => (
                <a key={l} href={`/${l.toLowerCase()}`} className="hover:text-[#f6ecd9] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Ajuda */}
          <div>
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#a08a6c] mb-4">Ajuda</div>
            <div className="flex flex-col gap-2.5 text-[14px] text-[#cfc1a8]">
              {ajudaLinks.map((l) => (
                <a key={l} href={`/${l.toLowerCase()}`} className="hover:text-[#f6ecd9] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#a08a6c] mb-4">
              Entra pra tropa
            </div>
            <p className="text-[13px] text-[#b3a488] leading-[1.5] mb-3.5">
              Lançamentos e promoções no e-mail.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail('');
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="flex-1 bg-transparent border border-white/25 focus:border-[#c8a064] outline-none rounded px-3 py-[11px] text-white placeholder-white/30 text-[13px] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#c8a064] hover:bg-[#d8b478] text-[#2a1e15] font-bold text-[13px] rounded px-4 transition-colors cursor-pointer"
              >
                OK
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between gap-2 pt-6 text-[12px] text-[#8a7c68]">
          <span>© 2026 Moda Country Tropa 88</span>
          <span className="font-mono tracking-[0.06em]">Do campo à cidade, com estilo.</span>
        </div>
      </div>
    </footer>
  );
}
