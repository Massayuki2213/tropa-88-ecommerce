import { Link } from 'react-router-dom';
import AnnouncementBar from '../components/AnnouncementBar';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';
import { brl } from '../data/products';

export default function CartPage() {
  const { items, cartCount, subtotal, frete, total, freteHint, empty, inc, dec, remove } = useCart();

  return (
    <div className="min-h-screen bg-[#efe4d2]">
      <AnnouncementBar middle="Compra 100% no site" />
      <Header variant="cart" />

      <main className="max-w-[1280px] mx-auto grid grid-cols-1 min-[860px]:grid-cols-[1.65fr_1fr]">
        {/* LEFT — items */}
        <div className="px-6 lg:px-10 pt-11 pb-14">
          <div className="flex items-baseline gap-3 mb-2">
            <h1 className="font-serif font-bold text-[30px] text-[#3a2a1d]">Minha sacola</h1>
            <span className="font-mono text-[12px] text-[#8b7a5c]">{cartCount} itens</span>
          </div>
          <div className="h-[2px] bg-[#3a2a1d] mt-[18px] mb-1" />

          {/* Items */}
          {items.map((it) => (
            <div
              key={it.id}
              className="flex items-center gap-3 sm:gap-6 py-6 border-b border-[#3a2a1d]/[0.16]"
            >
              {/* image */}
              <div className="w-20 sm:w-24 h-[100px] sm:h-[118px] shrink-0 border-2 border-[#3a2a1d] rounded overflow-hidden">
                <img src={it.img} alt={it.name} className="w-full h-full object-cover block" />
              </div>

              {/* info */}
              <div className="flex-1 min-w-0">
                {it.variant && (
                  <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#8b7a5c] mb-1.5">
                    {it.variant}
                  </div>
                )}
                <div className="font-serif text-[17px] sm:text-[19px] font-semibold text-[#3a2a1d] leading-[1.25] mb-2">
                  {it.name}
                </div>
                <div className="text-[13px] text-[#8b7a5c] mb-3">{brl(it.price)} / un.</div>
                <button
                  onClick={() => remove(it.id)}
                  className="font-mono text-[11px] tracking-[0.06em] uppercase text-[#9a4a32] underline underline-offset-[3px] cursor-pointer"
                >
                  Remover
                </button>
              </div>

              {/* qty stepper */}
              <div className="shrink-0 flex items-center border-[1.5px] border-[#3a2a1d] rounded overflow-hidden">
                <button
                  onClick={() => dec(it.id)}
                  aria-label="Diminuir"
                  className="w-[34px] h-[38px] bg-[#fbf6ec] text-[#3a2a1d] hover:bg-[#3a2a1d] hover:text-[#fbf6ec] text-[18px] font-semibold leading-none transition-colors cursor-pointer"
                >
                  −
                </button>
                <span className="min-w-[38px] text-center text-[15px] font-bold text-[#3a2a1d]">
                  {it.qty}
                </span>
                <button
                  onClick={() => inc(it.id)}
                  aria-label="Aumentar"
                  className="w-[34px] h-[38px] bg-[#fbf6ec] text-[#3a2a1d] hover:bg-[#3a2a1d] hover:text-[#fbf6ec] text-[18px] font-semibold leading-none transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* line total */}
              <div className="shrink-0 w-[80px] sm:w-[96px] text-right font-serif text-[17px] sm:text-[19px] font-bold text-[#3a2a1d]">
                {brl(it.price * it.qty)}
              </div>
            </div>
          ))}

          {/* Empty state */}
          {empty && (
            <div className="py-14 text-center">
              <div className="font-serif text-[24px] font-semibold text-[#3a2a1d] mb-2">
                Sua sacola está vazia
              </div>
              <p className="text-[14px] text-[#8b7a5c] mb-[22px]">Bora garimpar umas peças da tropa?</p>
              <Link
                to="/"
                className="inline-block bg-[#8b4513] hover:bg-[#c8a064] hover:text-[#3a2a1d] text-[#f6ecd9] px-7 py-3.5 rounded text-[13px] font-bold uppercase tracking-[0.04em] transition-colors"
              >
                Ver coleção
              </Link>
            </div>
          )}

          {/* Cupom */}
          <div className="flex gap-2.5 mt-7 max-w-[380px]">
            <input
              placeholder="Cupom de desconto"
              className="flex-1 min-w-0 bg-[#fbf6ec] border-[1.5px] border-[#3a2a1d]/35 focus:border-[#3a2a1d] outline-none rounded px-3.5 py-[13px] text-[#3a2a1d] text-[13px] transition-colors"
            />
            <button className="shrink-0 border-[1.5px] border-[#3a2a1d] text-[#3a2a1d] hover:bg-[#3a2a1d] hover:text-[#fbf6ec] rounded px-[22px] py-[11px] text-[13px] font-semibold transition-colors cursor-pointer">
              Aplicar
            </button>
          </div>
        </div>

        {/* RIGHT — summary */}
        <div className="bg-[#3a2a1d] text-[#e8dcc6] px-6 min-[860px]:px-9 pt-11 pb-10 flex flex-col">
          <div className="font-mono text-[12px] tracking-[0.16em] uppercase text-[#c8a064] mb-6">
            Resumo do pedido
          </div>

          <div className="flex justify-between text-[15px] mb-3.5">
            <span className="text-[#cdbfa6]">Subtotal</span>
            <span className="font-semibold text-[#f6ecd9]">{brl(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[15px] mb-2.5">
            <span className="text-[#cdbfa6]">Frete</span>
            <span className="font-semibold text-[#f6ecd9]">{frete === 0 ? 'Grátis' : brl(frete)}</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.04em] text-[#c8a064] mb-6">{freteHint}</div>

          <div className="h-px bg-white/15 mb-[22px]" />

          <div className="flex justify-between items-baseline mb-1.5">
            <span className="font-serif text-[22px] font-semibold text-[#f6ecd9]">Total</span>
            <span className="font-serif text-[28px] sm:text-[30px] font-bold text-[#f6ecd9]">{brl(total)}</span>
          </div>
          <div className="text-[12px] text-[#a08a6c] mb-7">
            em até 6x sem juros no cartão · ou Pix à vista
          </div>

          <button
            disabled={empty}
            className="w-full bg-[#c8a064] hover:bg-[#d8b478] disabled:opacity-50 disabled:cursor-not-allowed text-[#2a1e15] rounded py-[17px] text-[15px] font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer"
          >
            Finalizar compra
          </button>

          <div className="flex items-center justify-center gap-2 mt-4 text-[12px] text-[#a08a6c]">
            <span className="text-[#c8a064]">⚲</span> Pagamento 100% seguro
          </div>

          <div className="h-px bg-white/[0.12] my-6" />

          <div className="text-[13px] text-[#cdbfa6] leading-[1.5]">
            <span className="text-[#c8a064]">✆</span> Dúvida sobre tamanho ou pagamento?{' '}
            <a
              href="https://wa.me/5515996302899"
              className="text-[#f6ecd9] underline underline-offset-2 font-semibold"
            >
              Fale no WhatsApp
            </a>{' '}
            — só pra ajudar, sem fila pra fechar.
          </div>
        </div>
      </main>
    </div>
  );
}
